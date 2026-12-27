'use client';
import {useRef,useState} from 'react';
import Garden from '../components/Garden';
import {blankGuest,errors,response,calendarEvent,wedding,bloomAt} from '../lib/guest';
const asset='/templates/tropical-union/rings.webp';
export default function Home(){
 const [bloom,setBloom]=useState(.9),[guest,setGuest]=useState(blankGuest),[attempt,setAttempt]=useState(false),[review,setReview]=useState(false),[feedback,setFeedback]=useState('');const drag=useRef<{y:number;start:number;did:boolean}|null>(null);const err=errors(guest);
 const update=(patch:Partial<typeof guest>)=>{setGuest(v=>({...v,...patch}));setReview(false);setFeedback('')};
 const download=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([calendarEvent()],{type:'text/calendar'}));a.download='amara-luca.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
 const copy=async()=>{try{await navigator.clipboard.writeText(response(guest));setFeedback('Copied. Share this response with your hosts.')}catch{setFeedback('Select and copy the response below.')}};
 return <main><a className="skip" href="#details">Skip to wedding details</a>
 <section className="journey" aria-label="Garden journey">
  <div className="sticky"><Garden bloom={bloom}/><div className="scene-tint"/><div className="fallback-art" aria-hidden="true"><span/><span/><span/><span/></div></div>
  <div className="hero scene-panel">
   <header><a className="mark" href="#top" aria-label="Tropical Union home">A<span>&</span>L</a><nav><a href="#details">The day</a><a href="#rsvp">RSVP</a></nav></header>
   <div id="top" className="invitation"><span className="lede">Together with our families</span><h1>Amara <i>&</i><br/>Luca</h1><p>Find us beneath the palms,<br/>where the ocean meets the garden.</p><div className="date"><span>6 November 2027</span><span>Ballito, South Africa</span></div><a className="primary" href="#details">Explore our day <span aria-hidden="true">↓</span></a></div>
   <button className="flower-target" type="button" aria-label="Hibiscus flower: click to open or close, drag up or down, or use arrow keys" aria-pressed={bloom>.5} onPointerDown={e=>{drag.current={y:e.clientY,start:bloom,did:false};e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={e=>{if(drag.current&&Math.abs(e.clientY-drag.current.y)>5){drag.current.did=true;setBloom(bloomAt(drag.current.start,e.clientY-drag.current.y))}}} onPointerUp={()=>{if(drag.current&&!drag.current.did)setBloom(v=>v>.5?0:1);drag.current=null}} onPointerCancel={()=>{drag.current=null}} onKeyDown={e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();setBloom(v=>bloomAt(v,e.key==='ArrowUp'?-24:24))}}} onClick={e=>{if(e.detail===0)setBloom(v=>v>.5?0:1)}}><span className="flower-cue">Touch the hibiscus to bloom</span></button>
   <div className="hero-foot"><span>Walk into the garden</span><span aria-hidden="true">↓</span></div>
  </div>
  <article className="scene-panel story">
   <div className="story-copy"><span className="lede">From the first hello</span><h2>Love grows<br/>wild here</h2><p>We met on a summer morning by the sea. Years later, we return to the coast to begin a life together, surrounded by the people who make it feel like home.</p></div>
   <figure className="keepsake"><img src={asset} alt="Two real wedding rings nestled on lush green leaves, photographed by Hardik Prajapati" width="720" height="544"/><figcaption>Two rings. One promise.</figcaption></figure>
  </article>
  <article className="scene-panel pavilion"><div><span className="lede">Under the canopy</span><h2>Meet us<br/>at the altar</h2><p>A garden ceremony, island-inspired food and dancing long after sundown.</p><a className="primary" href="#details">The celebration <span aria-hidden="true">↓</span></a></div></article>
 </section>
 <section id="details" className="details">
 <div className="details-title"><span className="lede">Saturday, 6 November 2027</span><h2>A day to remember</h2><p>{wedding.venue}</p><button className="text-button" onClick={download}>Add to calendar <span aria-hidden="true">↗</span></button></div>
 <div className="schedule"><div><time>15:00</time><h3>Garden ceremony</h3><p>Take your seat beneath the palms.</p></div><div><time>16:00</time><h3>Sunlit cocktails</h3><p>Toast with us by the pavilion.</p></div><div><time>18:00</time><h3>Dinner & dancing</h3><p>Celebrate until the stars come out.</p></div></div>
 </section>
 <section className="guest-info"><div><span className="lede">A little preparation</span><h2>Make yourself<br/>at home</h2></div><div className="faq"><details><summary>What should I wear?</summary><p>Tropical garden formal: breathable fabrics and comfortable shoes for lawn paths. Coral, citrus and warm neutrals are welcome.</p></details><details><summary>How do I get there?</summary><p>The fictional Coral Grove is a coastal garden venue near Ballito. For a real celebration, confirm the route and parking directions with the hosts.</p></details><details><summary>Can I bring a guest?</summary><p>Please use the number of places agreed with your hosts, up to two in the response below.</p></details><details><summary>What about dietary needs?</summary><p>Add your dietary requirements to the response you share with the hosts.</p></details></div></section>
 <section id="rsvp" className="rsvp"><div className="rsvp-copy"><span className="lede">Kindly respond by 10 October</span><h2>Will you<br/>join us?</h2><p>We would love to see you in the garden.</p></div><form noValidate onSubmit={e=>{e.preventDefault();setAttempt(true);setReview(!Object.values(err).some(Boolean));setFeedback('')}}>
 <label htmlFor="name">Your name</label><input id="name" type="text" autoComplete="off" maxLength={100} value={guest.name} onChange={e=>update({name:e.target.value})} aria-invalid={attempt&&!!err.name} aria-describedby={attempt&&err.name?'name-error':undefined}/>{attempt&&err.name&&<p role="alert" id="name-error" className="error">{err.name}</p>}
 <fieldset><legend>Will you attend?</legend><label className="radio"><input type="radio" name="attendance" value="yes" checked={guest.attendance==='yes'} onChange={()=>update({attendance:'yes'})}/> Joyfully accept</label><label className="radio"><input type="radio" name="attendance" value="no" checked={guest.attendance==='no'} onChange={()=>update({attendance:'no'})}/> Regretfully decline</label>{attempt&&err.attendance&&<p role="alert" className="error">{err.attendance}</p>}</fieldset>
 {guest.attendance==='yes'&&<><label htmlFor="guests">Number attending</label><select id="guests" value={guest.guests} onChange={e=>update({guests:Number(e.target.value)})}><option value={1}>One guest</option><option value={2}>Two guests</option></select><label htmlFor="diet">Dietary preferences (optional)</label><textarea id="diet" rows={2} maxLength={300} value={guest.diet} onChange={e=>update({diet:e.target.value})}/></>}
 <button className="primary" type="submit">Review response <span aria-hidden="true">↗</span></button><p className="privacy">Your response stays in this page until you copy it. Nothing is sent automatically.</p>
 {review&&<div className="review" aria-live="polite"><h3>Your response</h3><pre>{response(guest)}</pre><button type="button" className="text-button" onClick={copy}>Copy response</button><p role="status">{feedback}</p></div>}
 </form></section>
 <footer><span>A & L</span><p>With all our love, Amara and Luca</p><a href="#top">Back to garden ↑</a></footer></main>
}
