import test from 'node:test';
import assert from 'node:assert/strict';
import {cameraFrame,chapterFor,clamp,smoothstep,scenes} from '../src/lib/city-motion.ts';
test('camera keyframes land at all four distinct spatial locations',()=>{
 for(let i=0;i<scenes.length;i++){assert.deepEqual(cameraFrame(i/(scenes.length-1)).position,[...scenes[i].position]);assert.deepEqual(cameraFrame(i/(scenes.length-1)).look,[...scenes[i].look]);}
 assert.notDeepEqual(cameraFrame(0),cameraFrame(1));
});
test('camera moves continuously within segments and clamps overtravel',()=>{
 assert.equal(smoothstep(.5),.5);assert.equal(clamp(-.5),0);assert.equal(clamp(4),1);
 assert.deepEqual(cameraFrame(-1),cameraFrame(0));assert.deepEqual(cameraFrame(2),cameraFrame(1));
 const p=cameraFrame(1/6).position;
 assert.equal(p[0],(scenes[0].position[0]+scenes[1].position[0])/2);
 assert.ok(Math.abs(cameraFrame(1/3-.00001).position[0]-cameraFrame(1/3).position[0])<.001);
});
test('chapter labels follow scroll progress and are bounded',()=>{
 assert.deepEqual([0,.2,.45,.6,.87,1].map(chapterFor),[0,1,1,2,3,3]);
});
