import { cp, mkdir, rm, readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
const output=resolve('dist');
const catalog=JSON.parse(await readFile('templates.json','utf8'));
if(catalog.target!==25) throw Error('Expected 25 template slots');
const ready=catalog.templates.filter(t=>t.status==='complete');
if(new Set(ready.map(t=>t.id)).size!==ready.length) throw Error('Duplicate template IDs');
await rm(output,{recursive:true,force:true});
await mkdir(output,{recursive:true});
for(const path of ['index.html','assets','shared','templates.json']) await cp(path,resolve(output,path),{recursive:true});
for(const t of ready){
 if(t.path!=='template-'+t.id+'/') throw Error('Invalid template path');
 await stat(resolve(t.path,'index.html'));
 await cp(t.path,resolve(output,t.path),{recursive:true,filter:src=>!src.endsWith('.gitkeep')});
}
console.log('Built '+ready.length+' completed invitation template(s) into dist/');
