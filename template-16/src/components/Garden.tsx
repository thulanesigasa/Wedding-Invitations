'use client';
import {useEffect,useRef} from 'react';
import * as THREE from 'three';
import {cameraAt,clamp,growthAt} from '../lib/guest';
const {Vector3:V}=THREE;
type Plant={head:THREE.Group;stem:THREE.Mesh;leaves:THREE.Group;size:number;phase:number};
export default function Garden({water}:{water:number}){
 const mount=useRef<HTMLDivElement>(null),latest=useRef(water);latest.current=water;
 useEffect(()=>{
 const node=mount.current;if(!node)return;
 let renderer:THREE.WebGLRenderer;
 try {renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});}catch{return}
 node.appendChild(renderer.domElement); renderer.domElement.setAttribute('aria-hidden','true');renderer.setPixelRatio(Math.min(1.25,window.devicePixelRatio));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.26;
 const scene=new THREE.Scene();scene.background=new THREE.Color('#e6e7df');scene.fog=new THREE.Fog('#e6e7df',10,35);
 const camera=new THREE.PerspectiveCamera(36,1,.1,70);
 scene.add(new THREE.HemisphereLight('#fff7ff','#637863',2.2));const sun=new THREE.DirectionalLight('#fff4df',3);sun.position.set(-7,10,4);scene.add(sun);
 const side=new THREE.DirectionalLight('#d4cdff',1.2);side.position.set(5,5,-6);scene.add(side);
 const mat=(c:string,rough=.75,metal=0)=>new THREE.MeshStandardMaterial({color:c,roughness:rough,metalness:metal});
 const sage=mat('#5e795a'),leaf=mat('#839565'),darkLeaf=mat('#375941'),stemM=mat('#62804b'),petalMat=['#ad91c9','#c6b3dc','#e7dbf5','#f6f0fe','#8d77af'].map(c=>mat(c,.68)),centerM=mat('#e3cf7b'),pathM=mat('#e7e0d3'),groundM=mat('#9eae90'),frameM=mat('#677964',.5,.13),whiteM=mat('#f1f1e6');
 const sphere=new THREE.SphereGeometry(1,10,7),cylinder=new THREE.CylinderGeometry(1,1,1,8),boxGeo=new THREE.BoxGeometry(1,1,1);
 const box=(p:THREE.Object3D,x:number,y:number,z:number,w:number,h:number,d:number,m:THREE.Material)=>{const o=new THREE.Mesh(boxGeo,m);o.position.set(x,y,z);o.scale.set(w,h,d);p.add(o);return o};
 const ell=(p:THREE.Object3D,x:number,y:number,z:number,sx:number,sy:number,sz:number,m:THREE.Material)=>{const o=new THREE.Mesh(sphere,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);p.add(o);return o};
 const bar=(p:THREE.Object3D,a:THREE.Vector3,b:THREE.Vector3,r:number,m:THREE.Material)=>{const t=new THREE.Mesh(cylinder,m),d=b.clone().sub(a);t.position.copy(a).add(b).multiplyScalar(.5);t.quaternion.setFromUnitVectors(new V(0,1,0),d.clone().normalize());t.scale.set(r,d.length(),r);p.add(t);return t};
 const ring=(p:THREE.Object3D,r:number,t:number,m:THREE.Material)=>{const o=new THREE.Mesh(new THREE.TorusGeometry(r,t,7,36),m);p.add(o);return o};
 const seed=(i:number)=>{let v=Math.sin(i*127.1+31.7)*43758.5453;return v-Math.floor(v)};
 // Conservatory glazing ribs: an architectural perspective backdrop, open sides and airy spring light.
 box(scene,0,-.13,-7,40,.25,48,groundM);box(scene,0,.015,-6,3.2,.06,28,pathM);
 for(let i=0;i<22;i++){box(scene,0,.05,5-i*1.1,3.12,.038,.02,whiteM);}
 for(let j=0;j<7;j++){const z=2-j*3.25;for(const x of [-6,6]){bar(scene,new V(x,0,z),new V(x,4.4,z),.059,frameM);bar(scene,new V(x,4.4,z),new V(0,7.1,z),.068,frameM);}bar(scene,new V(-6,4.4,z),new V(6,4.4,z),.05,frameM);}
 for(const x of [-6,6]){for(const y of [1.1,2.7,4.4])bar(scene,new V(x,y,2),new V(x,y,-17.5),.05,frameM);}
 bar(scene,new V(0,7.1,2),new V(0,7.1,-17.5),.063,frameM);
 // Ceremony arch, dimensional curved tubed trellis behind the flower beds.
 const arch=new THREE.Mesh(new THREE.TorusGeometry(2.15,.065,9,72,Math.PI),frameM);arch.position.set(0,1.7,-12.5);scene.add(arch);
 for(const x of [-2.15,2.15])bar(scene,new V(x,0,-12.5),new V(x,1.7,-12.5),.065,frameM);
 for(let i=0;i<3;i++){const a=new THREE.Mesh(new THREE.TorusGeometry(1.88-i*.24,.028,6,55,Math.PI),whiteM);a.position.set(0,1.7,-12.5+.08*i);scene.add(a)}
 for(const x of [-2.45,2.45])for(let j=0;j<4;j++){const z=-11+j*1.25;box(scene,x,.52,z,1.1,.08,.43,whiteM);for(const dx of [-.42,.42])for(const dz of [-.15,.15])bar(scene,new V(x+dx,.03,z+dz),new V(x+dx,.53,z+dz),.027,frameM);}
 // Original petal mesh tapered and cupped in 3D; double-sided curved surface.
 const vertices:number[]=[],indices:number[]=[],rows=10,cols=8;
 for(let i=0;i<=rows;i++){const t=i/rows;for(let j=0;j<=cols;j++){const s=2*j/cols-1;vertices.push(s*Math.sin(Math.PI*t)*.39, .1*Math.sin(t*Math.PI)+.08*s*s*Math.sin(t*Math.PI), t*.85);}}
 for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){const a=i*(cols+1)+j,b=a+cols+1;indices.push(a,b,a+1,b,b+1,a+1)}
 const petalGeo=new THREE.BufferGeometry();petalGeo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));petalGeo.setIndex(indices);petalGeo.computeVertexNormals();petalMat.forEach(m=>m.side=THREE.DoubleSide);
 const plants:Plant[]=[], staticFlowers:THREE.Group[]=[];
 function flower(x:number,z:number,height:number,s:number,colour:number,active=false){
  const root=new THREE.Group();root.position.set(x,.08,z);scene.add(root);
  const st=bar(root,new V(0,0,0),new V(.06,height,0),.025,stemM);
  const leaves=new THREE.Group();root.add(leaves);
  for(let j=0;j<3;j++){const l=ell(leaves,j%2===0?-.13:.13,height*(.24+j*.19),0,.095,.024,.3,j%2?leaf:darkLeaf);l.rotation.z=j%2?.68:-.55;l.rotation.y=j*1.2;}
  const head=new THREE.Group();head.position.set(.06,height,0);head.scale.setScalar(s);head.rotation.x=.32+seed(colour+z)*.35;root.add(head);
  for(let k=0;k<8;k++){const p=new THREE.Mesh(petalGeo,petalMat[(colour+k%2)%petalMat.length]);p.rotation.y=k*Math.PI/4;p.rotation.x=-.25;head.add(p)}
  for(let k=0;k<6;k++){const p=new THREE.Mesh(petalGeo,petalMat[(colour+1)%petalMat.length]);p.scale.setScalar(.61);p.rotation.y=k*Math.PI/3+.16;p.rotation.x=-.65;head.add(p)}
  ell(head,0,.03,0,.21,.12,.21,centerM);
  if(active)plants.push({head,stem:st,leaves,size:s,phase:plants.length});else staticFlowers.push(root);
  return root;
 }
 // Clusters of tall spring flowers along both sides, deterministic arrangement.
 for(let i=0;i<66;i++){const side=i%2?1:-1;const z=5-i%33*.62,x=side*(2.05+seed(i+4)*2.05),h=.55+seed(i+21)*.94,s=.24+seed(i+3)*.18;flower(x,z,h,s,i%5);}
 for(let i=0;i<8;i++){flower(2.05+(i%4)*.68,1.6+Math.floor(i/4)*.76,.9+seed(i+15)*.32,.44+seed(i)*.1,(i+1)%5,true);}
 for(let i=0;i<13;i++){const a=Math.PI*i/12;flower(Math.cos(a)*2.0,-12.22,.55+Math.sin(a)*2.6,.27,i%5)}
 // Batch the static flowers into shared geometry/material instanced meshes.
 scene.updateMatrixWorld(true);
 const buckets=new Map<string,{geometry:THREE.BufferGeometry;material:THREE.Material;matrix:THREE.Matrix4[]}>();
 for(const root of staticFlowers){root.traverse(o=>{if(o instanceof THREE.Mesh&&!Array.isArray(o.material)){const key=o.geometry.uuid+o.material.uuid;const b=buckets.get(key)||{geometry:o.geometry,material:o.material,matrix:[] as THREE.Matrix4[]};b.matrix.push(o.matrixWorld.clone());buckets.set(key,b);}});scene.remove(root)}
 for(const b of buckets.values()){const m=new THREE.InstancedMesh(b.geometry,b.material,b.matrix.length);b.matrix.forEach((matrix,i)=>m.setMatrixAt(i,matrix));m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere();scene.add(m)}
 // Watering can on stone plinth: tilt directly to water the nearest eight blossoms.
 const pedestal=box(scene,4.43,.23,4.0,1.12,.46,1.0,pathM);
 const can=new THREE.Group();can.position.set(4.3,.52,4.0);scene.add(can);
 const canMat=mat('#92a69a',.31,.45),canRim=mat('#bec9b9',.26,.5);
 const body=new THREE.Mesh(new THREE.CylinderGeometry(.37,.43,.64,40),canMat);body.position.y=.35;can.add(body);
 const lid=new THREE.Mesh(new THREE.CylinderGeometry(.38,.37,.055,40),canRim);lid.position.y=.68;can.add(lid);
 const handle=ring(can,.37,.036,canMat);handle.position.set(.38,.49,0);handle.rotation.y=Math.PI/2;
 bar(can,new V(-.25,.35,0),new V(-1.0,.85,0),.072,canMat);
 const rose=new THREE.Mesh(new THREE.CylinderGeometry(.16,.08,.13,24),canRim);rose.position.set(-1.04,.85,0);rose.rotation.z=1.05;can.add(rose);
 const top=ring(can,.29,.028,canRim);top.position.y=.72;top.rotation.x=Math.PI/2;
 const waterMat=mat('#b1d4d7',.2,.15);const droplets=Array.from({length:14},()=>{const d=ell(scene,0,0,0,.027,.05,.027,waterMat);d.visible=false;return d});
 let wanted=latest.current,display=latest.current,raf=0,dirty=true,active=true,reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches,clock=0,previous=0,tick=0;
 const resize=()=>{const w=node.clientWidth,h=node.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();dirty=true;};resize();
 const ro=new ResizeObserver(resize);ro.observe(node);const io=new IntersectionObserver(e=>{active=e[0].isIntersecting;dirty=true});io.observe(node);
 const media=window.matchMedia('(prefers-reduced-motion: reduce)');const motion=()=>{reduced=media.matches;dirty=true};media.addEventListener('change',motion);
 const draw=(now:number)=>{raf=requestAnimationFrame(draw);if(!active||(now-previous)<50)return;const dt=Math.min(.05,(now-previous)/1000||0);previous=now;wanted=latest.current;
  const journey=node.closest('.journey');const progress=journey?clamp(-journey.getBoundingClientRect().top/Math.max(1,journey.clientHeight-innerHeight)):0;
  const next=reduced?wanted:display+(wanted-display)*Math.min(1,dt*8);const moving=Math.abs(next-display)>.0001;display=next;clock+=dt;
  const p=cameraAt(progress,node.clientWidth<600);camera.position.set(p.x,p.y,p.z);camera.lookAt(p.lookX,p.lookY,p.lookZ);
  can.rotation.z=display*.59;can.position.x=4.3-.16*display;can.position.y=.52+display*.16;
  for(const plant of plants){const grow=growthAt(display,plant.phase);plant.head.scale.setScalar(plant.size*(.40+.60*grow));plant.head.rotation.z=(reduced?0:Math.sin(clock*1.2+plant.phase)*.04)*(1+grow);plant.head.position.y=plant.stem.position.y*2*(.68+.32*grow);plant.stem.scale.y=plant.stem.position.y*2*(.68+.32*grow);plant.leaves.scale.y=.78+.22*grow;}
  can.updateMatrixWorld(true);const spout=can.localToWorld(new V(-1.12,.86,0));for(let i=0;i<droplets.length;i++){const d=droplets[i],q=((clock*2.1+i/droplets.length)%1);d.visible=display>.12;const a=reduced?i/droplets.length:q;d.position.set(spout.x-.8*a,Math.max(.1,spout.y+.08*Math.sin(a*Math.PI)-.8*a*a),spout.z-.82*a+.035*Math.sin(i));d.scale.y=.035+.04*a;}
  if(!reduced||dirty||moving||Math.abs(progress-tick)>.001){renderer.render(scene,camera);node.dataset.rendered='true';dirty=false;tick=progress;}
 };raf=requestAnimationFrame(draw);
 return ()=>{cancelAnimationFrame(raf);io.disconnect();ro.disconnect();media.removeEventListener('change',motion);const geos=new Set<THREE.BufferGeometry>(),mats=new Set<THREE.Material>();scene.traverse(o=>{if(o instanceof THREE.Mesh){geos.add(o.geometry);(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>mats.add(m))}});geos.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());renderer.dispose();renderer.domElement.remove()};
 },[]);
 return <div className="garden" ref={mount}/>;
}
