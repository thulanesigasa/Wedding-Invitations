'use client';
import {useRef,useState,type PointerEvent,useEffect} from 'react';
import Theatre from '@/components/Theatre';
import {itinerary,errors,replyText,calendar,curtainProgress,type Reply} from '@/lib/invitation';
const faq=[
 ['What should we wear?','Black tie is welcome. Choose an evening gown, formal suit or something equally celebratory in a colour that feels like you.'],
 ['May I bring a plus-one?','Please use the guest count on your invitation. Contact the couple directly if you need to clarify your party size.'],
 ['Where do I park?','The central city location has paid public parking nearby. Arrange a taxi or ride home if you plan to enjoy a drink.'],
 ['Do you have a gift registry?','Your company is the greatest gift. If you wish to give something, a handwritten note is always treasured.'],
];
export default function Page(){
 const [open,setOpen]=useState(.22);
 const drag=useRef<{x:number,value:number,moved:boolean}|null>(null);
 const [reply,setReply]=useState<Reply>({name:'',attendance:'',guests:1,diet:''});
 const [validation,setValidation]=useState<ReturnType<typeof errors>>({});
 const [review,setReview]=useState(false),[copy,setCopy]=useState('');
 const reviewRef=useRef<HTMLHeadingElement>(null);
 const formRef=useRef<HTMLFormElement>(null);
 useEffect(()=>{if(review)reviewRef.current?.focus()},[review]);
 const set=<K extends keyof Reply>(key:K,val:Reply[K])=>{setReply(v=>({...v,[key]:val}));setValidation(v=>({...v,[key]:undefined}));setCopy('')};
 const start=(e:PointerEvent<HTMLButtonElement>)=>{if(e.button!==0)return;drag.current={x:e.clientX,value:open,moved:false};e.currentTarget.setPointerCapture(e.pointerId)};
 const move=(e:PointerEvent<HTMLButtonElement>)=>{const v=drag.current;if(!v)return;const dx=e.clientX-v.x;if(Math.abs(dx)>5)v.moved=true;if(v.moved)setOpen(curtainProgress(v.value,dx,window.innerWidth))};
 const end=()=>{const v=drag.current;if(v?.moved)setOpen(n=>n>.49?1:0);drag.current=v?.moved?{...v,moved:true}:null};
 const toggle=(e:React.MouseEvent)=>{if(e.detail!==0&&drag.current?.moved){drag.current=null;return}drag.current=null;setOpen(v=>v>.5?0:1)};
 const submit=(e:React.FormEvent)=>{e.preventDefault();const v=errors(reply);setValidation(v);if(Object.keys(v).length){requestAnimationFrame(()=>formRef.current?.querySelector<HTMLElement>('input[aria-invalid="true"],select[aria-invalid="true"],textarea[aria-invalid="true"]')?.focus());return}setReview(true);setCopy('')};
 const download=()=>{const blob=new Blob([calendar()],{type:'text/calendar;charset=utf-8'}),url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='amara-and-julian.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
 const copyReply=async()=>{try{await navigator.clipboard.writeText(replyText(reply));setCopy('Response copied. Share it directly with the couple.')}catch{setCopy('Select and copy the response below.')}};
 return <>
 <a className="skip" href="#details">Skip to wedding details</a>
 <Theatre open={open}/>
 <header className="navigation"><a href="#top" className="monogram" aria-label="Amara and Julian, top">A<span>&</span>J</a><nav aria-label="Wedding navigation"><a href="#details">The evening</a><a href="#guests">Guest details</a><a className="nav-rsvp" href="#rsvp">RSVP <span aria-hidden="true">↗</span></a></nav></header>
 <main id="top">
  <section className="hero" aria-labelledby="hero-title">
   <div className="hero-copy"><div className="title-date">23 October 2027 <span/> Cape Town</div><h1 id="hero-title">The Velvet<br/><i>Evening</i></h1><div className="names">Amara <span>&</span> Julian</div><p>Join us for vows beneath the theatre lights, a candlelit supper and an unforgettable evening.</p><a className="primary" href="#details">Discover the evening <span aria-hidden="true">↓</span></a></div>
   <div className="stage-space">
    <div className="stage-label"><span>One evening.</span><span>Two hearts.</span></div>
    <button className="curtain-pull" aria-label={open>.5?'Close the curtain':'Open the curtain'} aria-pressed={open>.5} onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={()=>drag.current=null} onClick={toggle}>
    <span className="cord" aria-hidden="true"/><span className="tassel" aria-hidden="true"/><span className="pull-text">{open>.5?'Close curtain':'Pull to open'} <span aria-hidden="true">↔</span></span></button>
   </div>
   <span className="hero-program">The Bellamy Theatre <span> / </span> Reception follows</span>
  </section>
  <section className="theatre-story" id="details">
   <div className="story-copy"><span className="small-rule" aria-hidden="true"/><h2>A love story<br/>on centre stage</h2><p>From our first conversation to this moment, the best part of our story has always been the people beside us. We would be honoured to have you in the audience as we begin our next chapter.</p><p className="signature">With all our love, A & J</p></div>
   <figure className="ring-frame"><img src="/templates/velvet-evening/rings.webp" alt="Gold and diamond wedding rings in a velvet jewellery box with pearls" width="792" height="1050" loading="lazy"/><figcaption>A promise made for a lifetime.</figcaption></figure>
  </section>
  <section className="programme" aria-labelledby="programme-title">
   <div className="programme-heading"><div><p className="day">Saturday, 23 October</p><h2 id="programme-title">The programme</h2></div><button type="button" className="plain-action" onClick={download}>Add to calendar <span aria-hidden="true">↓</span></button></div>
   <div className="programme-content"><div className="venue"><span className="small-rule"/><h3>The Bellamy<br/>Theatre</h3><p>Cape Town, South Africa</p><p className="venue-note">An illustrative venue. Confirm final location with the couple.</p><div className="dress"><span>Dress code</span><strong>Evening formal</strong></div></div>
   <ol className="itinerary">{itinerary.map(o=><li key={o.time}><time>{o.time}</time><div><h3>{o.name}</h3><p>{o.detail}</p></div></li>)}</ol></div>
  </section>
  <section className="guests" id="guests"><div><h2>Before the<br/>curtain rises</h2><p>Everything you'll need for a wonderful evening together.</p></div><div className="faq">{faq.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></section>
  <section className="rsvp" id="rsvp" aria-labelledby="rsvp-title"><aside><h2 id="rsvp-title">A seat<br/>for you</h2><p>Kindly prepare your reply by 23 September 2027. Share it directly with us.</p><span className="aside-date">23.10.27</span></aside><div className="rsvp-form">{review?<div className="review"><h3 ref={reviewRef} tabIndex={-1}>Your response is ready</h3><p>Nothing has been sent. Review, copy and share your response with Amara and Julian.</p><pre>{replyText(reply)}</pre><div className="form-actions"><button type="button" className="secondary" onClick={()=>setReview(false)}>Edit response</button><button type="button" className="form-submit" onClick={copyReply}>Copy response</button></div><p className="feedback" role="status">{copy}</p></div>:<form noValidate ref={formRef} onSubmit={submit}>
    <h3>Reserve your evening</h3>
    <label htmlFor="guest-name">Your name</label><input id="guest-name" autoComplete="off" value={reply.name} maxLength={100} onChange={e=>set('name',e.target.value)} aria-invalid={!!validation.name} aria-describedby={validation.name?'name-error':undefined}/>{validation.name&&<p id="name-error" className="error">{validation.name}</p>}
    <fieldset aria-invalid={!!validation.attendance}><legend>Will you join us?</legend><div className="radio-row">{[['attending','With pleasure'],['declining','Regretfully decline']].map(([v,t])=><label key={v} className="radio"><input type="radio" name="attendance" value={v} checked={reply.attendance===v} onChange={()=>set('attendance',v)} aria-invalid={!!validation.attendance} aria-describedby={validation.attendance?'attendance-error':undefined}/>{t}</label>)}</div>{validation.attendance&&<p id="attendance-error" className="error">{validation.attendance}</p>}</fieldset>
    {reply.attendance==='attending'&&<div className="conditional"><label htmlFor="guests-count">Guests including you</label><select id="guests-count" value={reply.guests} onChange={e=>set('guests',+e.target.value)} aria-invalid={!!validation.guests}>{[1,2,3,4].map(n=><option key={n}>{n}</option>)}</select>{validation.guests&&<p className="error">{validation.guests}</p>}<label htmlFor="diet">Dietary requirements <span>(optional)</span></label><textarea id="diet" rows={3} value={reply.diet} maxLength={300} onChange={e=>set('diet',e.target.value)} aria-invalid={!!validation.diet}/>{validation.diet&&<p className="error">{validation.diet}</p>}</div>}
    <button className="form-submit" type="submit">Review my response <span aria-hidden="true">→</span></button><p className="privacy">Your information stays on this page until you share it.</p>
  </form>}</div></section>
 </main>
 <footer><a className="monogram" href="#top">A<span>&</span>J</a><p>Until the curtain rises.</p><a href="#top">Return to top ↑</a></footer>
 </>
}
