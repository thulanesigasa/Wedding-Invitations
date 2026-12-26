'use client';
import {useEffect,useRef,useState} from 'react';
import * as THREE from 'three';
import {journey} from '@/lib/journey';
export default function Gallery({turns}:{turns:number}){
 const mount=useRef<HTMLDivElement>(null),turnTarget=useRef(turns);const [ready,setReady]=useState(false);
 useEffect(()=>{turnTarget.current=turns},[turns]);
 useEffect(()=>{
 const host=mount.current;if(!host)return;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');if(reduced.matches)return;
 let renderer:THREE.WebGLRenderer;
 try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});}catch{return;}
 const scene=new THREE.Scene();scene.background=new THREE.Color('#f0efea');scene.fog=new THREE.Fog('#f0efea',20,45);
 const camera=new THREE.PerspectiveCamera(48,1,.1,65);
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.35));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
 renderer.domElement.setAttribute('aria-hidden','true');renderer.domElement.setAttribute('data-gallery','webgl');host.appendChild(renderer.domElement);
 const ivory=new THREE.MeshStandardMaterial({color:'#e8e5de',roughness:.85}),white=new THREE.MeshStandardMaterial({color:'#f1efe9',roughness:.78}),dark=new THREE.MeshStandardMaterial({color:'#1f285b',roughness:.56}),blue=new THREE.MeshStandardMaterial({color:'#2045d8',roughness:.29,metalness:.16}),bright=new THREE.MeshStandardMaterial({color:'#5b71d9',roughness:.34,metalness:.06});
 function slab(w:number,h:number,d:number,x:number,y:number,z:number,mat:THREE.Material){const obj=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);obj.position.set(x,y,z);obj.castShadow=true;obj.receiveShadow=true;scene.add(obj);return obj;}
 slab(26,.18,66,1,-.12,-16,white).castShadow=false;slab(.15,.008,56,3.2,.004,-15,blue).castShadow=false;slab(.035,.008,56,3.47,.004,-15,dark).castShadow=false;slab(.48,4.7,52,6.6,2.3,-14,ivory);slab(.45,4.7,52,-6.1,2.3,-14,white);
 const arch=new THREE.Shape(),ro=3.45,ri=3.03;arch.moveTo(ro,0);arch.absarc(0,0,ro,0,Math.PI,false);arch.lineTo(-ri,0);arch.absarc(0,0,ri,Math.PI,0,true);arch.lineTo(ro,0);
 const archGeometry=new THREE.ExtrudeGeometry(arch,{depth:.42,bevelEnabled:true,bevelSize:.035,bevelThickness:.025,bevelSegments:2,curveSegments:32});
 for(let i=0;i<7;i++){const z=4-i*5.7,center=1.8;slab(.42,2.05,.48,center-(ro+ri)/2,1.025,z,ivory);slab(.42,2.05,.48,center+(ro+ri)/2,1.025,z,ivory);const cap=new THREE.Mesh(archGeometry,ivory);cap.position.set(center,2.05,z-.22);cap.castShadow=true;cap.receiveShadow=true;scene.add(cap);slab(.05,2.65,2.6,6.33,2.12,z-2.65,i%2===0?dark:blue);}
 const sculptureGroups:THREE.Group[]=[];
 for(let i=0;i<4;i++){const z=-1.8-i*8.25;slab(2.55,.6,2.48,2.85,.30,z,white);const pair=new THREE.Group();pair.position.set(2.85,1.87,z);const ringA=new THREE.Mesh(new THREE.TorusGeometry(.88,.16,20,72),blue);ringA.rotation.set(.38,-.48,-.38);ringA.position.x=-.34;const ringB=new THREE.Mesh(new THREE.TorusGeometry(.76,.12,20,72),bright);ringB.rotation.set(-.42,1.15,.38);ringB.position.x=.43;ringB.position.y=.12;ringA.castShadow=true;ringB.castShadow=true;pair.add(ringA,ringB);pair.rotation.y=i*.62;scene.add(pair);sculptureGroups.push(pair);}
 scene.add(new THREE.HemisphereLight('#e4ebff','#a1a0a0',2.4),new THREE.AmbientLight('#fff9ed',.65));const sun=new THREE.DirectionalLight('#fff4e3',3.5);sun.position.set(-6,10,6);sun.target.position.set(2,0,-9);scene.add(sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-12;sun.shadow.camera.right=12;sun.shadow.camera.top=17;sun.shadow.camera.bottom=-17;sun.shadow.bias=-.0006;sun.shadow.normalBias=.025;const cool=new THREE.DirectionalLight('#a0b8ff',.7);cool.position.set(6,4,-10);scene.add(cool);
 let frame=0,last=0,progress=0,current=0,targetTurn=0,px=0,py=0,tx=0,ty=0,stopped=false;
 function resize(){const w=host!.clientWidth,h=host!.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=w<700?58:48;camera.updateProjectionMatrix();}
 function scroll(){const total=document.documentElement.scrollHeight-innerHeight;progress=total>0?scrollY/total:0;}
 function pointer(e:PointerEvent){if(e.pointerType==='mouse'){tx=(e.clientX/innerWidth-.5)*.24;ty=(e.clientY/innerHeight-.5)*.13}}
 function visibility(){if(document.hidden){cancelAnimationFrame(frame);frame=0}else if(!frame&&!stopped){last=0;frame=requestAnimationFrame(tick)}}
 function tick(now:number){if(stopped)return;const dt=last?Math.min(.05,(now-last)/1000):.016;last=now;const blend=1-Math.exp(-dt*6.5);current+=(progress-current)*blend;targetTurn+=(turnTarget.current*Math.PI/2-targetTurn)*blend;px+=(tx-px)*blend;py+=(ty-py)*blend;const pose=journey(current);camera.position.set(pose.x+px,pose.y+py,pose.z);const compact=host!.clientWidth<700;camera.lookAt(pose.tx+px*.6+(compact?2.9:0),pose.ty+(compact?2.7:0),pose.tz);sculptureGroups.forEach((g,i)=>{g.rotation.y=i*.62+targetTurn+Math.sin(now*.00032+i)*.09});renderer.render(scene,camera);frame=requestAnimationFrame(tick);}
 function lost(e:Event){e.preventDefault();stopped=true;cancelAnimationFrame(frame);setReady(false);}
 function reducedChange(){if(reduced.matches){stopped=true;cancelAnimationFrame(frame);setReady(false)}}
 renderer.domElement.addEventListener('webglcontextlost',lost);window.addEventListener('resize',resize);window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('pointermove',pointer,{passive:true});document.addEventListener('visibilitychange',visibility);reduced.addEventListener('change',reducedChange);resize();scroll();current=progress;setReady(true);frame=requestAnimationFrame(tick);
 return ()=>{stopped=true;cancelAnimationFrame(frame);window.removeEventListener('resize',resize);window.removeEventListener('scroll',scroll);window.removeEventListener('pointermove',pointer);document.removeEventListener('visibilitychange',visibility);reduced.removeEventListener('change',reducedChange);renderer.domElement.removeEventListener('webglcontextlost',lost);const geometries=new Set<THREE.BufferGeometry>(),materials=new Set<THREE.Material>();scene.traverse(o=>{if(o instanceof THREE.Mesh){geometries.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material])materials.add(m)}});geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());renderer.dispose();renderer.domElement.remove();};
 },[]);
 return <div className={'gallery-world'+(ready?' ready':'')} aria-hidden="true" data-renderer={ready?'webgl':'fallback'}><div className="static-gallery"><div className="static-arch a"/><div className="static-arch b"/><div className="static-arch c"/><div className="static-plinth"/><div className="static-sculpture"><div/><div/></div></div><div className="gallery-canvas" ref={mount}/></div>
}
