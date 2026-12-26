export const itinerary=[
 {time:'14:00',name:'Arrival',detail:'Meet us at the chapel garden for a welcome drink.'},
 {time:'14:30',name:'Our vows',detail:'Take a seat inside the little chapel.'},
 {time:'15:15',name:'Photographs',detail:'A moment together in the garden.'},
 {time:'17:00',name:'Dinner',detail:'A family-style supper and dancing in the hall.'},
] as const;
export type Reply={name:string;attendance:string;guests:number;diet:string};
export function errors(v:Reply){const e:Partial<Record<keyof Reply,string>>={};if(!v.name.trim()||v.name.length>100)e.name='Enter your name.';if(!['attending','declining'].includes(v.attendance))e.attendance='Choose whether you can join us.';if(v.attendance==='attending'){if(!Number.isInteger(v.guests)||v.guests<1||v.guests>4)e.guests='Choose 1 to 4 guests.';if(v.diet.length>300)e.diet='Use 300 characters or fewer.'}return e}
export function replyText(v:Reply){return [v.name.trim(),v.attendance==='attending'?'Joyfully attending':'Regretfully declining',...(v.attendance==='attending'?['Guests: '+v.guests,'Dietary requirements: '+(v.diet.trim()||'None')]:[])].join('\n')}
export function calendar(){return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Little White Chapel//Wedding Invitation//EN','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:little-white-chapel-20270515@example.invalid','DTSTAMP:20261226T160000Z','DTSTART:20270515T120000Z','DTEND:20270515T190000Z','SUMMARY:Elise and Noah - Wedding','LOCATION:Little White Chapel (illustrative venue)\\, Franschhoek','DESCRIPTION:Arrival 14:00 SAST. Vows at 14:30.','END:VEVENT','END:VCALENDAR',''].join('\r\n')}
export const clamp=(n:number)=>Math.max(0,Math.min(1,n));
export const bellPull=(dy:number)=>clamp(dy/76);
export const ringsOnRelease=(amount:number)=>amount>=.3;
