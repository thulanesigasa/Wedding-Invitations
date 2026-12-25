import test from 'node:test';
import assert from 'node:assert/strict';
import {journeyProgress,settleProgress} from '../src/features/desert-promise/scene/journey.ts';
import {desertHeight,trailCenter} from '../src/features/desert-promise/scene/geometry.ts';

test('scroll, touch and keyboard share directional clamped travel',()=>{
 assert.equal(journeyProgress(-100,900),0);
 assert.equal(journeyProgress(0,900),0);
 assert.equal(journeyProgress(450,900),.5);
 assert.equal(journeyProgress(900,900),1);
 assert.equal(journeyProgress(99999,900),1);
 assert.equal(journeyProgress(10,0),0);
 assert.equal(journeyProgress(NaN,100),0);
});
test('damped camera converges to real scroll position and reverses, without overshoot',()=>{
 let state=0;for(let i=0;i<110;i++)state=settleProgress(state,1,1/60);
 assert.equal(state,1);
 for(let i=0;i<110;i++)state=settleProgress(state,0,1/60);
 assert.equal(state,0);
 const partial=settleProgress(.6,.25,.05);
 assert.ok(partial>.25&&partial<.6);
});
test('procedural terrain has a broad navigable valley and real dune relief',()=>{
 for(const z of [50,30,10,-10,-25]){
  const x=trailCenter(z),y=desertHeight(x,z);
  assert.ok(y>=-.1&&y<1.2,JSON.stringify({x,y,z}));
  assert.ok(desertHeight(x-24,z)>y+1&&desertHeight(x+26,z)>y+1);
 }
});
