import test from 'node:test';
import assert from 'node:assert/strict';
import {makeCalendar} from '../src/lib/calendar.ts';
import {event,timeline,wedding,moments} from '../src/features/golden-hour/content.ts';
test('calendar begins on the correct Saturday and matches the arrival schedule',()=>{
 assert.equal(new Date('2027-09-18T00:00:00Z').getUTCDay(),6);
 assert.equal(timeline[0].time,wedding.arrival);
 const calendar=makeCalendar(event);
 assert.match(calendar,/DTSTART:20270918T133000Z/);
 assert.match(calendar,/DTEND:20270918T210000Z/);
 assert.match(calendar,/LOCATION:Aster Ridge Estate\\, Stellenbosch\\, Western Cape/);
 assert.ok(timeline.every((item,index)=>index===0||item.time>timeline[index-1].time));
 assert.equal(moments.daylight.time,timeline[1].time);
 assert.equal(moments.evening.time,timeline[3].time);
});
test('calendar escapes text, rejects invalid ranges and uses CRLF',()=>{
 assert.throws(()=>makeCalendar({...event,endUtc:event.startUtc}),/Invalid/);
 assert.match(makeCalendar({...event,summary:'Love; joy, us\nforever'}),/Love\\; joy\\, us\\nforever/);
 assert.ok(makeCalendar(event).endsWith('\r\n'));
});
