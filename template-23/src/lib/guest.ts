export type Guest={name:string;attendance:''|'yes'|'no';seats:number;diet:string};
export const wedding={names:'Amara & Elias',date:'Saturday, 25 September 2027',time:'15:30',location:'Stillwater Lodge',area:'Lake District, England',replyBy:'28 August 2027'} as const;
export const initialGuest:Guest={name:'',attendance:'',seats:1,diet:''};
export const clamp=(n:number)=>Math.max(0,Math.min(1,n));
export const ease=(n:number)=>{const t=clamp(n);return t*t*(3-2*t)};
export const letterDrag=(start:number,deltaX:number)=>clamp(start+deltaX/180);
export const letterMotion=(n:number)=>{const t=ease(n),lid=ease(clamp(t*2.5)),pull=ease(clamp((t-.15)/.85));return {lid:-1.36*lid,height:.14+1.56*pull,tilt:-.12*pull}};
export const lakeCamera=(n:number,narrow:boolean)=>{const t=ease(n);return {x:5.6+3.4*t,y:3.9+1.5*t,z:(narrow?15:13)-5.2*t,lookX:narrow?3.5:-1.4+2*t,lookY:1.45-.35*t,lookZ:narrow?0:-3.8-6*t}};
export function guestErrors(g:Guest){return {name:g.name.trim().length<2?'Enter your full name.':'',attendance:!g.attendance?'Choose whether you can attend.':'',seats:g.attendance==='yes'&&![1,2].includes(g.seats)?'Choose one or two seats.':'',diet:g.diet.length>300?'Please use no more than 300 characters.':''}}
export function composeResponse(g:Guest){return ['Amara & Elias — 25 September 2027',g.name.trim(),g.attendance==='yes'?'Joyfully accepts':'Regretfully declines',...(g.attendance==='yes'?[g.seats+' '+(g.seats===1?'seat':'seats'),...(g.diet.trim()?['Dietary notes: '+g.diet.trim()]:[])]:[])].join('\n')}
export function calendarFile(){return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Lakeside Letters//Wedding//EN','BEGIN:VEVENT','UID:lakeside-20270925@local.invalid','DTSTAMP:20261231T040000Z','DTSTART:20270925T143000Z','DTEND:20270925T210000Z','SUMMARY:Amara and Elias - Wedding celebration','LOCATION:Stillwater Lodge\\, Lake District\\, England','DESCRIPTION:Illustrative wedding invitation. Confirm details with your hosts.','END:VEVENT','END:VCALENDAR',''].join('\r\n')}
