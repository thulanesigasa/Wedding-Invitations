import test from 'node:test';
import assert from 'node:assert/strict';
import {stops,lensFrame,journeyProgress,photoCrop,clamp,smoothStep} from '../src/features/coastal-vows/journey.ts';
test('the reversible spatial camera and tidal reveal respect endpoints and bounded orbit',()=>{
 assert.equal(lensFrame(-4,0).from,0);
 assert.equal(lensFrame(6,0).from,2);
 assert.equal(lensFrame(.5,0).reveal,.5);
 assert.equal(lensFrame(1,0).from,1);
 assert.equal(lensFrame(1.5,0).to,2);
 assert.deepEqual(lensFrame(.4,0),lensFrame(.4,0));
 assert.deepEqual(lensFrame(.5,9).eye,lensFrame(.5,.36).eye);
 assert.equal(smoothStep(0),0);assert.equal(smoothStep(1),1);
});
test('chapter progress follows scroll without exceeding scene bounds',()=>{
 assert.equal(journeyProgress([100,700,1400],0),0);assert.equal(journeyProgress([100,700,1400],400),.5);
 assert.equal(journeyProgress([100,700,1400],1050),1.5);assert.equal(journeyProgress([100,700,1400],1800),2);
 assert.equal(clamp(5,-.36,.36),.36);
});
test('photo crops cover the camera without stretching source images or sampling outside bounds',()=>{
 for(const stop of stops)for(const ratio of [.55,.9,1,1.6,2.5]){
  const crop=photoCrop(stop.aspect,ratio,stop.focus);
  assert.ok(Math.abs(stop.aspect*crop.scale[0]/crop.scale[1]-ratio)<1e-9);
  for(let j=0;j<2;j++){assert.ok(crop.center[j]-crop.scale[j]/2>=-1e-9);assert.ok(crop.center[j]+crop.scale[j]/2<=1+1e-9);}
  assert.ok(stop.photo.endsWith('.webp')&&stop.depth.endsWith('-depth.webp'));
 }
});
