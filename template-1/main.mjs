import {attachRsvp} from '../shared/rsvp.mjs';
attachRsvp(document.querySelector('[data-rsvp]'));
const calendar=document.querySelector('[data-calendar]');
calendar.addEventListener('click',event=>{
 event.preventDefault();
 const contents=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Wedding Invitations//Garden Letter//EN','BEGIN:VEVENT','UID:garden-letter-20271016@wedding-invitations.invalid','DTSTAMP:20261224T000000Z','DTSTART:20271016T123000Z','DTEND:20271016T210000Z','SUMMARY:Amara and Daniel wedding','LOCATION:The Olive Garden Estate - Cape Town','END:VEVENT','END:VCALENDAR',''].join('\r\n');
 const url=URL.createObjectURL(new Blob([contents],{type:'text/calendar;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='amara-and-daniel.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
});
