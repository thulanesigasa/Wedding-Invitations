'use client';
import {useEffect,useRef,useState} from 'react';
import * as T from 'three';
import {cameraAt,clamp} from '../lib/guest';
function rng(seed:number){return()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}}
export default function Banquet({slide}:{slide:number}){
 const host=useRef<HTMLDivElement>(null),latest=useRef(slide),[ready,setReady]=useState(false);
 useEffect(()=>{latest.current=slide},[slide]);
 useEffect(()=>{
 const el=host.current;if(!el)return;
 let renderer:T.WebGLRenderer;
 try{renderer=new T.WebGLRenderer({alpha:false,antialias:true,powerPreference:'low-power'})}catch{return}
 const scene=new T.Scene();scene.background=new T.Color('#d4d5bc');scene.fog=new T.Fog('#d4d5bc',25,85);
 const cam=new T.PerspectiveCamera(43,1,.1,150);
 renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5));renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.2;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;el.appendChild(renderer.domElement);renderer.domElement.setAttribute('aria-hidden','true');
 const mats:T.Material[]=[];const geos:T.BufferGeometry[]=[];
 const mat=(c:string,roughness=.85,metalness=0)=>{const m=new T.MeshStandardMaterial({color:c,roughness,metalness});mats.push(m);return m};
 const wood=mat('#76503a'),woodLight=mat('#a27550'),woodDark=mat('#4e3529'),linen=mat('#e6dac4'),plate=mat('#fff5dd',.5),cranberry=mat('#863942'),pine=mat('#385d3d'),leaf=mat('#587247'),grass=mat('#657b4e'),gold=mat('#a67f46',.4,.45),glass=mat('#cbb088',.27,.2),wax=mat('#f0dcb0'),card=mat('#e4d6b8'),soil=mat('#b6a388'),sky=mat('#ebcea2');
 const glow=new T.MeshBasicMaterial({color:'#ffe3ad'});mats.push(glow);
 const cube=new T.BoxGeometry(1,1,1),cyl=new T.CylinderGeometry(1,1,1,18),sphere=new T.SphereGeometry(1,14,10),cone=new T.ConeGeometry(1,1,12);geos.push(cube,cyl,sphere,cone);
 function form(g:T.BufferGeometry,m:T.Material,x:number,y:number,z:number,sx:number,sy:number,sz:number,shadow=true,parent:T.Object3D=scene){const a=new T.Mesh(g,m);a.position.set(x,y,z);a.scale.set(sx,sy,sz);a.castShadow=shadow;a.receiveShadow=true;parent.add(a);return a}
 const box=(m:T.Material,x:number,y:number,z:number,sx:number,sy:number,sz:number,parent:T.Object3D=scene)=>form(cube,m,x,y,z,sx,sy,sz,true,parent);
 const ball=(m:T.Material,x:number,y:number,z:number,sx:number,sy:number,sz:number,parent:T.Object3D=scene)=>form(sphere,m,x,y,z,sx,sy,sz,true,parent);
 const tube=(m:T.Material,x:number,y:number,z:number,r:number,h:number,parent:T.Object3D=scene)=>form(cyl,m,x,y,z,r,h,r,true,parent);
 const random=rng(131027);
 scene.add(new T.HemisphereLight('#fff5dc','#43513b',2.6));
 const sun=new T.DirectionalLight('#ffdfac',3.4);sun.position.set(-9,13,7);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:.1,far:45});sun.shadow.bias=-.0004;scene.add(sun);
 form(cube,grass,0,-.27,0,110,.5,110,false);
 // An open meadow with a narrow gravel approach, rising pasture, orchard trees and a handcrafted timber canopy.
 form(cube,soil,0,.02,5,5,.04,20,false);
 for(let i=0;i<12;i++){let x=(random()-.5)*98,z=-17-random()*36;form(sphere,i%2?leaf:pine,x,-2,z,11+random()*10,3+random()*4,9+random()*6,false)}
 for(let i=0;i<32;i++){
  const x=(i%2?1:-1)*(8+random()*19),z=-18+random()*37,h=3+random()*3;
  tube(woodDark,x,h*.36,z,.2,h*.72);
  for(let j=0;j<3;j++)ball(j%2?pine:leaf,x+(random()-.5)*2,h*(.69+j*.13),z+(random()-.5)*2,1.5+random()*.65,1.45,1.6);
 }
 // Timber frame, open to the orchard, and warm festoon lights.
 for(const x of [-3.4,3.4])for(const z of [-5.9,5.9])box(wood,x,2,z,.22,4,.25);
 for(const x of [-3.4,3.4])box(wood,x,4,z0(),.25,.27,12.1);
 function z0(){return 0}
 for(let z=-6;z<=6;z+=2)box(woodLight,0,4,z,7.1,.16,.16);
 for(let row=0;row<3;row++){
  const points:T.Vector3[]=[];for(let i=0;i<=30;i++){const x=-3.4+6.8*i/30,z=-4+row*4,y=3.93-.54*Math.sin(Math.PI*i/30);points.push(new T.Vector3(x,y,z))}
  const curve=new T.CatmullRomCurve3(points);const geo=new T.TubeGeometry(curve,30,.018,5,false);geos.push(geo);scene.add(new T.Mesh(geo,woodDark));
  for(let i=2;i<30;i+=4){const p=points[i];tube(gold,p.x,p.y-.055,p.z,.038,.08);ball(glow,p.x,p.y-.17,p.z,.063,.12,.063)}
 }
 // Hand-built long table: varied grain-colored planks and a linen runner.
 for(let i=0;i<6;i++)box(i%3?woodLight:wood,(-1.52+i*.61),1.15,0,.598,.14,10.1);
 for(const x of [-1.38,1.38])for(const z of [-4.45,4.45,-.1])box(woodDark,x,.56,z,.19,1.1,.23);
 box(linen,0,1.24,0,1.12,.022,9.94);box(linen,0,.99,5.04,1.12,.47,.028);box(linen,0,.99,-5.04,1.12,.47,.028);
 const moving=new T.Group();scene.add(moving);moving.position.set(1.04,1.29,3.7);
 // Settings: nested ceramic dinner plates, folded napkins, cutlery, stemmed goblets.
 for(const side of [-1,1])for(let i=0;i<7;i++){
 const z=-4.12+i*1.36,x=side*1.08;
 tube(plate,x,1.257,z,.42,.052);tube(linen,x,1.286,z,.325,.017);box(cranberry,x,1.307,z,.25,.022,.36).rotation.y=side*.17;
 for(const dx of [-.52,.52])box(gold,x+dx,1.27,z,.035,.018,.46);
 tube(glass,x-side*.48,1.29,z-.5,.065,.032);tube(glass,x-side*.48,1.43,z-.5,.029,.26);ball(glass,x-side*.48,1.59,z-.5,.105,.115,.105);
 if(!(side===1&&i===6)){const stand=box(card,x,1.37,z+.48,.35,.17,.037);stand.rotation.x=-.2;}
 // Oak chair with slatted back, seat and legs.
 const cx=side*2.36;box(wood,cx,.59,z,.75,.11,.76);
 for(const a of [-1,1])for(const b of [-1,1])box(woodDark,cx+a*.32,.28,z+b*.32,.085,.56,.085);
 box(wood,cx+side*.34,1.02,z,.09,.84,.76);
 for(let k=0;k<3;k++)box(woodLight,cx+side*.34,1.01,z-.23+k*.23,.1,.55,.085);
 }
 box(card,0,.12,0,.48,.22,.055,moving).rotation.x=-.25;
 // Candles and seasonal flowers in small terracotta urns along the runner.
 for(let i=0;i<7;i++){const z=-4.2+i*1.4;
 tube(gold,.35,1.285,z,.12,.05);tube(wax,.35,1.5,z,.055,.39);ball(glow,.35,1.75,z,.038,.086,.038);
 tube(wood,-.24,1.37,z+.23,.13,.26);
 for(let j=0;j<5;j++){const dx=(random()-.5)*.34,dz=(random()-.5)*.35,h=.22+random()*.24;const stem=tube(leaf,-.24+dx/2,1.49+h/2,z+.23+dz/2,.013,h);stem.rotation.z=-dx*.6;ball(j%2?cranberry:linen,-.24+dx,1.49+h,z+.23+dz,.085,.072,.085);ball(leaf,-.24+dx*.8,1.51+h*.4,z+.23+dz,.13,.035,.057)}
 }
 // Low flower clusters define the approach without obscuring the tables.
 for(let i=0;i<40;i++){const side=i%2?1:-1,x=side*(3.8+random()*1.9),z=4.3+random()*7;ball(leaf,x,.15,z,.22,.22,.28);if(i%4===0)ball(cranberry,x,.39,z,.09,.09,.10)}
 // Scattered ground tufts use instancing to keep the scene lightweight.
 const tuftGeo=new T.ConeGeometry(1,1,4);geos.push(tuftGeo);const inst=new T.InstancedMesh(tuftGeo,leaf,700);const dummy=new T.Object3D();for(let i=0;i<700;i++){const x=(random()-.5)*42,z=(random()-.5)*40;dummy.position.set(Math.abs(x)<3.5?x+(x<0?-4:4):x,.08,z);dummy.rotation.set(0,random()*6.28,.12);dummy.scale.setScalar(.09+random()*.16);dummy.scale.y*=2;dummy.updateMatrix();inst.setMatrixAt(i,dummy.matrix)}scene.add(inst);
 const mq=matchMedia('(prefers-reduced-motion: reduce)');let visible=true,frame=0,current=0,position=0,dead=false,dirty=true,lastTime=0;
 const resize=()=>{const {width,height}=el.getBoundingClientRect();if(width&&height){renderer.setSize(width,height,false);cam.aspect=width/height;cam.fov=width<500?56:43;cam.updateProjectionMatrix();dirty=true}};
 const ro=new ResizeObserver(resize);ro.observe(el);resize();
 const io=new IntersectionObserver(e=>{visible=!!e[0]?.isIntersecting},{threshold:0});io.observe(el);
 const render=(now=0)=>{if(dead)return;frame=requestAnimationFrame(render);if(!visible||now-lastTime<32)return;lastTime=now;
 const section=el.closest('.journey');const rect=section?.getBoundingClientRect();const target=rect?clamp(-rect.top/Math.max(1,rect.height-innerHeight)):0;
 const next=mq.matches?0:target;
 const needCamera=Math.abs(next-current)>.0005,needCard=Math.abs(latest.current-position)>.0005;
 if(!dirty&&!needCamera&&!needCard&&readyRef.current)return;
 current=mq.matches?0:needCamera?current+(target-current)*.16:target;position=mq.matches?latest.current:needCard?position+(latest.current-position)*.23:latest.current;
 if(needCard)renderer.shadowMap.needsUpdate=true;dirty=false;
 const c=cameraAt(current);cam.position.set(c.x,c.y,c.z);cam.lookAt(0,c.targetY,c.targetZ);
 moving.position.x=1.04+.5*position;moving.rotation.y=.24*position;
 renderer.render(scene,cam);if(!readyRef.current){readyRef.current=true;setReady(true)}
 };
 const readyRef={current:false};render();
 const lost=(e:Event)=>{e.preventDefault();setReady(false);dead=true;cancelAnimationFrame(frame)};renderer.domElement.addEventListener('webglcontextlost',lost);
 return()=>{dead=true;cancelAnimationFrame(frame);io.disconnect();ro.disconnect();renderer.domElement.removeEventListener('webglcontextlost',lost);geos.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());renderer.dispose();renderer.domElement.remove()}
 },[]);
 return <div className="banquet" ref={host} data-scene={ready?'webgl':'fallback'}/>;
}