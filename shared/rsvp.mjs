/** Format only the information a guest explicitly enters. No network or persistence. */
export function formatRsvp({name,attendance,guests,dietary}){
 const cleanName=String(name??'').trim();
 const choice=String(attendance??'');
 const count=Number(guests);
 if(!cleanName || cleanName.length>100) throw Error('Please enter your name.');
 if(!['accept','decline'].includes(choice)) throw Error('Please select your attendance.');
 if(choice==='accept'&&(!Number.isInteger(count)||count<1||count>2)) throw Error('Please select one or two guests.');
 const details=String(dietary??'').trim().slice(0,250);
 return ['Wedding RSVP','Name: '+cleanName, 'Attendance: '+(choice==='accept'?'Joyfully accepts':'Regretfully declines'),...(choice==='accept'?['Guests: '+count,...(details?['Dietary requirements: '+details]:[])]:[])].join('\n');
}
export function attachRsvp(root){
 const form=root.querySelector('form');
 if(!form) return;
 const guests=form.querySelector('[data-guest-details]');
 const output=root.querySelector('[data-review]');
 const text=root.querySelector('[data-rsvp-text]');
 const notice=root.querySelector('[data-feedback]');
 const copy=root.querySelector('[data-copy]');
 const edit=root.querySelector('[data-edit]');
 const resetReview=()=>{output.hidden=true;form.hidden=false;notice.textContent='';};
 form.addEventListener('change',()=>{
  const attending=new FormData(form).get('attendance')==='accept';
  guests.hidden=!attending;
  for(const field of guests.querySelectorAll('input,select,textarea')) field.disabled=!attending;
 });
 form.addEventListener('submit',event=>{
  event.preventDefault();
  if(!form.reportValidity())return;
  try{
   text.value=formatRsvp(Object.fromEntries(new FormData(form)));
   form.hidden=true;output.hidden=false;notice.textContent='';output.focus();
  }catch(error){notice.textContent=error.message;}
 });
 edit.addEventListener('click',()=>{resetReview();form.querySelector('input').focus();});
 copy.addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(text.value);notice.textContent='RSVP copied. Share it with your hosts.';copy.classList.remove('confirmed');void copy.offsetWidth;copy.classList.add('confirmed');}
  catch{ text.focus();text.select();notice.textContent='Your RSVP is selected and ready to copy.'; }
 });
}
