'use client';
import {useRef,useState} from 'react';
import ColourPavilion from '../components/ColourPavilion';
import {wedding,initialGuest,guestErrors,composeResponse,calendarFile,colourDrag,clamp} from '../lib/guest';
const itinerary=[['15:30','Arrive in colour','A cold drink and bright courtyard welcome.'],['16:15','Our vows','Gather beneath the colour flower.'],['17:30','The long table','Share a feast in the open air.'],['19:00','Dance into the night','A joyful evening with our favourite people.']];
const faq=[['Where is the celebration?','Paloma Courtyard is the illustrative venue in Cape Town. Confirm the actual address and transport arrangements with your hosts before travelling.'],['What should I wear?','Wear a colour that makes you happy. Comfortable celebration attire is welcome.'],['Can I bring a guest?','Please choose the one or two seats arranged with your hosts.'],['Will there be an outdoor area?','Yes, this illustrative celebration is outdoors. Confirm weather and access arrangements with your hosts.'],['What about dietary preferences?','Add them to your prepared response and share it with the hosts.']];
export default function Colour(){
 const journey=useRef<HTMLElement>(null),drag=useRef<{x:number,start:number}|null>(null),moved=useRef(false);
 const [colour,setColour]=useState(0),[guest,setGuest]=useState(initialGuest),[attempt,setAttempt]=useState(false),[review,setReview]=useState(false),[feedback,setFeedback]=useState('');const err=guestErrors(guest);
 const update=(p:Partial<typeof guest>)=>{setGuest(g=>({...g,...p}));setReview(false);setFeedback('')};
 const saveDate=()=>{const u=URL.createObjectURL(new Blob([calendarFile()],{type:'text/calendar'}));const a=document.createElement('a');a.href=u;a.download='maya-theo.ics';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};
 const copy=async()=>{try{await navigator.clipboard.writeText(composeResponse(guest));setFeedback('Copied. Share your response with the hosts.')}catch{setFeedback('Select and copy the text above.')}};
 return <main id="top">
 <a className="skip" href="#details">Skip to celebration details</a>
 <header className="mast"><a href="#top" className="monogram" aria-label="Maya and Theo home">M <span>&amp;</span> T</a><nav aria-label="Invitation"><a href="#story">Our story</a><a href="#details">The day</a><a href="#rsvp">RSVP</a></nav><span className="mast-date">20 November 2027</span></header>
 <section className="journey" ref={journey} aria-label="The colour pavilion">
 <div className="hero">
  <p className="invite-line">Together with our favourite people</p>
  <div className="title-block"><h1>Maya<br/> <span>&amp;</span> Theo</h1><div className="colour-strip" aria-hidden="true"><i/><i/><i/><i/><i/></div></div>
  <h2>A celebration<br/> of colour</h2>
  <p className="hero-date">20 November 2027<br/>Cape Town, South Africa</p>
  <a className="hero-link" href="#details">Join the celebration <span aria-hidden="true">↘</span></a>
 </div>
 <div className="pavilion-stage">
   <div className="pavilion-fallback" data-open={colour>=.5} aria-hidden="true"><picture className="closed-view"><source media="(max-width:600px)" srcSet="/colour/pavilion-closed-mobile.webp"/><img src="/colour/pavilion-closed.webp" alt=""/></picture><picture className="open-view"><source media="(max-width:600px)" srcSet="/colour/pavilion-open-mobile.webp"/><img src="/colour/pavilion-open.webp" alt=""/></picture></div><ColourPavilion journey={journey} position={colour}/>
   <button type="button" className="iris-control" role="slider" aria-label="Colour flower. Drag right to open or left to close. Arrow keys also work." aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(colour*100)} aria-valuetext={colour>.96?'Flower fully open':colour<.04?'Flower folded':Math.round(colour*100)+' percent open'}
   onPointerDown={e=>{if(e.pointerType==='mouse'&&e.button!==0)return;drag.current={x:e.clientX,start:colour};moved.current=false;e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={e=>{const d=drag.current;if(!d)return;const dx=e.clientX-d.x;if(moved.current||Math.abs(dx)>4){moved.current=true;setColour(colourDrag(d.start,dx))}}} onPointerUp={()=>{drag.current=null}} onPointerCancel={()=>{drag.current=null;moved.current=false}}
   onClick={e=>{if(!moved.current||e.detail===0)setColour(v=>v>.5?0:1);moved.current=false}}
   onKeyDown={e=>{if(['Home','End','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Escape'].includes(e.key)){e.preventDefault();setColour(v=>e.key==='Home'||e.key==='Escape'?0:e.key==='End'?1:clamp(v+(['ArrowUp','ArrowRight'].includes(e.key)?.1:-.1)))}}}><span className="iris-affordance"><span aria-hidden="true" className="drag-icon">↔</span><span><strong>{colour>.96?'In full colour':colour<.04?'Open the colour flower':'Unfold the colour flower'}</strong><small>Drag right to unfold, left to close</small></span><span className="meter" aria-hidden="true">{Math.round(colour*100)}%</span></span></button>
   <p className="stage-caption">An invitation unfolding in colour</p>
 </div>
 <article id="story" className="story"><p className="editorial-date">Our little story</p><h2>Life looks brighter<br/>with you</h2><p>We met over a shared love of colour, good food and getting lost in new places. Since then, we have collected the tiny moments that made a life together.</p><p>Now we're gathering the people who coloured those moments, in one courtyard, for one wonderful day.</p><figure className="rings"><img src="/colour/rings.webp" width="1217" height="1400" alt="Two real wedding rings nestled inside an orange chrysanthemum" loading="lazy"/><figcaption>A little joy in every shade. Photo by Avonne Stalling.</figcaption></figure><span className="sign">Maya &amp; Theo</span></article>
 </section>
 <section id="details" className="details"><header className="details-title"><div><p className="date-caption">{wedding.date}</p><h2>One wonderful day</h2></div><div className="venue"><p><strong>{wedding.location}</strong><br/>{wedding.area}</p><button className="quiet" onClick={saveDate} type="button">Save the date <span aria-hidden="true">↗</span></button></div></header><ol className="schedule">{itinerary.map(([time,title,copy])=><li key={time}><time>{time}</time><h3>{title}</h3><p>{copy}</p></li>)}</ol></section>
 <section className="questions"><h2>Before you arrive</h2><div className="faq-list">{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
 <section className="rsvp" id="rsvp"><div className="rsvp-title"><p>Kindly reply by {wedding.replyBy}</p><h2>Come as you are</h2><p>Bring your favourite colour, your dancing shoes and a little joy.</p></div>
 <form noValidate onSubmit={e=>{e.preventDefault();setAttempt(true);setReview(!Object.values(err).some(Boolean));setFeedback('')}}>
 <label htmlFor="guest-name">Your full name</label><input id="guest-name" autoComplete="off" maxLength={100} value={guest.name} aria-invalid={attempt&&!!err.name} aria-describedby={attempt&&err.name?'name-error':undefined} onChange={e=>update({name:e.target.value})}/>{attempt&&err.name&&<p id="name-error" className="error" role="alert">{err.name}</p>}
 <fieldset><legend>Will you join us?</legend><label className="radio"><input type="radio" name="attendance" checked={guest.attendance==='yes'} onChange={()=>update({attendance:'yes'})}/> Joyfully accept</label><label className="radio"><input type="radio" name="attendance" checked={guest.attendance==='no'} onChange={()=>update({attendance:'no'})}/> Regretfully decline</label>{attempt&&err.attendance&&<p role="alert" className="error">{err.attendance}</p>}</fieldset>
 {guest.attendance==='yes'&&<><label htmlFor="seats">Seats</label><select id="seats" value={guest.seats} onChange={e=>update({seats:Number(e.target.value)})}><option value={1}>One seat</option><option value={2}>Two seats</option></select>{attempt&&err.seats&&<p role="alert" className="error">{err.seats}</p>}<label htmlFor="diet">Dietary preferences (optional)</label><textarea id="diet" rows={3} maxLength={300} value={guest.diet} onChange={e=>update({diet:e.target.value})}/></>}
 <button type="submit" className="primary">Review response <span aria-hidden="true">→</span></button><p className="privacy">Your details stay on this page. Nothing is sent automatically.</p>
 {review&&<div className="review" aria-live="polite"><h3>Your prepared response</h3><pre>{composeResponse(guest)}</pre><button type="button" className="quiet" onClick={copy}>Copy response</button><p role="status">{feedback}</p></div>}
 </form><noscript><p>Enable JavaScript to prepare a response, or contact your hosts directly.</p></noscript></section>
 <footer><div className="monogram">M <span>&amp;</span> T</div><p>Here’s to a life in colour.</p><a href="#top">Back to top ↑</a></footer>
 </main>
}
