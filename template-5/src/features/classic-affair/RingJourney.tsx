'use client';

import {useEffect,useRef,useState} from 'react';
import type {ReactNode} from 'react';
import {clamp} from './journey-motion';
import {wedding} from './content';

export default function RingJourney({calendar}:{calendar:ReactNode}){
  const journey=useRef<HTMLElement>(null);
  const canvas=useRef<HTMLCanvasElement>(null);
  const openedRef=useRef(false);
  const pointer=useRef({x:0,y:0});
  const [opened,setOpened]=useState(false);
  const [rendered,setRendered]=useState(false);
  const [chapter,setChapter]=useState(0);
  useEffect(()=>{
    const root=journey.current, surface=canvas.current;if(!root||!surface)return;
    const prefers=window.matchMedia('(prefers-reduced-motion: reduce)');
    let destroy:(()=>void)|undefined;let disabled=false;let cancelled=false;let revision=0;
    let progress=0;
    function scroll(){
      if(!root)return;
      const bounds=root.getBoundingClientRect();
      progress=clamp(-bounds.top/Math.max(1,bounds.height-window.innerHeight));
      setChapter(progress<.29?0:progress<.74?1:2);
    }
    const shutdown=()=>{destroy?.();destroy=undefined;setRendered(false);};
    async function setup(){
      const pass=++revision;shutdown();
      if(prefers.matches||disabled||cancelled)return;
      try {
        const {mountRingScene}=await import('./ring-scene');
        if(cancelled||pass!==revision||prefers.matches||!surface)return;
        const stopped=()=>{
          disabled=true;shutdown();
        };
        destroy=mountRingScene(surface,()=>({
          progress,opened:openedRef.current,
          x:pointer.current.x,y:pointer.current.y,mobile:window.innerWidth<760
        }),stopped);
        setRendered(true);
      } catch {disabled=true;shutdown();}
    }
    scroll();void setup();
    window.addEventListener('scroll',scroll,{passive:true});
    window.addEventListener('resize',scroll,{passive:true});
    prefers.addEventListener('change',setup);
    return ()=>{cancelled=true;revision++;destroy?.();window.removeEventListener('scroll',scroll);window.removeEventListener('resize',scroll);prefers.removeEventListener('change',setup);};
  },[]);
  const toggle=()=>{setOpened(value=>{openedRef.current=!value;return !value;});};
  return <section className="ring-journey" ref={journey} aria-label="The invitation and our story" data-rendered={rendered} data-chapter={chapter} data-open={opened}
    onPointerMove={event=>{if(event.pointerType!=='mouse')return;const bounds=event.currentTarget.getBoundingClientRect();pointer.current={x:clamp((event.clientX-bounds.left)/bounds.width*2-1,-1,1),y:clamp(event.clientY/window.innerHeight*2-1,-1,1)};}}
    onPointerLeave={()=>{pointer.current={x:0,y:0};}}>
    <div className="journey-stage" aria-hidden="true">
      <div className="stage-type">E <span>&amp;</span> J</div>
      <div className="static-keepsake">
        <img className="poster poster-closed" src="/templates/classic-affair/keepsake-closed.webp" width="960" height="800" alt=""/>
        <img className="poster poster-open" src="/templates/classic-affair/keepsake-open.webp" width="960" height="800" alt=""/>
        <img className="poster poster-rings" src="/templates/classic-affair/keepsake-rings.webp" width="960" height="800" alt=""/>
      </div>
      <canvas ref={canvas} className="ring-canvas"/>
      <figure className="photographic-print">
        <div className="print-image">
          <img className="print-macro" src="/templates/classic-affair/rings-macro-print.webp" width="1012" height="440" alt=""/>
          <img className="print-ceremony" src="/templates/classic-affair/ceremony-inspiration.webp" width="1320" height="880" alt=""/>
          <img className="print-gold" src="/templates/classic-affair/rings-gold-print.webp" width="520" height="370" alt=""/>
        </div>
        <figcaption>{chapter===1?'Ceremony detail':chapter===2?'Gold bands':'Ring detail'} <span>Photographic inspiration</span></figcaption>
      </figure>
      <span className="stage-caption">A Classic Affair<span> — </span> 23.10.27</span>
    </div>
    <section className="journey-chapter hero-chapter" aria-labelledby="hero-title">
      <div className="chapter-copy">
        <p className="invite-line">Together with our families, we invite you to the wedding of</p>
        <h1 id="hero-title">Elena <span>&amp;</span><br/>James</h1>
        <p className="sr-only">Authentic ring photography is presented as an illustrative keepsake print in the foreground. The photographs do not depict the fictional couple or their actual venue.</p>
        <p className="hero-date">23 October 2027 <span aria-hidden="true"> / </span> Franschhoek</p>
        <button className="case-button" type="button" aria-expanded={opened} aria-controls="case-note" onClick={toggle}>{opened?'Close the ring case':'Open the ring case'} <span aria-hidden="true">{opened?'−':'+'}</span></button>
        <div id="case-note" className="case-note" role="status">{opened?'Two rings, one promise. The honour of your presence is requested.':'A keepsake of the promises we will make. Open the case to discover the rings.'}</div>
        <a className="hero-link" href="#celebration">Discover the celebration <span aria-hidden="true">↓</span></a>
      </div>
      <button className="case-object" type="button" tabIndex={-1} aria-label={opened?'Close the ring case':'Open the ring case'} onClick={toggle}/>
    </section>
    <section id="celebration" className="journey-chapter celebration-chapter" aria-labelledby="celebration-title">
      <div className="chapter-copy">
        <h2 id="celebration-title">A day to<br/>remember</h2>
        <p className="lede">{wedding.date}<br/>{wedding.location}</p>
        <p>We would be honoured to have you beside us as we make our promises, raise a glass and share a beautiful evening with the people who matter most.</p>
        <div className="chapter-calendar">{calendar}</div>
        <a href="#schedule-title" className="hero-link">The order of the day <span aria-hidden="true">↓</span></a>
      </div>
    </section>
    <section className="journey-chapter story-chapter" aria-labelledby="story-title">
      <div className="chapter-copy">
        <h2 id="story-title">A life<br/>together</h2>
        <p>Our first conversation lasted until the restaurant closed. Since then, we have found the extraordinary in the everyday: Sunday mornings, long walks and dinners with friends.</p>
        <p>With our families and favourite people beside us, we are ready for the next chapter. Thank you for being part of our story.</p>
        <p className="signature">Elena &amp; James</p>
        <a className="hero-link" href="#schedule-title">Discover the day <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  </section>;
}
