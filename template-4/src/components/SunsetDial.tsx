'use client';
import {useEffect,useRef,useState} from 'react';
import {journeyAt,phaseCaption,scrollProgress,clamp} from '@/features/golden-hour/scene/journey';
import {wedding} from '@/features/golden-hour/content';

export default function SunsetDial(){
 const journeyRef=useRef<HTMLDivElement>(null),stageRef=useRef<HTMLDivElement>(null),canvasRef=useRef<HTMLCanvasElement>(null);
 const phaseOverride=useRef<number|null>(null),drawRef=useRef<()=>void>(()=>{});
 const [phase,setPhase]=useState(10),[ready,setReady]=useState(false),[hydrated,setHydrated]=useState(false),[override,setOverride]=useState(false);
 const [state,setState]=useState<'loading'|'live'|'still'>('loading');
 const caption=phaseCaption(phase/100);
 useEffect(()=>{
  const journey=journeyRef.current,stage=stageRef.current,canvas=canvasRef.current;
  if(!journey||!stage||!canvas)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  let stop=false,initializing=false,world:Awaited<ReturnType<typeof import('@/features/golden-hour/scene/vineyard')['createVineyard']>>|null=null;
  let visible=true,frameId=0,progress=0,currentPhase=.1,lastShown=-1,time=0;
  let pointer={x:0,y:0},smoothPointer={x:0,y:0};
  const calcProgress=()=>scrollProgress(journey.getBoundingClientRect().top,journey.offsetHeight,stage.offsetHeight);
  const getTarget=()=>{const next=calcProgress();return {next,sun:phaseOverride.current??journeyAt(next).sunlight}};
  const draw=(stamp:number)=>{
   frameId=0;if(stop||!visible||document.hidden)return;
   const {next,sun}=getTarget();const delta=Math.min(350,Math.max(1,stamp-(time||stamp-16)));time=stamp;
   const smooth=1-Math.exp(-delta/105);
   progress+=(next-progress)*smooth;
   currentPhase+=(sun-currentPhase)*smooth;
   smoothPointer.x+=(pointer.x-smoothPointer.x)*smooth;smoothPointer.y+=(pointer.y-smoothPointer.y)*smooth;
   if(reduced.matches||!world){progress=next;currentPhase=sun;smoothPointer={x:0,y:0}}
   if(world&&!reduced.matches){world.resize(stage.clientWidth,stage.clientHeight);world.frame(progress,currentPhase,smoothPointer);}
   const percent=Math.round(sun*100);if(lastShown!==percent){lastShown=percent;setPhase(percent)}
   if(world&&!reduced.matches&&(Math.abs(next-progress)+Math.abs(sun-currentPhase)+Math.abs(pointer.x-smoothPointer.x)+Math.abs(pointer.y-smoothPointer.y)>.002))request();
  };
  const request=()=>{if(!stop&&!frameId)frameId=requestAnimationFrame(draw)};
  drawRef.current=request;
  const onPointer=(event:PointerEvent)=>{
   if(event.pointerType!=='mouse'||reduced.matches)return;
   const rect=stage.getBoundingClientRect();pointer={x:clamp((event.clientX-rect.left)/rect.width)*2-1,y:clamp((event.clientY-rect.top)/rect.height)*2-1};request();
  };
  const resetPointer=()=>{pointer={x:0,y:0};request()};
  const setStill=()=>{setReady(false);setState('still');const previous=world;world=null;previous?.dispose();request()};
  const contextLost=(event:Event)=>{event.preventDefault();setStill()};
  canvas.addEventListener('webglcontextlost',contextLost);
  const contextRestored=()=>{if(!reduced.matches&&!world)void init()};canvas.addEventListener('webglcontextrestored',contextRestored);
  async function init(){
   if(initializing)return;
   if(stop||reduced.matches){setStill();return}
   initializing=true;
   try {
    const {createVineyard}=await import('@/features/golden-hour/scene/vineyard');
    if(stop||reduced.matches)return;
    world=createVineyard(canvas!);
    const {next,sun}=getTarget();progress=next;currentPhase=sun;
    world.resize(stage!.clientWidth,stage!.clientHeight);world.frame(progress,currentPhase,pointer);
    if(stop){world.dispose();world=null;return}setReady(true);setState('live');request();
   } catch {if(!stop)setStill()} finally{initializing=false}
  }
  const onReduced=()=>{if(reduced.matches)setStill();else if(!world){setState('loading');void init()}};
  const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)request()},{rootMargin:'100px'});
  observer.observe(journey);
  const size=new ResizeObserver(request);size.observe(stage);
  window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',request);
  stage.addEventListener('pointermove',onPointer,{passive:true});stage.addEventListener('pointerleave',resetPointer);
  document.addEventListener('visibilitychange',request);reduced.addEventListener('change',onReduced);
  setHydrated(true);request();void init();
  return ()=>{
   stop=true;cancelAnimationFrame(frameId);window.removeEventListener('scroll',request);window.removeEventListener('resize',request);
   stage.removeEventListener('pointermove',onPointer);stage.removeEventListener('pointerleave',resetPointer);
   document.removeEventListener('visibilitychange',request);reduced.removeEventListener('change',onReduced);
   canvas.removeEventListener('webglcontextlost',contextLost);canvas.removeEventListener('webglcontextrestored',contextRestored);observer.disconnect();size.disconnect();world?.dispose();drawRef.current=()=>{};
  };
 },[]);
 function adjust(next:number){phaseOverride.current=next/100;setPhase(next);setOverride(true);drawRef.current()}
 function resume(){phaseOverride.current=null;setOverride(false);drawRef.current()}
 return (
  <div className="vineyard-journey" ref={journeyRef} data-renderer={state} data-evening={phase>62}>
   <div className="vineyard-stage" ref={stageRef} data-ready={ready} data-evening={phase>62}>
    <div className="vineyard-poster day-poster" aria-hidden="true"/>
    <div className="vineyard-poster evening-poster" aria-hidden="true"/>
    <canvas ref={canvasRef} className="vineyard-canvas" aria-hidden="true" tabIndex={-1}/>
    <div className="light-console">
     <div className="light-reading">
      <p className="light-time">{caption.time}</p>
      <p>{caption.label}</p>
     </div>
     <label htmlFor="sun-position">Follow the sun</label>
     <input id="sun-position" type="range" min={0} max={100} value={phase} disabled={!hydrated} onChange={event=>adjust(Number(event.target.value))} aria-valuetext={caption.label}/>
     <div className="dial-endpoints" aria-hidden="true"><span>Afternoon</span><span>Evening</span></div>
     {override?<button className="light-resume" type="button" onClick={resume}>Follow the journey again</button>:<p className="light-note">Move the sun or scroll to travel</p>}
    </div>
   </div>
   <div className="journey-overlays">
    <section className="journey-chapter opening" aria-labelledby="hero-title">
     <div className="hero-editorial">
      <p className="invite-line">Together with our families, we invite you to celebrate</p>
      <h1 id="hero-title">Mila <span>&amp;</span> Daniel</h1>
      <div className="hero-details"><p>{wedding.date}<br/>{wedding.location}</p><a className="hero-link" href="#rsvp">Join us at golden hour <span className="arrow-up" aria-hidden="true"/></a></div>
     </div>
     <a href="#story" className="journey-scroll">Walk through the vines <span className="arrow-down" aria-hidden="true"/></a>
    </section>
    <section className="journey-chapter story-moment" id="story" aria-labelledby="story-title">
     <div className="scene-copy story-copy">
      <h2 id="story-title">All the days<br/>led to this</h2>
      <p>We met over coffee on a rainy afternoon, and somehow every ordinary day after that felt a little more like home.</p>
      <p>From long drives into the mountains to dinners that lasted well past midnight, our favourite memories have always been made around the people we love.</p>
      <p>Now we get to gather everyone in one place, and we can’t imagine this day without you.</p>
      <p className="signature">With love, Mila &amp; Daniel</p>
     </div>
    </section>
    <section className="journey-chapter reception-moment" aria-labelledby="reception-title">
     <div className="scene-copy reception-copy">
      <p className="reception-cue">A toast in the vines at 17:30</p>
      <h2 id="reception-title">When the stars<br/>come out</h2>
      <p>After a sunset toast we gather around long tables, light the candles and dance together into the night.</p>
      <a className="hero-link" href="#day">Explore the celebration <span className="arrow-down" aria-hidden="true"/></a>
     </div>
    </section>
   </div>
  </div>
 );
}
