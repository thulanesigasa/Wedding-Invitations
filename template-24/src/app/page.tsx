'use client';
import {useRef,useState} from 'react';
import GrandHall from '../components/GrandHall';
import {wedding,initialGuest,guestErrors,composeResponse,calendarFile,runnerDrag,clamp} from '../lib/guest';
const itinerary=[['17:00','An arrival to remember','A welcome drink in the courtyard.'],['17:45','Our vows','Join us for the ceremony in the hall.'],['19:00','The grand reception','Dinner, a toast and the company we love.'],['20:30','Until the stars fade','The first dance and an evening together.']];
const faq=[['Where is the celebration?','Rosemere Hall is the illustrative venue for this invitation, in the Cape Winelands. Confirm the exact address and transport with your hosts before travelling.'],['What should I wear?','Formal evening attire. A dark suit, an evening dress, or any elegant ensemble that lets you comfortably celebrate.'],['Can I bring a guest?','Please select the one or two seats you have arranged with the hosts.'],['Is the hall accessible?','The illustrative venue includes step-free access; confirm any specific access requirements with your hosts.'],['What if I have dietary preferences?','Add these to your response and share it with your hosts so they can make arrangements.']];
export default function Reception(){
 const journey=useRef<HTMLElement>(null),drag=useRef<{y:number,start:number}|null>(null),moved=useRef(false);
 const [runner,setRunner]=useState(0),[guest,setGuest]=useState(initialGuest),[attempt,setAttempt]=useState(false),[review,setReview]=useState(false),[feedback,setFeedback]=useState('');const err=guestErrors(guest);
 const update=(p:Partial<typeof guest>)=>{setGuest(g=>({...g,...p}));setReview(false);setFeedback('')};
 const saveDate=()=>{const u=URL.createObjectURL(new Blob([calendarFile()],{type:'text/calendar'}));const a=document.createElement('a');a.href=u;a.download='isabel-julian.ics';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};
 const copy=async()=>{try{await navigator.clipboard.writeText(composeResponse(guest));setFeedback('Copied. Share your response with the hosts.')}catch{setFeedback('Select and copy the text above.')}};
 return <main id="top">
 <a className="skip" href="#details">Skip to celebration details</a>
 <header className="mast"><a href="#top" className="monogram" aria-label="Isabel and Julian home">I <span>&amp;</span> J</a><nav aria-label="Invitation"><a href="#story">Our story</a><a href="#details">The evening</a><a href="#rsvp">RSVP</a></nav><span className="mast-date">09 / 10 / 27</span></header>
 <section className="procession" ref={journey} aria-label="Explore the grand reception hall">
   <div className="hall-stage">
    <div className="hall-fallback" data-open={runner>=.5} aria-hidden="true"><picture className="closed-view"><source media="(max-width:600px)" srcSet="/reception/hall-closed-mobile.webp"/><img src="/reception/hall-closed.webp" alt=""/></picture><picture className="open-view"><source media="(max-width:600px)" srcSet="/reception/hall-open-mobile.webp"/><img src="/reception/hall-open.webp" alt=""/></picture></div><GrandHall journey={journey} position={runner}/>
    <button type="button" className="runner-control" role="slider" aria-label="Ceremonial runner. Drag up to unroll or down to roll back. Arrow keys also work." aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(runner*100)} aria-valuetext={runner>.94?'Runner fully laid':runner<.05?'Runner rolled':Math.round(runner*100)+' percent laid'}
    onPointerDown={e=>{if(e.pointerType==='mouse'&&e.button!==0)return;drag.current={y:e.clientY,start:runner};moved.current=false;e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={e=>{const d=drag.current;if(!d)return;const dy=e.clientY-d.y;if(moved.current||Math.abs(dy)>4){moved.current=true;setRunner(runnerDrag(d.start,dy))}}} onPointerUp={()=>{drag.current=null}} onPointerCancel={()=>{drag.current=null;moved.current=false}}
    onClick={e=>{if(!moved.current||e.detail===0)setRunner(v=>v>.5?0:1);moved.current=false}}
    onKeyDown={e=>{if(['Home','End','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Escape'].includes(e.key)){e.preventDefault();setRunner(v=>e.key==='Home'||e.key==='Escape'?0:e.key==='End'?1:clamp(v+(['ArrowUp','ArrowRight'].includes(e.key)?.1:-.1)))}}}>
     <span className="runner-affordance"><span className="pull-mark" aria-hidden="true"><i/><i/></span><span><strong>{runner>.94?'The hall awaits':runner<.05?'Roll out the runner':'Roll out the runner'}</strong><small>Drag up to lay the carpet</small></span><span className="runner-num" aria-hidden="true">{Math.round(runner*100)}%</span></span>
    </button>

   </div>
   <div className="procession-copy">
     <div className="opening">
       <p className="invite-line">Together with their families</p><h1>Isabel <span>&amp;</span> Julian</h1>
       <p className="hero-date">9 October 2027 <span>·</span> Cape Winelands</p>
       <a href="#details" className="hero-link">An invitation to celebrate <span aria-hidden="true">↘</span></a>
     </div>
     <article id="story" className="story"><div className="story-note"><p className="editorial-date">Saturday, 9 October</p><h2>To the ones<br/>we love</h2><p>Some evenings deserve to last a little longer. Ours began with a dinner invitation, a conversation that carried on long after the dishes were cleared, and a promise to keep showing up for one another.</p><p>Now, with a table set for the people who have been part of our story, we invite you to make another evening unforgettable.</p><span className="sign">Isabel &amp; Julian</span></div><figure className="rings"><img src="/reception/rings.webp" width="1200" height="800" alt="Two real gold wedding rings resting on a red velvet presentation box" loading="lazy"/><figcaption>Two rings. A lifetime of evenings.</figcaption></figure></article>
   </div>
 </section>
 <section id="details" className="details"><header className="details-title"><p className="date-caption">{wedding.date}</p><h2>The evening</h2><div className="venue"><p><strong>{wedding.location}</strong><br/>{wedding.area}</p><button className="quiet" onClick={saveDate} type="button">Save the date <span aria-hidden="true">↗</span></button></div></header><ol className="schedule">{itinerary.map(([time,title,copy])=><li key={time}><time>{time}</time><h3>{title}</h3><p>{copy}</p></li>)}</ol></section>
 <section className="questions"><h2>Before you arrive</h2><div className="faq-list">{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
 <section className="rsvp" id="rsvp"><div className="rsvp-title"><p>Kindly reply by {wedding.replyBy}</p><h2>There is a place<br/>for you</h2><p>We hope you will join us for a wonderful evening together.</p></div>
 <form noValidate onSubmit={e=>{e.preventDefault();setAttempt(true);setReview(!Object.values(err).some(Boolean));setFeedback('')}}>
 <label htmlFor="guest-name">Your full name</label><input id="guest-name" autoComplete="off" maxLength={100} value={guest.name} aria-invalid={attempt&&!!err.name} aria-describedby={attempt&&err.name?'name-error':undefined} onChange={e=>update({name:e.target.value})}/>{attempt&&err.name&&<p id="name-error" className="error" role="alert">{err.name}</p>}
 <fieldset><legend>Will you join us?</legend><label className="radio"><input type="radio" name="attendance" checked={guest.attendance==='yes'} onChange={()=>update({attendance:'yes'})}/> Joyfully accept</label><label className="radio"><input type="radio" name="attendance" checked={guest.attendance==='no'} onChange={()=>update({attendance:'no'})}/> Regretfully decline</label>{attempt&&err.attendance&&<p role="alert" className="error">{err.attendance}</p>}</fieldset>
 {guest.attendance==='yes'&&<><label htmlFor="seats">Seats</label><select id="seats" value={guest.seats} onChange={e=>update({seats:Number(e.target.value)})}><option value={1}>One seat</option><option value={2}>Two seats</option></select>{attempt&&err.seats&&<p role="alert" className="error">{err.seats}</p>}<label htmlFor="diet">Dietary preferences (optional)</label><textarea id="diet" rows={3} maxLength={300} value={guest.diet} onChange={e=>update({diet:e.target.value})}/></>}
 <button type="submit" className="primary">Review response <span aria-hidden="true">→</span></button><p className="privacy">Your details stay on this page. Nothing is sent automatically.</p>
 {review&&<div className="review" aria-live="polite"><h3>Your prepared response</h3><pre>{composeResponse(guest)}</pre><button type="button" className="quiet" onClick={copy}>Copy response</button><p role="status">{feedback}</p></div>}
 </form><noscript><p>Enable JavaScript to prepare a response, or contact your hosts directly.</p></noscript></section>
 <footer><div className="monogram">I <span>&amp;</span> J</div><p>With love, always.</p><a href="#top">Back to top ↑</a></footer>
 </main>
}
