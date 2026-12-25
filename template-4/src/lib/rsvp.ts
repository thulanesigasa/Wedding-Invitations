export type Choice='accept'|'decline';
export type RsvpInput={name?:unknown; attendance?:unknown; guests?:unknown; dietary?:unknown};
function cleaned(value:unknown, limit:number){return typeof value==='string'?value.trim().replace(/\s+/g,' ').slice(0,limit):''}
export function prepareRsvp(input:RsvpInput):string{
  const name=cleaned(input.name,100);
  if(!name)throw Error('Enter your name.');
  const attendance=input.attendance;
  if(attendance!=='accept'&&attendance!=='decline')throw Error('Choose whether you will attend.');
  const guests=Number(input.guests);
  if(attendance==='accept'&&(!Number.isInteger(guests)||guests<1||guests>2))throw Error('Choose one or two guests.');
  const notes=cleaned(input.dietary,250);
  return ['Mila & Daniel — Wedding RSVP','Name: '+name,'Attendance: '+(attendance==='accept'?'Joyfully accepts':'Regretfully declines'),...(attendance==='accept'?['Guests: '+guests,...(notes?['Requirements: '+notes]:[])]:[])].join('\n');
}
