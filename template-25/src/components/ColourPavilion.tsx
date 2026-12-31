'use client';
import {useEffect,useRef} from 'react';
import * as THREE from 'three';
import {clamp,irisState,pavilionCamera} from '../lib/guest';

export default function ColourPavilion({position,journey}:{position:number;journey:React.RefObject<HTMLElement|null>}){
 const host=useRef<HTMLDivElement>(null),target=useRef(position);
 useEffect(()=>{target.current=position},[position]);
 useEffect(()=>{
  const el=host.current;if(!el)return;
  let renderer:THREE.WebGLRenderer;try{renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'low-power',alpha:false})}catch{return}
  const scene=new THREE.Scene();scene.background=new THREE.Color('#b8d7d7');scene.fog=new THREE.Fog(0xc5dcd8,25,62);
  const camera=new THREE.PerspectiveCamera(48,1,.1,75);
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.4));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;
  renderer.domElement.setAttribute('aria-hidden','true');el.appendChild(renderer.domElement);
  const material=(c:number,r=.75,metalness=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness});
  const plaster=material(0xf5dfa1),cream=material(0xf8edc9),lightStone=material(0xd3b77a),blue=material(0x246b85),ink=material(0x1c485c),brass=material(0xc4a15b,.31,.65),gold=material(0xf0c259,.39,.33),terracotta=material(0xc26b4e),treeMat=material(0x41705c),leafMat=material(0x619681),trunk=material(0x8b765a);
  const hues=[0xe46c4d,0xe4a54c,0x85bba5,0x147b9c,0x4e79a0,0xdf947e,0xe3bd52,0x187a9f,0x96bfa2,0xde6548,0x42668a,0xe7ad55];
  const panelMat=hues.map(c=>new THREE.MeshStandardMaterial({color:c,roughness:.35,metalness:.1,emissive:c,emissiveIntensity:.12,side:THREE.DoubleSide}));
  scene.add(new THREE.HemisphereLight(0xfff5dc,0x57838b,1.35));const sun=new THREE.DirectionalLight(0xffedbc,3.35);sun.position.set(-7,12,13);scene.add(sun);const sky=new THREE.DirectionalLight(0xc4efff,.78);sky.position.set(9,5,-9);scene.add(sky);
  const geos=new Map<string,THREE.BufferGeometry>();
  const cached=(key:string,f:()=>THREE.BufferGeometry)=>{let g=geos.get(key);if(!g){g=f();geos.set(key,g)}return g};
  const mesh=(p:THREE.Object3D,g:THREE.BufferGeometry,m:THREE.Material,x:number,y:number,z:number,rx=0,ry=0,rz=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);p.add(o);return o};
  const box=(p:THREE.Object3D,w:number,h:number,d:number,x:number,y:number,z:number,m:THREE.Material,ry=0)=>mesh(p,cached('b'+[w,h,d],()=>new THREE.BoxGeometry(w,h,d)),m,x,y,z,0,ry);
  const cylinder=(p:THREE.Object3D,rt:number,rb:number,h:number,x:number,y:number,z:number,m:THREE.Material,seg=28,rx=0,rz=0)=>mesh(p,cached('c'+[rt,rb,h,seg],()=>new THREE.CylinderGeometry(rt,rb,h,seg)),m,x,y,z,rx,0,rz);
  const torus=(p:THREE.Object3D,r:number,t:number,x:number,y:number,z:number,m:THREE.Material,rx=0,ry=0,arc=Math.PI*2)=>mesh(p,cached('t'+[r,t,arc],()=>new THREE.TorusGeometry(r,t,10,64,arc)),m,x,y,z,rx,ry);
  const leaf=(p:THREE.Object3D,x:number,y:number,z:number,s:number,m:THREE.Material)=>{const o=mesh(p,cached('leaf',()=>new THREE.IcosahedronGeometry(1,2)),m,x,y,z);o.scale.set(s,s*.66,s*.76);return o};
  // Sunny enclosed atelier courtyard: cream checker paving, blue columns,
  // warm ochre arch ribs and outdoor planting behind each colonnade.
  box(scene,25,.26,27,0,-.15,-4,lightStone);
  const tiles=new THREE.InstancedMesh(new THREE.BoxGeometry(.98,.045,.98),cream,24*24);const dummy=new THREE.Object3D();let ti=0;
  for(let x=0;x<24;x++)for(let z=0;z<24;z++){dummy.position.set(x-11.5,.003,z-15.5);dummy.updateMatrix();tiles.setMatrixAt(ti,dummy.matrix);tiles.setColorAt(ti++,new THREE.Color((x+z)%2?0xc0ae88:0xffebbf))}scene.add(tiles);
  box(scene,22,5.1,.4,0,2.55,-10,plaster);
  for(const x of [-8.2,-4.1,0,4.1,8.2]){
   box(scene,2.65,3.3,.1,x,2,-9.76,ink);
   const arch=new THREE.Shape();arch.moveTo(-1.31,0);arch.lineTo(1.31,0);arch.lineTo(1.31,2.48);arch.absarc(0,2.48,1.31,0,Math.PI,false);arch.lineTo(-1.31,0);
   mesh(scene,new THREE.ShapeGeometry(arch,32),blue,x,.35,-9.68);
   torus(scene,1.43,.11,x,2.83,-9.57,cream,0,0,Math.PI);
   for(const s of [-1,1])box(scene,.2,2.6,.18,x+s*1.43,1.58,-9.55,cream);
   for(let j=0;j<7;j++)box(scene,.07,2.55,.05,x-1.1+j*.366,1.64,-9.49,ink);
  }
  box(scene,22,.5,.62,0,5.05,-9.8,cream);box(scene,22,.15,.8,0,5.39,-9.8,blue);
  for(const side of [-1,1]){
   for(let i=0;i<4;i++){const z=5-i*4.5,x=side*6.6;
    box(scene,1.06,.2,1.06,x,.12,z,cream);box(scene,.82,.24,.82,x,.35,z,blue);
    cylinder(scene,.29,.37,4.5,x,2.7,z,blue,28);box(scene,.88,.3,.88,x,5.03,z,cream);
    box(scene,1.12,.17,1.13,x,5.25,z,blue);
    if(i<3){torus(scene,2.24,.19,x,5.22,z-2.25,cream,0,Math.PI/2,Math.PI);torus(scene,2.24,.045,x-side*.14,5.22,z-2.25,brass,0,Math.PI/2,Math.PI)}
   }
   box(scene,1.1,.2,14,side*6.6,7.6,-2,blue);
   // Original clipped olive-tree silhouettes and terracotta planters.
   for(let j=0;j<4;j++){const x=side*(8.35+.22*(j%2)),z=6-j*5;
    cylinder(scene,.61,.4,.66,x,.36,z,terracotta);cylinder(scene,.54,.54,.04,x,.71,z,lightStone);cylinder(scene,.12,.17,2.4,x,1.86,z,trunk);
    for(let q=0;q<11;q++){const a=q*2.39996,r=.35+.17*(q%3);leaf(scene,x+Math.cos(a)*r,3.07+.25*(q%4),z+Math.sin(a)*r,.73,q%2?treeMat:leafMat)}
   }
  }
  // Strings of solid fabric flags and golden fixtures at different depths.
  const flagGeo=(()=>{const s=new THREE.Shape();s.moveTo(-.34,0);s.lineTo(.34,0);s.lineTo(.27,-.60);s.lineTo(0,-.48);s.lineTo(-.27,-.60);s.closePath();return new THREE.ShapeGeometry(s)})();
  for(let row=0;row<3;row++){const z=4-row*5.4;const points:THREE.Vector3[]=[];for(let j=0;j<=40;j++){const x=-6.6+j*.33,y=6.95-.95*(1-(x/6.6)**2);points.push(new THREE.Vector3(x,y,z))}mesh(scene,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),40,.035,6,false),brass,0,0,0);
   for(let j=0;j<15;j++){const x=-6.05+j*.86,y=6.95-.95*(1-(x/6.6)**2);mesh(scene,flagGeo,panelMat[(j+row*3)%12]!,x,y,z,0,.08*Math.sin(j*1.4),.07*x/6.6)}
  }
  const shadowCanvas=document.createElement('canvas');shadowCanvas.width=64;shadowCanvas.height=64;const sc=shadowCanvas.getContext('2d');let shadowTexture:THREE.CanvasTexture|null=null;
  if(sc){const gradient=sc.createRadialGradient(32,32,4,32,32,31);gradient.addColorStop(0,'rgba(25,61,61,.45)');gradient.addColorStop(.62,'rgba(25,61,61,.23)');gradient.addColorStop(1,'rgba(25,61,61,0)');sc.fillStyle=gradient;sc.fillRect(0,0,64,64);shadowTexture=new THREE.CanvasTexture(shadowCanvas)}
  const shadowMat=new THREE.MeshBasicMaterial({map:shadowTexture,transparent:true,depthWrite:false});
  mesh(scene,new THREE.PlaneGeometry(7.9,7.9),shadowMat,.4,.033,.15,-Math.PI/2);
  for(const x of [-4.5,4.5]) mesh(scene,new THREE.PlaneGeometry(2.5,1.1),shadowMat,x,.033,1.16,-Math.PI/2);
  // Central ceremonial raised circular plinth, blue accents and two side benches.
  cylinder(scene,3.35,3.48,.15,0,.083,-.4,cream,64);cylinder(scene,3.18,3.18,.08,0,.20,-.4,blue,64);cylinder(scene,3.06,3.06,.06,0,.265,-.4,cream,64);
  for(const x of [-4.5,4.5]){box(scene,1.9,.14,.64,x,.65,1.1,blue);for(const v of [-.68,.68])box(scene,.24,.58,.52,x+v,.33,1.1,blue);box(scene,1.9,.08,.62,x,.76,1.1,cream);}
  // The iris is suspended on a brass upright structure, not pasted over a background.
  const frameZ=-.65,cy=3.23;
  for(const x of [-2.95,2.95]){cylinder(scene,.085,.125,4.5,x,2.58,frameZ,brass,18);cylinder(scene,.18,.35,.16,x,.37,frameZ,blue);torus(scene,.13,.036,x,4.77,frameZ,gold,Math.PI/2)}
  box(scene,5.9,.09,.1,0,4.83,frameZ,brass); // upper crossbar visible outside the rosette
  torus(scene,2.53,.068,0,cy,frameZ,brass);torus(scene,2.45,.022,0,cy,frameZ+.035,gold);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;const x=Math.cos(a)*2.53,y=cy+Math.sin(a)*2.53;cylinder(scene,.092,.092,.12,x,y,frameZ,brass,12,Math.PI/2);}
  // Batch opaque static objects. Moving flower remains fully articulated.
  scene.updateMatrixWorld(true);
  const sets=new Map<string,THREE.Mesh[]>();
  scene.traverse(o=>{if(o instanceof THREE.Mesh&&!(o instanceof THREE.InstancedMesh)&&!Array.isArray(o.material)&&!o.material.transparent){const k=o.geometry.uuid+'/'+o.material.uuid;const arr=sets.get(k)??[];arr.push(o);sets.set(k,arr)}});
  let staticInstances=0;
  for(const arr of sets.values()){if(arr.length<2)continue;const m=arr[0]!,batch=new THREE.InstancedMesh(m.geometry,m.material,arr.length);arr.forEach((o,i)=>{batch.setMatrixAt(i,o.matrixWorld);o.removeFromParent()});batch.instanceMatrix.needsUpdate=true;batch.computeBoundingSphere();scene.add(batch);staticInstances+=arr.length}
  const assembly=new THREE.Group();assembly.position.set(0,cy,frameZ+.19);scene.add(assembly);
  // Twelve original thick, curved petal panels with inset coloured metalwork.
  function petalShape(scale=1){const s=new THREE.Shape();s.moveTo(0,-.78*scale);s.bezierCurveTo(-.36*scale,-.36*scale,-.49*scale,.30*scale,-.22*scale,.60*scale);s.quadraticCurveTo(0,.9*scale,.22*scale,.60*scale);s.bezierCurveTo(.49*scale,.30*scale,.36*scale,-.36*scale,0,-.78*scale);return s}
  const borderGeo=new THREE.ExtrudeGeometry(petalShape(),{depth:.07,bevelEnabled:true,bevelThickness:.018,bevelSize:.018,bevelSegments:2,curveSegments:16});
  const panelGeo=new THREE.ExtrudeGeometry(petalShape(.87),{depth:.038,bevelEnabled:true,bevelThickness:.014,bevelSize:.014,bevelSegments:2,curveSegments:16});
  const petals:THREE.Group[]=[];
  for(let i=0;i<12;i++){const g=new THREE.Group();assembly.add(g);petals.push(g);
   mesh(g,borderGeo,brass,0,0,0);mesh(g,panelGeo,panelMat[i]!,0,0,.077);box(g,.025,1.25,.027,0,-.05,.132,gold);
   for(const side of [-1,1]){const o=box(g,.021,.51,.026,side*.146,.20,.135,gold);o.rotation.z=side*.55}
  }
  cylinder(assembly,.57,.57,.18,0,0,.38,blue,48,Math.PI/2);torus(assembly,.50,.055,0,0,.49,brass);cylinder(assembly,.21,.21,.12,0,0,.51,gold,32,Math.PI/2);
  const projection:THREE.Mesh[]=[];
  // Inlaid moving coloured tiles on the ceremonial platform echo the flower.
  const groundShape=new THREE.Shape();groundShape.moveTo(-.11,.1);groundShape.lineTo(-.49,1.4);groundShape.quadraticCurveTo(0,1.7,.49,1.4);groundShape.lineTo(.11,.1);groundShape.closePath();const geom=new THREE.ShapeGeometry(groundShape,12);
  for(let i=0;i<12;i++){const mat=new THREE.MeshBasicMaterial({color:hues[i],transparent:true,opacity:.44,side:THREE.DoubleSide,depthWrite:false});const m=mesh(scene,geom,mat,0,.30,-.4,-Math.PI/2);projection.push(m)}
  let raf=0,last=performance.now(),smooth=target.current,scroll=0,visible=true,disposed=false;
  const mq=matchMedia('(prefers-reduced-motion: reduce)');
  const resize=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=w<550?53:48;camera.updateProjectionMatrix()};resize();const ro=new ResizeObserver(resize);ro.observe(el);
  const io=new IntersectionObserver(e=>{visible=e[0]?.isIntersecting??true},{rootMargin:'120px'});io.observe(el);const lost=(e:Event)=>{e.preventDefault();visible=false;el.dataset.active='false'};renderer.domElement.addEventListener('webglcontextlost',lost);
  const tick=(now:number)=>{if(disposed)return;raf=requestAnimationFrame(tick);const dt=Math.min(.06,Math.max(0,(now-last)/1000));last=now;if(!visible)return;
   smooth=mq.matches?target.current:smooth+(target.current-smooth)*(1-Math.exp(-dt*10));
   petals.forEach((g,i)=>{const s=irisState(smooth,i);g.position.set(Math.cos(s.angle)*s.radius,Math.sin(s.angle)*s.radius,.035*(i%2)+.23*(1-smooth));g.rotation.set(s.pitch,0,s.rotation)});
   projection.forEach((m,i)=>{const a=i*Math.PI/6+.35*smooth;m.rotation.set(-Math.PI/2,0,a);m.position.set(Math.cos(a)*.32*smooth,.31,-.4-Math.sin(a)*.32*smooth);m.scale.set(.38+.7*smooth,.38+.7*smooth,1);(m.material as THREE.MeshBasicMaterial).opacity=.12+.46*smooth});
   const b=journey.current?.getBoundingClientRect();const want=mq.matches?0:clamp(-(b?.top??0)/Math.max(1,(b?.height??innerHeight)-innerHeight));scroll=mq.matches?want:scroll+(want-scroll)*(1-Math.exp(-dt*5));
   const c=pavilionCamera(scroll,el.clientWidth<550);camera.position.set(c.x,c.y,c.z);camera.lookAt(c.lookX,c.lookY,c.lookZ);renderer.render(scene,camera);
   el.dataset.active='true';el.dataset.staticInstances=staticInstances.toString();el.dataset.drawCalls=renderer.info.render.calls.toString();el.dataset.iris=Math.round(smooth*100).toString();el.dataset.travel=Math.round(scroll*100).toString();el.dataset.petals=petals.length.toString();
  };raf=requestAnimationFrame(tick);
  return()=>{disposed=true;cancelAnimationFrame(raf);ro.disconnect();io.disconnect();renderer.domElement.removeEventListener('webglcontextlost',lost);const gs=new Set<THREE.BufferGeometry>(geos.values()),ms=new Set<THREE.Material>();scene.traverse(o=>{if(o instanceof THREE.Mesh){gs.add(o.geometry);(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>ms.add(m))}});gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());shadowTexture?.dispose();renderer.dispose();renderer.domElement.remove();el.dataset.active='false'};
 },[journey]);
 return <div className="colour-pavilion" ref={host} aria-hidden="true" data-active="false"/>;
}
