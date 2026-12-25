import test from 'node:test';
import assert from 'node:assert/strict';
import {keepsakePose,keepsakeLighting} from '../src/features/golden-hour/scene/keepsake.ts';
test('one real photograph travels from a right-hand keepsake to the left foreground and then exits',()=>{
 const start=keepsakePose(0,false),arrive=keepsakePose(.48,false),end=keepsakePose(1,false);
 assert.equal(start.x,81);assert.equal(arrive.x,24);assert.ok(arrive.scale>start.scale);assert.equal(arrive.opacity,1);assert.equal(end.opacity,0);
 assert.deepEqual(keepsakePose(0,false),start);
});
test('mobile stages keep the real bands within reach, with bounded pointer tilt',()=>{
 const start=keepsakePose(0,true),center=keepsakePose(.65,true);
 assert.equal(start.x,27);assert.equal(center.x,50);assert.equal(center.opacity,1);
 const tilt=keepsakePose(.5,true,{x:50,y:-50});
 assert.ok(tilt.x<52&&tilt.y>52);assert.equal(tilt.tilt,5.5);
});

test('the sun-glass rim and photo light track the same sunlight dial, reversibly',()=>{const day=keepsakeLighting(0),evening=keepsakeLighting(1);assert.ok(evening.brightness<day.brightness&&evening.brightness>.8);assert.notEqual(evening.rim,day.rim);assert.ok(evening.glow>day.glow);assert.deepEqual(keepsakeLighting(0),day);});
