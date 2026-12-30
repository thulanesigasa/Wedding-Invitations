export type Guest={name:string;attendance:''|'yes'|'no';seats:number;diet:string};
export const initialGuest:Guest={name:'',attendance:'',seats:1,diet:''};
export const wedding={names:'Iris & Rowan',date:'Saturday, 17 July 2027',time:'15:30',location:'The Winter Glasshouse',area:'Franschhoek, Western Cape',replyBy:'19 June 2027'} as const;
export const clamp=(n:number)=>Math.max(0,Math.min(1,n));
export const smooth=(n:number)=>{const x=clamp(n);return x*x*(3-2*x)};
export function wheelDrag(start:number,dx:number,span:number){return clamp(start+dx/Math.max(1,span))}
export function wheelRotation(position:number){return Math.PI*2/3*clamp(position)}
export function lanternLevel(position:number,index:number){return smooth((clamp(position)-index/9)*9)}
export function camera(progress:number,narrow:boolean){const t=smooth(progress);return {x:0,y:(narrow?3.15:3.2)+.33*t,z:(narrow?17.8:13.3)-1.7*t,lookY:2.4+.18*t}}
export function guestErrors(g:Guest){return {name:g.name.trim().length<2||g.name.length>100?'Enter a full name (2–100 characters).':'',attendance:!g.attendance?'Choose whether you can attend.':'',seats:g.attendance==='yes'&&![1,2].includes(g.seats)?'Choose one or two seats.':'',diet:g.attendance==='yes'&&g.diet.length>300?'Use no more than 300 characters.':''}}
export function composeResponse(g:Guest){return ['Iris & Rowan — 17 July 2027',g.name.trim(),g.attendance==='yes'?'Joyfully accepts':'Regretfully declines',...(g.attendance==='yes'?[g.seats+' '+(g.seats===1?'seat':'seats'),...(g.diet.trim()?['Dietary notes: '+g.diet.trim()]:[])]:[])].join('\n')}
export function calendarFile(){return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Winter Assembly//Wedding//EN','BEGIN:VEVENT','UID:winter-20270717@local.invalid','DTSTAMP:20261230T100000Z','DTSTART:20270717T133000Z','DTEND:20270717T200000Z','SUMMARY:Iris and Rowan - Wedding celebration','LOCATION:The Winter Glasshouse\\, Franschhoek\\, Western Cape','DESCRIPTION:Illustrative invitation. Confirm details with your hosts.','END:VEVENT','END:VCALENDAR',''].join('\r\n')}
