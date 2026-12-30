export type Guest={name:string;attendance:''|'yes'|'no';seats:number;diet:string};
export const initialGuest:Guest={name:'',attendance:'',seats:1,diet:''};
export const wedding={names:'Amara & Elias',date:'Saturday, 24 April 2027',time:'15:00',location:'The Cedar Courtyard',area:'Stellenbosch, Western Cape',replyBy:'27 March 2027'} as const;
export const ROWS=32,COLS=40;
export const clamp=(n:number)=>Number.isFinite(n)?Math.max(0,Math.min(1,n)):0;
export const smooth=(n:number)=>{const x=clamp(n);return x*x*(3-2*x)};
export const weaveDrag=(start:number,dx:number,span:number)=>clamp(start+dx/Math.max(1,span));
export const rowLevel=(position:number,row:number)=>clamp(clamp(position)*ROWS-row);
export const shuttleX=(position:number)=>-1.54+3.08*clamp(position);
export function pattern(row:number,col:number){const a=Math.abs(col-(COLS-1)/2),b=Math.abs(row-(ROWS-1)/2),d=a*.85+b*1.06;if(row<3||row>=ROWS-3||col<2||col>=COLS-2)return row%2===0||col%2===0?0:2;if(d>13&&d<15.5||d>8&&d<10.5||d<3.3)return 1;if((row===7||row===24)&&(col%4<2))return 2;return 0}
export function camera(progress:number){const t=smooth(progress);return{x:1.4-.9*t,y:3.1+.24*t,z:9.2-1.1*t,lookY:2.32+.14*t}}
export function guestErrors(g:Guest){return{name:g.name.trim().length<2||g.name.length>100?'Enter a full name (2–100 characters).':'',attendance:!g.attendance?'Choose whether you can attend.':'',seats:g.attendance==='yes'&&![1,2].includes(g.seats)?'Choose one or two seats.':'',diet:g.attendance==='yes'&&g.diet.length>300?'Use no more than 300 characters.':''}}
export function composeResponse(g:Guest){return['Amara & Elias — 24 April 2027',g.name.trim(),g.attendance==='yes'?'Joyfully accepts':'Regretfully declines',...(g.attendance==='yes'?[g.seats+' '+(g.seats===1?'seat':'seats'),...(g.diet.trim()?['Dietary notes: '+g.diet.trim()]:[])]:[])].join('\n')}
export function calendarFile(){return['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Heritage and Home//Wedding//EN','BEGIN:VEVENT','UID:heritage-20270424@local.invalid','DTSTAMP:20261230T220000Z','DTSTART:20270424T130000Z','DTEND:20270424T210000Z','SUMMARY:Amara and Elias - Wedding celebration','LOCATION:The Cedar Courtyard\\, Stellenbosch\\, Western Cape','DESCRIPTION:Illustrative invitation. Confirm details with your hosts.','END:VEVENT','END:VCALENDAR',''].join('\r\n')}
