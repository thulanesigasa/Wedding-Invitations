export type Guest = { name:string; attendance:''|'yes'|'no'; guests:number; diet:string };
export const wedding = {names:'Camille & Julien',date:'Saturday, 9 October 2027',venue:'Maison de la Rive, Paris, France',replyBy:'18 September 2027'} as const;
export const blankGuest:Guest={name:'',attendance:'',guests:1,diet:''};
export const clamp=(p:number)=>Math.max(0,Math.min(1,p));
export const smooth=(p:number)=>{const t=clamp(p);return t*t*(3-2*t)};
export function boatAt(progress:number){const p=smooth(progress);return {x:2.8-5.6*p,z:5.5-7.4*p,y:.27,angle:Math.atan2(-5.6,-7.4)}}
export const dragAt=(initial:number,dx:number)=>clamp(initial-dx/190);
export function cameraAt(progress:number,narrow:boolean){const p=smooth(progress);return {x:(narrow?4.5:5.8)-2.5*p,y:(narrow?6.3:6.8)+1.9*p,z:(narrow?24.5:22.5)-12.3*p,lookX:(narrow?0:-3.8)+3.6*p,lookY:2.6+.2*p,lookZ:-6.1-9.1*p}}
export function errors(g:Guest){return {name:g.name.trim().length<2?'Enter your full name.':'',attendance:!g.attendance?'Choose whether you will attend.':'',guests:g.attendance==='yes'&&![1,2].includes(g.guests)?'Choose one or two seats.':'',diet:g.diet.length>300?'Use fewer than 300 characters.':''}}
export function response(g:Guest){return ['A Night in Paris — RSVP',g.name.trim(),g.attendance==='yes'?'Joyfully accepts':'Regretfully declines',...(g.attendance==='yes'?[g.guests+' guest'+(g.guests===1?'':'s'),...(g.diet.trim()?['Dietary notes: '+g.diet.trim()]:[])]:[])].join('\n')}
export function calendarEvent(){return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//A Night in Paris//Wedding//EN','BEGIN:VEVENT','UID:paris-20271009@local.invalid','DTSTAMP:20261230T000000Z','DTSTART:20271009T150000Z','DTEND:20271009T220000Z','SUMMARY:Camille and Julien - Wedding celebration','LOCATION:Maison de la Rive\\, Paris\\, France','DESCRIPTION:Illustrative wedding invitation. Confirm details with your hosts.','END:VEVENT','END:VCALENDAR',''].join('\r\n')}
