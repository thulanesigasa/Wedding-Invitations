'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { formatRsvp } from '@/lib/rsvp';
import { Arrow } from './Arrow';

export default function RsvpForm() {
 const [attendance,setAttendance]=useState('');
 const [response,setResponse]=useState<string|null>(null);
 const [feedback,setFeedback]=useState('');
 const [confirmed,setConfirmed]=useState(false);
 const formRef=useRef<HTMLFormElement>(null);
 const reviewRef=useRef<HTMLDivElement>(null);
 const responseRef=useRef<HTMLTextAreaElement>(null);
 const editing=useRef(false);
 const accepting=attendance==='accept';
 useEffect(()=>{
  if(response!==null)reviewRef.current?.focus();
  else if(editing.current){formRef.current?.querySelector('input')?.focus();editing.current=false;}
 },[response]);
 function review(event:FormEvent<HTMLFormElement>){
  event.preventDefault();
  if(!event.currentTarget.reportValidity())return;
  try{
   setResponse(formatRsvp(Object.fromEntries(new FormData(event.currentTarget))));
   setFeedback('');setConfirmed(false);
  }catch(error){setFeedback(error instanceof Error?error.message:'Please check your response.');}
 }
 async function copy(){
  if(response===null)return;
  try{
   await navigator.clipboard.writeText(response);setFeedback('RSVP copied. Share it with your hosts.');setConfirmed(true);
  }catch{
   responseRef.current?.focus();responseRef.current?.select();setFeedback('Your RSVP is selected and ready to copy.');
  }
 }
 return <div className="form-area">
  <form ref={formRef} hidden={response!==null} onSubmit={review} method="post" action="#">
   <label htmlFor="name">Your full name</label><input id="name" name="name" maxLength={100} autoComplete="name" required placeholder="Full name"/>
   <fieldset><legend>Will you be attending?</legend>
    <label className="radio"><input type="radio" name="attendance" value="accept" checked={accepting} required onChange={()=>setAttendance('accept')}/> Joyfully accepts</label>
    <label className="radio"><input type="radio" name="attendance" value="decline" checked={attendance==='decline'} required onChange={()=>setAttendance('decline')}/> Regretfully declines</label>
   </fieldset>
   <div data-guest-details hidden={!accepting}>
    <label htmlFor="guests">Number attending</label>
    <select id="guests" name="guests" disabled={!accepting}><option value="1">One person</option><option value="2">Two people</option></select>
    <label htmlFor="dietary">Dietary or accessibility requirements (optional)</label>
    <textarea id="dietary" name="dietary" rows={3} maxLength={250} disabled={!accepting} placeholder="Anything we should know?"/>
   </div>
   <button className="button" type="submit">Review RSVP <Arrow/></button>
  </form>
  <div ref={reviewRef} data-review hidden={response===null} tabIndex={-1}><h3>Your RSVP</h3>
   <label htmlFor="rsvp-text">Review your response</label><textarea id="rsvp-text" ref={responseRef} data-rsvp-text readOnly rows={7} value={response??''}/>
   <div className="review-actions"><button className={`button${confirmed?' confirmed':''}`} onAnimationEnd={()=>setConfirmed(false)} onClick={copy} type="button">Copy RSVP</button>
    <button className="text-link" onClick={()=>{editing.current=true;setResponse(null);setFeedback('');}} type="button">Edit response</button></div>
  </div>
  <p data-feedback role="status" aria-live="polite">{feedback}</p>
 </div>;
}
