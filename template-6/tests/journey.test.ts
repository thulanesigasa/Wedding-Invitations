import test from 'node:test';
import assert from 'node:assert/strict';
import {journeyProgress,settleProgress} from '../src/features/desert-promise/scene/journey.ts';
import {depthAt,photoRoute,shotTime,type Shot} from '../src/features/desert-promise/scene/photoRoute.ts';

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
test('photo journey begins in Namibia, passes real macro rings at midpoint and ends at the real ceremony image',()=>{
 assert.deepEqual(photoRoute(0),{from:0,to:0,mix:0,progress:0});
 assert.equal(photoRoute(.5).from,2);assert.equal(photoRoute(.5).to,2);
 assert.equal(photoRoute(1).from,3);
 for(const p of [.2,.37,.73]){const plan=photoRoute(p);assert.equal(plan.to,plan.from+1);assert.ok(plan.mix>0&&plan.mix<1)}
 assert.equal(photoRoute(-1).from,0);assert.equal(photoRoute(NaN).from,0);
 assert.equal(shotTime(2,.2),0);assert.equal(shotTime(2,.95),1);
});
test('photographic relief is finite, differentiates near/far depth and preserves centred ring foreground',()=>{
 for(const shot of [0,1,2,3] as Shot[])for(const u of [0,.2,.5,.8,1])for(const v of [0,.3,.5,.9,1]){
  assert.ok(Number.isFinite(depthAt(shot,u,v)));
  assert.ok(depthAt(shot,u,v)>=0&&depthAt(shot,u,v)<2.5);
 }
 assert.ok(depthAt(0,.5,.1)>depthAt(0,.5,.9));
 assert.ok(depthAt(2,.54,.51)>depthAt(2,.02,.8));
});
