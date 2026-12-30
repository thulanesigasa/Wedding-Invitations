export type Guest={name:string;attendance:''|'yes'|'no';seats:number;diet:string};
export const wedding={names:'Sofia & Matteo',date:'Saturday, 18 September 2027',time:'16:30',location:'Casa di Levante',area:'Amalfi Coast, Italy',replyBy:'21 August 2027'} as const;
export const initialGuest:Guest={name:'',attendance:'',seats:1,diet:''};
export const clamp=(value:number)=>Math.max(0,Math.min(1,value));
export const ease=(value:number)=>{const t=clamp(value);return t*t*(3-2*t)};
export function shutterAngle(value:number,index:number){const p=ease(clamp(value));return .25+(1.28*p)+.07*Math.sin(p*Math.PI)*Math.sin(index*.7)}
export function shutterDrag(initial:number,deltaX:number){return clamp(initial-deltaX/190)}
export function terraceCamera(value:number,narrow:boolean){const t=ease(value);return {x:.45+(narrow?3.8:5.0)*t,y:3.5+1.6*t,z:(narrow?13:11.4)-5.6*t,lookX:-.4-2.0*t,lookY:2.3-.3*t,lookZ:-1.8-9*t}}
export function guestErrors(g:Guest){return {name:g.name.trim().length<2?'Enter your full name.':'',attendance:!g.attendance?'Choose whether you can attend.':'',seats:g.attendance==='yes'&&![1,2].includes(g.seats)?'Choose one or two seats.':'',diet:g.diet.length>300?'Please use no more than 300 characters.':''}}
export function composeResponse(g:Guest){return ['Sofia & Matteo — 18 September 2027',g.name.trim(),g.attendance==='yes'?'Joyfully accepts':'Regretfully declines',...(g.attendance==='yes'?[g.seats+' '+(g.seats===1?'seat':'seats'),...(g.diet.trim()?['Dietary notes: '+g.diet.trim()]:[])]:[])].join('\n')}
export function calendarFile(){return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Mediterranean Terrace//Wedding//EN','BEGIN:VEVENT','UID:terrace-20270918@local.invalid','DTSTAMP:20261230T040000Z','DTSTART:20270918T143000Z','DTEND:20270918T213000Z','SUMMARY:Sofia and Matteo - Wedding celebration','LOCATION:Casa di Levante\\, Amalfi Coast\\, Italy','DESCRIPTION:Illustrative wedding invitation. Confirm details with your hosts.','END:VEVENT','END:VCALENDAR',''].join('\r\n')}
