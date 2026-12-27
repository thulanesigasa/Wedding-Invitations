export const wedding={couple:'Amara & Luca',date:'Saturday, 6 November 2027',venue:'The Coral Grove, Ballito, KwaZulu-Natal'};
export type Guest={name:string;attendance:'yes'|'no'|'';guests:number;diet:string};
export const blankGuest:Guest={name:'',attendance:'',guests:1,diet:''};
export function errors(g:Guest){return {name:g.name.trim().length<2?'Enter your name.':'',attendance:g.attendance?'':'Choose your response.',guests:g.attendance==='yes'&&(!Number.isInteger(g.guests)||g.guests<1||g.guests>2)?'Choose one or two guests.':''};}
export function response(g:Guest){return [`Wedding RSVP for ${wedding.couple}`,`Name: ${g.name.trim()}`,g.attendance==='yes'?`Attending: ${g.guests} guest(s)`:'Unable to attend',...(g.attendance==='yes'&&g.diet.trim()?[`Dietary preferences: ${g.diet.trim()}`]:[])].join('\n')}
export function calendarEvent(){return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Tropical Union//Wedding//EN','BEGIN:VEVENT','UID:tropical-union-20271106@local.invalid','DTSTAMP:20261227T040000Z','DTSTART:20271106T130000Z','DTEND:20271106T210000Z','SUMMARY:Amara and Luca’s wedding','LOCATION:The Coral Grove\\, Ballito\\, KwaZulu-Natal','END:VEVENT','END:VCALENDAR',''].join('\r\n')}
export function clamp(v:number,min=0,max=1){return Math.min(max,Math.max(min,v))}
export function bloomAt(start:number,deltaY:number){return clamp(start-deltaY/160)}
