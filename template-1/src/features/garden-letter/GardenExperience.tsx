'use client';
import {useEffect,useRef,useState} from 'react';
import {photographicJourney,scrollFraction} from './motion';

export default function GardenExperience() {
  const canvas=useRef<HTMLCanvasElement>(null);
  const stage=useRef<HTMLDivElement>(null);
  const rings=useRef<HTMLImageElement>(null);
  const aisle=useRef<HTMLDivElement>(null);
  const aisleImage=useRef<HTMLImageElement>(null);
  const input=useRef({scroll:0,opened:false,pointerX:0,pointerY:0,reduced:false});
  const invalidate=useRef<()=>void>(()=>{});
  const [rendered,setRendered]=useState(false);
  const [opened,setOpened]=useState(false);
  useEffect(()=>{
    const node=canvas.current,scene=stage.current,macro=rings.current,portal=aisle.current,interior=aisleImage.current;
    if(!node||!scene||!macro||!portal||!interior)return;
    const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
    let cancelled=false, controller:{invalidate():void;dispose():void}|undefined, frame=0;
    // Separate real photographic depths. This is scroll-scrubbed and reversible,
    // not an autoplay slideshow; direct opening also nudges the macro frame.
    const draw=()=>{
      frame=0;
      const state=input.current, p=photographicJourney(state.scroll,state.opened,state.reduced);
      const x=state.reduced?0:state.pointerX, y=state.reduced?0:state.pointerY;
      macro.style.transform=`translate3d(${p.ringShift+x*.65}%,${y*.6}%,0) scale(${p.ringScale+.025})`;
      portal.style.clipPath=`inset(0 0 0 ${100-p.reveal*100}%)`;
      interior.style.transform=`translate3d(${(1-p.reveal)*7+x*.45}%,${y*.45}%,0) scale(${p.aisleScale})`;
      controller?.invalidate();
    };
    invalidate.current=()=>{if(!frame)frame=requestAnimationFrame(draw)};
    const refresh=()=>{
      input.current.reduced=preference.matches;
      const hero=scene.closest('.garden-journey');
      if(hero){
        const rect=hero.getBoundingClientRect(),stickyHeight=scene.parentElement?.clientHeight??scene.clientHeight;
        input.current.scroll=rect.height-stickyHeight>10?scrollFraction(rect.top,rect.height,stickyHeight):preference.matches?0:scrollFraction(scene.getBoundingClientRect().top-50,scene.clientHeight*2,scene.clientHeight);
      }
      if(preference.matches){input.current.pointerX=0;input.current.pointerY=0}
      const heroBody=scene.closest<HTMLElement>('.hero');
      if(heroBody)heroBody.dataset.act=!preference.matches&&input.current.scroll>.69?'garden':'letter';
      invalidate.current();
    };
    preference.addEventListener('change',refresh);
    window.addEventListener('scroll',refresh,{passive:true});window.addEventListener('resize',refresh,{passive:true});
    void import('./garden-scene').then(({createGarden})=>{
      if(cancelled)return;
      try{controller=createGarden(node,()=>input.current,()=>{if(!cancelled){setRendered(false);controller?.dispose();controller=undefined}});setRendered(true);refresh()}
      catch{setRendered(false)}
    }).catch(()=>{if(!cancelled)setRendered(false)});
    refresh();
    return()=>{cancelled=true;if(frame)cancelAnimationFrame(frame);preference.removeEventListener('change',refresh);window.removeEventListener('scroll',refresh);window.removeEventListener('resize',refresh);controller?.dispose();invalidate.current=()=>{}};
  },[]);
  const toggle=()=>{const next=!opened;setOpened(next);input.current.opened=next;invalidate.current()};
  return <div ref={stage} className="garden-experience" data-rendered={rendered?'webgl':'fallback'} data-open={opened?'true':'false'}
    onPointerMove={event=>{
      if(event.pointerType==='touch'||input.current.reduced)return;
      const b=event.currentTarget.getBoundingClientRect();
      input.current.pointerX=(event.clientX-b.left)/b.width*2-1;input.current.pointerY=1-(event.clientY-b.top)/b.height*2;invalidate.current();
    }}
    onPointerLeave={()=>{input.current.pointerX=0;input.current.pointerY=0;invalidate.current()}}>
    <div className="garden-scene">
      <div className="photo-depth" aria-hidden="true">
        <img ref={rings} className="rings-photograph" src="/templates/garden-letter/wedding-rings.webp" alt="" width="1600" height="1067" fetchPriority="high"/>
        <div ref={aisle} className="aisle-reveal"><img ref={aisleImage} className="aisle-photograph" src="/templates/garden-letter/garden-ceremony.webp" alt="" width="1600" height="1066"/></div>
      </div>
      <div className="garden-fallback" aria-hidden="true">
        <div className="fallback-mail"><div className="fallback-letter">Amara &amp; Daniel<small>16 October 2027</small></div><div className="fallback-pocket"/><div className="fallback-flap"><span/></div></div>
      </div>
      <canvas aria-hidden="true" ref={canvas} className="garden-canvas"/>
    </div>
    <div className="garden-scene-caption"><span className="letter-label">A letter from the garden</span><span className="garden-label">The ceremony awaits</span><a href="#story" className="garden-continue">Discover our story <span aria-hidden="true">↓</span></a><button type="button" className="letter-toggle" aria-pressed={opened} onClick={toggle}>{opened?'Close the letter':'Open the letter'}<span aria-hidden="true">{opened?'−':'+'}</span></button></div>
  </div>;
}
