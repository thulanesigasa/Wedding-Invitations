import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
test('all 25 template slots exist and completed routes are present',async()=>{
 const catalog=JSON.parse(await readFile('templates.json','utf8'));assert.equal(catalog.target,25);
 for(let i=1;i<=25;i++)assert.equal((await stat('template-'+i)).isDirectory(),true);
 const seen=new Set();
 for(const item of catalog.templates.filter((t:{status:string})=>t.status==='complete')){
  assert.ok(!seen.has(item.id));seen.add(item.id);
  assert.equal(item.path,'template-'+item.id+'/');
  assert.ok((await stat('src/app/'+item.path+'page.tsx')).isFile());
 }
});
