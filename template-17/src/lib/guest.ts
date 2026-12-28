export type Guest={name:string;attendance:''|'yes'|'no';guests:number;diet:string};
export const wedding={names:'Clara & Miles',date:'Saturday, 16 October 2027',venue:'The Heritage Reading Hall, Cape Town, South Africa',replyBy:'25 September 2027'} as const;
export const blankGuest:Guest={name:'',attendance:'',guests:1,diet:''};
export const clamp=(x:number)=>Math.max(0,Math.min(1,x));
export const ease=(v:number)=>{const t=clamp(v);return t*t*(3-2*t)};
export const turnAt=(initial:number,dx:number)=>clamp(initial-dx/130);
// Integrate the continuously varying direction of a page across its width.
export function pagePoint(progress:number,u:number,width=3.15){const p=clamp(progress),e=ease(p),n=24,step=clamp(u)/n;let x=0,y=0;for(let j=0;j<n;j++){const s=(j+.5)*step,a=Math.PI*e+Math.sin(Math.PI*e)*.72*(2*s-1);x+=Math.cos(a)*step*width;y+=Math.sin(a)*step*width;}return {x,y:Math.max(0,y)}}
export function cameraAt(progress:number,narrow:boolean){const t=ease(progress);return {x:(narrow?2.4:6.8)-3*t,y:(narrow?8.5:8.1)+1.8*t,z:(narrow?14.0:11.0)-3.1*t,lookX:(narrow?0:-2.4)+1.2*t,lookY:narrow?2.8:1.05,lookZ:-.2-1.6*t}}
export function errors(g:Guest){return {name:g.name.trim().length<2?'Enter your full name.':'',attendance:!g.attendance?'Choose whether you will attend.':'',guests:g.attendance==='yes'&&![1,2].includes(g.guests)?'Choose one or two seats.':'',diet:g.diet.length>300?'Use fewer than 300 characters.':''}}
export function response(g:Guest){return ['The Wedding Gazette — RSVP',g.name.trim(),g.attendance==='yes'?'Joyfully accepts':'Regretfully declines',...(g.attendance==='yes'?[g.guests+' guest'+(g.guests===1?'':'s'),...(g.diet.trim()?['Dietary notes: '+g.diet.trim()]:[])]:[])].join('\n')}
export function calendarEvent(){return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//The Wedding Gazette//Wedding//EN','BEGIN:VEVENT','UID:gazette-20271016@local.invalid','DTSTAMP:20261229T000000Z','DTSTART:20271016T123000Z','DTEND:20271016T210000Z','SUMMARY:Clara and Miles - Wedding celebration','LOCATION:The Heritage Reading Hall\\, Cape Town\\, South Africa','DESCRIPTION:Illustrative wedding invitation. Confirm details with your hosts.','END:VEVENT','END:VCALENDAR',''].join('\r\n')}
