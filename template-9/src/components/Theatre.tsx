'use client';
import {useEffect,useRef,useState} from 'react';
import * as THREE from 'three';

type Props={open:number};
const curtainColor=0x782b47;
function ribbon(width:number,height:number,folds:number,depth:number){
 const geometry=new THREE.PlaneGeometry(width,height,96,24);
 const p=geometry.attributes.position;
 for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i);
   const phase=(x/width+.5)*Math.PI*2*folds;
   p.setZ(i,Math.sin(phase)*depth+Math.sin(phase*2)*depth*.21+(1-y/height)*.11);
 }
 geometry.computeVertexNormals();return geometry;
}
export default function Theatre({open}:Props){
 const host=useRef<HTMLDivElement>(null), target=useRef(open);
 const [quality,setQuality]=useState('static');
 useEffect(()=>{target.current=open},[open]);
 useEffect(()=>{
  const node=host.current;if(!node)return;
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(reduce.matches)return;
  let renderer:THREE.WebGLRenderer;
  try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});}catch{return;}
  setQuality('webgl');
  renderer.setPixelRatio(Math.min(1.4,window.devicePixelRatio));
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.4;
  renderer.setClearColor(0x160d16);
  node.appendChild(renderer.domElement);renderer.domElement.setAttribute('aria-hidden','true');
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x1c101b);scene.fog=new THREE.FogExp2(0x211420,.029);
  const camera=new THREE.PerspectiveCamera(44,1,.15,100);
  const mesh=(g:THREE.BufferGeometry,m:THREE.Material,x:number,y:number,z:number,parent:THREE.Object3D=scene)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);parent.add(o);return o};
  const mat=(color:number,roughness=.75,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
  const wall=mat(0x33182d),trim=mat(0x96704b,.29,.7),wood=mat(0x312028,.49,.08),velvet=mat(curtainColor,.95),velvetDark=mat(0x441728,.86),ivory=mat(0xbca37c,.35,.55);
  velvet.side=THREE.DoubleSide;
  const glow=new THREE.MeshBasicMaterial({color:0xffd4a3});
  const dimGlow=new THREE.MeshBasicMaterial({color:0xa67d5d});
  scene.add(new THREE.HemisphereLight(0xd9a8bf,0x31151f,1.22));
  const key=new THREE.SpotLight(0xffd4b2,1000,48,Math.PI/6,.65,1.6);key.position.set(-3,12,8);key.target.position.set(0,1,-7);scene.add(key,key.target);
  const warm=new THREE.PointLight(0xffb983,130,28,1.6);warm.position.set(1,6,-4);scene.add(warm);
  const rose=new THREE.PointLight(0x8e3359,90,24,1.3);rose.position.set(-5,3,4);scene.add(rose);
  // Floorboards and stage riser establish continuity and spatial perspective.
  mesh(new THREE.BoxGeometry(31,.25,53),wood,0,-.18,-11);
  for(let k=-14;k<=14;k++) mesh(new THREE.BoxGeometry(.027,.015,51),trim,k*1.05,-.042,-10);
  const oval=mesh(new THREE.CylinderGeometry(5.5,5.7,.78,100),wall,0,.18,-7);oval.scale.z=.66;
  const edge=mesh(new THREE.TorusGeometry(5.53,.047,8,100),trim,0,.56,-7);edge.rotation.x=Math.PI/2;edge.scale.y=.66;
  mesh(new THREE.BoxGeometry(24,15,.45),wall,0,7,-18.5);
  for(const side of [-1,1]){
   mesh(new THREE.BoxGeometry(.9,14,44),velvetDark,side*10,6,-9);
   for(let z=9;z>-19;z-=5.4){
    mesh(new THREE.CylinderGeometry(.35,.49,9,20),wall,side*8.9,4.2,z);
    mesh(new THREE.CylinderGeometry(.51,.51,.23,24),trim,side*8.9,8.7,z);
    mesh(new THREE.CylinderGeometry(.55,.55,.16,24),trim,side*8.9,.15,z);
    mesh(new THREE.BoxGeometry(.11,6,3),wood,side*9.2,4,z-2.4);
    const sconce=mesh(new THREE.SphereGeometry(.19,16,12),glow,side*8.35,4,z);
    sconce.scale.set(.8,1.7,.7);
   }
  }
  // Repeated proscenia, each a true curved arch and pairs of columns.
  function arch(radius:number,z:number,bottom:number){
   const points:THREE.Vector3[]=[];
   for(let i=0;i<=64;i++){const a=i*Math.PI/64;points.push(new THREE.Vector3(Math.cos(a)*radius,bottom+Math.sin(a)*radius,z));}
   mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),96,.19,10,false),trim,0,0,0);
   for(const s of [-1,1]){mesh(new THREE.CylinderGeometry(.19,.29,bottom,24),trim,s*radius,bottom/2,z);mesh(new THREE.CylinderGeometry(.39,.39,.20,24),trim,s*radius,.16,z);}
  }
  arch(6.35,-3,4.3);arch(5.8,-9,3.9);arch(5.25,-14,3.5);
  // Pleated velvet in the proscenium; each curtain is actual shaded 3D geometry.
  const left=new THREE.Group(),right=new THREE.Group();scene.add(left,right);
  mesh(ribbon(6.8,8.7,13,.24),velvet,0,4.75,0,left);
  mesh(ribbon(6.8,8.7,13,.24),velvet,0,4.75,0,right);
  for(const g of [left,right]){
    for(let i=0;i<18;i++){const tassel=mesh(new THREE.CylinderGeometry(.055,.085,.24,8),trim,-3.2+i*.38,.27,0,g);tassel.rotation.z=.08*Math.sin(i)}
  }
  left.position.set(-3.3,0,-2.05);right.position.set(3.3,0,-2.05);
  const canopy=mesh(ribbon(13.7,1.1,22,.23),velvetDark,0,8.85,-1.72);canopy.rotation.x=.15;
  // The genuine photograph is a physical framed keepsake in the world, not a flat hero backdrop.
  const exhibit=new THREE.Group();exhibit.position.set(1.8,0,-7.2);exhibit.rotation.y=-.10;scene.add(exhibit);
  mesh(new THREE.CylinderGeometry(1.23,1.35,.24,48),trim,0,.56,0,exhibit);
  mesh(new THREE.BoxGeometry(1.62,.85,.82),wall,0,1.07,0,exhibit);
  mesh(new THREE.BoxGeometry(1.82,.12,1.04),trim,0,1.55,0,exhibit);
  mesh(new THREE.BoxGeometry(2.88,3.58,.20),trim,0,3.39,0,exhibit);
  mesh(new THREE.BoxGeometry(2.72,3.42,.10),velvetDark,0,3.39,.13,exhibit);
  const memoryTexture=new THREE.TextureLoader().load('/templates/velvet-evening/rings.webp');
  memoryTexture.colorSpace=THREE.SRGBColorSpace;memoryTexture.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
  const imageMat=new THREE.MeshBasicMaterial({map:memoryTexture});
  mesh(new THREE.PlaneGeometry(2.59,3.29),imageMat,0,3.39,.192,exhibit);
  for(const x of [-1.42,1.42]){
   mesh(new THREE.SphereGeometry(.071,12,8),ivory,x,1.61,.15,exhibit);
   mesh(new THREE.SphereGeometry(.071,12,8),ivory,x,5.17,.15,exhibit);
  }
  // A warm ring chandelier and small practical floor candles.
  const chandelier=new THREE.Group();chandelier.position.set(0,9,-7);scene.add(chandelier);
  for(let r=1.45;r>=.85;r-=.6){const ring=mesh(new THREE.TorusGeometry(r,.047,8,96),trim,0,0,0,chandelier);ring.rotation.x=Math.PI/2;
   for(let i=0;i<12;i++){const a=i*Math.PI/6;const x=Math.cos(a)*r,z=Math.sin(a)*r;mesh(new THREE.CylinderGeometry(.034,.046,.27,8),ivory,x,.17,z,chandelier);mesh(new THREE.SphereGeometry(.047,10,8),glow,x,.34,z,chandelier);}}
  mesh(new THREE.CylinderGeometry(.022,.022,2.4,8),trim,0,1.2,0,chandelier);
  for(let i=0;i<12;i++){const a=(i/11-.5)*Math.PI;for(const s of [-1,1]){const x=Math.sin(a)*4.9,z=-7+s*Math.cos(a)*3.3;mesh(new THREE.CylinderGeometry(.095,.12,.32,10),ivory,x,.74,z);const flame=mesh(new THREE.SphereGeometry(.065,10,8),glow,x,.95,z);flame.scale.y=1.9}}
  // Distant theatre lanterns produce a genuine perspective field.
  for(let i=0;i<35;i++){const x=((i*37)%97/97-.5)*13,y=2+(i*23%81)/81*6,z=-17+(i*19%31)/31*4;mesh(new THREE.SphereGeometry(.04+(i%3)*.015,8,6),dimGlow,x,y,z)}
  let raf=0,paused=false,scroll=0,px=0,py=0,current=.2,prev=0,scrollSmooth=0,covered=false;
  function resize(){const w=node!.clientWidth,h=node!.clientHeight;if(w&&h){renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}}
  function onScroll(){scroll=Math.min(1,window.scrollY/Math.max(1,window.innerHeight*1.7));covered=Array.from(document.querySelectorAll('.programme,.rsvp')).some(el=>{const r=el.getBoundingClientRect();return r.top<=0&&r.bottom>=window.innerHeight})}
  function pointer(e:PointerEvent){px=(e.clientX/window.innerWidth-.5)*2;py=(e.clientY/window.innerHeight-.5)*2}
  function frame(t:number){raf=0;if(paused)return;if(covered){raf=requestAnimationFrame(frame);return}const dt=Math.min(35,t-prev||16);prev=t;
   current+=((target.current)-current)*Math.min(1,dt/170);
   scrollSmooth+=(scroll-scrollSmooth)*Math.min(1,dt/150);
   const value=Math.min(1,Math.max(current,scrollSmooth*.98));
   left.position.x=-3.3-4.5*value;right.position.x=3.3+4.5*value;
   left.rotation.y=-value*.13;right.rotation.y=value*.13;
   const wide=window.innerWidth>780;
   camera.position.set((wide?-.9:0)+px*.22+scrollSmooth*1.15,3.75-py*.19+scrollSmooth*.6,16.7-scrollSmooth*11.5);
   camera.lookAt(wide?.7:0,3.9+scrollSmooth*.5,-8.8);
   chandelier.rotation.y=t*.000045;
   warm.intensity=130+Math.sin(t*.001)*4;
   renderer.render(scene,camera);raf=requestAnimationFrame(frame);
  }
  const ro=new ResizeObserver(resize);ro.observe(node);onScroll();resize();
  const visibility=()=>{paused=document.hidden; if(paused&&raf){cancelAnimationFrame(raf);raf=0}else if(!paused&&!raf)raf=requestAnimationFrame(frame)};
  const changed=()=>{paused=reduce.matches||document.hidden;if(reduce.matches){setQuality('static');if(raf){cancelAnimationFrame(raf);raf=0}}else{setQuality('webgl');if(!paused&&!raf)raf=requestAnimationFrame(frame)}};
  const lost=(ev:Event)=>{ev.preventDefault();paused=true;setQuality('static');if(raf)cancelAnimationFrame(raf)};
  renderer.domElement.addEventListener('webglcontextlost',lost);document.addEventListener('visibilitychange',visibility);reduce.addEventListener('change',changed);
  window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('pointermove',pointer,{passive:true});raf=requestAnimationFrame(frame);
  return()=>{if(raf)cancelAnimationFrame(raf);ro.disconnect();window.removeEventListener('scroll',onScroll);window.removeEventListener('pointermove',pointer);document.removeEventListener('visibilitychange',visibility);reduce.removeEventListener('change',changed);renderer.domElement.removeEventListener('webglcontextlost',lost);scene.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();const m=Array.isArray(o.material)?o.material:[o.material];m.forEach(v=>v.dispose())}});memoryTexture.dispose();renderer.dispose();renderer.domElement.remove()};
 },[]);
 return <div className="theatre" aria-hidden="true" data-quality={quality} data-curtain-open={open>.5?"true":"false"}><div className="theatre-fallback"><div className="static-arch"><img src="/templates/velvet-evening/rings.webp" alt="" width="792" height="1050"/></div><div className="static-stage"/><div className="static-left"/><div className="static-right"/></div><div ref={host} className="world-canvas"/></div>
}
