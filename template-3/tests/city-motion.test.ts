import test from 'node:test';
import assert from 'node:assert/strict';
import {photoFrame,chapterFor,clamp,smoothstep,scenes} from '../src/lib/city-motion.ts';
test('all five photographic chapters are distinct and reachable',()=>{
 assert.equal(scenes.length,5);
 assert.equal(new Set(scenes.map(s=>s.photo)).size,5);
 for(let i=0;i<scenes.length;i++){
  const frame=photoFrame(i/(scenes.length-1));
  const visible=frame.mix===1?frame.to:frame.from;
  assert.equal(visible,i);
 }
});
test('photo planes overlap in a bounded cinematic match-cut and the lens pushes inward',()=>{
 assert.equal(smoothstep(.5),.5);assert.equal(clamp(-.5),0);assert.equal(clamp(4),1);
 assert.deepEqual(photoFrame(-1),photoFrame(0));assert.deepEqual(photoFrame(2),photoFrame(1));
 const mid=photoFrame(.125);
 assert.equal(mid.from,0);assert.equal(mid.to,1);assert.equal(mid.mix,.5);
 assert.ok(mid.distance<photoFrame(0).distance);
 for(let i=0;i<=100;i++){const f=photoFrame(i/100);assert.ok(f.mix>=0&&f.mix<=1);assert.ok(f.distance>=4.6&&f.distance<=5.2)}
});
test('chapter labels follow progress and are bounded',()=>{
 assert.deepEqual([0,.2,.45,.6,.87,1].map(chapterFor),[0,1,2,2,3,4]);
});
