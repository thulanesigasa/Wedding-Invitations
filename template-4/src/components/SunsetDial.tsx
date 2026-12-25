'use client';
import {useEffect,useRef,useState} from 'react';
import {journeyAt,phaseCaption,scrollProgress,clamp} from '@/features/golden-hour/scene/journey';
import {photographs,photoFrames,photoPath} from '@/features/golden-hour/scene/photographs';
import {keepsakePose,keepsakeLighting} from '@/features/golden-hour/scene/keepsake';
import {wedding} from '@/features/golden-hour/content';

export default function SunsetDial(){
 const journeyRef=useRef<HTMLDivElement>(null),stageRef=useRef<HTMLDivElement>(null),canvasRef=useRef<HTMLCanvasElement>(null),photoRef=useRef<HTMLDivElement>(null),keepsakeRef=useRef<HTMLElement>(null);
 const phaseOverride=useRef<number|null>(null),drawRef=useRef<()=>void>(()=>{});
 const [phase,setPhase]=useState(10),[ready,setReady]=useState(false),[hydrated,setHydrated]=useState(false),[override,setOverride]=useState(false);
 const [storyView,setStoryView]=useState(false);
 const [state,setState]=useState<'loading'|'live'|'still'>('loading');
 const caption=phaseCaption(phase/100);
 useEffect(()=>{
  const journey=journeyRef.current,stage=stageRef.current,canvas=canvasRef.current,photo=photoRef.current,keepsake=keepsakeRef.current;
  if(!journey||!stage||!canvas||!photo||!keepsake)return;
  const photoLayers=[...photo.querySelectorAll<HTMLElement>('.photo-layer')];
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  let stop=false,initializing=false,world:Awaited<ReturnType<typeof import('@/features/golden-hour/scene/vineyard')['createVineyard']>>|null=null;
  let visible=true,frameId=0,progress=0,currentPhase=.1,lastShown=-1,lastStory=false,time=0;
  let pointer={x:0,y:0},smoothPointer={x:0,y:0};
  setReady(false);setState('loading');
  const calcProgress=()=>scrollProgress(journey.getBoundingClientRect().top,journey.offsetHeight,stage.offsetHeight);
  const getTarget=()=>{const next=calcProgress();return {next,sun:phaseOverride.current??journeyAt(next).sunlight}};
  const first=getTarget();progress=first.next;currentPhase=first.sun;
  const draw=(stamp:number)=>{
   frameId=0;if(stop||!visible||document.hidden)return;
   const {next,sun}=getTarget();const story=next>.38&&next<.84;if(story!==lastStory){setStoryView(story);lastStory=story}const delta=Math.min(350,Math.max(1,stamp-(time||stamp-16)));time=stamp;
   const smooth=1-Math.exp(-delta/105);
   progress+=(next-progress)*smooth;
   currentPhase+=(sun-currentPhase)*smooth;
   smoothPointer.x+=(pointer.x-smoothPointer.x)*smooth;smoothPointer.y+=(pointer.y-smoothPointer.y)*smooth;
   if(reduced.matches){progress=0;currentPhase=sun;smoothPointer={x:0,y:0}}
   if(!world){const frames=photoFrames(progress,currentPhase,smoothPointer);
   frames.forEach((frame,i)=>{
    const layer=photoLayers[i];
    if(!layer)return;
    layer.style.opacity=String(frame.opacity);
    layer.style.transform=reduced.matches?'none':`translate3d(${frame.x.toFixed(3)}%,${frame.y.toFixed(3)}%,0) scale(${frame.scale.toFixed(4)})`;
    layer.style.filter=`brightness(${frame.brightness.toFixed(3)}) saturate(${frame.saturation.toFixed(3)}) sepia(${frame.warmth.toFixed(3)})`;
   });}
   const pose=keepsakePose(progress,stage.clientWidth<=680,smoothPointer);
   keepsake.style.left=pose.x.toFixed(3)+'%';
   keepsake.style.top=pose.y.toFixed(3)+'%';
   keepsake.style.transform=`translate(-50%,-50%) perspective(1100px) rotateY(${pose.tilt.toFixed(2)}deg) rotateZ(${pose.angle.toFixed(2)}deg) scale(${pose.scale.toFixed(4)})`;
   keepsake.style.opacity=String(pose.opacity);
   const disc=keepsakeLighting(currentPhase);
   keepsake.style.setProperty('--disc-rim',disc.rim);
   keepsake.style.setProperty('--disc-light',disc.brightness.toFixed(3));
   keepsake.style.setProperty('--disc-glow',disc.glow.toFixed(3));
   if(world&&!reduced.matches){world.resize(stage.clientWidth,stage.clientHeight);world.frame(progress,currentPhase,smoothPointer);}
   const percent=Math.round(sun*100);if(lastShown!==percent){lastShown=percent;setPhase(percent)}
   if(!reduced.matches&&(Math.abs(next-progress)+Math.abs(sun-currentPhase)+Math.abs(pointer.x-smoothPointer.x)+Math.abs(pointer.y-smoothPointer.y)>.002))request();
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
  const onReduced=()=>{if(reduced.matches)setStill();else if(!world){setState('loading');void init()}else request()};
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
  <div className="vineyard-journey" ref={journeyRef} data-renderer={state} data-story-view={storyView} data-hydrated={hydrated} data-evening={phase>62}>
   <noscript><link rel="stylesheet" href="/templates/golden-hour/static.css"/></noscript>
   <div className="vineyard-stage" ref={stageRef} data-ready={ready} data-evening={phase>62}>
    <div className="photo-stage" ref={photoRef} aria-hidden="true">
     {photographs.map((shot,index)=><picture key={shot.id} data-shot={shot.id} className="photo-layer">
      {shot.id==='rings'&&<source media="(max-width:680px)" srcSet={photoPath('photo-rings-portrait.webp')}/>}
      <img alt="" width={shot.width} height={shot.height} src={photoPath(shot.file)} fetchPriority={index===0?'high':'auto'} decoding="async"/>
     </picture>)}
     <div className="photo-scrim"/>
    </div>
    <canvas ref={canvasRef} className="vineyard-canvas" aria-hidden="true" tabIndex={-1}/>
    <figure ref={keepsakeRef} className="ring-keepsake" aria-label="Photograph of two gold wedding bands">
     <div className="keepsake-bezel"><img src={photoPath(photographs[2].file)} alt={photographs[2].alt} width={photographs[2].width} height={photographs[2].height}/></div>
    </figure>
    <div className="light-console">
     <div className="light-reading">
      <p className="light-time">{caption.time}</p>
      <p>{caption.label}</p>
     </div>
     <label htmlFor="sun-position">Follow the sun</label>
     <input id="sun-position" type="range" min={0} max={100} value={phase} disabled={!hydrated} onChange={event=>adjust(Number(event.target.value))} aria-valuetext={caption.label}/>
     <div className="dial-endpoints" aria-hidden="true"><span>Afternoon</span><span>Evening</span></div>
     {override?<button className="light-resume" type="button" onClick={resume}>Follow the journey again</button>:<p className="light-note">Move the sun or scroll to travel</p>}
     {state==='still'&&<p className="view-status" role="status">A still journey is available without 3D.</p>}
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
     <div className="still-photo-pair">
      <img src={photoPath(photographs[1].file)} alt={photographs[1].alt} width={photographs[1].width} height={photographs[1].height} loading="lazy"/>
      <img src={photoPath(photographs[2].file)} alt={photographs[2].alt} width={photographs[2].width} height={photographs[2].height} loading="lazy"/>
     </div>
     <div className="scene-copy story-copy">
      <h2 id="story-title">All the days<br/>led to this</h2>
      <p>We met over coffee on a rainy afternoon, and somehow every ordinary day after that felt a little more like home.</p>
      <p>From long drives into the mountains to dinners that lasted well past midnight, our favourite memories have always been made around the people we love.</p>
      <p>Now we get to gather everyone in one place, and we can’t imagine this day without you.</p>
      <p className="signature">With love, Mila &amp; Daniel</p>
     </div>
    </section>
    <div className="mobile-ring-beat" aria-hidden="true"/>
    <section className="journey-chapter reception-moment" aria-labelledby="reception-title">
     <img className="still-reception" src={photoPath(photographs[3].file)} alt={photographs[3].alt} width={photographs[3].width} height={photographs[3].height} loading="lazy"/>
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
