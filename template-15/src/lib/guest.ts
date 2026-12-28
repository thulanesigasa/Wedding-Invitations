export type Guest={name:string;attendance:''|'yes'|'no';guests:number;diet:string};
export const wedding={names:'Elena & Samuel',date:'Saturday, 18 September 2027',venue:'The Ivory House, Pretoria, South Africa',replyBy:'28 August 2027'} as const;
export const blankGuest:Guest={name:'',attendance:'',guests:1,diet:''};
export function errors(g:Guest){return {name:g.name.trim().length<2?'Enter your full name.':'',attendance:!g.attendance?'Choose whether you will attend.':'',guests:g.attendance==='yes'&&![1,2].includes(g.guests)?'Choose one or two seats.':'',diet:g.diet.length>300?'Use fewer than 300 characters.':''}}
export function response(g:Guest){return ['Modern Monogram — RSVP',g.name.trim(),g.attendance==='yes'?'Joyfully accepts':'Regretfully declines',...(g.attendance==='yes'?[g.guests+' guest'+(g.guests===1?'':'s'),...(g.diet.trim()?['Dietary notes: '+g.diet.trim()]:[])]:[])].join('\n')}
export function calendarEvent(){return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Modern Monogram//Wedding//EN','BEGIN:VEVENT','UID:monogram-20270918@local.invalid','DTSTAMP:20261228T000000Z','DTSTART:20270918T133000Z','DTEND:20270918T210000Z','SUMMARY:Elena and Samuel - Wedding celebration','LOCATION:The Ivory House\\, Pretoria\\, South Africa','DESCRIPTION:Fictional invitation. Confirm details with your hosts.','END:VEVENT','END:VCALENDAR',''].join('\r\n')}
export const clamp=(n:number)=>Math.min(1,Math.max(0,n));
export const pressAt=(start:number,dy:number)=>clamp(start+dy/120);
export const eased=(v:number)=>{const t=clamp(v);return t*t*(3-2*t)};
export function cameraAt(progress:number,narrow:boolean){const t=eased(progress);return {x: (narrow?5.3:8.7)-4.5*t,y:6.1+3.5*t,z:(narrow?14.8:11.8)-1.4*t,lookX:narrow?0:-2.15+1.6*t,lookY:.6,lookZ:0.1+.8*t}}
