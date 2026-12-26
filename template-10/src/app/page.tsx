'use client';
import {useRef,useState,useEffect,type PointerEvent} from 'react';
import Chapel from '@/components/Chapel';
import {itinerary,errors,replyText,calendar,bellPull,ringsOnRelease,type Reply} from '@/lib/invitation';
const faq=[
 ['What should I wear?','Garden formal, with comfortable shoes for the path to the chapel. Afternoons can be warm and evenings cool.'],
 ['Can I bring a guest?','Please follow the guest count on your invitation. Ask Elise and Noah directly if you need to clarify.'],
 ['Where should I park?','Confirm the location and available parking with the couple before travelling.'],
 ['Are children welcome?','Please check the names on your invitation with the couple.'],
];
export default function Page(){
 const [pull,setPull]=useState(0),[rung,setRung]=useState(0);
 const gesture=useRef<{y:number;amount:number;moved:boolean}|null>(null);
 const [reply,setReply]=useState<Reply>({name:'',attendance:'',guests:1,diet:''});
 const [validation,setValidation]=useState<ReturnType<typeof errors>>({});
 const [review,setReview]=useState(false),[copy,setCopy]=useState('');
 const heading=useRef<HTMLHeadingElement>(null),form=useRef<HTMLFormElement>(null);
 useEffect(()=>{if(review)heading.current?.focus()},[review]);
 const set=<K extends keyof Reply>(key:K,val:Reply[K])=>{setReply(v=>({...v,[key]:val}));setValidation(v=>({...v,[key]:undefined}));setCopy('')};
 const down=(e:PointerEvent<HTMLButtonElement>)=>{if(e.button!==0)return;gesture.current={y:e.clientY,amount:0,moved:false};e.currentTarget.setPointerCapture(e.pointerId)};
 const move=(e:PointerEvent<HTMLButtonElement>)=>{const g=gesture.current;if(!g)return;const dy=e.clientY-g.y;if(Math.abs(dy)>5)g.moved=true;g.amount=bellPull(dy);setPull(g.amount)};
 const up=()=>{const g=gesture.current;setPull(0);if(g?.moved&&ringsOnRelease(g.amount))setRung(v=>v+1)};
 const click=(e:React.MouseEvent)=>{if(e.detail===0||!gesture.current?.moved)setRung(v=>v+1);gesture.current=null};
 const submit=(e:React.FormEvent)=>{e.preventDefault();const v=errors(reply);setValidation(v);if(Object.keys(v).length){form.current?.querySelector<HTMLElement>(v.name?'#name':v.attendance?'input[name="attendance"]':v.guests?'#guests-count':'#diet')?.focus();return}setReview(true);setCopy('')};
 const download=()=>{const url=URL.createObjectURL(new Blob([calendar()],{type:'text/calendar;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='elise-and-noah.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
 const copyReply=async()=>{try{await navigator.clipboard.writeText(replyText(reply));setCopy('Response copied. Share it directly with the couple.')}catch{setCopy('Select and copy the response below.')}};
 return <>
 <a className="skip" href="#details">Skip to wedding details</a>
 <header><a className="brand" href="#top" aria-label="Elise and Noah, top">E & N</a><nav aria-label="Wedding navigation"><a href="#details">The day</a><a href="#guests">Guest details</a><a href="#rsvp">RSVP</a></nav></header>
 <main id="top">
  <section className="title"><p>15 May 2027 · Franschhoek</p><h1>Elise <span>&</span> Noah</h1><p className="invited">Together with our families, we invite you to celebrate our wedding.</p></section>
  <section className="chapel-journey" aria-label="Little White Chapel journey">
   <div className="sticky-scene">
    <Chapel pull={pull} rung={rung}/>
    <div className="scene-text"><h2>Little White Chapel</h2><p>A small place, a lifetime of promises.</p></div>
    <button className={'rope '+(pull>.1?'pulling':'')} aria-label="Ring the chapel bell" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={()=>{gesture.current=null;setPull(0)}} onClick={click}>
     <span className="rope-line" aria-hidden="true"/><span className="rope-knot" aria-hidden="true"/><span>Pull the bell rope</span>
    </button>
    <figure className="scene-print"><img src="/templates/little-white-chapel/rings.webp" alt="Two wedding rings resting on linen among white flowers" width="1200" height="800"/><figcaption>A little token of forever</figcaption></figure><span className="scroll-guide">Walk down the aisle ↓</span>
   </div>
  </section>
  <p className="sr-only" role="status">{rung>0?'The chapel bell rang '+rung+(rung===1?' time.':' times.'):''}</p>
  <section className="vows" id="details">
   <h2>To have and to hold</h2>
   <p>From the ordinary mornings to the extraordinary moments, we've found a home in one another. We'd love to have the people closest to us there as we make our promises.</p>
   <p className="signature">With love, Elise & Noah</p>
  </section>
  <section className="day narrow" aria-labelledby="day-title">
   <h2 id="day-title">The wedding day</h2><p className="date">Saturday, 15 May 2027</p><p>Little White Chapel · Franschhoek, South Africa</p><p className="note">Illustrative venue. Confirm final location with the couple.</p>
   <ol>{itinerary.map(x=><li key={x.time}><time>{x.time}</time><div><h3>{x.name}</h3><p>{x.detail}</p></div></li>)}</ol>
   <button onClick={download} className="text-button">Add to calendar ↓</button>
  </section>
  <section className="narrow guest-info" id="guests"><h2>Good to know</h2><div>{faq.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></section>
  <section className="rsvp" id="rsvp"><div className="narrow"><h2>Will you be there?</h2><p>Kindly prepare your reply by 15 April 2027. Share it directly with Elise and Noah.</p>
  {review?<div className="reply-review"><h3 ref={heading} tabIndex={-1}>Your response is ready</h3><p>Nothing has been sent. Review, copy and share your response with the couple.</p><pre>{replyText(reply)}</pre><div className="actions"><button type="button" className="text-button" onClick={()=>setReview(false)}>Edit response</button><button className="primary" type="button" onClick={copyReply}>Copy response</button></div><p role="status">{copy}</p></div>:
   <form noValidate ref={form} onSubmit={submit}>
    <label htmlFor="name">Your name</label><input id="name" value={reply.name} autoComplete="off" maxLength={100} onChange={e=>set('name',e.target.value)} aria-invalid={!!validation.name} aria-describedby={validation.name?'name-error':undefined}/>{validation.name&&<p className="error" id="name-error">{validation.name}</p>}
    <fieldset><legend>Will you join us?</legend>{[['attending','With pleasure'],['declining','Regretfully decline']].map(([v,t])=><label className="radio" key={v}><input type="radio" name="attendance" value={v} checked={reply.attendance===v} onChange={()=>set('attendance',v)} aria-invalid={!!validation.attendance} aria-describedby={validation.attendance?'attendance-error':undefined}/>{t}</label>)}{validation.attendance&&<p className="error" id="attendance-error">{validation.attendance}</p>}</fieldset>
    {reply.attendance==='attending'&&<><label htmlFor="guests-count">Guests including you</label><select id="guests-count" value={reply.guests} onChange={e=>set('guests',+e.target.value)} aria-invalid={!!validation.guests}>{[1,2,3,4].map(n=><option key={n}>{n}</option>)}</select>{validation.guests&&<p className="error">{validation.guests}</p>}<label htmlFor="diet">Dietary requirements (optional)</label><textarea id="diet" rows={3} value={reply.diet} maxLength={300} onChange={e=>set('diet',e.target.value)} aria-invalid={!!validation.diet}/>{validation.diet&&<p className="error">{validation.diet}</p>}</>}
    <button className="primary" type="submit">Review my response →</button><p className="note">Your information stays on this page until you share it.</p>
   </form>}
  </div></section>
 </main><footer><a href="#top" className="brand">E & N</a><p>We can't wait to see you.</p><a href="#top">Back to top ↑</a></footer>
 </>
}
