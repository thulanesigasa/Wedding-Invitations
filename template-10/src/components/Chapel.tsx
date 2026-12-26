'use client';
import {useEffect,useRef,useState} from 'react';
import * as T from 'three';
export default function Chapel({pull,rung}:{pull:number;rung:number}){
 const host=useRef<HTMLDivElement>(null),target=useRef(pull),ring=useRef(rung),[mode,setMode]=useState('static');
 target.current=pull;ring.current=rung;
 useEffect(()=>{
  const root=host.current;if(!root)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let renderer:T.WebGLRenderer;
  try{renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});}catch{return}
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.45));renderer.outputColorSpace=T.SRGBColorSpace;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;
  root.appendChild(renderer.domElement);
  const scene=new T.Scene();scene.background=new T.Color('#c5c9c7');scene.fog=new T.Fog('#d4d6d2',35,85);
  const camera=new T.PerspectiveCamera(45,1,.1,130);
  const m=(color:string,roughness=.8,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
  const white=m('#eeeae1'),trim=m('#f9f7f2'),black=m('#292d2c'),wood=m('#6a6559'),stone=m('#b5b1a4'),green=m('#8a9687'),grass=m('#abb2a1'),brass=m('#a18b54',.28,.6),glass=m('#a4bbba',.2),light=new T.MeshBasicMaterial({color:'#e5e4ce'});
  const mesh=(g:T.BufferGeometry,mat:T.Material,x:number,y:number,z:number,parent:T.Object3D=scene)=>{const o=new T.Mesh(g,mat);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o};
  const box=(w:number,h:number,d:number,mat:T.Material,x:number,y:number,z:number,p:T.Object3D=scene)=>mesh(new T.BoxGeometry(w,h,d),mat,x,y,z,p);
  const sphere=(r:number,mat:T.Material,x:number,y:number,z:number,p:T.Object3D=scene)=>mesh(new T.SphereGeometry(r,12,10),mat,x,y,z,p);
  const amb=new T.HemisphereLight('#f3f5ef','#8f8c7f',1.6);scene.add(amb);
  const sun=new T.DirectionalLight('#fff3da',3.6);sun.position.set(-8,15,10);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,far:40});sun.shadow.bias=-.0004;scene.add(sun);
  const glow=new T.PointLight('#fff2db',42,22,2);glow.position.set(0,4,-10);scene.add(glow);
  const ground=box(95,.3,95,grass,0,-.15,-10);ground.castShadow=false;
  // Walkway and realistic raised whitewashed chapel foundation.
  box(3.2,.07,23,stone,0,.035,6);box(10.9,.35,23.5,stone,0,.18,-9.2);
  for(let i=0;i<3;i++)box(4.2-i*.3,.13,2.4-i*.4,stone,0,.08+i*.11,2.2-i*.33);
  box(10,.16,22,trim,0,.45,-9.8);
  const chapel=new T.Group();scene.add(chapel);
  // Nave walls: actual window apertures, plaster mullions, sills, gables.
  function arch(w:number,h:number,depth:number,mat:T.Material,x:number,y:number,z:number,p:T.Object3D=scene){
   const s=new T.Shape(),r=w/2;s.moveTo(-r,0);s.lineTo(r,0);s.lineTo(r,h-r);s.absarc(0,h-r,r,0,Math.PI,false);s.closePath();
   return mesh(new T.ExtrudeGeometry(s,{depth,bevelEnabled:false,curveSegments:24}),mat,x,y,z,p);
  }
  const front=1.4,back=-20.2;
  for(const side of [-1,1]){
   box(.28,1.7,21.6,white,side*5,1.36,-9.4,chapel);
   box(.28,.75,21.6,white,side*5,5.64,-9.4,chapel);
   for(let i=0;i<6;i++){
    const z=-.35-i*3.8;box(.28,4.3,1.04,white,side*5,3.7,z+1.2,chapel);
    const win=arch(2.52,3.3,.1,glass,side*5,2.05,z-0.7,chapel);win.rotation.y=side*Math.PI/2;
    box(.4,.18,2.7,trim,side*5,2.02,z-.7,chapel);
    box(.15,3.1,.095,trim,side*5.14,3.55,z-.7,chapel);
    box(.17,.09,2.34,trim,side*5.14,3.73,z-.7,chapel);
   }
   for(let i=0;i<5;i++)box(.48,5.63,.4,trim,side*5.03,3.24,-2.2-i*3.8,chapel);
   box(3.4,5.7,.35,white,side*3.4,3.22,front,chapel);
  }
  box(10,1.85,.35,white,0,5.13,front,chapel);
  box(10,5.7,.38,white,0,3.24,back,chapel);
  // Exterior fenestration, recessed trim and horizontal clapboard seams.
  for(const side of [-1,1]){arch(1.28,2.25,.12,black,side*3.3,1.68,1.58,chapel);arch(1.04,2.04,.13,glass,side*3.3,1.78,1.69,chapel);box(1.48,.13,.28,trim,side*3.3,1.65,1.73,chapel);box(.075,1.9,.045,trim,side*3.3,2.68,1.85,chapel);box(1,.07,.045,trim,side*3.3,2.72,1.85,chapel);for(let j=0;j<17;j++)box(3.04,.026,.034,stone,side*3.4,.72+j*.28,1.59,chapel);}
  const rose=mesh(new T.CircleGeometry(.67,32),black,0,6.8,1.64,chapel);mesh(new T.CircleGeometry(.55,32),glass,0,6.8,1.65,chapel);for(let i=0;i<6;i++){const sp=box(.035,1.06,.025,trim,0,6.8,1.67,chapel);sp.rotation.z=i*Math.PI/6} 
  const gable=new T.Shape();gable.moveTo(-5.35,0);gable.lineTo(5.35,0);gable.lineTo(0,3.8);gable.closePath();
  for(const z of [front-.1,back-.1])mesh(new T.ExtrudeGeometry(gable,{depth:.35,bevelEnabled:false}),white,0,6.0,z,chapel);
  // Pitched dark metal roof with standing seams.
  for(const side of [-1,1]){
   const roof=box(6.68,.27,23.2,black,side*2.7,7.88,-9.4,chapel);roof.rotation.z=-side*.62;
   for(let i=0;i<16;i++){const seam=box(6.68,.05,.035,wood,side*2.7,8.03,1.8-i*1.48,chapel);seam.rotation.z=-side*.62}
  }
  for(const s of [-1,1]){
   box(.21,5.5,.4,trim,s*1.63,3.1,1.63,chapel);
   const hinge=new T.Group();hinge.position.set(s*1.5,.56,1.52);hinge.rotation.y=s*1.25;chapel.add(hinge);box(1.48,3.8,.12,black,-s*.74,1.9,0,hinge);
   for(let k=0;k<3;k++)box(.07,3.35,.04,wood,-s*(.28+k*.45),1.9,.1,hinge);sphere(.09,brass,-s*1.26,1.8,.15,hinge);
  }
  // Centered bell tower and open belfry; original bronze bell generated as lathe mesh.
  box(3.05,3.33,3.05,white,0,8.0,-.2,chapel);
  for(const x of [-1.36,1.36])for(const z of [-1.56,1.16])box(.38,2.6,.38,trim,x,10.3,z,chapel);
  const cap=mesh(new T.ConeGeometry(2.35,3.1,4),black,0,13.08,-.2,chapel);cap.rotation.y=Math.PI/4;
  box(.13,1.23,.13,black,0,15,.0,chapel);box(.72,.13,.13,black,0,15.13,.0,chapel);
  const bellPivot=new T.Group();bellPivot.position.set(0,11.2,-.17);chapel.add(bellPivot);
  const bellProfile=[new T.Vector2(.06,0),new T.Vector2(.25,-.08),new T.Vector2(.36,-.23),new T.Vector2(.39,-.61),new T.Vector2(.53,-.94),new T.Vector2(.73,-1.06),new T.Vector2(.73,-1.15),new T.Vector2(.58,-1.15),new T.Vector2(.46,-.97),new T.Vector2(.3,-.65),new T.Vector2(.22,-.2)];
  mesh(new T.LatheGeometry(bellProfile,48),brass,0,0,0,bellPivot);mesh(new T.CylinderGeometry(.045,.045,.9,12),black,0,-.8,0,bellPivot);sphere(.135,brass,0,-1.28,0,bellPivot);
  // Interior timber rafters and pews framing a central aisle.
  const floor=m('#d2c9b8');const seam=m('#9e978a');for(let i=0;i<48;i++){box(3.1,.022,.43,floor,0,.545,.8-i*.43,chapel);box(3.1,.027,.019,seam,0,.548,.58-i*.43,chapel)}
  for(const side of [-1,1]){box(.06,.1,20,stone,side*1.58,.57,-9.5,chapel);box(.115,.16,20,wood,side*4.86,1.22,-9.5,chapel);box(.115,.11,20,wood,side*4.86,.68,-9.5,chapel)}
  for(let i=0;i<8;i++){const z=-1.1-i*2.3;
   for(const side of [-1,1]){
    const r=box(6.2,.17,.23,wood,side*2.57,7.53,z,chapel);r.rotation.z=-side*.62;
    box(2.8,.16,.66,wood,side*3.18,1.0,z,chapel);box(2.8,.62,.15,wood,side*3.18,1.39,z-.24,chapel);
    for(const x of [side*2.0,side*4.35])box(.17,.79,.68,wood,x,.79,z,chapel);
   }
   box(9.6,.19,.2,wood,0,5.96,z,chapel);
  }
  box(4.5,.18,3.5,stone,0,.59,-16.9,chapel);box(3.4,.2,1.28,trim,0,1.6,-17.9,chapel);box(.58,1.15,.68,stone,-1.24,1.0,-17.9,chapel);box(.58,1.15,.68,stone,1.24,1,-17.9,chapel);
  arch(2.8,3.7,.08,light,0,2.15,back+.28,chapel);box(.13,3.45,.16,white,0,3.8,back+.39,chapel);box(2.45,.13,.16,white,0,4.2,back+.40,chapel);
  for(const side of [-1,1]){for(let i=0;i<7;i++){const x=side*(1.5+i*.25);box(.052,.55,.05,wood,x,1.85,-17.9,chapel);sphere(.12,trim,x,2.13,-17.9,chapel);sphere(.16,trim,x+.06,2.03,-17.8,chapel)}}
  // Low clipped garden and avenue of cypress trees, intentionally monochrome-sage.
  for(const side of [-1,1])for(let i=0;i<7;i++){
   const x=side*(7+i%2*2.1),z=5-i*5.8;
   mesh(new T.CylinderGeometry(.15,.22,2.4,9),wood,x,1.2,z);
   const t=sphere(1.05,green,x,3.2,z);t.scale.set(.73,2.8,.73);
  }
  for(let i=0;i<42;i++){const side=i%2?1:-1;const x=side*(2.5+(i*13%11)*.17),z=2.1+(i*7%22)*.7;sphere(.25+(i%5)*.04,green,x,.19,z)}
  // Direct rope input drives bell swing, then decay. The scene camera travels through the doorway.
  let raf=0,prev=0,progress=0,pullValue=0,lastRing=ring.current,impulse=0,visible=true,lost=false,px=0;
  const section=document.querySelector('.chapel-journey');
  const resize=()=>{const w=root.clientWidth,h=root.clientHeight;if(w&&h){renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}};
  const pointer=(e:PointerEvent)=>{px=(e.clientX/window.innerWidth-.5)*2};
  function frame(t:number){raf=0;if(lost||document.hidden||reduced.matches||!visible)return;
   const dt=Math.min(50,t-prev||16);prev=t;
   const range=section?.getBoundingClientRect();const s=range?Math.max(0,Math.min(1,-range.top/Math.max(1,range.height-innerHeight))):0;
   progress+=(s-progress)*Math.min(1,dt/130);
   pullValue+=(target.current-pullValue)*Math.min(1,dt/70);
   if(lastRing!==ring.current){lastRing=ring.current;impulse=1}
   impulse*=Math.exp(-dt/1150);
   bellPivot.rotation.z=-pullValue*.57+Math.sin(t*.011)*impulse*.65;
   const wide=innerWidth>=760;
   // Two phases: move from facade to nave, then settle at the altar.
   const z=(wide?28:31)-progress*(wide?39:42),eye=7.4-progress*5.1;
   camera.position.set((wide?7.3:1.4)*(1-progress)+px*.24,eye,z);
   camera.lookAt(0,Math.max(2.2,6.9-progress*5.1),-9-progress*6);
   renderer.render(scene,camera);raf=requestAnimationFrame(frame);
  }
  const start=()=>{if(!raf&&!lost&&!reduced.matches&&visible&&!document.hidden)raf=requestAnimationFrame(frame)};
  const stop=()=>{if(raf){cancelAnimationFrame(raf);raf=0}};
  const ro=new ResizeObserver(resize);ro.observe(root);resize();
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;visible?start():stop()});io.observe(root);
  const motion=()=>{setMode(reduced.matches?'static':'webgl');if(reduced.matches)stop();else start()};
  const contextLost=(e:Event)=>{e.preventDefault();lost=true;stop();setMode('static')};
  renderer.domElement.addEventListener('webglcontextlost',contextLost);window.addEventListener('pointermove',pointer,{passive:true});const visibility=()=>{document.hidden?stop():start()};document.addEventListener('visibilitychange',visibility);reduced.addEventListener('change',motion);motion();
  return()=>{stop();ro.disconnect();io.disconnect();document.removeEventListener('visibilitychange',visibility);reduced.removeEventListener('change',motion);window.removeEventListener('pointermove',pointer);renderer.domElement.removeEventListener('webglcontextlost',contextLost);scene.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();(Array.isArray(o.material)?o.material:[o.material]).forEach(v=>v.dispose())}});renderer.dispose();renderer.domElement.remove()};
 },[]);
 return <div className="chapel-scene" data-mode={mode} aria-hidden="true"><div className="fallback"><div className="fallback-building"><div className="fallback-roof"/><div className="fallback-tower"/><div className="fallback-door"/><div className="fallback-window first"/><div className="fallback-window second"/></div></div><div className="scene-canvas" ref={host}/></div>
}
