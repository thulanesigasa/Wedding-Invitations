import test from 'node:test';
import assert from 'node:assert/strict';
import {stops,blendPosition,journeyProgress,coastX,groundY,clamp,smoothStep,keepsakePose} from '../src/features/coastal-vows/journey.ts';
test('the restored world camera blends continuously and clamps to authored endpoints',()=>{
 assert.deepEqual(blendPosition(-4,'eye'),stops[0].eye);assert.deepEqual(blendPosition(5,'target'),stops[2].target);
 const p=blendPosition(.5,'eye');assert.deepEqual(p,stops[0].eye.map((n,i)=>(n+stops[1].eye[i])/2));
 assert.equal(smoothStep(0),0);assert.equal(smoothStep(1),1);
});
test('chapter progress follows scroll without exceeding scene bounds',()=>{
 assert.equal(journeyProgress([100,700,1400],0),0);assert.equal(journeyProgress([100,700,1400],400),.5);
 assert.equal(journeyProgress([100,700,1400],1050),1.5);assert.equal(journeyProgress([100,700,1400],1800),2);
 assert.equal(clamp(5,-.36,.36),.36);
});
test('terrain transitions from shallows to the upper terrace',()=>{
 for(const z of [-18,0,12]){const x=coastX(z);assert.ok(groundY(x,z)<0);assert.ok(groundY(x+7,z)>3);}
});
test('real photo keepsake enters and exits reversibly without replacing the world',()=>{
 for(const aspect of [.6,1,1.4,2.5]){
  assert.equal(keepsakePose(0,0,aspect).shown,0);assert.equal(keepsakePose(1,0,aspect).shown,1);assert.equal(keepsakePose(2,0,aspect).shown,0);
  assert.ok(keepsakePose(.7,0,aspect).shown>0);assert.ok(keepsakePose(1.3,0,aspect).shown<1);
  assert.notEqual(keepsakePose(1,.35,aspect).rotation[1],keepsakePose(1,-.35,aspect).rotation[1]);
  assert.ok(keepsakePose(1,0,aspect).scale>0);
 }
});
