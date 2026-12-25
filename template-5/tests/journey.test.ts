import test from 'node:test';
import assert from 'node:assert/strict';
import {clamp,ease,photographPose,caseAngle} from '../src/features/classic-affair/journey-motion.ts';
test('scroll frames map every wedding chapter to a persistent photograph',()=>{
 assert.equal(photographPose(0).chapter,0);
 assert.equal(photographPose(.29).chapter,1);
 assert.equal(photographPose(.73).chapter,1);
 assert.equal(photographPose(.74).chapter,2);
 assert.equal(photographPose(1).chapter,2);
});
test('photograph camera drift is deterministic, reversible and bounded',()=>{
 assert.deepEqual(photographPose(-20),photographPose(0));
 assert.deepEqual(photographPose(99),photographPose(1));
 const steps=[0,.1,.2,.6,1,.6,.2,.1,0].map(photographPose);
 assert.deepEqual(steps[0],steps[8]);
 assert.deepEqual(steps[1],steps[7]);
 assert.deepEqual(steps[3],steps[5]);
 for(let i=0;i<=100;i++){
  const pose=photographPose(i/100);
  assert.ok(Number.isFinite(pose.zoom)&&pose.zoom>=1.06&&pose.zoom<=1.145);
  assert.ok(Math.abs(pose.drift)<=1.6);
 }
 assert.equal(ease(0),0);assert.equal(ease(1),1);assert.equal(clamp(2),1);
});
test('the case opens physically and returns to its closed state',()=>{
 assert.equal(caseAngle(false),0);
 assert.ok(caseAngle(true)<-1.5);
 assert.equal(caseAngle(false),0);
});
