import test from 'node:test';
import assert from 'node:assert/strict';
import {makeCalendar} from '../src/lib/calendar.ts';
test('calendar date and text escaping are deterministic',()=>{
 const result=makeCalendar({uid:'test',startUtc:'20271016T123000Z',endUtc:'20271016T210000Z',summary:'Wedding, October',location:'Estate; Cape Town'});
 assert.match(result,/SUMMARY:Wedding\\, October/);
 assert.match(result,/LOCATION:Estate\\; Cape Town/);assert.match(result,/DTSTART:20271016T123000Z/);
});
test('invalid event timing is rejected',()=>assert.throws(()=>makeCalendar({uid:'test',startUtc:'oops',endUtc:'20271016T210000Z',summary:'test',location:'test'})));
