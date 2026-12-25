'use client';

import {useEffect,useRef,useState} from 'react';
import type {ReactNode} from 'react';
import {clamp,photographPose} from './journey-motion';
import {wedding} from './content';

export default function RingJourney({calendar}:{calendar:ReactNode}){
  const journey=useRef<HTMLElement>(null);
  const canvas=useRef<HTMLCanvasElement>(null);
  const openedRef=useRef(false);
  const chapterRef=useRef(0);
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
      const pose=photographPose(progress);chapterRef.current=pose.chapter;
      setChapter(pose.chapter);
      // Keep every photograph in the same persistent spatial stage. The
      // camera drifts continuously with actual scroll even within chapters.
      root.style.setProperty('--photo-zoom',prefers.matches?'1':String(pose.zoom));
      root.style.setProperty('--photo-drift',prefers.matches?'0%':pose.drift+'%');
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
          opened:openedRef.current,active:chapterRef.current===0,
          x:pointer.current.x,y:pointer.current.y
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
      <div className="photo-window">
        <img className="journey-photo photo-macro" src="/templates/classic-affair/rings-macro.webp" width="1236" height="1600" alt="" fetchPriority="high"/>
        <img className="journey-photo photo-keepsake" src="/templates/classic-affair/rings-keepsake.webp" width="1560" height="1034" alt=""/>
        <img className="journey-photo photo-ceremony" src="/templates/classic-affair/ceremony-inspiration.webp" width="1320" height="880" alt=""/>
        <img className="journey-photo photo-story" src="/templates/classic-affair/rings-story.webp" width="907" height="1200" alt=""/>
        <span className="photo-credit">Photographic inspiration</span>
      </div>
      <div className="case-stage">
        <div className="static-case">
          <div className="case-base"><img src="/templates/classic-affair/rings-keepsake.webp" width="1560" height="1034" alt=""/></div>
          <div className="case-lid"><span>E &amp; J</span></div>
        </div>
        <canvas ref={canvas} className="ring-canvas"/>
      </div>
      <span className="stage-caption">A Classic Affair<span> — </span> 23.10.27</span>
    </div>
    <section className="journey-chapter hero-chapter" aria-labelledby="hero-title">
      <div className="chapter-copy">
        <p className="invite-line">Together with our families, we invite you to the wedding of</p>
        <h1 id="hero-title">Elena <span>&amp;</span><br/>James</h1>
        <p className="sr-only">Photographic inspiration: a close-up of real wedding rings. The illustrative photos do not depict this fictional couple or their actual venue.</p>
        <p className="hero-date">23 October 2027 <span aria-hidden="true"> / </span> Franschhoek</p>
        <button className="case-button" type="button" aria-expanded={opened} aria-controls="case-note" onClick={toggle}>{opened?'Close the ring case':'Open the ring case'} <span aria-hidden="true">{opened?'−':'+'}</span></button>
        <div id="case-note" className="case-note" role="status">{opened?'Two rings, one promise. The honour of your presence is requested.':'Open the keepsake to discover a photograph of the rings.'}</div>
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
