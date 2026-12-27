export type Guest={name:string;attendance:''|'yes'|'no';guests:number;diet:string};
export const wedding={names:'Lerato & Daniel',date:'Saturday, 13 November 2027',venue:'Thaba Vista, Magaliesberg, South Africa',replyBy:'23 October 2027'} as const;
export const blankGuest:Guest={name:'',attendance:'',guests:1,diet:''};
export function errors(g:Guest){return {name:g.name.trim().length<2?'Enter your full name.':'',attendance:!g.attendance?'Choose whether you will attend.':'',guests:g.attendance==='yes'&&![1,2].includes(g.guests)?'Choose one or two seats.':'',diet:g.diet.length>300?'Use fewer than 300 characters.':''}}
export function response(g:Guest){return ['Sundown on the Veld — RSVP',g.name.trim(),g.attendance==='yes'?'Joyfully accepts':'Regretfully declines',...(g.attendance==='yes'?[g.guests+' guest'+(g.guests===1?'':'s'),...(g.diet.trim()?['Dietary notes: '+g.diet.trim()]:[])]:[])].join('\n')}
export function calendarEvent(){return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Sundown on the Veld//Wedding//EN','BEGIN:VEVENT','UID:veld-20271113@local.invalid','DTSTAMP:20261227T000000Z','DTSTART:20271113T140000Z','DTEND:20271113T210000Z','SUMMARY:Lerato and Daniel - Wedding celebration','LOCATION:Thaba Vista\\, Magaliesberg\\, South Africa','DESCRIPTION:Fictional invitation. Confirm details with your hosts.','END:VEVENT','END:VCALENDAR',''].join('\r\n')}
export function clamp(v:number){return Math.max(0,Math.min(1,v))}
export function lightAt(start:number,dy:number){return clamp(start-dy/126)}
export function stepLight(n:number,step:number){return clamp(Math.round((n+step)*10)/10)}
export function cameraAt(value:number){const t=clamp(value),s=t*t*(3-2*t);return {x:3.2-5*s,y:3.8-1.65*s,z:17-19.1*s,lookY:1.7,lookZ:-12-1*s}}
