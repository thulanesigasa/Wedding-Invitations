'use client';
import {useCallback,useEffect,useRef,useState,type PointerEvent,type KeyboardEvent} from 'react';
import CityWorld from './CityWorld';
import CalendarExport from './CalendarExport';
import {chapterFor,clamp,scenes,photoRoot} from '@/lib/city-motion';
import {wedding} from '@/features/city-ceremony/content';

export default function CityJourney(){
 const track=useRef<HTMLElement>(null),stage=useRef<HTMLDivElement>(null);
 const settings=useRef({progress:0,orbitX:0,orbitY:0,reduced:false});
 const drag=useRef<{id:number;x:number;y:number;ox:number;oy:number}|null>(null);
 const [active,setActive]=useState(0);
 const [status,setStatus]=useState<'loading'|'ready'|'fallback'>('loading');
 const onStatus=useCallback((next:'ready'|'fallback')=>setStatus(next),[]);
 const [reduced,setReduced]=useState(false);
 const [dragging,setDragging]=useState(false);
 useEffect(()=>{
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  let raf=0;
  function readMotion(){settings.current.reduced=media.matches;setReduced(media.matches);if(media.matches){settings.current.orbitX=0;settings.current.orbitY=0;}}
  function readScroll(){
   if(!track.current||!stage.current||settings.current.reduced)return;
   const span=track.current.offsetHeight-stage.current.offsetHeight;
   if(span<=1)return;
   const p=clamp(-track.current.getBoundingClientRect().top/span);
   settings.current.progress=p;setActive(previous=>{const next=chapterFor(p);return next===previous?previous:next});
  }
  function handle(){cancelAnimationFrame(raf);raf=requestAnimationFrame(readScroll)}
  readMotion();readScroll();media.addEventListener('change',readMotion);
  window.addEventListener('scroll',handle,{passive:true});window.addEventListener('resize',handle);
  return()=>{cancelAnimationFrame(raf);media.removeEventListener('change',readMotion);window.removeEventListener('scroll',handle);window.removeEventListener('resize',handle)};
 },[]);
 function select(index:number){
  const next=Math.max(0,Math.min(scenes.length-1,index));
  settings.current.progress=next/(scenes.length-1);settings.current.orbitX=0;settings.current.orbitY=0;setActive(next);
  const el=track.current,hero=stage.current;
  if(el&&hero&&!settings.current.reduced){
   const distance=el.offsetHeight-hero.offsetHeight;
   if(distance>1)window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY+distance*next/(scenes.length-1),behavior:'smooth'});
  }
 }
 function start(event:PointerEvent<HTMLDivElement>){
  if(settings.current.reduced||status!=='ready'||event.button!==0)return;
  drag.current={id:event.pointerId,x:event.clientX,y:event.clientY,ox:settings.current.orbitX,oy:settings.current.orbitY};
  event.currentTarget.setPointerCapture(event.pointerId);setDragging(true);
 }
 function move(event:PointerEvent<HTMLDivElement>){
  const point=drag.current;if(!point||point.id!==event.pointerId)return;
  settings.current.orbitX=clamp(point.ox+(event.clientX-point.x)/175,-1,1);
  settings.current.orbitY=clamp(point.oy+(event.clientY-point.y)/160,-1,1);
 }
 function end(event:PointerEvent<HTMLDivElement>){
  if(drag.current?.id!==event.pointerId)return;
  drag.current=null;setDragging(false);
  if(event.currentTarget.hasPointerCapture(event.pointerId))event.currentTarget.releasePointerCapture(event.pointerId);
 }
 function keys(event:KeyboardEvent<HTMLDivElement>){
  if(event.target!==event.currentTarget)return;
  if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
   event.preventDefault();
   if(event.shiftKey&&!settings.current.reduced)settings.current.orbitX=clamp(settings.current.orbitX+(event.key==='ArrowRight'?.25:-.25),-1,1);
   else select(active+(event.key==='ArrowRight'?1:-1));
  }else if(event.key==='Home'||event.key==='End'){event.preventDefault();select(event.key==='Home'?0:scenes.length-1)}
 }
 return <section ref={track} className="city-journey" aria-labelledby="wedding-title" data-motion={reduced?'reduced':'full'}>
  <div className="city-stage" ref={stage}>
   <div className="city-stage-grid shell">
    <div className="journey-copy">
     <p className="hero-intro">Together with our families, we invite you to celebrate</p>
     <h1 id="wedding-title">Leila<br/><span>&amp; Sizwe</span></h1>
     <p className="hero-date"><time dateTime="2027-10-16">{wedding.day}</time><br/><span>{wedding.venue} · {wedding.district}</span></p>
     <div className="hero-actions"><a href="#rsvp" className="primary-button">Join the celebration <span aria-hidden="true">→</span></a><CalendarExport/></div>
    </div>
    <div className="journey-scene">
     <div className={'world-frame '+(dragging?'is-dragging':'')} data-world={status} data-view={active} tabIndex={status==='ready'?0:undefined} role="region" aria-label="Interactive architectural city journey with real photographic foreground. Arrow keys move between four locations; Shift and arrow keys orbit the city." onKeyDown={keys} onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={()=>{drag.current=null;setDragging(false)}}>
      <div className="world-fallback"><img src={photoRoot+"view-"+active+".webp"} width={923} height={600} alt={"Rendered architectural background: "+scenes[active].name}/></div>
      <CityWorld controls={settings} onStatus={onStatus}/>
      <div className="city-photo-print" aria-label={scenes[active].printTitle} key={scenes[active].photo}>
       <figure><img src={photoRoot+scenes[active].photo} width={1400} height={900} alt={scenes[active].description}/><figcaption>{scenes[active].printTitle}</figcaption></figure>
      </div>
     </div>
     <div className="scene-caption">
      <div aria-live="polite" aria-atomic="true"><h2>{scenes[active].name}</h2><p>{scenes[active].line}</p><span className="visually-hidden">{scenes[active].description}</span></div>
      <div className="scene-arrows" aria-label="Explore the city"><button type="button" onClick={()=>select(active-1)} disabled={active===0} aria-label="Previous city view">←</button><button type="button" onClick={()=>select(active+1)} disabled={active===scenes.length-1} aria-label="Next city view">→</button></div>
     </div>
     {status==='ready'&&!reduced&&<p className="journey-hint">Drag to look around · Scroll or use arrows to travel</p>}
    </div>
   </div>
   <a className="city-exit" href="#our-story">Discover our story <span aria-hidden="true">↓</span></a>
  </div>
 </section>;
}
