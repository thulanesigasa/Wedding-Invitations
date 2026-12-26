export type CelebrationDate={uid:string; startUtc:string;endUtc:string;summary:string;location:string};
function icalText(value:string){return value.replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');}
export function makeCalendar(event:CelebrationDate){
 if(!/^\d{8}T\d{6}Z$/.test(event.startUtc)||!/^\d{8}T\d{6}Z$/.test(event.endUtc)||event.endUtc<=event.startUtc)throw Error('Invalid celebration dates');
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Wedding Invitations//Celebration//EN','BEGIN:VEVENT','UID:'+icalText(event.uid),'DTSTAMP:20261224T000000Z','DTSTART:'+event.startUtc,'DTEND:'+event.endUtc,'SUMMARY:'+icalText(event.summary),'LOCATION:'+icalText(event.location),'END:VEVENT','END:VCALENDAR',''].join('\r\n');
}

