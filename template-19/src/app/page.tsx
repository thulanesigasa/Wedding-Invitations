'use client';
import {useRef,useState} from 'react';
import TerraceScene from '../components/TerraceScene';
import {initialGuest,wedding,clamp,shutterDrag,guestErrors,composeResponse,calendarFile} from '../lib/guest';
const itinerary=[['16:30','The welcome','Refreshments beneath the olive trees.'],['17:15','The ceremony','Our vows on the terrace, facing the water.'],['18:30','The aperitivo','A toast, small bites and golden-hour photographs.'],['19:45','At the table','A long family-style dinner, music and dancing.']];
const faq=[['Where do we meet?','Casa di Levante is the illustrative venue in this invitation. Confirm the actual address with your hosts before making plans.'],['How should I dress?','Warm-weather garden formal. Light fabrics and comfortable shoes for the stone terrace. Bring a layer for sunset.'],['Can I bring someone?','Please select the one or two seats arranged with your hosts.'],['Is the terrace accessible?','The fictional terrace includes step-free access. Confirm specific access and transport arrangements with the hosts.'],['What about dietary preferences?','Add a note in your reply and share it with the hosts.']];
export default function Page(){
 const journey=useRef<HTMLElement>(null), drag=useRef<{x:number;start:number}|null>(null), moved=useRef(false),[open,setOpen]=useState(.28),[guest,setGuest]=useState(initialGuest),[attempt,setAttempt]=useState(false),[review,setReview]=useState(false),[feedback,setFeedback]=useState('');
 const err=guestErrors(guest);const update=(p:Partial<typeof guest>)=>{setGuest(g=>({...g,...p}));setReview(false);setFeedback('')};
 const download=()=>{const u=URL.createObjectURL(new Blob([calendarFile()],{type:'text/calendar'}));const a=document.createElement('a');a.href=u;a.download='sofia-matteo.ics';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};
 const copy=async()=>{try{await navigator.clipboard.writeText(composeResponse(guest));setFeedback('Copied. Share your response with the hosts.')}catch{setFeedback('Select and copy the text above.')}};
 return <main id="top"><a className="skip" href="#details">Skip to celebration details</a>
 <header className="mast"><a href="#top" className="wordmark" aria-label="Sofia and Matteo home">S <span>&amp;</span> M</a><nav aria-label="Invitation"><a href="#story">Our story</a><a href="#details">The day</a><a href="#rsvp">RSVP</a></nav><span className="mast-note">18.09.27</span></header>
 <section className="journey" ref={journey} aria-label="The terrace">
 <div className="travel-copy">
 <div className="intro">
 <p className="place">Amalfi Coast, Italy</p>
 <h1>Sofia <span>&amp;</span><br/>Matteo</h1>
 <div className="blue-rule"/>
 <p className="invitation">A sea of blue, the warmth of the sun, and all the people we love in one place.</p>
 <div className="date-line"><strong>18 September 2027</strong><span>Saturday, 16:30</span></div>
 <a className="primary" href="#details">Explore the celebration <span aria-hidden="true">↘</span></a>
 </div>
 <article id="story" className="story"><p className="place">A place in the sun</p><h2>Where the sea meets the sky</h2>
 <p>Our first holiday together took us to the coast. We walked its lemon-lined lanes, lingered over long lunches and watched the water turn gold.</p>
 <p>Now that same feeling is the inspiration for our wedding: a gentle afternoon that becomes a joyful evening, surrounded by family and friends.</p>
 <figure className="keepsake"><img src="/terrace/rings.webp" width="1200" height="800" alt="Two gold wedding rings propped on sand with blue water behind them" loading="lazy"/><figcaption>Two rings. One horizon.</figcaption></figure>
 <p className="signature">Sofia &amp; Matteo</p></article>
 </div>
 <aside className="view-panel" aria-label="Interactive terrace">
 <div className="scene-fallback" data-open={open>.5} aria-hidden="true"><img className="closed-view" src="/terrace/terrace-fallback.webp" alt="" /><img className="open-view" src="/terrace/terrace-open.webp" alt=""/></div>
 <TerraceScene journey={journey} position={open}/>
 <button className="shutter" role="slider" aria-label="Terrace shutters. Drag left to open or right to close. Arrow keys also work." aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(open*100)} aria-valuetext={open>.94?'Open to the sea':open<.06?'Shaded terrace':Math.round(open*100)+' percent open'} type="button"
 onPointerDown={e=>{if(e.button!==0&&e.pointerType==='mouse')return;drag.current={x:e.clientX,start:open};moved.current=false;e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={e=>{if(!drag.current)return;const delta=e.clientX-drag.current.x;if(Math.abs(delta)>3||moved.current){moved.current=true;setOpen(shutterDrag(drag.current.start,delta))}}} onPointerUp={()=>{drag.current=null}} onPointerCancel={()=>{drag.current=null;moved.current=false}} onClick={e=>{if(!moved.current||e.detail===0)setOpen(open>.5?0:1);moved.current=false}}
 onKeyDown={e=>{if(['Home','End','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Escape'].includes(e.key)){e.preventDefault();setOpen(e.key==='Home'||e.key==='Escape'?0:e.key==='End'?1:clamp(open+(['ArrowUp','ArrowRight'].includes(e.key)?.1:-.1)))}}}>
 <span className="shutter-label"><span className="shutter-glyph" aria-hidden="true"><i/><i/><i/></span><span><strong>{open>.94?'Open to the sea':open<.06?'Shaded terrace':'Turn toward the sea'}</strong><small>Drag left or right to turn</small></span><span className="percent" aria-hidden="true">{Math.round(open*100)}%</span></span>
 </button>
 <div className="scene-caption"><span>Casa di Levante</span><span aria-hidden="true">◌</span><span>Terrazza sul mare</span></div>
 </aside></section>
 <section className="details" id="details"><div className="details-heading"><p className="place">18 September 2027</p><h2>The day, together</h2><p>{wedding.location}<br/>{wedding.area}</p><button type="button" className="calendar" onClick={download}>Save the date <span aria-hidden="true">↗</span></button></div>
 <ol className="timeline">{itinerary.map(([time,title,detail])=><li key={time}><time>{time}</time><div><h3>{title}</h3><p>{detail}</p></div></li>)}</ol></section>
 <section className="questions"><div><p className="place">The little details</p><h2>Before you arrive</h2></div><div>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
 <section className="rsvp" id="rsvp"><div className="rsvp-intro"><p>Kindly reply by {wedding.replyBy}</p><h2>We saved you<br/>a seat</h2><p>It would mean the world to celebrate this day together.</p><div className="tile-strip" aria-hidden="true"><i/><i/><i/><i/><i/></div></div>
 <form noValidate onSubmit={e=>{e.preventDefault();setAttempt(true);setReview(!Object.values(err).some(Boolean));setFeedback('')}}>
 <label htmlFor="guest-name">Your full name</label><input id="guest-name" autoComplete="off" maxLength={100} value={guest.name} aria-invalid={attempt&&!!err.name} aria-describedby={attempt&&err.name?'name-error':undefined} onChange={e=>update({name:e.target.value})}/>{attempt&&err.name&&<p id="name-error" className="error" role="alert">{err.name}</p>}
 <fieldset><legend>Will you join us?</legend><label className="radio"><input type="radio" name="attendance" checked={guest.attendance==='yes'} onChange={()=>update({attendance:'yes'})}/> Joyfully accept</label><label className="radio"><input type="radio" name="attendance" checked={guest.attendance==='no'} onChange={()=>update({attendance:'no'})}/> Regretfully decline</label>{attempt&&err.attendance&&<p role="alert" className="error">{err.attendance}</p>}</fieldset>
 {guest.attendance==='yes'&&<><label htmlFor="seats">Seats</label><select id="seats" value={guest.seats} onChange={e=>update({seats:Number(e.target.value)})}><option value={1}>One seat</option><option value={2}>Two seats</option></select>{attempt&&err.seats&&<p role="alert" className="error">{err.seats}</p>}<label htmlFor="diet">Dietary preferences (optional)</label><textarea id="diet" rows={3} maxLength={300} value={guest.diet} onChange={e=>update({diet:e.target.value})}/></>}
 <button className="primary" type="submit">Review response <span aria-hidden="true">→</span></button><p className="privacy">Your details stay in this page. Nothing is sent automatically.</p>
 {review&&<div className="review" aria-live="polite"><h3>Your prepared response</h3><pre>{composeResponse(guest)}</pre><button type="button" className="calendar" onClick={copy}>Copy response</button><p role="status">{feedback}</p></div>}
 </form><noscript><p>Enable JavaScript to prepare a response, or contact your hosts directly.</p></noscript></section>
 <footer><a href="#top" className="wordmark">S <span>&amp;</span> M</a><p>Ci vediamo al mare.</p><a href="#top">Back to top ↑</a></footer></main>
}
