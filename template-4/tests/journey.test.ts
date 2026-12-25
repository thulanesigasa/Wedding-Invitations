import {test} from 'node:test';
import assert from 'node:assert/strict';
import {scenes,journeyAt,scrollProgress,sunPosition,phaseCaption} from '../src/features/golden-hour/scene/journey.ts';
test('scroll journey matches all three spatial camera stops and clamps bounds',()=>{
 assert.deepEqual(journeyAt(-1),scenes[0]);assert.deepEqual(journeyAt(.5),scenes[1]);assert.deepEqual(journeyAt(1.2),scenes[2]);
 const near=journeyAt(.25);assert.ok(near.position[2]<scenes[0].position[2]&&near.position[2]>scenes[1].position[2]);
 assert.ok(near.sunlight>scenes[0].sunlight&&near.sunlight<scenes[1].sunlight);
});
test('journey progress follows the scrollable distance in either direction',()=>{
 assert.equal(scrollProgress(-100,3000,1000),.05);
 assert.equal(scrollProgress(-1000,3000,1000),.5);
 assert.equal(scrollProgress(-2000,3000,1000),1);
 assert.equal(scrollProgress(100,3000,1000),0);
 assert.equal(scrollProgress(-4000,3000,1000),1);
});
test('the sun crosses the horizon and the three captions are tied to explicit ranges',()=>{
 assert.ok(sunPosition(0)[1]>sunPosition(.5)[1]);
 assert.ok(sunPosition(.5)[1]>sunPosition(1)[1]);
 assert.ok(sunPosition(1)[1]<0);
 assert.equal(phaseCaption(.1).time,'16:00');assert.equal(phaseCaption(.55).time,'17:30');assert.equal(phaseCaption(.9).time,'19:00');
});
