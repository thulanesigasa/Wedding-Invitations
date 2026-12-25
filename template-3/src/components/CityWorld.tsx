'use client';
import {useEffect,useRef} from 'react';
import type {MutableRefObject} from 'react';
import type {WebGLRenderer,Texture,PlaneGeometry,MeshBasicMaterial} from 'three';
import {photoFrame,clamp,scenes,photoRoot} from '@/lib/city-motion';

type Controls={progress:number;orbitX:number;orbitY:number;reduced:boolean};
type WorldProps={controls:MutableRefObject<Controls>;onStatus:(status:'ready'|'fallback')=>void};

/** Real local photographs mounted on two depth-separated planes, observed by a perspective camera. */
export default function CityWorld({controls,onStatus}:WorldProps){
 const canvas=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const element=canvas.current;if(!element)return;
  let disposed=false,frame=0,renderer:WebGLRenderer|undefined;
  let resize:ResizeObserver|undefined,observe:IntersectionObserver|undefined;
  let visible=true,geometry:PlaneGeometry|undefined;
  let materials:MeshBasicMaterial[]=[];
  const textures:Texture[]=[];
  const release=()=>{textures.forEach(t=>t.dispose());materials.forEach(m=>m.dispose());geometry?.dispose();renderer?.dispose()};
  const lost=(event:Event)=>{event.preventDefault();cancelAnimationFrame(frame);if(!disposed)onStatus('fallback');};
  element.addEventListener('webglcontextlost',lost);
  void (async()=>{
   try{
    const T=await import('three');if(disposed)return;
    renderer=new T.WebGLRenderer({canvas:element,alpha:false,antialias:true,powerPreference:'low-power'});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
    renderer.outputColorSpace=T.SRGBColorSpace;
    renderer.setClearColor('#191918');
    const world=new T.Scene();world.background=new T.Color('#191918');
    const camera=new T.PerspectiveCamera(43,1,.1,30);
    geometry=new T.PlaneGeometry(1,1);
    const loader=new T.TextureLoader();
    // Load only bundled same-origin images, with no remote requests or user data.
    const loaded=await Promise.all(scenes.map(async(scene)=>{
     const tex=await loader.loadAsync(photoRoot+scene.photo);tex.colorSpace=T.SRGBColorSpace;
     tex.minFilter=T.LinearFilter;tex.magFilter=T.LinearFilter;tex.generateMipmaps=false;
     if(disposed){tex.dispose();return tex;}textures.push(tex);return tex;
    }));
    if(disposed)return;
    const back=new T.MeshBasicMaterial({map:loaded[0],toneMapped:false,depthWrite:false});
    const front=new T.MeshBasicMaterial({map:loaded[1],toneMapped:false,transparent:true,opacity:0,depthWrite:false});
    materials=[back,front];
    const farPlane=new T.Mesh(geometry,back),nearPlane=new T.Mesh(geometry,front);
    farPlane.position.z=-.16;nearPlane.position.z=0;
    farPlane.renderOrder=0;nearPlane.renderOrder=1;
    world.add(farPlane,nearPlane);
    let aspect=1,dirty=true,progress=controls.current.progress,orbitX=0,orbitY=0,lastWidth=0,lastHeight=0,lastFrame=performance.now();
    function fit(){
     if(!renderer||!element)return;
     const {width,height}=element.getBoundingClientRect();
     if(width<1||height<1||(width===lastWidth&&height===lastHeight))return;
     lastWidth=width;lastHeight=height;aspect=width/height;camera.aspect=aspect;camera.updateProjectionMatrix();
     renderer.setSize(width,height,false);dirty=true;
    }
    function setPlane(plane:typeof nearPlane,texture:Texture,extra:number){
     const image=texture.image as {width:number;height:number};
     const imageAspect=image.width/image.height;
     const height=2*Math.tan(T.MathUtils.degToRad(camera.fov)/2)*(5.15-plane.position.z);
     const coveredH=Math.max(height,height*aspect/imageAspect)*1.10+extra;
     plane.scale.set(coveredH*imageAspect,coveredH,1);
    }
    function draw(now=performance.now()){
     if(disposed||!renderer)return;
     const state=controls.current;
     const elapsed=Math.min(250,Math.max(1,now-lastFrame));lastFrame=now;
     const speed=state.reduced?1:1-Math.exp(-elapsed/105);
     const dp=state.progress-progress,dx=clamp(state.orbitX,-1,1)-orbitX,dy=clamp(state.orbitY,-1,1)-orbitY;
     progress=Math.abs(dp)<.0005?state.progress:progress+dp*speed;
     orbitX=Math.abs(dx)<.001?state.orbitX:orbitX+dx*speed;
     orbitY=Math.abs(dy)<.001?state.orbitY:orbitY+dy*speed;
     if(visible&&(dirty||Math.abs(dp)>.0003||Math.abs(dx)>.0005||Math.abs(dy)>.0005)){
      const shot=photoFrame(progress),a=loaded[shot.from],b=loaded[shot.to];
      if(back.map!==a){back.map=a;back.needsUpdate=true;}
      if(front.map!==b){front.map=b;front.needsUpdate=true;}
      front.opacity=shot.mix;
      nearPlane.visible=shot.mix>0;
      const x=shot.x+orbitX*.32,y=orbitY*.21;
      camera.position.set(x,y,shot.distance);
      camera.lookAt(x*.22,y*.22,0);
      setPlane(farPlane,a,.045);setPlane(nearPlane,b,.045);
      renderer.render(world,camera);dirty=false;
     }
     frame=requestAnimationFrame(draw);
    }
    resize=new ResizeObserver(fit);resize.observe(element);
    observe=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??true;if(visible)dirty=true},{rootMargin:'100px'});observe.observe(element);
    fit();draw();if(!disposed)onStatus('ready');
   }catch{
    if(!disposed){release();onStatus('fallback');}
   }
  })();
  return()=>{disposed=true;cancelAnimationFrame(frame);resize?.disconnect();observe?.disconnect();element.removeEventListener('webglcontextlost',lost);release()};
 },[controls,onStatus]);
 return <canvas ref={canvas} className="world-canvas" aria-hidden="true"/>;
}
