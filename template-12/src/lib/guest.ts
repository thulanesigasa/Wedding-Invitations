export const wedding={couple:'Nandi & Julian',date:'Saturday, 27 November 2027',venue:'The Marlowe Rooms, Cape Town'};
export type Guest={name:string;attendance:'yes'|'no'|'';guests:number;diet:string};
export const blankGuest:Guest={name:'',attendance:'',guests:1,diet:''};
export function errors(g:Guest){return {name:g.name.trim().length<2?'Enter your name.':'',attendance:g.attendance?'':'Choose your response.',guests:g.attendance==='yes'&&(!Number.isInteger(g.guests)||g.guests<1||g.guests>2)?'Choose one or two guests.':''}}
export function response(g:Guest){return [`Wedding RSVP for ${wedding.couple}`,`Name: ${g.name.trim()}`,g.attendance==='yes'?`Attending: ${g.guests} guest(s)`:'Unable to attend',...(g.attendance==='yes'&&g.diet.trim()?[`Dietary preferences: ${g.diet.trim()}`]:[])].join('\n')}
export function calendarEvent(){return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Art Deco Soiree//Wedding//EN','BEGIN:VEVENT','UID:art-deco-soiree-20271127@local.invalid','DTSTAMP:20261227T100000Z','DTSTART:20271127T150000Z','DTEND:20271127T215900Z','SUMMARY:Nandi and Julian’s wedding','LOCATION:The Marlowe Rooms\\, Cape Town','END:VEVENT','END:VCALENDAR',''].join('\r\n')}
export const clamp=(n:number,min=0,max=1)=>Math.max(min,Math.min(max,n));
export const smooth=(n:number)=>{const t=clamp(n);return t*t*(3-2*t)};
export const doorAt=(start:number,dx:number)=>clamp(start+dx/160);
export const journeyDoor=(user:number,progress:number)=>Math.max(clamp(user),smooth((progress-.12)/.24));
export function cameraPath(progress:number,mobile:boolean){
 const p=clamp(progress);const movement=smooth(p);
 const z=14-27*movement;
 const x=(mobile?0:-2.1)*(1-smooth(p*2))+1.2*smooth((p-.55)/.45);
 return {x,y:2.65+.45*Math.sin(p*Math.PI),z,lookX:mobile?0:-2.9*(1-smooth(p*2))+.6*smooth((p-.55)/.45),lookY:2.75,lookZ:z-9.5};
}
