'use client';
import {useEffect,useRef,type RefObject} from 'react';
import * as THREE from 'three';
import {camera as frameCamera,lanternLevel,wheelRotation,clamp} from '../lib/guest';
export default function WinterScene({position,journey}:{position:number;journey:RefObject<HTMLElement|null>}){
 const host=useRef<HTMLDivElement>(null),progress=useRef(position);
 progress.current=position;
 useEffect(()=>{
  const el=host.current;if(!el)return;
  const canvas=document.createElement('canvas');
  const context=canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'low-power'});if(!context)return;
  let renderer:THREE.WebGLRenderer;try{renderer=new THREE.WebGLRenderer({canvas,context,antialias:true,alpha:false,powerPreference:'low-power'});}catch{return}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.6));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
  const scene=new THREE.Scene();scene.background=new THREE.Color('#203b4b');scene.fog=new THREE.Fog('#203b4b',18,48);
  const cam=new THREE.PerspectiveCamera(41,1,.1,70);el.appendChild(renderer.domElement);
  const ambient=new THREE.HemisphereLight('#d7eafd','#30414c',2.9);scene.add(ambient);
  const moonlight=new THREE.DirectionalLight('#b5d9ff',2.3);moonlight.position.set(-8,10,4);scene.add(moonlight);
  const warm=new THREE.PointLight('#f4c27c',0,17,2);warm.position.set(0,2.65,1.1);scene.add(warm);
  const metal=new THREE.MeshStandardMaterial({color:'#57767b',metalness:.72,roughness:.34});
  const snow=new THREE.MeshStandardMaterial({color:'#afc2c9',roughness:.92});
  const pine=new THREE.MeshStandardMaterial({color:'#173a3b',roughness:1});const pineSnow=new THREE.MeshStandardMaterial({color:'#a2bbc5',roughness:.95});
  const glass=new THREE.MeshStandardMaterial({color:'#8fb1ba',transparent:true,opacity:.14,roughness:.1,metalness:.12,side:THREE.DoubleSide,depthWrite:false});
  const amber=new THREE.MeshStandardMaterial({color:'#b28c64',metalness:.62,roughness:.32});
  const trim=new THREE.MeshStandardMaterial({color:'#e3d8c3',metalness:.55,roughness:.35});
  const floor=new THREE.MeshStandardMaterial({color:'#526c76',roughness:.35,metalness:.25});
  const put=(g:THREE.BufferGeometry,m:THREE.Material|THREE.Material[],x:number,y:number,z:number,parent:THREE.Object3D=scene)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);parent.add(o);return o};
  const box=(x:number,y:number,z:number,w:number,h:number,d:number,m:THREE.Material,parent:THREE.Object3D=scene)=>put(new THREE.BoxGeometry(w,h,d),m,x,y,z,parent);
  const rod=(a:THREE.Vector3,b:THREE.Vector3,r:number,m:THREE.Material,parent:THREE.Object3D=scene)=>{const v=b.clone().sub(a),o=put(new THREE.CylinderGeometry(r,r,v.length(),8),m,...a.clone().add(b).multiplyScalar(.5).toArray(),parent);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());return o};
  box(0,-.16,0,90,.3,90,snow);box(0,.02,4.2,3.6,.03,20,floor);
  let seed=15;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  // Snow-covered pine trees stand behind the glasshouse, not billboard cards.
  const trunk=new THREE.MeshStandardMaterial({color:'#4a5150',roughness:1});
  for(let i=0;i<32;i++){
   const side=i%2?1:-1,x=side*(6.1+rand()*12),z=-11+rand()*17,h=2.8+rand()*3.5;
   box(x,.6,z,.22,1.2,.22,trunk);
   // Stacked conifer whorls are offset and angular, each capped with snow.
   for(let k=0;k<6;k++){const t=k/6,r=h*(.28-.21*t),height=h*.30,yy=h*(.24+.128*k);const a=put(new THREE.ConeGeometry(r,height,12),pine,x,yy,z);a.rotation.y=i*.6+k*.4;const b=put(new THREE.ConeGeometry(r*.81,height*.70,12),pineSnow,x,yy+height*.12,z);b.rotation.y=a.rotation.y}
  }
  const moonMaterial=new THREE.MeshBasicMaterial({color:'#d4e4de'});
  put(new THREE.SphereGeometry(.78,32,16),moonMaterial,8.7,10,-25);
  // Original icy glasshouse: solid platform, structural ribs, pitched roof and thin transparent panes.
  box(0,.1,-1.6,7.6,.2,8.2,floor);
  for(let k=0;k<=6;k++){let z=2.35-k*1.3;for(const x of [-3.45,3.45]){box(x,1.72,z,.095,3.4,.10,metal);box(x,.28,z-.62,.10,.45,1.3,metal);}rod(new THREE.Vector3(-3.45,3.4,z),new THREE.Vector3(0,5.15,z),.055,metal);rod(new THREE.Vector3(0,5.15,z),new THREE.Vector3(3.45,3.4,z),.055,metal);if(k<6){for(const x of [-3.45,3.45])box(x,1.92,z-.65,.018,2.85,1.24,glass);for(const side of [-1,1]){const p=box(side*1.725,4.275,z-.65,3.86,.025,1.25,glass);p.rotation.z=-side*Math.atan2(1.75,3.45);}}}
  for(const x of [-3.45,0,3.45])box(x,x===0?5.15:3.4,-1.55,.10,.1,7.9,metal);
  for(const x of [-2.3,2.3]){box(x,1.7,2.36,.08,3.4,.08,metal);box(x,1.85,2.36,2.15,.06,.08,metal);box(x,2.65,2.35,2.1,1.35,.025,glass)}
  // Eight independent pathway lanterns and lit bulbs.
  const bulbs:THREE.MeshStandardMaterial[]=[];
  for(let i=0;i<8;i++){const x=(i%2?1:-1)*1.95,z=4.5-Math.floor(i/2)*1.22;box(x,.10,z,.46,.2,.46,metal);box(x,.55,z,.10,.8,.10,metal);box(x,.99,z,.40,.08,.40,amber);box(x,1.36,z,.44,.07,.44,metal);for(const dx of [-.17,.17])for(const dz of [-.17,.17])box(x+dx,1.18,z+dz,.04,.35,.04,metal);const m=new THREE.MeshStandardMaterial({color:'#eee3c7',emissive:'#ffc475',emissiveIntensity:0,roughness:.42});bulbs.push(m);put(new THREE.SphereGeometry(.112,12,8),m,x,1.16,z)}
  for(let k=0;k<4;k++){let z=.6-k*1.5;box(0,.75,z,2.5,.10,.9,trim);for(const x of [-1.05,1.05])for(const dz of [-.3,.3])box(x,.39,z+dz,.09,.70,.09,amber);for(const x of [-1,1])box(x,.38,z+.70,.52,.72,.1,metal);}
  // Rear feature: a paired wedding arch, branching stems and small candle flames.
  const wreath=new THREE.Group();wreath.position.set(0,2.4,-4.75);scene.add(wreath);
  put(new THREE.TorusGeometry(1.35,.042,10,72),amber,0,0,0,wreath);
  const frostFlower=new THREE.MeshStandardMaterial({color:'#e1e9e4',roughness:.82});
  for(let i=0;i<30;i++){const a=i*2*Math.PI/30;const x=Math.cos(a)*1.35,y=Math.sin(a)*1.35;const spread=.17+rand()*.12;rod(new THREE.Vector3(x,y,0),new THREE.Vector3(x+Math.cos(a)*spread,y+Math.sin(a)*spread,0),.015,metal,wreath);put(new THREE.SphereGeometry(.045+rand()*.055,8,6),i%3?pine:frostFlower,x+Math.cos(a)*spread,y+Math.sin(a)*spread,.018,wreath);}
  for(let i=0;i<10;i++){const x=(i%2?1:-1)*1.35,z=.1-Math.floor(i/2)*.78;box(x,.89,z,.075,.20,.075,trim);const candleMat=new THREE.MeshStandardMaterial({color:'#fbe7ba',emissive:'#f0b86d',emissiveIntensity:1.2});put(new THREE.SphereGeometry(.034,8,6),candleMat,x,1.015,z)}
  // Actual radial frosted brass lantern winding wheel, in front of the entrance.
  const stand=new THREE.Group();stand.position.set(0,1.8,3.25);scene.add(stand);
  box(0,-.96,0,.18,1.7,.22,metal,stand);box(0,-1.78,0,.68,.1,.56,metal,stand);
  const wheel=new THREE.Group();stand.add(wheel);
  put(new THREE.TorusGeometry(.88,.072,12,64),trim,0,0,0,wheel);
  put(new THREE.TorusGeometry(.68,.027,8,48),amber,0,0,.03,wheel);
  put(new THREE.CylinderGeometry(.18,.18,.15,24),metal,0,0,.02,wheel).rotation.x=Math.PI/2;
  for(let i=0;i<8;i++){const a=i*Math.PI/4;rod(new THREE.Vector3(Math.cos(a)*.16,Math.sin(a)*.16,.03),new THREE.Vector3(Math.cos(a)*.88,Math.sin(a)*.88,.03),.039,trim,wheel);put(new THREE.SphereGeometry(.084,12,8),amber,Math.cos(a)*.88,Math.sin(a)*.88,.04,wheel)}
  put(new THREE.SphereGeometry(.105,16,12),amber,.88,0,.14,wheel);
  // Sparse real 3D snow particles, deterministic and reduced-motion aware.
  const coords=new Float32Array(720*3);for(let i=0;i<720;i++){coords[i*3]=(rand()-.5)*34;coords[i*3+1]=rand()*12;coords[i*3+2]=(rand()-.5)*25}const flakes=new THREE.BufferGeometry();flakes.setAttribute('position',new THREE.BufferAttribute(coords,3));const snowPoints=new THREE.Points(flakes,new THREE.PointsMaterial({color:'#e6f0f2',size:.045,transparent:true,opacity:.68,depthWrite:false}));scene.add(snowPoints);
  const mq=window.matchMedia('(prefers-reduced-motion: reduce)');let visible=true,raf=0,frame=0,rendered=false;let narrow=false;
  const resize=()=>{const w=el.clientWidth,h=el.clientHeight;if(w&&h){narrow=w<660;cam.aspect=w/h;cam.updateProjectionMatrix();renderer.setSize(w,h,false)}};const ro=new ResizeObserver(resize);ro.observe(el);resize();
  const io=new IntersectionObserver(es=>{visible=es.some(e=>e.isIntersecting)},{threshold:.01});io.observe(el);
  const render=()=>{raf=requestAnimationFrame(render);if(!visible)return;
    const bounds=journey.current?.getBoundingClientRect();const scroll=bounds?clamp(-bounds.top/Math.max(1,bounds.height-window.innerHeight)):0;const c=frameCamera(mq.matches?0:scroll,narrow);
    cam.position.set(c.x,c.y,c.z);cam.lookAt(0,c.lookY,0);
    const target=wheelRotation(progress.current);wheel.rotation.z=mq.matches?target:THREE.MathUtils.lerp(wheel.rotation.z,target,.16);
    bulbs.forEach((b,i)=>b.emissiveIntensity=lanternLevel(progress.current,i)*4);warm.intensity=progress.current*45;
    snowPoints.position.y=mq.matches?0:Math.sin(frame++*.004)*.55;
    renderer.render(scene,cam);if(!rendered){el.dataset.ready='true';rendered=true}
  };render();
  return()=>{cancelAnimationFrame(raf);ro.disconnect();io.disconnect();scene.traverse(o=>{if(o instanceof THREE.Mesh||o instanceof THREE.Points){o.geometry.dispose();const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(m=>m.dispose())}});renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove();delete el.dataset.ready}
 },[journey]);
 return <div className="winter-scene" aria-hidden="true" ref={host}/>;
}
