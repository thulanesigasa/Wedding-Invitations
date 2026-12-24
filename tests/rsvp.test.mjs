import test from 'node:test';
import assert from 'node:assert/strict';
import {formatRsvp} from '../shared/rsvp.mjs';
test('attendance accepted with two guests',()=>assert.equal(formatRsvp({name:' Amara Smith ',attendance:'accept',guests:'2',dietary:'Vegetarian'}),'Wedding RSVP\nName: Amara Smith\nAttendance: Joyfully accepts\nGuests: 2\nDietary requirements: Vegetarian'));
test('declining omits guest and dietary details',()=>assert.equal(formatRsvp({name:'Guest',attendance:'decline',guests:'2',dietary:'Private'}),'Wedding RSVP\nName: Guest\nAttendance: Regretfully declines'));
test('reject invalid name, attendance and guest count',()=>{
 assert.throws(()=>formatRsvp({name:'',attendance:'accept',guests:'1'}));
 assert.throws(()=>formatRsvp({name:'Guest',attendance:'maybe',guests:'1'}));
 assert.throws(()=>formatRsvp({name:'Guest',attendance:'accept',guests:'3'}));
});
