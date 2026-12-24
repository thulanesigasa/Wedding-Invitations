import test from 'node:test';
import assert from 'node:assert/strict';
import {makeCalendar} from '../src/lib/calendar.ts';
import {event,timeline,wedding} from '../src/features/city-ceremony/content.ts';
test('calendar invitation matches venue and itinerary start',()=>{
 assert.equal(new Date('2027-10-16T00:00:00Z').getUTCDay(),6);
 assert.equal(timeline[0].time,wedding.arrival);
 const calendar=makeCalendar(event);
 assert.match(calendar,/DTSTART:20271016T140000Z/);
 assert.match(calendar,/LOCATION:Foundry Hall\\, Braamfontein\\, Johannesburg/);
 assert.ok(timeline.every((item,index)=>index===0||item.time>timeline[index-1].time));
});
test('calendar escapes user-visible punctuation and invalid date ranges',()=>{
 assert.throws(()=>makeCalendar({...event,endUtc:event.startUtc}),/Invalid/);
 assert.match(makeCalendar({...event,summary:'Love; joy, us\nforever'}),/Love\\; joy\\, us\\nforever/);
});
