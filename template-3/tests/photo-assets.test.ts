import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
import {scenes} from '../src/lib/city-motion.ts';
test('all photo assets are local optimized WebP files',async()=>{
 let size=0;for(const name of [...scenes.map(s=>s.photo),'photo-skyline.webp']){const p='public/templates/city-ceremony/'+name;const buffer=await readFile(p);assert.equal(buffer.toString('ascii',0,4),'RIFF');assert.equal(buffer.toString('ascii',8,12),'WEBP');size+=(await stat(p)).size}assert.ok(size<1300000,'bundle size under 1.3 MB');
});
test('photo provenance and illustrative venue disclosure are included',async()=>{
 const credits=await readFile('src/components/PhotographyCredits.tsx','utf8');const doc=await readFile('docs/PHOTOGRAPHY.md','utf8');
 for(const name of ['Frankbel','Heather Elke','Mike van Schoonderwalt','Mikhael Mayim','Alexander Mass']){assert.ok(credits.includes(name));assert.ok(doc.includes(name));}
 assert.match(credits,/fictional invitation/);assert.match(doc,/CC BY-SA 4.0/);assert.match(doc,/Pexels License/);
});

test('the world is behind a separate photographic foreground and every camera view has a fallback',async()=>{
 const journey=await readFile('src/components/CityJourney.tsx','utf8');const world=await readFile('src/components/CityWorld.tsx','utf8');
 assert.match(journey,/CityWorld controls/);assert.match(journey,/city-photo-print/);assert.match(world,/new T\.PerspectiveCamera/);assert.match(world,/new T\.InstancedMesh/);
 for(let i=0;i<4;i++)assert.ok((await stat('public/templates/city-ceremony/view-'+i+'.webp')).size>1000);
});
