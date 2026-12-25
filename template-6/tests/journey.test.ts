import test from 'node:test';
import assert from 'node:assert/strict';
import {journeyProgress,settleProgress} from '../src/features/desert-promise/scene/journey.ts';
import {desertHeight,trailCenter} from '../src/features/desert-promise/scene/geometry.ts';
import {ringPose} from '../src/features/desert-promise/scene/ringPose.ts';

test('native scroll progress remains clamped and reversible',()=>{
 assert.equal(journeyProgress(-100,900),0);
 assert.equal(journeyProgress(450,900),.5);
 assert.equal(journeyProgress(900,900),1);
 assert.equal(journeyProgress(99999,900),1);
 assert.equal(journeyProgress(10,0),0);
 assert.equal(journeyProgress(NaN,100),0);
});
test('damped camera converges in both directions without overshoot',()=>{
 let state=0;for(let i=0;i<110;i++)state=settleProgress(state,1,1/60);assert.equal(state,1);
 for(let i=0;i<110;i++)state=settleProgress(state,0,1/60);assert.equal(state,0);
});
test('original procedural 3D terrain retains its navigable valley and dune relief',()=>{
 for(const z of [50,30,10,-10,-25]){
  const x=trailCenter(z),y=desertHeight(x,z);
  assert.ok(y>=-.1&&y<1.2);
  assert.ok(desertHeight(x-24,z)>y+1&&desertHeight(x+26,z)>y+1);
 }
});
test('one actual ring foreground enters and departs continuously without taking over the world',()=>{
 assert.equal(ringPose(0).visible,false);
 assert.equal(ringPose(.50).visible,true);
 assert.equal(ringPose(.50).opacity,1);
 assert.equal(ringPose(1).visible,false);
 for(const p of [.30,.38,.62,.68]){
  const pose=ringPose(p);assert.ok(pose.opacity>0&&pose.opacity<1);
  assert.deepEqual(ringPose(p),pose);
  assert.ok(pose.scale>0&&pose.scale<=1.001);
 }
 assert.equal(ringPose(NaN).visible,false);
});
