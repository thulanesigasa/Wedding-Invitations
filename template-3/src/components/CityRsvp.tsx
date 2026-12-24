'use client';
import {useEffect,useRef,useState,type FormEvent} from 'react';
import {prepareRsvp,type Choice} from '@/lib/rsvp';
export default function CityRsvp(){
 const [attendance,setAttendance]=useState<Choice|''>('');
 const [response,setResponse]=useState<string|null>(null);
 const [message,setMessage]=useState('');
 const [copied,setCopied]=useState(false);
 const reviewRef=useRef<HTMLDivElement>(null),nameRef=useRef<HTMLInputElement>(null),responseRef=useRef<HTMLTextAreaElement>(null),editing=useRef(false);
 useEffect(()=>{
  if(response!==null)reviewRef.current?.focus();
  else if(editing.current){nameRef.current?.focus();editing.current=false;}
 },[response]);
 function review(e:FormEvent<HTMLFormElement>){
  e.preventDefault();
  if(!e.currentTarget.reportValidity())return;
  try{setResponse(prepareRsvp(Object.fromEntries(new FormData(e.currentTarget))));setMessage('');setCopied(false)}
  catch(error){setMessage(error instanceof Error?error.message:'Check the details and try again.')}
 }
 async function copy(){
  if(response===null)return;
  try{await navigator.clipboard.writeText(response);setCopied(true);setMessage('RSVP copied. Share it directly with Leila and Sizwe.');}
  catch{responseRef.current?.focus();responseRef.current?.select();setMessage('Your response is selected. Copy and share it with your hosts.');}
 }
 return <div className="rsvp-panel">
  <form onSubmit={review} method="post" action="#" hidden={response!==null}>
   <label htmlFor="guest-name">Your full name</label><input id="guest-name" name="name" autoComplete="name" maxLength={100} required ref={nameRef} placeholder="Full name"/>
   <fieldset><legend>Will you be there?</legend><div className="rsvp-choices"><label><input type="radio" name="attendance" value="accept" required checked={attendance==='accept'} onChange={()=>setAttendance('accept')}/><span>Joyfully accepts</span></label><label><input type="radio" name="attendance" value="decline" required checked={attendance==='decline'} onChange={()=>setAttendance('decline')}/><span>Regretfully declines</span></label></div></fieldset>
   <div hidden={attendance!=='accept'} className="guest-options">
    <label htmlFor="guests">Guests attending</label><select id="guests" name="guests" disabled={attendance!=='accept'}><option value="1">One person</option><option value="2">Two people</option></select>
    <label htmlFor="needs">Dietary or accessibility requirements (optional)</label><textarea id="needs" name="dietary" rows={3} maxLength={250} placeholder="Let us know…" disabled={attendance!=='accept'}/>
   </div>
   <button className="primary-button" type="submit">Review RSVP <span aria-hidden="true">→</span></button>
  </form>
  <div tabIndex={-1} ref={reviewRef} hidden={response===null} className="review-panel">
   <h3>Your response</h3><p>Check the details, copy the RSVP and share it directly with the couple. Nothing has been sent.</p>
   <label htmlFor="rsvp-response">Prepared RSVP</label><textarea id="rsvp-response" ref={responseRef} rows={6} readOnly value={response??''}/>
   <div className="review-actions"><button type="button" className={'primary-button'+(copied?' copied':'')} onClick={copy} onAnimationEnd={()=>setCopied(false)}>Copy RSVP <span aria-hidden="true">→</span></button><button type="button" className="subtle-button" onClick={()=>{editing.current=true;setResponse(null);setMessage('');setCopied(false)}}>Edit response</button></div>
  </div>
  <p className="status" role="status" aria-live="polite">{message}</p>
 </div>
}
