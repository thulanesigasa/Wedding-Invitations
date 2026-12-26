export const itinerary=[
 {day:'Friday, 15 October',time:'17:00',name:'Fireside welcome',detail:'Meet for a relaxed supper at the lodge terrace.'},
 {day:'Saturday, 16 October',time:'15:00',name:'The ceremony',detail:'Gather at the outdoor overlook at 14:30. Vows begin at three.'},
 {day:'Saturday, 16 October',time:'17:30',name:'Dinner and dancing',detail:'Join us in the lodge for dinner, speeches and dancing.'},
 {day:'Sunday, 17 October',time:'09:30',name:'Farewell breakfast',detail:'One last breakfast together before the journey home.'},
] as const;
export type Reply={name:string;attendance:string;guests:number;diet:string};
export function errors(v:Reply){const e:Partial<Record<keyof Reply,string>>={};if(!v.name.trim()||v.name.length>100)e.name='Enter your name.';if(!['attending','declining'].includes(v.attendance))e.attendance='Choose whether you can join us.';if(!Number.isInteger(v.guests)||v.guests<1||v.guests>4)e.guests='Choose 1 to 4 guests.';if(v.diet.length>300)e.diet='Use 300 characters or fewer.';return e}
export function replyText(v:Reply){return [v.name.trim(),v.attendance==='attending'?'Joyfully attending':'Regretfully declining',...(v.attendance==='attending'?['Guests: '+v.guests,'Dietary requirements: '+(v.diet.trim()||'None')]:[])].join('\n')}
export function calendar(){return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Mountain Weekend//Wedding Invitation//EN','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:mountain-weekend-20271016@example.invalid','DTSTAMP:20261226T100000Z','DTSTART:20271016T130000Z','DTEND:20271016T210000Z','SUMMARY:Elena and Noah - Wedding','LOCATION:Mountain lodge (venue to be confirmed)','DESCRIPTION:Gather at 14:30 local time. Ceremony at 15:00 SAST. Dinner at 17:30.','END:VEVENT','END:VCALENDAR',''].join('\r\n')}
