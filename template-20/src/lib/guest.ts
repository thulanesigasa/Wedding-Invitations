export type Guest={name:string;attendance:''|'yes'|'no';seats:number;diet:string};
export const initialGuest:Guest={name:'',attendance:'',seats:1,diet:''};
export const wedding={names:'Maya & Julian',date:'Saturday, 23 October 2027',time:'16:00',location:'The Listening Room',area:'Woodstock, Cape Town',replyBy:'25 September 2027'} as const;
export const clamp=(n:number)=>Math.max(0,Math.min(1,n));
export const smooth=(n:number)=>{const t=clamp(n);return t*t*(3-2*t)};
export function recordDrag(start:number,dx:number,span:number){return clamp(start+dx/Math.max(1,span))}
export function recordTransform(p:number){const t=clamp(p);return {x:.22+2.18*t,z:-.08+.32*smooth(t),rotation:-.35*t,y:.05+.08*Math.sin(t*Math.PI)}}
export function studioCamera(p:number,narrow:boolean){const t=smooth(p);return narrow?{x:2.2+.45*t,y:2.8+.5*t,z:8.4-1.1*t,lookX:2.2+.4*t,lookY:2.05,lookZ:0}:{x:.2+1.8*t,y:3.4+.5*t,z:9.7-1.5*t,lookX:.5+1.7*t,lookY:2.15,lookZ:0}}
export function guestErrors(g:Guest){return {name:g.name.trim().length<2?'Enter your full name.':'',attendance:!g.attendance?'Choose whether you can attend.':'',seats:g.attendance==='yes'&&![1,2].includes(g.seats)?'Choose one or two seats.':'',diet:g.diet.length>300?'Please use no more than 300 characters.':''}}
export function composeResponse(g:Guest){return ['Maya & Julian — 23 October 2027',g.name.trim(),g.attendance==='yes'?'Joyfully accepts':'Regretfully declines',...(g.attendance==='yes'?[g.seats+' '+(g.seats===1?'seat':'seats'),...(g.diet.trim()?['Dietary notes: '+g.diet.trim()]:[])]:[])].join('\n')}
export function calendarFile(){return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Vinyl Invitation//Wedding//EN','BEGIN:VEVENT','UID:vinyl-20271023@local.invalid','DTSTAMP:20261230T100000Z','DTSTART:20271023T140000Z','DTEND:20271023T210000Z','SUMMARY:Maya and Julian - Wedding celebration','LOCATION:The Listening Room\\, Woodstock\\, Cape Town','DESCRIPTION:Illustrative invitation. Confirm details with your hosts.','END:VEVENT','END:VCALENDAR',''].join('\r\n')}
