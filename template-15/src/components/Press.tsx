'use client';
import {useEffect,useRef,useState} from 'react';
import * as THREE from 'three';
import {cameraAt,clamp,eased} from '../lib/guest';
export default function Press({pressure,impressed}:{pressure:number;impressed:boolean}){
 const node=useRef<HTMLDivElement>(null),state=useRef({pressure,impressed});const [ready,setReady]=useState(false);
 useEffect(()=>{state.current={pressure,impressed}},[pressure,impressed]);
 useEffect(()=>{
 const host=node.current;if(!host)return;let gl:THREE.WebGLRenderer;try{gl=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'})}catch{return}
 const scene=new THREE.Scene();scene.background=new THREE.Color('#eae1d4');scene.fog=new THREE.Fog('#eae1d4',22,42);
 gl.setPixelRatio(Math.min(window.devicePixelRatio,1.65));gl.shadowMap.enabled=true;gl.shadowMap.type=THREE.PCFShadowMap;gl.outputColorSpace=THREE.SRGBColorSpace;gl.toneMapping=THREE.ACESFilmicToneMapping;gl.toneMappingExposure=1.34;
 host.appendChild(gl.domElement);const camera=new THREE.PerspectiveCamera(37,1,.1,60);
 const color=(hex:string,roughness=.72,metalness=0)=>new THREE.MeshStandardMaterial({color:hex,roughness,metalness});
 const iron=color('#382a23',.42,.54),brass=color('#ac8759',.27,.78),wood=color('#9f7e5c',.48),paper=color('#fff3dd',.92),dark=color('#4a3428',.76,.04);
 const add=(geo:THREE.BufferGeometry,mat:THREE.Material,parent:THREE.Object3D,x:number,y:number,z:number)=>{const obj=new THREE.Mesh(geo,mat);obj.position.set(x,y,z);obj.castShadow=true;obj.receiveShadow=true;parent.add(obj);return obj};
 const box=(p:THREE.Object3D,x:number,y:number,z:number,w:number,h:number,d:number,m:THREE.Material)=>add(new THREE.BoxGeometry(w,h,d),m,p,x,y,z);
 const cyl=(p:THREE.Object3D,x:number,y:number,z:number,r:number,h:number,m:THREE.Material)=>add(new THREE.CylinderGeometry(r,r,h,32),m,p,x,y,z);
 const main=new THREE.Group();scene.add(main);main.rotation.y=-.19;
 const table=box(main,0,-.46,0,8.2,.53,5.9,wood);table.receiveShadow=true;
 // Handcrafted visible grain grooves are geometry rather than a remote texture.
 for(let i=0;i<33;i++){const g=box(main,-3.9+i*.24,-.19,0,.012,.008,5.75,color(i%2?'#8c6e4e':'#b29473'));g.receiveShadow=true}
 for(const x of [-3.55,3.55])for(const z of [-2.4,2.4])box(main,x,-1.35,z,.35,1.5,.38,dark);
 const floor=add(new THREE.PlaneGeometry(140,140),color('#d8cabb',.98),scene,0,-2.17,0);floor.rotation.x=-Math.PI/2;
 // Press bed and cast iron uprights.
 box(main,.15,.04,-.04,4.5,.44,3.38,iron);box(main,.15,.35,-.04,4.3,.16,3.16,brass);
 for(const x of [-1.82,2.13]){
  box(main,x,1.55,-1.05,.42,2.38,.55,iron);box(main,x,2.85,-1.05,.65,.35,.78,iron);
  for(const z of [-1.05,1.14])cyl(main,x,.36,z,.13,.24,brass);
 }
 box(main,.16,2.92,-1.05,4.55,.46,.65,iron);
 for(const x of [-1.81,2.13]){for(const y of [1.02,2.52,2.93]){const bolt=cyl(main,x,y,-.733,.095,.095,brass);bolt.rotation.x=Math.PI/2;}box(main,x,1.57,-.763,.14,1.52,.09,brass);}
 for(let i=0;i<9;i++)box(main,-1.36+i*.38,2.92,-.697,.21,.11,.06,dark);
 cyl(main,.16,2.75,-.96,.28,.53,brass);cyl(main,.16,3.13,-1.05,.34,.3,iron);
 const platen=new THREE.Group();main.add(platen);platen.position.set(.15,1.77,.01);
 box(platen,0,0,0,3.06,.29,2.23,iron);box(platen,0,-.19,0,2.94,.09,2.1,brass);
 cyl(platen,0,.49,-.44,.19,.76,brass);
 for(const x of [-1.26,1.26])cyl(main,x,1.59,-.87,.058,2.16,brass);
 // Letterpress registration bed, a ruled cream invitation and raised corner stops.
 const sheet=new THREE.Group();main.add(sheet);sheet.position.set(.15,.46,.14);
 box(sheet,0,0,0,2.93,.032,2.02,paper);
 const texCanvas=document.createElement('canvas');texCanvas.width=1024;texCanvas.height=700;
 const ctx=texCanvas.getContext('2d');if(!ctx){gl.dispose();return}
 ctx.clearRect(0,0,1024,700);ctx.strokeStyle='#9c6e41';ctx.lineWidth=2;ctx.strokeRect(39,39,946,622);
 ctx.fillStyle='#62422f';ctx.textAlign='center';ctx.font='315px Georgia';ctx.fillText('E',438,419);
 ctx.font='255px Georgia';ctx.fillText('S',590,470);
 ctx.font='28px Georgia';ctx.fillText('ELENA & SAMUEL',512,560);ctx.font='21px Georgia';ctx.fillText('18 SEPTEMBER 2027',512,608);
 const texture=new THREE.CanvasTexture(texCanvas);texture.colorSpace=THREE.SRGBColorSpace;
 const ink=new THREE.MeshBasicMaterial({map:texture,transparent:true,opacity:0,depthWrite:false});const print=add(new THREE.PlaneGeometry(2.88,1.97),ink,sheet,0,.021,0);print.rotation.x=-Math.PI/2;
 // Brass handle directly manipulated; axis runs through right side.
 const lever=new THREE.Group();lever.position.set(2.22,2.16,-.65);main.add(lever);
 const hub=cyl(lever,0,0,0,.24,.25,brass);hub.rotation.z=Math.PI/2;
 const arm=box(lever,.02,.91,.07,.14,1.85,.15,brass);
 const grip=cyl(lever,.02,1.92,.07,.14,.66,iron);grip.rotation.z=Math.PI/2;
 // Secondary studio props: type blocks and cotton-paper stack.
 for(let i=0;i<8;i++)box(main,-2.92,.02+i*.037,.82,1.33,.026,.99,paper);
 for(let i=0;i<6;i++){const b=box(main,-3.08+(i%3)*.34,.12,-1.3+Math.floor(i/3)*.37,.28,.38,.29,brass);b.rotation.y=i*.08}
 const vessel=cyl(main,3.1,.18,1.51,.31,.56,iron);cyl(main,3.1,.49,1.51,.27,.08,brass);
 scene.add(new THREE.HemisphereLight('#fff5dd','#776451',2.5));
 const sun=new THREE.DirectionalLight('#fff0da',4.2);sun.position.set(-5,10,5);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);sun.shadow.camera.left=-8;sun.shadow.camera.right=8;sun.shadow.camera.top=8;sun.shadow.camera.bottom=-8;sun.shadow.normalBias=.035;scene.add(sun);
 const fill=new THREE.DirectionalLight('#e1efff',1.05);fill.position.set(7,5,-4);scene.add(fill);
 let width=0,height=0,frame=0,visible=true,live=true,current=state.current.pressure,printed=state.current.impressed?1:0,scroll=0;
 const mq=window.matchMedia('(prefers-reduced-motion: reduce)');
 const resize=()=>{width=host.clientWidth;height=host.clientHeight;if(height){gl.setSize(width,height,false);camera.aspect=width/height;camera.fov=width<901?41:37;camera.updateProjectionMatrix()}};
 const ro=new ResizeObserver(resize);ro.observe(host);resize();
 const io=new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible&&!frame)request()});io.observe(host);
 const draw=()=>{frame=0;if(!live||!visible)return;const journey=host.closest('.journey');const rect=journey?.getBoundingClientRect();const max=Math.max(1,(rect?.height??height)-height);const target=clamp(-(rect?.top??0)/max);
 const dt=mq.matches?1:.14;scroll+=(target-scroll)*dt;current+=(state.current.pressure-current)*dt;printed+=((state.current.impressed?1:0)-printed)*dt;
 const p=eased(current);platen.position.y=1.77-1.075*p;lever.rotation.x=-.3-1.08*p;sheet.position.z=.14+(1.28*(1-p)+.10*eased(scroll))*printed;ink.opacity=printed;
 const pose=cameraAt(mq.matches?target:scroll,width<901);camera.position.set(pose.x,pose.y,pose.z);camera.lookAt(pose.lookX,pose.lookY,pose.lookZ);
 gl.render(scene,camera);request()};
 const request=()=>{frame=requestAnimationFrame(draw)};request();setReady(true);
 const lost=(e:Event)=>{e.preventDefault();setReady(false);visible=false};gl.domElement.addEventListener('webglcontextlost',lost);
 return()=>{live=false;cancelAnimationFrame(frame);ro.disconnect();io.disconnect();gl.domElement.removeEventListener('webglcontextlost',lost);const materials=new Set<THREE.Material>();scene.traverse(obj=>{if(obj instanceof THREE.Mesh){obj.geometry.dispose();if(Array.isArray(obj.material))obj.material.forEach(m=>materials.add(m));else materials.add(obj.material)}});materials.forEach(m=>m.dispose());texture.dispose();gl.dispose();if(host.contains(gl.domElement))host.removeChild(gl.domElement)};
 },[]);
 return <div ref={node} className={'press-scene'+(ready?' ready':'')} data-webgl={ready?'ready':'fallback'} aria-hidden="true"/>;
}
