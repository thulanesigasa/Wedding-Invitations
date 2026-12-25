import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
import {scenes} from '../src/lib/city-motion.ts';
test('all photo assets are local optimized WebP files',async()=>{
 let size=0;for(const scene of scenes){const p='public/templates/city-ceremony/'+scene.photo;const buffer=await readFile(p);assert.equal(buffer.toString('ascii',0,4),'RIFF');assert.equal(buffer.toString('ascii',8,12),'WEBP');size+=(await stat(p)).size}assert.ok(size<1300000,'bundle size under 1.3 MB');
});
test('photo provenance and illustrative venue disclosure are included',async()=>{
 const credits=await readFile('src/components/PhotographyCredits.tsx','utf8');const doc=await readFile('docs/PHOTOGRAPHY.md','utf8');
 for(const name of ['Frankbel','Heather Elke','Mike van Schoonderwalt','Mikhael Mayim','Alexander Mass']){assert.ok(credits.includes(name));assert.ok(doc.includes(name));}
 assert.match(credits,/fictional invitation/);assert.match(doc,/CC BY-SA 4.0/);assert.match(doc,/Pexels License/);
});
