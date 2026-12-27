export const wedding={names:'Amara & Theo',date:'Saturday, 16 October 2027',venue:'Willowbank Farm, Stellenbosch, South Africa',replyBy:'25 September 2027'} as const;
export type Guest={name:string;attendance:''|'yes'|'no';guests:number;diet:string};
export const blankGuest:Guest={name:'',attendance:'',guests:1,diet:''};
export function errors(g:Guest){return {name:g.name.trim().length<2?'Enter your full name.':'',attendance:!g.attendance?'Choose whether you can attend.':'',guests:g.attendance==='yes'&&![1,2].includes(g.guests)?'Choose one or two seats.':'',diet:g.diet.length>300?'Keep dietary notes under 300 characters.':''}}
export function response(g:Guest){return ['Country Table — RSVP',g.name.trim(),g.attendance==='yes'?'Joyfully accepts':'Regretfully declines',...(g.attendance==='yes'?[g.guests+' guest'+(g.guests===1?'':'s'),...(g.diet.trim()?['Dietary notes: '+g.diet.trim()]:[])]:[])].join('\n')}
export function calendarEvent(){return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Country Table//Wedding Invitation//EN','BEGIN:VEVENT','UID:country-table-20271016@local.invalid','DTSTAMP:20261227T000000Z','DTSTART:20271016T133000Z','DTEND:20271016T210000Z','SUMMARY:Amara and Theo - Wedding celebration','LOCATION:Willowbank Farm\\, Stellenbosch\\, South Africa','DESCRIPTION:Fictional wedding invitation. Confirm venue details with your hosts.','END:VEVENT','END:VCALENDAR',''].join('\r\n')}
export function clamp(n:number){return Math.min(1,Math.max(0,n))}
export function slideAt(start:number,delta:number){return clamp(start+delta/200)}
export function settle(n:number){return n>=.5?1:0}
export function cameraAt(progress:number){const p=clamp(progress);const s=p*p*(3-2*p);return {x:8.7-5.8*s,y:5.4-2.3*s,z:12.7-14.3*s,targetY:1.2,targetZ:1.0-4.5*s}}
