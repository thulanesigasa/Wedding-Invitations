'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { formatRsvp } from '@/lib/rsvp';
import { Arrow } from './Arrow';
type Choice='accept'|'decline'|'';
export default function CoastalRsvp(){
 const [attendance,setAttendance]=useState<Choice>('');
 const [response,setResponse]=useState<string|null>(null);
 const [message,setMessage]=useState('');
 const [copied,setCopied]=useState(false);
 const reviewRef=useRef<HTMLDivElement>(null),nameRef=useRef<HTMLInputElement>(null),responseRef=useRef<HTMLTextAreaElement>(null),editing=useRef(false);
 useEffect(()=>{if(response!==null){reviewRef.current?.focus();}else if(editing.current){nameRef.current?.focus();editing.current=false;}},[response]);
 function review(event:FormEvent<HTMLFormElement>){
  event.preventDefault();
  if(!event.currentTarget.reportValidity())return;
  try{setResponse(formatRsvp(Object.fromEntries(new FormData(event.currentTarget))));setMessage('');setCopied(false)}catch(error){setMessage(error instanceof Error?error.message:'Check the details and try again.')}
 }
 async function copy(){
  if(response===null)return;
  try{await navigator.clipboard.writeText(response);setMessage('RSVP copied. Share it with your hosts.');setCopied(true);}
  catch{responseRef.current?.focus();responseRef.current?.select();setMessage('Your response is selected. You can copy it now.');}
 }
 return <div className="rsvp-form">
  <form onSubmit={review} method="post" action="#" hidden={response!==null}>
   <label htmlFor="name">Your full name</label>
   <input id="name" name="name" maxLength={100} required autoComplete="name" placeholder="Full name" ref={nameRef}/>
   <fieldset><legend>Will you join us?</legend><div className="choices">
    <label><input type="radio" name="attendance" value="accept" required checked={attendance==='accept'} onChange={()=>setAttendance('accept')}/><span>Joyfully accepts</span></label>
    <label><input type="radio" name="attendance" value="decline" required checked={attendance==='decline'} onChange={()=>setAttendance('decline')}/><span>Regretfully declines</span></label>
   </div></fieldset>
   <div className="guest-options" hidden={attendance!=='accept'}>
    <label htmlFor="guests">Number attending</label>
    <select id="guests" name="guests" disabled={attendance!=='accept'}><option value="1">One person</option><option value="2">Two people</option></select>
    <label htmlFor="dietary">Dietary or accessibility requirements (optional)</label>
    <textarea id="dietary" name="dietary" rows={3} maxLength={250} disabled={attendance!=='accept'} placeholder="Anything we should know?"/>
   </div>
   <button className="button" type="submit">Review RSVP <Arrow/></button>
  </form>
  <div ref={reviewRef} data-review tabIndex={-1} hidden={response===null}>
   <h3>Your RSVP</h3><p>Check your details, then copy the response to share with your hosts.</p>
   <label htmlFor="rsvp-text">Review your response</label><textarea id="rsvp-text" ref={responseRef} readOnly rows={7} value={response??''}/>
   <div className="review-actions"><button type="button" className={`button${copied?' copied':''}`} onAnimationEnd={()=>setCopied(false)} onClick={copy}>Copy RSVP <Arrow/></button><button type="button" className="text-link" onClick={()=>{editing.current=true;setResponse(null);setMessage('')}}>Edit response</button></div>
  </div>
  <p role="status" aria-live="polite" className="status">{message}</p>
 </div>
}
