import test from 'node:test';
import assert from 'node:assert/strict';
import {makeCalendar} from '../src/lib/calendar.ts';
import {event,timeline,wedding} from '../src/features/desert-promise/content.ts';

test('calendar begins on actual Saturday and matches the arrival schedule',()=>{
 assert.equal(new Date('2027-09-11T00:00:00Z').getUTCDay(),6);
 assert.equal(timeline[0].time,wedding.arrival);
 const file=makeCalendar(event);
 assert.match(file,/DTSTART:20270911T130000Z/);
 assert.match(file,/DTEND:20270911T210000Z/);
 assert.match(file,/LOCATION:The Acacia House\\, Namib Desert\\, Namibia/);
 assert.ok(timeline.every((item,index)=>index===0||item.time>timeline[index-1].time));
});
test('calendar escapes text, rejects invalid ranges and uses CRLF',()=>{
 assert.throws(()=>makeCalendar({...event,endUtc:event.startUtc}),/Invalid/);
 assert.match(makeCalendar({...event,summary:'Love; joy, us\nforever'}),/Love\\; joy\\, us\\nforever/);
 assert.ok(makeCalendar(event).endsWith('\r\n'));
});
