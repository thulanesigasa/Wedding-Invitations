export type Choice='accept'|'decline';
export type RsvpInput={name?:unknown;attendance?:unknown;guests?:unknown;dietary?:unknown};
function clean(v:unknown,max:number){return typeof v==='string'?v.trim().replace(/\s+/g,' ').slice(0,max):''}
export function prepareRsvp(v:RsvpInput){
 const name=clean(v.name,100);if(!name)throw Error('Enter your name.');
 if(v.attendance!=='accept'&&v.attendance!=='decline')throw Error('Choose whether you will attend.');
 const count=Number(v.guests);if(v.attendance==='accept'&&(!Number.isInteger(count)||count<1||count>2))throw Error('Choose one or two guests.');
 const dietary=clean(v.dietary,250);
 return ['Lena & Noah — Wedding RSVP','Name: '+name,'Attendance: '+(v.attendance==='accept'?'Joyfully accepts':'Regretfully declines'),...(v.attendance==='accept'?['Guests: '+count,...(dietary?['Requirements: '+dietary]:[])]:[])].join('\n')
}
