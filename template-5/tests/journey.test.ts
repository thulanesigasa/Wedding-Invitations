import test from 'node:test';
import assert from 'node:assert/strict';
import {clamp,ease,journeyPose,clearRingLift} from '../src/features/classic-affair/journey-motion.ts';
test('scroll pose covers closed, open, and final ring ceremony',()=>{
 const start=journeyPose(0,false);
 assert.equal(start.lid, -0);
 assert.equal(start.ringLift,0);
 const open=journeyPose(0,true);
 assert.ok(open.lid < -1.5);
 assert.ok(open.ringLift > .5);
 const middle=journeyPose(.5,false);
 assert.ok(middle.offset < 0);
 assert.ok(middle.ringTurn > 0);
 const end=journeyPose(1,false);
 assert.ok(end.offset > 0);
 assert.ok(end.boxY < -1);
 assert.ok(end.ringLift>middle.ringLift);
 assert.ok(end.ringTurn>middle.ringTurn);
});
test('camera pose is deterministic, scroll reversible and bounded',()=>{
 assert.deepEqual(journeyPose(-20,false),journeyPose(0,false));
 assert.deepEqual(journeyPose(99,false),journeyPose(1,false));
 const steps=[0,.1,.2,.6,1,.6,.2,.1,0].map(p=>journeyPose(p,false));
 assert.deepEqual(steps[0],steps[8]);
 assert.deepEqual(steps[1],steps[7]);
 assert.deepEqual(steps[3],steps[5]);
 for(let i=0;i<=100;i++)assert.ok(Object.values(journeyPose(i/100,true)).every(Number.isFinite));
 assert.equal(ease(0),0);assert.equal(ease(1),1);assert.equal(clamp(2),1);
});
test('mobile camera frames centered and further back',()=>{
 for(const p of [0,.25,.5,.75,1]){
  const desktop=journeyPose(p,true,false),mobile=journeyPose(p,true,true);
  assert.equal(mobile.offset,0);assert.ok(mobile.cameraZ>desktop.cameraZ);
  assert.equal(mobile.ringLift,desktop.ringLift);
 }
});

test('ring rise waits for the hinged lid to clear and is reversible',()=>{
 assert.equal(clearRingLift(.62,0),0);
 assert.equal(clearRingLift(.31,-.68),0);
 assert.ok(clearRingLift(.62,-1.02)<.2);
 assert.equal(clearRingLift(.62,-1.85),.62);
 assert.equal(clearRingLift(1.4,-1.85),1.4);
 assert.equal(clearRingLift(.4,-.6),0);
});
