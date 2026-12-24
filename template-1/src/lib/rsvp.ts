export type RsvpInput = { name?: unknown; attendance?: unknown; guests?: unknown; dietary?: unknown };
/** Prepare only the information the guest enters. No storage or network. */
export function formatRsvp({name,attendance,guests,dietary}:RsvpInput):string {
 const cleanName=String(name??'').trim();
 const choice=String(attendance??'');
 const count=Number(guests);
 if(!cleanName || cleanName.length>100) throw Error('Please enter your name.');
 if(!['accept','decline'].includes(choice)) throw Error('Please select your attendance.');
 if(choice==='accept'&&(!Number.isInteger(count)||count<1||count>2)) throw Error('Please select one or two guests.');
 const details=String(dietary??'').trim().slice(0,250);
 return ['Wedding RSVP','Name: '+cleanName, 'Attendance: '+(choice==='accept'?'Joyfully accepts':'Regretfully declines'),...(choice==='accept'?['Guests: '+count,...(details?['Dietary requirements: '+details]:[])]:[])].join('\n');
}
