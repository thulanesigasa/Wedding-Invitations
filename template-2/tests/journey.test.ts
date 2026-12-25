import test from 'node:test';
import assert from 'node:assert/strict';
import {stops,blendPosition,journeyProgress,coastX,groundY,clamp,smoothStep} from '../src/features/coastal-vows/journey.ts';
test('camera blends continuously and clamps to authored endpoints',()=>{
 assert.deepEqual(blendPosition(-4,'eye'),stops[0].eye);assert.deepEqual(blendPosition(5,'target'),stops[2].target);
 const p=blendPosition(.5,'eye');assert.deepEqual(p,stops[0].eye.map((n,i)=>(n+stops[1].eye[i])/2));
 assert.equal(smoothStep(0),0);assert.equal(smoothStep(1),1);
});
test('chapter progress follows scroll without exceeding scene bounds',()=>{
 assert.equal(journeyProgress([100,700,1400],0),0);assert.equal(journeyProgress([100,700,1400],400),.5);
 assert.equal(journeyProgress([100,700,1400],1050),1.5);assert.equal(journeyProgress([100,700,1400],1800),2);
 assert.equal(clamp(5,-.36,.36),.36);
});
test('terrain transitions from shallows to the accessible upper terrace',()=>{
 for(const z of [-18,0,12]){const x=coastX(z);assert.ok(groundY(x,z)<0);assert.ok(groundY(x+7,z)>3);}
});
