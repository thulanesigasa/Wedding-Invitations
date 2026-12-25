import test from 'node:test';
import assert from 'node:assert/strict';
import { gardenProgress, scrollFraction } from '../src/features/garden-letter/motion.ts';

test('invitation starts sealed and a direct activation opens it without scroll',()=>{
 assert.deepEqual(gardenProgress(0,false),{unfold:0,journey:0});
 assert.deepEqual(gardenProgress(0,true),{unfold:1,journey:0});
});
test('scrolling transitions from stationery to the garden and reverses',()=>{
 const early=gardenProgress(.24,false); assert.ok(early.unfold>0&&early.unfold<1);assert.equal(early.journey,0);
 const late=gardenProgress(.72,false);assert.equal(late.unfold,1);assert.ok(late.journey>0&&late.journey<1);
 assert.deepEqual(gardenProgress(1,false),{unfold:1,journey:1});
});
test('scroll fraction is bounded at every viewport and no-scroll state',()=>{
 assert.equal(scrollFraction(20,900,600),0);
 assert.equal(scrollFraction(-150,900,600),.5);
 assert.equal(scrollFraction(-400,900,600),1);
 assert.equal(scrollFraction(0,600,600),0);
});

test('photographic keepsake gives the ring detail a separate depth and exits with the letter',async()=>{
 const {keepsakePose}=await import('../src/features/garden-letter/motion.ts');
 const closed=keepsakePose(0,0,true),open=keepsakePose(1,0,true),arrival=keepsakePose(1,1,true);
 assert.ok(open.y>closed.y && open.z>closed.z);assert.ok(open.size>closed.size);
 assert.ok(arrival.x>open.x && arrival.size<open.size);
 assert.ok(keepsakePose(0,0,false).size<closed.size);
});
