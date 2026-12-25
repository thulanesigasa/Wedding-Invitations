import test from 'node:test';
import assert from 'node:assert/strict';
import {makeCalendar} from '../src/lib/calendar.ts';
import {event,timeline,wedding} from '../src/features/classic-affair/content.ts';

test('calendar begins on actual Saturday and matches the arrival schedule',()=>{
 assert.equal(new Date('2027-10-23T00:00:00Z').getUTCDay(),6);
 assert.equal(timeline[0].time,wedding.arrival);
 const file=makeCalendar(event);
 assert.match(file,/DTSTART:20271023T130000Z/);
 assert.match(file,/DTEND:20271023T210000Z/);
 assert.match(file,/LOCATION:The Merewood House\\, Franschhoek\\, Western Cape/);
 assert.ok(timeline.every((item,index)=>index===0||item.time>timeline[index-1].time));
});
test('calendar escapes text, rejects invalid ranges and uses CRLF',()=>{
 assert.throws(()=>makeCalendar({...event,endUtc:event.startUtc}),/Invalid/);
 assert.match(makeCalendar({...event,summary:'Love; joy, us\nforever'}),/Love\\; joy\\, us\\nforever/);
 assert.ok(makeCalendar(event).endsWith('\r\n'));
});
