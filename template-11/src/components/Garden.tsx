'use client';
import {useEffect,useRef} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {clamp} from '../lib/guest';
type Props={bloom:number};
const mix=THREE.MathUtils.lerp;
export default function Garden({bloom}:Props){
 const mount=useRef<HTMLDivElement>(null),open=useRef(bloom);open.current=bloom;
 useEffect(()=>{
 const node=mount.current;if(!node)return;const el:HTMLDivElement=node;
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 let renderer:THREE.WebGLRenderer;
 try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});}catch{return;}
 const scene=new THREE.Scene();scene.background=new THREE.Color('#b7d6b3');scene.fog=new THREE.FogExp2('#b7d6b3',.027);
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.1));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;el.appendChild(renderer.domElement);el.dataset.webgl='ready';
 const cam=new THREE.PerspectiveCamera(43,1,.1,90);
 const ambient=new THREE.HemisphereLight('#eefbdc','#173c24',2.55);scene.add(ambient);
 const sun=new THREE.DirectionalLight('#fff0cb',3.5);sun.position.set(-6,15,6);scene.add(sun);
 const materials:THREE.Material[]=[];const geometries:THREE.BufferGeometry[]=[];
 const mat=(c:string,roughness=.7,metalness=0)=>{const a=new THREE.MeshStandardMaterial({color:c,roughness,metalness,side:THREE.DoubleSide});materials.push(a);return a};
 const bark=mat('#533b1d'),grass=mat('#335c2c'),sand=mat('#e8cda4'),water=mat('#2c9b91',.28,.1),ivory=mat('#e7cf9b'),stone=mat('#8b7352'),white=mat('#f4e7d2'),flower1=mat('#d45b4d',.4),flower2=mat('#f7a383',.52),gold=mat('#ddab57',.42,.3);
 const foliage=['#255b3a','#367750','#4a8d54','#496f35','#155340','#82ad5d'].map(c=>mat(c,.63));
 function mesh(geo:THREE.BufferGeometry,m:THREE.Material,parent:THREE.Object3D,x=0,y=0,z=0){geometries.push(geo);const a=new THREE.Mesh(geo,m);a.position.set(x,y,z);parent.add(a);return a}
 function box(p:THREE.Object3D,x:number,y:number,z:number,w:number,h:number,d:number,m:THREE.Material){return mesh(new THREE.BoxGeometry(w,h,d),m,p,x,y,z)}
 function stem(p:THREE.Object3D,a:THREE.Vector3,b:THREE.Vector3,r1:number,r2:number,m:THREE.Material){const len=a.distanceTo(b);const s=mesh(new THREE.CylinderGeometry(r2,r1,len,7),m,p);s.position.copy(a).add(b).multiplyScalar(.5);s.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize());return s;}
 function leafGeometry(length:number,width:number,curve:number,notches=false){
 const v:number[]=[],ind:number[]=[];const nr=width<.13?7:18,nc=width<.13?2:6;
 for(let i=0;i<=nr;i++){let t=i/nr;let span=Math.pow(Math.sin(Math.PI*t),.7)*width; if(notches&&i%3===1)span*=.78;
 for(let j=0;j<=nc;j++){let q=j/nc*2-1;v.push(q*span,t*length,curve*Math.sin(t*Math.PI)-Math.abs(q)*span*.42+Math.sin(t*5)*q*.07);}}
 for(let i=0;i<nr;i++)for(let j=0;j<nc;j++){let a=i*(nc+1)+j;ind.push(a,a+1,a+nc+1,a+1,a+nc+2,a+nc+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ind);g.computeVertexNormals();return g;
 }
 let seed=8731;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 const leafGroups:THREE.Group[]=[];
 function palm(x:number,z:number,h:number,tilt:number){
 const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
 let last=new THREE.Vector3();
 for(let i=1;i<=10;i++){let a=i/10;let p=new THREE.Vector3(tilt*a*a,h*a,.18*Math.sin(a*Math.PI));stem(g,last,p,.16*(1-.44*a),.14*(1-.43*a),bark);last=p;}
 const crown=new THREE.Group();crown.position.copy(last);g.add(crown);leafGroups.push(crown);
 for(let f=0;f<11;f++){const frond=new THREE.Group();frond.rotation.y=f*Math.PI*2/11;frond.rotation.x=1.62+rnd()*.34;crown.add(frond);const len=2.6+rnd()*.9;
 const core=leafGeometry(len,.25,-.4,false);mesh(core,foliage[f%foliage.length],frond);for(let i=2;i<13;i++){let t=i/14;for(let side of [-1,1]){const small=mesh(leafGeometry(1.1*(1-t*.55),.085,-.12),foliage[(f+i)%foliage.length],frond,side*.17,t*len,.15);small.rotation.z=side*(1.04+t*.29);small.rotation.x=-.19;}}
 }
 }
 function broad(x:number,z:number,s:number){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);leafGroups.push(g);for(let i=0;i<7;i++){let a=i*2.4+rnd()*.5;const group=new THREE.Group();group.rotation.y=a;group.rotation.x=.75+rnd()*.65;g.add(group);const l=mesh(leafGeometry(s*(.8+rnd()*.5),s*.19,.18,true),foliage[(i+Math.floor(rnd()*6))%6],group);l.rotation.z=(rnd()-.5)*.3;}}
 mesh(new THREE.PlaneGeometry(140,140),grass,scene,0,-.04,0).rotation.x=-Math.PI/2;
 mesh(new THREE.PlaneGeometry(26,80),water,scene,16,-.024,-10).rotation.x=-Math.PI/2;
 // Continuous raised sandstone walkway, curving gently to the open pavilion.
 for(let i=0;i<31;i++){let z=12-i*.95,x=Math.sin(i*.13)*1.25;const p=box(scene,x,.04,z,2.65,.16,.87,sand);p.rotation.y=Math.cos(i*.13)*.10;}
 for(let i=0;i<14;i++){const z=8-i*3;for(const side of [-1,1]){palm(side*(4.8+rnd()*4.8),z,4.2+rnd()*3.1,(rnd()-.5)*1.05);for(let j=0;j<2;j++)broad(side*(2.1+rnd()*3.2),z+j*.9,1.3+rnd()*1.5);}}
 const pavilion=new THREE.Group();pavilion.position.set(.0,.11,-11.6);scene.add(pavilion);
 box(pavilion,0,.08,0,6.9,.22,6.3,ivory);
 for(let x of [-2.9,2.9])for(let z of [-2.5,2.5]){box(pavilion,x,1.75,z,.23,3.5,.23,white);box(pavilion,x,.22,z,.45,.3,.45,stone)}
 for(let z of [-2.5,2.5])box(pavilion,0,3.48,z,6.2,.21,.25,white);
 for(let x of [-2.9,2.9])box(pavilion,x,3.48,0,.25,.21,5.3,white);
 for(let i=0;i<14;i++)box(pavilion,-2.9+i*.446,3.65,0,.14,.15,5.45,white);
 for(let row=0;row<4;row++)for(let side of [-1,1])for(let j=0;j<2;j++){let x=side*(1.05+j*.68),z=1.9-row*.76;box(pavilion,x,.53,z,.54,.11,.5,white);box(pavilion,x,.85,z-.22,.54,.6,.08,ivory);for(let sx of [-1,1])for(let sz of [-1,1])box(pavilion,x+sx*.21,.28,z+sz*.19,.06,.5,.06,stone)}
 const altar=new THREE.Group();altar.position.set(0,.1,-2.05);pavilion.add(altar);
 for(let i=0;i<25;i++){let angle=Math.PI*i/24;let x=Math.cos(angle)*1.65,y=.5+Math.sin(angle)*2.35;const prev=Math.PI*(i-1)/24;if(i>0)stem(altar,new THREE.Vector3(Math.cos(prev)*1.65,.5+Math.sin(prev)*2.35,0),new THREE.Vector3(x,y,0),.045,.045,gold);for(let j=0;j<3;j++){const petal=mesh(new THREE.SphereGeometry(.09+rnd()*.07,8,6),j%2?flower2:flower1,altar,x+(rnd()-.5)*.25,y+(rnd()-.5)*.24,(rnd()-.5)*.22);petal.scale.set(1,1,.7);}}
 // A sculpted hibiscus in the foreground, its five petals actually hinge outwards.
 const bloomRoot=new THREE.Group();bloomRoot.position.set(2.1,1.55,5.3);bloomRoot.rotation.set(-.28,-.22,0);scene.add(bloomRoot);
 stem(bloomRoot,new THREE.Vector3(0,-1.55,0),new THREE.Vector3(0,0,0),.055,.04,foliage[0]);
 const petals:THREE.Group[]=[];
 for(let i=0;i<5;i++){const p=new THREE.Group();p.rotation.z=i*Math.PI*2/5;bloomRoot.add(p);const hinge=new THREE.Group();p.add(hinge);mesh(leafGeometry(.85,.38,.25),i%2?flower1:flower2,hinge);petals.push(hinge);for(let j=0;j<4;j++){const vein=mesh(leafGeometry(.55,.015,.14),flower1,hinge);vein.rotation.z=(j-1.5)*.2;}}
  // Tiny ground scatter and patterned paving seams provide tactile depth, without extra draw calls.
 for(let i=0;i<320;i++){const side=i%2?1:-1;const z=10-rnd()*40;const x=side*(1.85+rnd()*8);const blade=mesh(leafGeometry(.12+rnd()*.18,.035,.015),foliage[i%6],scene,x,0,z);blade.rotation.y=rnd()*6.28;blade.rotation.z=(rnd()-.5)*.6;}
 const center=mesh(new THREE.SphereGeometry(.16,16,10),gold,bloomRoot);center.scale.z=.6;
 stem(bloomRoot,new THREE.Vector3(0,0,0),new THREE.Vector3(0,0,.55),.045,.025,gold);
 for(let i=0;i<7;i++){const a=i*Math.PI*2/7;mesh(new THREE.SphereGeometry(.055,10,6),gold,bloomRoot,Math.sin(a)*.11,Math.cos(a)*.11,.55);}
 // Batch stationary garden geometry into material-matched world-space meshes.
 scene.updateMatrixWorld(true);
 const batches=new Map<string,{material:THREE.Material;parts:THREE.BufferGeometry[];meshes:THREE.Mesh[]}>();
 scene.traverse(o=>{if(!(o instanceof THREE.Mesh)||Array.isArray(o.material))return;let parent:THREE.Object3D|null=o;while(parent){if(parent===bloomRoot)return;parent=parent.parent;}const g=o.geometry.clone();g.applyMatrix4(o.matrixWorld);const nonIndexed=g.index?g.toNonIndexed():g;if(nonIndexed!==g)g.dispose();const key=o.material.uuid+Object.keys(nonIndexed.attributes).sort().join(',');const slot:{material:THREE.Material;parts:THREE.BufferGeometry[];meshes:THREE.Mesh[]}=batches.get(key)??{material:o.material,parts:[],meshes:[]};slot.parts.push(nonIndexed);slot.meshes.push(o);batches.set(key,slot);});
 for(const b of batches.values()){const merged=mergeGeometries(b.parts);if(merged){geometries.push(merged);const m=new THREE.Mesh(merged,b.material);scene.add(m);b.meshes.forEach(x=>x.removeFromParent());}b.parts.forEach(x=>x.dispose());}
 const resize=()=>{const w=el.clientWidth,h=el.clientHeight;if(w<1||h<1)return;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();renderer.render(scene,cam)};resize();window.addEventListener('resize',resize);
 let raf=0,active=true,scroll=0,amount=open.current,lastScroll=-1,lastAmount=-1;
 const observer=new IntersectionObserver(([e])=>active=e.isIntersecting,{rootMargin:'80px'});observer.observe(el);
 const scrollPos=()=>{const stage=el.closest('.journey');if(stage){const r=stage.getBoundingClientRect();scroll=clamp(-r.top/Math.max(1,stage.clientHeight-window.innerHeight));}};
 window.addEventListener('scroll',scrollPos,{passive:true});scrollPos();
 function animate(ms:number){raf=requestAnimationFrame(animate);if(!active)return;amount=mix(amount,open.current,.09);petals.forEach(p=>p.rotation.x=mix(1.17,-.17,amount));void ms;
 const u=scroll*scroll*(3-2*scroll);const mobile=cam.aspect<.9;bloomRoot.position.set(mobile?.67:2.1,mobile?1.03:1.55,5.3);bloomRoot.scale.setScalar(mobile?.62:1);
 cam.position.set(mix(mobile?0.1:1.2,.15,u),mix(2.55,1.9,u),mix(10.2,-5.8,u));cam.lookAt(mix(mobile?0.25:1.0,0,u),mix(1.63,2,u),mix(1.9,-11.8,u));
 if(Math.abs(lastAmount-amount)>.001||lastScroll!==scroll){el.dataset.cameraProgress=scroll.toFixed(3);lastScroll=scroll;lastAmount=amount;el.dataset.bloom=amount.toFixed(3);renderer.render(scene,cam);}}
 raf=requestAnimationFrame(animate);
 return()=>{cancelAnimationFrame(raf);observer.disconnect();window.removeEventListener('resize',resize);window.removeEventListener('scroll',scrollPos);geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());renderer.dispose();renderer.domElement.remove();delete el.dataset.webgl};
 },[]);
 return <div aria-hidden="true" className="garden" ref={mount}/>;
}
