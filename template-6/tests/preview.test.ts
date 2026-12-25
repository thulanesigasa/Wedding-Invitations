import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,writeFile,rm} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {spawn} from 'node:child_process';
import {once} from 'node:events';

test('preview server survives a missing asset when the fallback HTML is absent',async()=>{
 const root=await mkdtemp(join(tmpdir(),'desert-preview-'));
 await writeFile(join(root,'index.html'),'Invitation');
 await writeFile(join(root,'security-headers.json'),JSON.stringify({headers:{'X-Content-Type-Options':'nosniff'},pages:{'index.html':"default-src 'self'"}}));
 const child=spawn(process.execPath,['scripts/serve.mjs',root],{env:{...process.env,PORT:'0'},stdio:['ignore','pipe','pipe']});
 try{
  const port=await new Promise<number>((resolve,reject)=>{
   const timer=setTimeout(()=>reject(Error('Preview failed to start')),5000);
   let text='';
   child.stdout.on('data',data=>{text+=String(data);const match=text.match(/localhost:(\d+)/);if(match){clearTimeout(timer);resolve(Number(match[1]))}});
   child.once('exit',code=>{clearTimeout(timer);reject(Error('Preview stopped '+code))});
  });
  const origin='http://127.0.0.1:'+port;
  const missing=await fetch(origin+'/absent.webp');
  assert.equal(missing.status,404);assert.equal(await missing.text(),'Not found');
  assert.equal(missing.headers.get('content-security-policy'),"default-src 'none'");
  const page=await fetch(origin+'/');assert.equal(page.status,200);assert.equal(await page.text(),'Invitation');
  const post=await fetch(origin+'/',{method:'POST'});assert.equal(post.status,405);
 }finally{child.kill();await once(child,'exit').catch(()=>{});await rm(root,{recursive:true,force:true});}
});
