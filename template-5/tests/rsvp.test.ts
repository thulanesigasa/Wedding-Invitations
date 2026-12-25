import test from 'node:test';
import assert from 'node:assert/strict';
import {prepareRsvp} from '../src/lib/rsvp.ts';

test('acceptance includes invited guests and requirements',()=>{
 assert.equal(prepareRsvp({name:'  Jane   Doe ',attendance:'accept',guests:'2',dietary:'  Vegan  '}),'Elena & James — Wedding RSVP\nName: Jane Doe\nAttendance: Joyfully accepts\nGuests: 2\nRequirements: Vegan');
});
test('decline excludes guest count or stale notes',()=>{
 assert.equal(prepareRsvp({name:'Jane',attendance:'decline',guests:'2',dietary:'private'}),'Elena & James — Wedding RSVP\nName: Jane\nAttendance: Regretfully declines');
});
test('reject empty name and unsupported attendance',()=>{
 assert.throws(()=>prepareRsvp({name:'  ',attendance:'accept'}),/name/);
 assert.throws(()=>prepareRsvp({name:'Jane',attendance:'maybe'}),/attend/);
});
test('reject invalid guest count',()=>{
 for(const guests of ['0','3','1.2','abc',undefined]) assert.throws(()=>prepareRsvp({name:'Jane',attendance:'accept',guests}),/guests/);
});
test('limits user input and normalizes line breaks',()=>{
 const result=prepareRsvp({name:'A'.repeat(110),attendance:'accept',guests:1,dietary:'first\nline '+ 'x'.repeat(300)});
 assert.match(result,/Name: A{100}\n/);assert.ok(result.endsWith('x'.repeat(239)));
});
