'use client';

import {useEffect,useRef,useState,type ReactNode} from 'react';
import {journeyProgress,settleProgress} from '@/features/desert-promise/scene/journey';
import {ringPose} from '@/features/desert-promise/scene/ringPose';

export function DesertJourney({children}:{children:ReactNode}){
 const section=useRef<HTMLDivElement>(null),canvas=useRef<HTMLCanvasElement>(null),stage=useRef<HTMLDivElement>(null),photo=useRef<HTMLDivElement>(null);
 const [live,setLive]=useState(false);
 useEffect(()=>{
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
  const host=section.current,element=canvas.current,frame=stage.current,foreground=photo.current;
  if(!host||!element||!frame||!foreground)return;
  let killed=false,generation=0,cleanup:()=>void=()=>{};
  function pose(progress:number){
   const detail=ringPose(progress);
   // All values derive from the bounded authored route; no user-input or
   // externally supplied CSS is evaluated. Real photo pixels stay intact.
   foreground!.style.opacity=String(detail.opacity);
   foreground!.style.transform=`translate3d(${detail.x}%,${detail.y}%,0) rotateY(${detail.yaw}deg) rotateX(5deg) rotateZ(${detail.roll}deg) scale(${detail.scale})`;
   foreground!.dataset.visible=String(detail.visible);
  }
  async function activate(){
   const activation=++generation;
   if(preference.matches||killed||!element||!host||!frame)return;
   let world:ReturnType<typeof import('@/features/desert-promise/scene/createWorld').createWorld>|undefined;
   try{
    const {createWorld}=await import('@/features/desert-promise/scene/createWorld');
    if(killed||activation!==generation||preference.matches)return;
    world=createWorld(element);
   }catch{setLive(false);return;}
   let raf=0,last=0,progress=0,target=0,visible=true;
   function read(){
    const bounds=host!.getBoundingClientRect();
    target=journeyProgress(-bounds.top,bounds.height-frame!.clientHeight);
   }
   function draw(timestamp:number){
    raf=0;
    if(killed||!world||!visible)return;
    progress=settleProgress(progress,target,last?Math.min(.18,(timestamp-last)/1000):.016);last=timestamp;
    world.render(progress);pose(progress);
    element!.dataset.progress=progress.toFixed(4);
    if(progress!==target)raf=requestAnimationFrame(draw);
   }
   function queue(){if(!raf&&visible){last=0;raf=requestAnimationFrame(draw);}}
   function onScroll(){read();queue();}
   function resize(){if(!world)return;world.resize(frame!.clientWidth,frame!.clientHeight);read();queue();}
   function contextLost(event:Event){event.preventDefault();setLive(false);cleanup();}
   const observer=new ResizeObserver(resize);observer.observe(frame);observer.observe(host);
   const intersection=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible){read();queue();}else if(raf){cancelAnimationFrame(raf);raf=0;}});
   intersection.observe(host);
   window.addEventListener('scroll',onScroll,{passive:true});element.addEventListener('webglcontextlost',contextLost);
   cleanup=()=>{if(raf)cancelAnimationFrame(raf);observer.disconnect();intersection.disconnect();window.removeEventListener('scroll',onScroll);element.removeEventListener('webglcontextlost',contextLost);world?.dispose();world=undefined;};
   world.resize(frame.clientWidth||window.innerWidth,frame.clientHeight||window.innerHeight);
   world.render(0);pose(0);element.dataset.progress='0.0000';setLive(true);
   requestAnimationFrame(()=>{if(!killed&&activation===generation){resize();onScroll();}});
  }
  function change(){generation++;cleanup();setLive(false);if(!preference.matches)void activate();}
  preference.addEventListener('change',change);
  void activate();
  return()=>{killed=true;generation++;cleanup();preference.removeEventListener('change',change);};
 },[]);
 return <div className="cinematic-route" ref={section} data-live={live?'true':'false'}>
  <div className="cinematic-stage" ref={stage} aria-hidden="true">
   <canvas ref={canvas}/>
   <div className="ring-detail" ref={photo} data-visible="false"><img src="/templates/desert-promise/photo-rings.webp" width="1120" height="700" alt=""/></div>
  </div>
  {children}
 </div>;
}
