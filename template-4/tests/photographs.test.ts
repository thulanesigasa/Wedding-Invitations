import {test} from 'node:test';
import assert from 'node:assert/strict';
import {stat} from 'node:fs/promises';
import {photographs,photoFrames,photoLicense} from '../src/features/golden-hour/scene/photographs.ts';
test('authentic local photographs cover four different scenes including rings',async()=>{
 assert.deepEqual(photographs.map(photo=>photo.id),['vineyard','ceremony','rings','reception']);
 assert.equal(photoLicense,'https://unsplash.com/license');
 let bytes=0;
 for(const photo of photographs){
  assert.match(photo.source,/^https:\/\/unsplash.com\/photos\//);
  assert.ok(photo.author&&photo.alt);
  const file=await stat('public/templates/golden-hour/'+photo.file);assert.ok(file.isFile());bytes+=file.size;
 }
 const portrait=await stat('public/templates/golden-hour/photo-rings-portrait.webp');assert.ok(portrait.isFile());bytes+=portrait.size;
 assert.ok(bytes<1_000_000,'optimized photographic asset budget');
});
test('scrolling passes the real vineyard, ceremony, rings and reception in both directions, maintaining an opaque base',()=>{
 for(const p of [0,.1,.2,.27,.34,.45,.5,.58,.7,.8,.9,1].concat([.7,.5,.2,0])){
  const layers=photoFrames(p,.1);
  assert.ok(layers.some(layer=>layer.opacity===1),'an underlying frame remains opaque');
  assert.ok(layers.every(layer=>layer.opacity>=0&&layer.opacity<=1));
 }
 assert.equal(photoFrames(0,.1)[0].opacity,1);
 assert.equal(photoFrames(.36,.1)[1].opacity,1);
 assert.equal(photoFrames(.61,.1)[2].opacity,1);
 assert.equal(photoFrames(1,.88)[3].opacity,1);
});
test('the same sunlight input grades the actual photo frames reversibly, without changing their identity',()=>{
 const a=photoFrames(.62,0),b=photoFrames(.62,1),c=photoFrames(.62,0);
 assert.deepEqual(a,c);assert.equal(a[2].opacity,b[2].opacity);
 assert.ok(b[2].brightness<a[2].brightness);assert.ok(b[2].saturation<a[2].saturation);
});
