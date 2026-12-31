export type Guest={name:string;attendance:''|'yes'|'no';seats:number;diet:string};
export const wedding={names:'Maya & Theo',date:'Saturday, 20 November 2027',time:'15:30',location:'Paloma Courtyard',area:'Cape Town, South Africa',replyBy:'23 October 2027'} as const;
export const initialGuest:Guest={name:'',attendance:'',seats:1,diet:''};
export const clamp=(value:number)=>Math.max(0,Math.min(1,value));
export const ease=(value:number)=>{const t=clamp(value);return t*t*(3-2*t)};
export function colourDrag(initial:number,deltaX:number){return clamp(initial+deltaX/200)}
// A mechanical iris: brass petals spread from overlapping closed panes into a flower.
export function irisState(value:number,index:number){const t=clamp(value),angle=index*Math.PI/6;return {angle:angle+.34*(1-t)*Math.sin(angle*2),radius:.55+1.04*t,rotation:angle-Math.PI/2+(.34*(1-t)*Math.sin(angle*2)),pitch:(1-t)*.66};}
export function pavilionCamera(value:number,narrow:boolean){const t=ease(value);return {x:2.15*t,y:(narrow?4.8:4.6)+.75*t,z:(narrow?13.8:12)-3.3*t,lookX:0,lookY:3.35-.45*t,lookZ:-.5};}
export function guestErrors(g:Guest){return {name:g.name.trim().length<2?'Enter your full name.':'',attendance:!g.attendance?'Choose whether you can attend.':'',seats:g.attendance==='yes'&&![1,2].includes(g.seats)?'Choose one or two seats.':'',diet:g.attendance==='yes'&&g.diet.length>300?'Please use no more than 300 characters.':''}}
export function composeResponse(g:Guest){return ['Maya & Theo — 20 November 2027',g.name.trim(),g.attendance==='yes'?'Joyfully accepts':'Regretfully declines',...(g.attendance==='yes'?[g.seats+' '+(g.seats===1?'seat':'seats'),...(g.diet.trim()?['Dietary notes: '+g.diet.trim()]:[])]:[])].join('\n')}
export function calendarFile(){return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//A Celebration of Colour//Wedding//EN','BEGIN:VEVENT','UID:celebration-colour-20271120@local.invalid','DTSTAMP:20261231T160000Z','DTSTART:20271120T133000Z','DTEND:20271120T200000Z','SUMMARY:Maya and Theo - Wedding celebration','LOCATION:Paloma Courtyard\\, Cape Town\\, South Africa','DESCRIPTION:Illustrative invitation. Confirm the details with your hosts.','END:VEVENT','END:VCALENDAR',''].join('\r\n')}
