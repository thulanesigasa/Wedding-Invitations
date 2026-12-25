'use client';
import {useEffect,useRef,useState} from 'react';
import {scrollFraction} from './motion';

export default function GardenExperience() {
  const canvas=useRef<HTMLCanvasElement>(null);
  const stage=useRef<HTMLDivElement>(null);
  const input=useRef({scroll:0,opened:false,pointerX:0,pointerY:0,reduced:false});
  const invalidate=useRef<()=>void>(()=>{});
  const [rendered,setRendered]=useState(false);
  const [opened,setOpened]=useState(false);
  useEffect(()=>{
    const node=canvas.current, scene=stage.current;
    if(!node || !scene) return;
    const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
    let cancelled=false, controller:{invalidate():void;dispose():void}|undefined;
    const refresh=()=>{
      input.current.reduced=preference.matches;
      const hero=scene.closest('.garden-journey');
      if(hero){
        const rect=hero.getBoundingClientRect();
        const stickyHeight=scene.parentElement?.clientHeight??scene.clientHeight;
        input.current.scroll=rect.height-stickyHeight>10?scrollFraction(rect.top,rect.height,stickyHeight):scrollFraction(rect.top,rect.height+scene.clientHeight,rect.height);
      }
      if(preference.matches){input.current.pointerX=0;input.current.pointerY=0}
      const heroBody=scene.closest<HTMLElement>('.hero');
      if(heroBody) heroBody.dataset.act=!preference.matches && window.innerWidth>800 && input.current.scroll>.69?'garden':'letter';
      invalidate.current();
    };
    preference.addEventListener('change',refresh);
    window.addEventListener('scroll',refresh,{passive:true});window.addEventListener('resize',refresh,{passive:true});
    // Load only on the client; the original botanical artwork remains readable without WebGL or JavaScript.
    void import('./garden-scene').then(({createGarden})=>{
      if(cancelled)return;
      try{controller=createGarden(node,()=>input.current,()=>{if(!cancelled)setRendered(false);});invalidate.current=()=>controller?.invalidate();setRendered(true);refresh();}
      catch{setRendered(false);}
    }).catch(()=>{if(!cancelled)setRendered(false)});
    refresh();
    return()=>{cancelled=true;preference.removeEventListener('change',refresh);window.removeEventListener('scroll',refresh);window.removeEventListener('resize',refresh);controller?.dispose();invalidate.current=()=>{}};
  },[]);
  const toggle=()=>{const next=!opened;setOpened(next);input.current.opened=next;invalidate.current()};
  return <div ref={stage} className="garden-experience" data-rendered={rendered?'webgl':'fallback'} data-open={opened?'true':'false'}
    onPointerMove={event=>{
      if(event.pointerType==='touch'||input.current.reduced)return;
      const b=event.currentTarget.getBoundingClientRect();
      input.current.pointerX=(event.clientX-b.left)/b.width*2-1;input.current.pointerY=1-(event.clientY-b.top)/b.height*2;invalidate.current();
    }}
    onPointerLeave={()=>{input.current.pointerX=0;input.current.pointerY=0;invalidate.current();}}>
    <div className="garden-scene" aria-hidden="true">
      <div className="garden-fallback">
        <img src="/templates/garden-letter/garden-illustration.svg" alt="" width="850" height="780"/>
        <div className="fallback-mail"><div className="fallback-letter">Amara &amp; Daniel<small>16 October 2027</small></div><div className="fallback-pocket"/><div className="fallback-flap"><span/></div></div>
      </div>
      <canvas ref={canvas} className="garden-canvas"/>
    </div>
    <div className="garden-scene-caption"><span className="letter-label">A letter from the garden</span><span className="garden-label">The ceremony awaits</span><a href="#story" className="garden-continue">Discover our story <span aria-hidden="true">↓</span></a><button type="button" className="letter-toggle" aria-pressed={opened} onClick={toggle}>{opened?'Close the letter':'Open the letter'}<span aria-hidden="true">{opened?'−':'+'}</span></button></div>
  </div>;
}
