export type Guest={name:string;attendance:''|'yes'|'no';guests:number;diet:string};
export const wedding={names:'Amara & Julian',date:'Saturday, 2 October 2027',venue:'The Willow Conservatory, Stellenbosch, South Africa',replyBy:'11 September 2027'} as const;
export const blankGuest:Guest={name:'',attendance:'',guests:1,diet:''};
export const clamp=(n:number)=>Math.max(0,Math.min(1,n));
export const smooth=(v:number)=>{const x=clamp(v);return x*x*(3-2*x)};
export const waterAt=(initial:number,dy:number)=>clamp(initial+dy/110);
export function growthAt(water:number,index:number){return smooth((water-index*.065)/.35)}
export function cameraAt(progress:number,narrow:boolean){const t=smooth(progress);return {x:(narrow?3.3:5.0)*(1-t),y:(narrow?3.5:2.1)+2.2*t,z:13.5-5.0*t,lookX:narrow?3.2*(1-t): -2.6*(1-t),lookY:narrow?1:1.5,lookZ:-1.9-2.3*t}}
export function errors(g:Guest){return {name:g.name.trim().length<2?'Enter your full name.':'',attendance:!g.attendance?'Choose whether you will attend.':'',guests:g.attendance==='yes'&&![1,2].includes(g.guests)?'Choose one or two seats.':'',diet:g.diet.length>300?'Use fewer than 300 characters.':''}}
export function response(g:Guest){return ['Spring in Bloom — RSVP',g.name.trim(),g.attendance==='yes'?'Joyfully accepts':'Regretfully declines',...(g.attendance==='yes'?[g.guests+' guest'+(g.guests===1?'':'s'),...(g.diet.trim()?['Dietary notes: '+g.diet.trim()]:[])]:[])].join('\n')}
export function calendarEvent(){return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Spring in Bloom//Wedding//EN','BEGIN:VEVENT','UID:spring-20271002@local.invalid','DTSTAMP:20261228T000000Z','DTSTART:20271002T130000Z','DTEND:20271002T210000Z','SUMMARY:Amara and Julian - Wedding celebration','LOCATION:The Willow Conservatory\\, Stellenbosch\\, South Africa','DESCRIPTION:Illustrative wedding invitation. Confirm details with your hosts.','END:VEVENT','END:VCALENDAR',''].join('\r\n')}
