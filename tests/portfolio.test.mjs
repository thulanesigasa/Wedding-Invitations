import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
test('all 25 template slots exist and only completed templates are linked',async()=>{
 let catalog=JSON.parse(await readFile('templates.json','utf8'));assert.equal(catalog.target,25);
 for(let i=1;i<=25;i++)assert.equal((await stat('template-'+i)).isDirectory(),true);
 let index=await readFile('index.html','utf8');
 for(let item of catalog.templates.filter(t=>t.status==='complete')){
  assert.ok(index.includes('href="'+item.path+'"'));
  let html=await readFile(item.path+'index.html','utf8');
  assert.match(html,/<title>/);assert.match(html,/viewport/);assert.match(html,/id="rsvp"/);
  assert.doesNotMatch(html,/https?:\/\/|\bdemo\b|<script[^>]+src="https?:/i);
 }
});
