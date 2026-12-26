export const itinerary=[
 {time:'16:00',name:'The doors open',detail:'Champagne and a warm welcome in the foyer.'},
 {time:'17:00',name:'The ceremony',detail:'Take your seat in the theatre before the lights go down.'},
 {time:'18:15',name:'Dinner & toasts',detail:'A candlelit supper in the adjoining salon.'},
 {time:'20:00',name:'The dance floor',detail:'Our first dance, then an evening together.'},
] as const;
export type Reply={name:string;attendance:string;guests:number;diet:string};
export function errors(v:Reply){const e:Partial<Record<keyof Reply,string>>={};if(!v.name.trim()||v.name.length>100)e.name='Enter your name.';if(!['attending','declining'].includes(v.attendance))e.attendance='Choose whether you can join us.';if(v.attendance==='attending'){if(!Number.isInteger(v.guests)||v.guests<1||v.guests>4)e.guests='Choose 1 to 4 guests.';if(v.diet.length>300)e.diet='Use 300 characters or fewer.'}return e}
export function replyText(v:Reply){return [v.name.trim(),v.attendance==='attending'?'Joyfully attending':'Regretfully declining',...(v.attendance==='attending'?['Guests: '+v.guests,'Dietary requirements: '+(v.diet.trim()||'None')]:[])].join('\n')}
export function calendar(){return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//The Velvet Evening//Wedding Invitation//EN','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:velvet-evening-20271023@example.invalid','DTSTAMP:20261226T160000Z','DTSTART:20271023T140000Z','DTEND:20271023T213000Z','SUMMARY:Amara and Julian - Wedding','LOCATION:The Bellamy Theatre (illustrative venue)\\, Cape Town','DESCRIPTION:Doors open 16:00 SAST. Ceremony at 17:00.','END:VEVENT','END:VCALENDAR',''].join('\r\n')}
export const clamp=(x:number)=>Math.max(0,Math.min(1,x));
export const curtainProgress=(initial:number,dx:number,width:number)=>clamp(initial-dx/Math.min(180,Math.max(80,width*.3)));
