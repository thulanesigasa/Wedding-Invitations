'use client';
import {useEffect,useRef,useState} from 'react';
import {clamp,journeyProgress,stops} from './journey';
import type {Shore} from './shore-scene';

export default function CoastalJourney(){
 const root=useRef<HTMLElement>(null),canvas=useRef<HTMLCanvasElement>(null),sceneRef=useRef<Shore|null>(null),stage=useRef<HTMLDivElement>(null);
 const [chapter,setChapter]=useState(0),[ready,setReady]=useState(false),[still,setStill]=useState(false),[hydrated,setHydrated]=useState(false);
 const desired=useRef(0),azimuth=useRef(0),drag=useRef<{id:number,x:number,start:number}|null>(null),currentChapter=useRef(0);
 const active=useRef(true);
 useEffect(()=>{
  let disposed=false,contextLost=false,raf=0,resize:ResizeObserver|null=null,visibility:IntersectionObserver|null=null,scene:Shore|null=null;
  const element=root.current,cv=canvas.current,frame=stage.current;if(!element||!cv||!frame)return;
  const mq=matchMedia('(prefers-reduced-motion: reduce)');let motion=mq.matches;setStill(motion);setHydrated(true);
  let progress=0,angle=0,last=0,dirty=true;
  function collect(){const panels=Array.from(element!.querySelectorAll<HTMLElement>('[data-chapter]'));const anchors=panels.map(p=>p.getBoundingClientRect().top+window.scrollY);
   const marker=window.scrollY+(innerWidth<=760?innerHeight*.53:innerHeight*.15);
   desired.current=journeyProgress(anchors,marker);const next=Math.round(desired.current);
   if(next!==currentChapter.current){currentChapter.current=next;setChapter(next);azimuth.current=0;}dirty=true;
  }
  function render(now:number){if(disposed||!scene)return;const dt=Math.min(.3,(now-last)/1000||.016);last=now;
   const settling=!motion&&(Math.abs(progress-desired.current)>.0007||Math.abs(angle-azimuth.current)>.0007);
   if(active.current&&!document.hidden&&(!motion||dirty||settling)){progress=motion?Math.round(desired.current):progress+(desired.current-progress)*(1-Math.exp(-dt*5));angle=motion?0:angle+(azimuth.current-angle)*(1-Math.exp(-dt*9));
   if(Math.abs(progress-desired.current)<.001&&!motion)progress=desired.current;if(Math.abs(angle-azimuth.current)<.001)angle=azimuth.current;
   scene.draw(progress,angle,motion?0:now/1000);dirty=false;}raf=requestAnimationFrame(render);}
  function onMotion(){motion=mq.matches;setStill(motion);dirty=true;azimuth.current=0;}
  function onVisibility(){dirty=true;}
  function lost(event:Event){event.preventDefault();contextLost=true;setReady(false);scene?.dispose();scene=null;sceneRef.current=null;cancelAnimationFrame(raf);}
  cv.addEventListener('webglcontextlost',lost);
  window.addEventListener('scroll',collect,{passive:true});window.addEventListener('resize',collect);document.addEventListener('visibilitychange',onVisibility);mq.addEventListener('change',onMotion);
  collect();
  void import('./shore-scene').then(async ({makeShore})=>{if(disposed)return;try{const loaded=await makeShore(cv);if(disposed||contextLost){loaded.dispose();return;}scene=loaded;sceneRef.current=scene;progress=motion?Math.round(desired.current):desired.current;scene.draw(progress,0,0);setReady(true);
   resize=new ResizeObserver(()=>{scene?.resize();dirty=true;});resize.observe(cv);
   visibility=new IntersectionObserver(entries=>{active.current=entries[0].isIntersecting;dirty=true;},{rootMargin:'80px'});visibility.observe(frame);
   raf=requestAnimationFrame(render);}catch{setReady(false);}}).catch(()=>setReady(false));
  return ()=>{disposed=true;cancelAnimationFrame(raf);resize?.disconnect();visibility?.disconnect();scene?.dispose();sceneRef.current=null;cv.removeEventListener('webglcontextlost',lost);window.removeEventListener('scroll',collect);window.removeEventListener('resize',collect);document.removeEventListener('visibilitychange',onVisibility);mq.removeEventListener('change',onMotion);};
 },[]);
 return <section className="journey" ref={root} aria-label="Journey along the coast" data-hydrated={hydrated}>
  <div className="journey-chapters">
   <div className="journey-chapter first-chapter" id="arrival" data-chapter>
    <h1 id="couple">Nia <span>&amp;</span><br/>Luca</h1>
    <p className="hero-date"><time dateTime="2027-12-11">11 December 2027</time> <span aria-hidden="true">/</span> Hermanus</p>
    <p className="hero-message">Together with our families, we would love you to celebrate with us by the sea.</p>
    <a className="button" href="#rsvp">Respond to our invitation <span className="arrow-ne" aria-hidden="true" /></a>
    <a className="journey-scroll" href="#story"><span aria-hidden="true">↓</span> Follow the shoreline</a>
   </div>
   <div className="journey-chapter story-chapter" id="story" data-chapter>
    <h2>Always drawn<br/>to the sea</h2>
    <p className="story-lead">We met on a road trip along the coast, where an unplanned stop became the beginning of our story.</p>
    <p>Years later, our favourite days still start with coffee, a long walk beside the water and plans that grow into adventures. The ocean has always been our place to slow down and find each other again.</p>
    <p>This December we will be beside the sea with the people we love. We are so excited to share our favourite place, a beautiful meal and a lifetime's worth of happy memories with you.</p>
    <p className="keepsake-credit">Photographic wedding-ring detail by Marcio Norris.</p>
   </div>
   <div className="journey-chapter terrace-chapter" id="terrace" data-chapter>
    <h2>Meet us at<br/>The Tide House</h2>
    <p className="story-lead">The terrace is where we'll say our vows, surrounded by the sea and everyone we love.</p>
    <p>Our day starts at 15:30, overlooking Hermanus. Take your time getting here, breathe in the coastal air and make a weekend of it.</p>
    <a className="button" href="#day">Discover the day <span aria-hidden="true">↓</span></a>
   </div>
  </div>
  <div className="journey-stage" ref={stage}>
   <div className="journey-image">
   <div className="stage-fallback" aria-hidden="true" data-scene={chapter}><div className="fallback-keepsake"><img src="/templates/coastal-vows/shore.webp" width="240" height="240" alt=""/></div></div>
   <canvas ref={canvas} className={'shore-canvas'+(ready?' live':'')} aria-hidden="true" tabIndex={-1}
    onPointerDown={e=>{if(still||!ready||!e.isPrimary||e.button!==0)return;drag.current={id:e.pointerId,x:e.clientX,start:azimuth.current};e.currentTarget.setPointerCapture(e.pointerId);}}
    onPointerMove={e=>{if(drag.current?.id===e.pointerId)azimuth.current=clamp(drag.current.start+(e.clientX-drag.current.x)*.004,-.36,.36);}}
    onPointerUp={e=>{if(drag.current?.id===e.pointerId){drag.current=null;if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);}}}
    onPointerCancel={()=>{drag.current=null;}} onLostPointerCapture={()=>{drag.current=null;}}/>
   <div className="stage-top"><span>Hermanus, South Africa</span><span>34° 25′ S&nbsp; 19° 14′ E</span></div>
   </div>
   <div className="scene-controls" aria-label="Coastal scene controls">
    <div className="scene-heading"><span aria-live="polite">{stops[chapter].name}</span><span>{ready&&!still?'Drag to look around':'Coastal view'}</span></div>
    <div className="scene-buttons">{stops.map((stop,index)=><a key={stop.name} href={["#arrival","#story","#terrace"][index]} aria-current={chapter===index?'step':undefined} aria-label={'Visit '+stop.name} onClick={()=>{azimuth.current=0;}}>{stop.name}</a>)}</div>
    {ready&&!still&&<div className="orbit-actions"><button type="button" aria-label="Look left" onClick={()=>{azimuth.current=clamp(azimuth.current-.14,-.36,.36);}}>←</button><button type="button" aria-label="Reset view" onClick={()=>{azimuth.current=0;}}>Centre view</button><button type="button" aria-label="Look right" onClick={()=>{azimuth.current=clamp(azimuth.current+.14,-.36,.36);}}>→</button></div>}
   </div>
  </div>
 </section>;
}
