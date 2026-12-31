'use client';
import {useEffect,useRef} from 'react';
import * as THREE from 'three';
import {clamp,hallCamera,runnerState} from '../lib/guest';
export default function GrandHall({position,journey}:{position:number;journey:React.RefObject<HTMLElement|null>}){
 const host=useRef<HTMLDivElement>(null),target=useRef(position);
 useEffect(()=>{target.current=position},[position]);
 useEffect(()=>{
  const el=host.current;if(!el)return;
  let renderer:THREE.WebGLRenderer;try{renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'low-power',alpha:false})}catch{return}
  const scene=new THREE.Scene();scene.background=new THREE.Color('#322221');scene.fog=new THREE.Fog(0x3e2824,34,72);
  const camera=new THREE.PerspectiveCamera(46,1,.1,85);
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.4));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
  renderer.domElement.setAttribute('aria-hidden','true');el.appendChild(renderer.domElement);
  const color=(c:number,r=.74,metalness=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness});
  const limestone=color(0xe3d0b1),plaster=color(0x8d7160),ledge=color(0x80614b),cream=color(0xf2e8d5),creamDark=color(0xb9a58b),burgundy=color(0x72233a,.92),burgundyDark=color(0x431520,.88),gold=color(0xb88b43,.38,.58),brightGold=color(0xf1cb73,.28,.62),marbleDark=color(0x6e5a51,.43),marbleLight=color(0xb6a28c,.51),wood=color(0x372624,.64),green=color(0x405a3c),rose=color(0xa64253),petal=color(0xe4c4b5);
  const lightMat=new THREE.MeshStandardMaterial({color:0xffe3b5,emissive:0xf5bf69,emissiveIntensity:2.2,roughness:.6});
  const windowMat=new THREE.MeshStandardMaterial({color:0xaab2ba,emissive:0xffd4a1,emissiveIntensity:.16,roughness:.55});
  scene.add(new THREE.HemisphereLight(0xffead7,0x5e2e2c,2.15));const key=new THREE.DirectionalLight(0xffdfb6,2.4);key.position.set(0,14,11);scene.add(key);
  const fill=new THREE.DirectionalLight(0xffc68e,1.12);fill.position.set(-8,5,-13);scene.add(fill);
  const geometries=new Map<string,THREE.BufferGeometry>();
  const cached=(key:string,f:()=>THREE.BufferGeometry)=>{let g=geometries.get(key);if(!g){g=f();geometries.set(key,g)}return g};
  const mesh=(p:THREE.Object3D,g:THREE.BufferGeometry,m:THREE.Material,x:number,y:number,z:number,rx=0,ry=0,rz=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);p.add(o);return o};
  const box=(p:THREE.Object3D,w:number,h:number,d:number,x:number,y:number,z:number,m:THREE.Material,ry=0)=>mesh(p,cached('b'+[w,h,d],()=>new THREE.BoxGeometry(w,h,d)),m,x,y,z,0,ry);
  const cylinder=(p:THREE.Object3D,rt:number,rb:number,h:number,x:number,y:number,z:number,m:THREE.Material,seg=24,rz=0)=>mesh(p,cached('c'+[rt,rb,h,seg],()=>new THREE.CylinderGeometry(rt,rb,h,seg)),m,x,y,z,0,0,rz);
  const ring=(p:THREE.Object3D,r:number,t:number,x:number,y:number,z:number,m:THREE.Material,rx=0,ry=0,arc=Math.PI*2)=>mesh(p,cached('r'+[r,t,arc],()=>new THREE.TorusGeometry(r,t,8,40,arc)),m,x,y,z,rx,ry);
  const sphere=(p:THREE.Object3D,r:number,x:number,y:number,z:number,m:THREE.Material)=>mesh(p,cached('s'+r,()=>new THREE.IcosahedronGeometry(r,1)),m,x,y,z);
  // Original hall structure: checker-cut stone, deep panel walls and bay vaults.
  box(scene,22,.35,37,0,-.22,-2.8,marbleDark);
  const tileGeo=new THREE.BoxGeometry(1.39,.035,1.39),dummy=new THREE.Object3D();
  const tiles=new THREE.InstancedMesh(tileGeo,marbleLight,16*26);let ti=0;
  for(let x=0;x<16;x++)for(let z=0;z<26;z++){dummy.position.set((x-7.5)*1.4,-.025,14-z*1.4);dummy.rotation.set(0,0,0);dummy.scale.set(1,1,1);dummy.updateMatrix();tiles.setMatrixAt(ti,dummy.matrix);tiles.setColorAt(ti++,new THREE.Color((x+z)%2===0?0xc4ad97:0x65504a));}scene.add(tiles);
  box(scene,21,10,.45,0,4.75,-16.6,plaster);
  for(const x of [-10,10]){box(scene,.45,9.6,36,x,4.6,-2.6,plaster);box(scene,.5,.28,36,x,7.7,-2.6,gold);box(scene,.64,.4,36,x,.32,-2.6,burgundyDark)}
  box(scene,20.5,.4,35,0,9.15,-2.4,creamDark);
  // Open arched panels on the far wall, burgundy velvet between golden moldings.
  for(const x of [-6.2,0,6.2]){
   box(scene,3.2,5.1,.10,x,2.6,-16.28,burgundyDark);
   let shape=new THREE.Shape();shape.moveTo(-1.6,0);shape.lineTo(1.6,0);shape.lineTo(1.6,3.4);shape.absarc(0,3.4,1.6,0,Math.PI,false);shape.lineTo(-1.6,0);
   mesh(scene,new THREE.ShapeGeometry(shape,28),burgundy,x,.7,-16.19);
   ring(scene,1.7,.065,x,4.1,-16.12,brightGold,0,0,Math.PI);
   for(const sx of [-1,1])box(scene,.12,3.4,.12,x+sx*1.7,2.4,-16.05,gold);
   for(let i=0;i<12;i++)box(scene,.08,4.2,.13,x-1.47+i*.267,2.81,-16.03,i%2?burgundy:burgundyDark);
  }
  // Six deep side bays, ribbed piers and arched gilded window outlines.
  for(const side of [-1,1]){
   const x=side*8.9;
   for(let j=0;j<6;j++){
    const z=12-j*5.35;
    box(scene,.94,.33,.94,x,.18,z,ledge);box(scene,.7,.24,.7,x,.46,z,limestone);
    cylinder(scene,.22,.31,6.3,x,3.68,z,limestone,24);
    for(let flute=0;flute<12;flute++){const a=flute*Math.PI/6;cylinder(scene,.025,.025,5.98,x+.27*Math.cos(a),3.59,z+.27*Math.sin(a),creamDark,6)}
    box(scene,.83,.34,.83,x,6.98,z,limestone);box(scene,1.03,.19,1.03,x,7.24,z,gold);
    if(j<5){const mid=z-2.675;box(scene,.17,4.0,3.92,side*9.71,2.5,mid,windowMat);ring(scene,1.96,.11,side*9.6,4.5,mid,brightGold,0,Math.PI/2,Math.PI);for(const edge of [-1,1])box(scene,.13,4.1,.11,side*9.6,2.65,mid+edge*1.96,gold);box(scene,.1,.13,3.9,side*9.53,2.45,mid,gold);box(scene,.12,4.0,.1,side*9.53,2.5,mid,gold);ring(scene,2.65,.24,x,6.75,mid,limestone,0,Math.PI/2,Math.PI);ring(scene,2.65,.041,x-side*.16,6.72,mid,gold,0,Math.PI/2,Math.PI)}
   }
  }
  for(let j=0;j<4;j++){const z=11-j*8.0;box(scene,20,.18,.25,0,8.64,z,gold);box(scene,18.7,.18,.57,0,8.9,z,limestone)}
  // Chandeliers with original open ring geometry, tapered candles and crystal drops.
  for(const z of [8,-1,-10]){
   cylinder(scene,.035,.035,1.67,0,8.17,z,gold,12);
   ring(scene,1.28,.057,0,7.05,z,gold,Math.PI/2);
   ring(scene,.66,.052,0,6.72,z,brightGold,Math.PI/2);
   for(let i=0;i<12;i++){const a=i*Math.PI/6,c=Math.cos(a),s=Math.sin(a); const xx=c*1.28,zz=z+s*1.28;
    cylinder(scene,.08,.08,.11,xx,7.08,zz,gold,12);cylinder(scene,.035,.04,.23,xx,7.23,zz,cream,10);sphere(scene,.045,xx,7.38,zz,lightMat);
    const crystal=sphere(scene,.10,c*.89,6.58,z+s*.89,brightGold);crystal.scale.set(.55,1.5,.55);
   }
  }
  // Soft contact shadows complement physically distinct table, chair and plate shapes.
  const shadowCanvas=document.createElement('canvas');shadowCanvas.width=64;shadowCanvas.height=64;const sc=shadowCanvas.getContext('2d');let shadowTexture:THREE.CanvasTexture|null=null;
  if(sc){const gr=sc.createRadialGradient(32,32,4,32,32,31);gr.addColorStop(0,'rgba(42,23,20,0.60)');gr.addColorStop(.65,'rgba(42,23,20,0.32)');gr.addColorStop(1,'rgba(42,23,20,0)');sc.fillStyle=gr;sc.fillRect(0,0,64,64);shadowTexture=new THREE.CanvasTexture(shadowCanvas)}
  const shadow=new THREE.MeshBasicMaterial({map:shadowTexture,transparent:true,depthWrite:false,color:0xffffff});
  const circle=cached('shadow',()=>new THREE.PlaneGeometry(3.9,3.9));
  // A continuous folded cloth surface, not a solid table cylinder. Each
  // crease decreases toward the top and widens where cloth meets the hem.
  const linenGeo=(()=>{const pos:number[]=[],indices:number[]=[],segments=96,rows=12;
   for(let row=0;row<=rows;row++){const t=row/rows,y=.065+1.003*t;
    for(let j=0;j<=segments;j++){const a=j/segments*Math.PI*2,r=1.47+.105*(1-t)+.045*(1-t)*Math.cos(16*a)+.008*Math.sin(32*a);pos.push(Math.cos(a)*r,y,Math.sin(a)*r)}}
   for(let k=0;k<rows;k++)for(let j=0;j<segments;j++){const a=k*(segments+1)+j,b=a+segments+1;indices.push(a,b,a+1,a+1,b,b+1)}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(indices);g.computeVertexNormals();return g;
  })();
  // Six guest tables; distinctive round, cream linen and gold plates with burgundy seats.
  for(const side of [-1,1])for(const z of [7.4,.2,-7]){
   const tx=side*5.15;mesh(scene,circle,shadow,tx,.009,z,-Math.PI/2);
   mesh(scene,linenGeo,cream,tx,0,z);
   cylinder(scene,1.51,1.51,.065,tx,1.07,z,cream,40);ring(scene,1.43,.022,tx,.19,z,gold,Math.PI/2);
   cylinder(scene,.22,.27,.38,tx,1.28,z,gold,20);
   for(let k=0;k<10;k++){const a=k*2.39996,r=.16+.13*(k%3);const p=sphere(scene,.13+r*.12,tx+Math.cos(a)*r,1.53+.06*(k%3),z+Math.sin(a)*r,k%4===0?petal:k%3===0?green:rose);p.scale.y=.7}
   for(let j=0;j<6;j++){
    const a=Math.PI/3*j+Math.PI/6,c=Math.cos(a),s=Math.sin(a);
    const px=tx+c*1.15,pz=z+s*1.15;
    cylinder(scene,.205,.205,.025,px,1.116,pz,brightGold,18);cylinder(scene,.167,.167,.024,px,1.134,pz,cream,18);
    box(scene,.12,.035,.19,px,1.157,pz,burgundy,-a);
    cylinder(scene,.035,.065,.20,tx+c*.87,1.23,z+s*.87,brightGold,12);sphere(scene,.044,tx+c*.87,1.35,z+s*.87,lightMat);
    const chair=new THREE.Group();chair.position.set(tx+c*2.0,0,z+s*2.0);chair.rotation.y=-a+Math.PI/2;scene.add(chair);
    box(chair,.43,.11,.42,0,.48,0,burgundy);for(const xx of [-.15,.15]){for(const zz of [-.15,.15])box(chair,.055,.41,.055,xx,.225,zz,gold);box(chair,.052,.65,.055,xx,.82,.18,gold)}
    box(chair,.39,.44,.085,0,.99,.18,burgundy);box(chair,.46,.055,.12,0,1.23,.18,gold);
   }
  }
  // The head table framed in dark velvet at the end of the ceremonial runner.
  box(scene,8,.34,3.7,0,.15,-13.1,ledge);box(scene,7.8,.06,3.5,0,.35,-13.1,burgundyDark);
  box(scene,6.5,1.03,1.34,0,.89,-13.2,cream);box(scene,6.64,.08,1.5,0,1.45,-13.2,cream);box(scene,6.45,.05,.06,0,.52,-12.49,gold);
  for(const x of [-2.45,-1.28,1.28,2.45]){cylinder(scene,.17,.17,.027,x,1.52,-12.85,brightGold,18);cylinder(scene,.135,.135,.022,x,1.54,-12.85,cream,18)}
  for(const x of [-.95,.95]){box(scene,.66,.13,.65,x,.97,-14.1,burgundy);box(scene,.63,.91,.13,x,1.61,-14.38,burgundy);box(scene,.7,.065,.18,x,2.08,-14.38,gold)}
  for(let k=0;k<21;k++){const x=(k-10)*.25;sphere(scene,.16,x,1.62+.08*Math.sin(k),-13.26,k%4===0?petal:k%3===0?green:rose)}
  // Opaque static meshes sharing geometry/material are batched at their
  // exact world transforms, leaving the articulated runner independent.
  scene.updateMatrixWorld(true);
  const sets=new Map<string,THREE.Mesh[]>();
  scene.traverse(o=>{if(o instanceof THREE.Mesh&&!(o instanceof THREE.InstancedMesh)&&!Array.isArray(o.material)&&!o.material.transparent){const k=o.geometry.uuid+'/'+o.material.uuid;const group=sets.get(k)??[];group.push(o);sets.set(k,group)}});
  let staticInstances=0,staticBatches=0;
  for(const set of sets.values()){if(set.length<2)continue;const m=set[0]!;const batch=new THREE.InstancedMesh(m.geometry,m.material,set.length);set.forEach((o,i)=>{batch.setMatrixAt(i,o.matrixWorld);o.removeFromParent()});batch.instanceMatrix.needsUpdate=true;batch.computeBoundingSphere();scene.add(batch);staticInstances+=set.length;staticBatches++;}
  // The moving runner is a real scene object; a roll unwinds, the fabric length
  // changes, and only its revealed decorative bands appear. No external textures.
  const fabricCanvas=document.createElement('canvas');fabricCanvas.width=256;fabricCanvas.height=512;const fc=fabricCanvas.getContext('2d');let fabricTexture:THREE.CanvasTexture|null=null;
  if(fc){fc.fillStyle='#76283f';fc.fillRect(0,0,256,512);for(let y=0;y<512;y+=4){fc.fillStyle=y%8===0?'#71223a':'#7c2941';fc.fillRect(0,y,256,1)}for(let x=0;x<256;x+=4){fc.fillStyle='#75314333';fc.fillRect(x,0,1,512)}for(const x of [9,16,237,244]){fc.fillStyle='#bc9354';fc.fillRect(x,0,3,512)}fabricTexture=new THREE.CanvasTexture(fabricCanvas);fabricTexture.colorSpace=THREE.SRGBColorSpace;fabricTexture.wrapS=THREE.RepeatWrapping;fabricTexture.wrapT=THREE.RepeatWrapping;fabricTexture.anisotropy=4}
  const fabric=new THREE.MeshStandardMaterial({color:0xbe637b,map:fabricTexture,roughness:.95});
  const carpet=mesh(scene,new THREE.PlaneGeometry(2.48,1),fabric,0,.014,9.7,-Math.PI/2);
  const roller=new THREE.Group();scene.add(roller);
  const roll=mesh(roller,new THREE.CylinderGeometry(1,1,2.48,48),burgundy,0,0,0,0,0,Math.PI/2);
  const ends=[-1.34,1.34].map(x=>cylinder(roller,.16,.16,.17,x,0,0,gold,24,Math.PI/2));
  const axle=cylinder(roller,.08,.08,2.85,0,0,0,brightGold,18,Math.PI/2);
  const stripe=box(roller,2.48,.018,.12,0,1,0,gold);stripe.rotation.x=.13;
  let raf=0,last=performance.now(),smooth=target.current,scroll=0,visible=true,disposed=false;
  const mq=matchMedia('(prefers-reduced-motion: reduce)');
  const resize=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=w<600?51:46;camera.updateProjectionMatrix()};
  resize();const ro=new ResizeObserver(resize);ro.observe(el);
  const io=new IntersectionObserver(e=>{visible=e[0]?.isIntersecting??true},{rootMargin:'160px'});io.observe(el);
  const lost=(e:Event)=>{e.preventDefault();visible=false;el.dataset.active='false'};renderer.domElement.addEventListener('webglcontextlost',lost);
  const tick=(now:number)=>{
   if(disposed)return;raf=requestAnimationFrame(tick);const dt=Math.min(.06,Math.max(0,(now-last)/1000));last=now;if(!visible)return;
   smooth=mq.matches?target.current:smooth+(target.current-smooth)*(1-Math.exp(-dt*12));const r=runnerState(smooth);
   carpet.scale.y=r.length;carpet.position.z=6.3-r.length/2;if(fabricTexture)fabricTexture.repeat.y=Math.max(.1,r.length/1.8);
   roller.position.set(0,r.rollRadius+.03,r.endZ);roll.scale.set(r.rollRadius,1,r.rollRadius);ends.forEach(o=>o.scale.set(r.rollRadius/.36,1,r.rollRadius/.36));axle.scale.set(r.rollRadius/.36,1,r.rollRadius/.36);
   stripe.position.y=r.rollRadius;stripe.rotation.x=r.rotation;roller.rotation.x=r.rotation;
   const bounds=journey.current?.getBoundingClientRect();const want=mq.matches?0:clamp(-(bounds?.top??0)/Math.max(1,(bounds?.height??innerHeight)-innerHeight));scroll=mq.matches?want:scroll+(want-scroll)*(1-Math.exp(-dt*5));
   const c=hallCamera(scroll,el.clientWidth<600);camera.position.set(c.x,c.y,c.z);camera.lookAt(c.lookX,c.lookY,c.lookZ);renderer.render(scene,camera);
   el.dataset.active='true';el.dataset.staticInstances=staticInstances.toString();el.dataset.staticBatches=staticBatches.toString();el.dataset.drawCalls=renderer.info.render.calls.toString();el.dataset.runner=Math.round(smooth*100).toString();el.dataset.travel=Math.round(scroll*100).toString();
  };raf=requestAnimationFrame(tick);
  return()=>{disposed=true;cancelAnimationFrame(raf);ro.disconnect();io.disconnect();renderer.domElement.removeEventListener('webglcontextlost',lost);const gs=new Set<THREE.BufferGeometry>(),ms=new Set<THREE.Material>();scene.traverse(o=>{if(o instanceof THREE.Mesh){gs.add(o.geometry);(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>ms.add(m))}});gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());shadowTexture?.dispose();fabricTexture?.dispose();renderer.dispose();renderer.domElement.remove();el.dataset.active='false'};
 },[journey]);
 return <div className="grand-hall" ref={host} aria-hidden="true" data-active="false"/>;
}
