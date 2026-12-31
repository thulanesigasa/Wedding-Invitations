export type Guest={name:string;attendance:''|'yes'|'no';seats:number;diet:string};
export const wedding={names:'Isabel & Julian',date:'Saturday, 9 October 2027',time:'17:00',location:'Rosemere Hall',area:'Cape Winelands, South Africa',replyBy:'11 September 2027'} as const;
export const initialGuest:Guest={name:'',attendance:'',seats:1,diet:''};
export const clamp=(value:number)=>Math.max(0,Math.min(1,value));
export const ease=(value:number)=>{const t=clamp(value);return t*t*(3-2*t)};
export function runnerDrag(initial:number,deltaY:number){return clamp(initial-deltaY/180)}
export function runnerState(value:number){const t=clamp(value),length=.14+15.7*t;return {length,endZ:6.3-length,rollRadius:Math.sqrt(.09*.09+.36*.36*(1-t)),rotation:-Math.PI*14*t}}
export function hallCamera(value:number,narrow:boolean){const t=ease(value);return {x:0,y:(narrow?5.4:5.1)-1.4*t,z:(narrow?17.8:15.8)-8.1*t,lookX:0,lookY:2.65-.65*t,lookZ:-5.5-5*t}}
export function guestErrors(g:Guest){return {name:g.name.trim().length<2?'Enter your full name.':'',attendance:!g.attendance?'Choose whether you can attend.':'',seats:g.attendance==='yes'&&![1,2].includes(g.seats)?'Choose one or two seats.':'',diet:g.attendance==='yes'&&g.diet.length>300?'Please use no more than 300 characters.':''}}
export function composeResponse(g:Guest){return ['Isabel & Julian — 9 October 2027',g.name.trim(),g.attendance==='yes'?'Joyfully accepts':'Regretfully declines',...(g.attendance==='yes'?[g.seats+' '+(g.seats===1?'seat':'seats'),...(g.diet.trim()?['Dietary notes: '+g.diet.trim()]:[])]:[])].join('\n')}
export function calendarFile(){return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//The Grand Reception//Wedding//EN','BEGIN:VEVENT','UID:grand-reception-20271009@local.invalid','DTSTAMP:20261231T100000Z','DTSTART:20271009T150000Z','DTEND:20271009T210000Z','SUMMARY:Isabel and Julian - Wedding celebration','LOCATION:Rosemere Hall\\, Cape Winelands\\, South Africa','DESCRIPTION:Illustrative invitation. Confirm the details with your hosts.','END:VEVENT','END:VCALENDAR',''].join('\r\n')}
