'use client';
import {useEffect,useRef} from 'react';
import * as THREE from 'three';
import {cameraAt,clamp,pagePoint} from '../lib/guest';
const V=THREE.Vector3;
export default function Newsroom({turn}:{turn:number}){
 const mount=useRef<HTMLDivElement>(null),latest=useRef(turn);latest.current=turn;
 useEffect(()=>{
 const node=mount.current;if(!node)return;let renderer:THREE.WebGLRenderer;
 try{renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'low-power'});}catch{return}
 node.appendChild(renderer.domElement);renderer.domElement.setAttribute('aria-hidden','true');renderer.setPixelRatio(Math.min(1.25,devicePixelRatio));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.22;
 const scene=new THREE.Scene;scene.background=new THREE.Color('#243346');scene.fog=new THREE.Fog('#243346',12,32);
 const camera=new THREE.PerspectiveCamera(35,1,.1,70);
 scene.add(new THREE.HemisphereLight('#f8ebd6','#26364c',2.55));
 const sun=new THREE.DirectionalLight('#ffe9bc',3.5);sun.position.set(-4,10,5);scene.add(sun);const rim=new THREE.DirectionalLight('#c5d5ff',1.4);rim.position.set(4,5,-4);scene.add(rim);
 const mat=(c:string,r=.7,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
 const navy=mat('#27394b'),wood=mat('#4d302a'),reddish=mat('#77313b'),brass=mat('#b69a62',.35,.7),paper=mat('#ebdfc7'),edge=mat('#b9ab90'),dark=mat('#171d28'),white=mat('#e6d7ba'),bg=mat('#374b57');
 const cube=new THREE.BoxGeometry(1,1,1),cyl=new THREE.CylinderGeometry(1,1,1,32),sphere=new THREE.SphereGeometry(1,20,12);
 const box=(p:THREE.Object3D,x:number,y:number,z:number,w:number,h:number,d:number,m:THREE.Material)=>{const o=new THREE.Mesh(cube,m);o.position.set(x,y,z);o.scale.set(w,h,d);p.add(o);return o};
 const cylinder=(p:THREE.Object3D,x:number,y:number,z:number,r:number,h:number,m:THREE.Material)=>{const o=new THREE.Mesh(cyl,m);o.position.set(x,y,z);o.scale.set(r,h,r);p.add(o);return o};
 const ell=(p:THREE.Object3D,x:number,y:number,z:number,sx:number,sy:number,sz:number,m:THREE.Material)=>{const o=new THREE.Mesh(sphere,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);p.add(o);return o};
 function tex(kind:number){
 const canvas=document.createElement('canvas');canvas.width=768;canvas.height=1088;const c=canvas.getContext('2d')!;c.fillStyle='#e8dbc0';c.fillRect(0,0,768,1088);
 const ink='#252938',red='#71343e'; c.fillStyle=ink;
 for(let i=0;i<9500;i++){const x=(i*167.73)%768,y=(i*i*.77)%1088;c.fillStyle=i%3===0?'rgba(68,45,25,.075)':'rgba(255,255,255,.075)';c.fillRect(x,y,1.2,1.1)}
 c.fillStyle=ink;c.textAlign='center';c.font='bold 64px Georgia';c.fillText(kind===1?'The Gazette':'The Wedding Gazette',384,83,690);
 c.fillStyle=red;c.fillRect(36,104,696,7);c.fillRect(36,138,696,2);
 c.fillStyle=ink;c.font='20px Georgia';c.fillText('CAPE TOWN     •     SATURDAY, 16 OCTOBER 2027',384,132);
 c.font='bold 73px Georgia';c.fillText(kind===2?'Our wedding day':kind===1?'A love story':'Clara & Miles',384,223,690);
 c.font='italic 31px Georgia';c.fillText(kind===2?'A celebration in three acts':kind===1?'From the editor’s desk':'A special edition of good news',384,270,690);
 c.textAlign='left';
 const sections=kind===2?['14:30  Welcome','15:00  Ceremony','18:00  Dinner & dancing']:kind===1?['The story begins','Two paths converge','The next chapter']:['The announcement','The wedding day','Our guests'];
 for(let i=0;i<3;i++){const y=337+i*220;c.fillStyle=red;c.font='bold 33px Georgia';c.fillText(sections[i],42,y,690);c.fillStyle=ink;for(let k=0;k<8;k++){for(let col=0;col<2;col++){let x=42+col*350,w=280-((k*61+col*43+i*21)%94);c.fillRect(x,y+25+k*17,w,4);}}}
 c.fillStyle=red;c.fillRect(36,1015,696,3);c.fillStyle=ink;c.textAlign='center';c.font='22px Georgia';c.fillText('With love, Clara & Miles',384,1055);
 const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());return t;
 }
 const front=tex(0),leftTex=tex(1),rightTex=tex(2);
 const sheetMat=(t:THREE.Texture,side:THREE.Side=THREE.FrontSide)=>new THREE.MeshStandardMaterial({map:t,color:'#ffffff',roughness:.9,side});
 // Period newsroom: broad floor, window mullions, book stacks, walnut reading table.
 box(scene,0,-.12,-3,36,.24,36,navy);
 box(scene,0,3,-7.5,19,6.4,.28,bg);
 for(let i=0;i<5;i++){const x=-8+i*4;box(scene,x,3.25,-7.27,.11,5.5,.18,brass);box(scene,x+1.8,4.25,-7.2,3.2,2.8,.08,white);box(scene,x+1.8,2.8,-7.1,3.45,.12,.19,brass);box(scene,x+1.8,5.7,-7.1,3.45,.12,.19,brass);box(scene,x+1.8,4.25,-7.05,.08,2.8,.15,brass);}
 for(let i=0;i<5;i++){const x=-8+i*3.5;box(scene,x,1.1,-6.2,3.2,2.2,.9,wood);box(scene,x,1.75,-5.68,2.96,.08,.85,brass);for(let j=0;j<9;j++){const m=[navy,reddish,paper,edge][(i+j)%4];box(scene,x-1.28+j*.29,1.4,-5.62,.23,.58+((j*3)%5)*.07,.35,m);}}
 box(scene,0,.83,0,10.4,.32,6.7,wood);box(scene,0,.99,0,10.2,.035,6.55,reddish);
 for(const x of [-4.7,4.7])for(const z of [-2.7,2.7])box(scene,x,.35,z,.24,.73,.24,wood);
 // Print stack and stationary paper leaves below the moving sheet.
 const pY=1.075,depth=4.52,width=3.15;
 for(let i=0;i<8;i++)box(scene,0,1.019+i*.005,0,width*2.05,.006,depth+.055,(i%4===0)?edge:paper);
 function staticLeaf(x:number,y:number,material:THREE.Material){const m=new THREE.Mesh(new THREE.PlaneGeometry(width,depth),material);m.rotation.x=-Math.PI/2;m.position.set(x,y,0);scene.add(m);return m;}
 staticLeaf(-width/2,pY,sheetMat(leftTex));staticLeaf(width/2,pY,sheetMat(rightTex));
 // Two faces of a single continuously curved paper leaf (not a rigid rotation).
 const cols=30,rows=9,plane=new THREE.PlaneGeometry(width,depth,cols,rows),back=plane.clone();
 const uv=back.getAttribute('uv');for(let i=0;i<uv.count;i++)uv.setX(i,1-uv.getX(i));
 const frontMesh=new THREE.Mesh(plane,sheetMat(front)),backMesh=new THREE.Mesh(back,sheetMat(leftTex,THREE.BackSide));scene.add(frontMesh,backMesh);
 function pageGeometry(p:number){const a=plane.getAttribute('position'),b=back.getAttribute('position');for(let row=0;row<=rows;row++)for(let col=0;col<=cols;col++){const u=col/cols,v=row/rows,i=row*(cols+1)+col,point=pagePoint(p,u,width);const fold=Math.sin(Math.PI*p)*.10*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);let y=pY+.018+point.y+fold;let z=-depth/2+v*depth; a.setXYZ(i,point.x,y,z);b.setXYZ(i,point.x,y-.001,z);}a.needsUpdate=true;b.needsUpdate=true;plane.computeVertexNormals();back.computeVertexNormals();plane.computeBoundingSphere();back.computeBoundingSphere();}
 // Lamp on left, brass pen, folded newspapers, porcelain cup.
 cylinder(scene,-3.95,1.09,-1.65,.49,.12,brass);cylinder(scene,-3.95,2.15,-1.65,.055,2.12,brass);
 const shade=new THREE.Mesh(new THREE.CylinderGeometry(.35,.76,.65,32,1,true),mat('#7b343c',.4,.05));shade.position.set(-3.95,3.08,-1.65);scene.add(shade);ell(scene,-3.95,2.82,-1.65,.19,.13,.19,white);
 for(let i=0;i<5;i++){const newspaper=box(scene,3.97,1.02+i*.05,-1.82,1.44,.05,1.9,i%2===0?paper:edge);newspaper.rotation.y=-.10+i*.035;}
 const little=new THREE.Mesh(new THREE.PlaneGeometry(1.42,1.9),sheetMat(front));little.rotation.x=-Math.PI/2;little.rotation.z=.04;little.position.set(3.97,1.29,-1.82);scene.add(little);
 cylinder(scene,4.05,1.23,1.6,.29,.46,white);cylinder(scene,4.05,1.47,1.6,.248,.015,wood);const handle=new THREE.Mesh(new THREE.TorusGeometry(.17,.037,9,28),white);handle.position.set(4.32,1.25,1.6);scene.add(handle);
 const pen=box(scene,3.6,1.071,.62,.085,.082,1.20,brass);pen.rotation.y=-.88;
 let current=latest.current,prev=-1,last=0,raf=0,active=true,dirty=true,oldProgress=-1;
 const media=matchMedia('(prefers-reduced-motion: reduce)');const resize=()=>{if(node.clientWidth&&node.clientHeight){renderer.setSize(node.clientWidth,node.clientHeight,false);camera.aspect=node.clientWidth/node.clientHeight;camera.updateProjectionMatrix();dirty=true;}};resize();const ro=new ResizeObserver(resize);ro.observe(node);const io=new IntersectionObserver(e=>{active=e[0].isIntersecting;dirty=true});io.observe(node);const onMotion=()=>{dirty=true};media.addEventListener('change',onMotion);
 const draw=(now:number)=>{raf=requestAnimationFrame(draw);if(!active||now-last<45)return;const dt=Math.min(.055,(now-last)/1000||0);last=now;
 const j=node.closest('.journey'),progress=j?clamp(-j.getBoundingClientRect().top/Math.max(1,j.clientHeight-innerHeight)):0;
 current=media.matches?latest.current:current+(latest.current-current)*Math.min(1,dt*11);if(Math.abs(latest.current-current)<.0005)current=latest.current;
 if(!dirty&&Math.abs(current-prev)<.001&&Math.abs(progress-oldProgress)<.0005)return;
 const c=cameraAt(progress,node.clientWidth<600);camera.position.set(c.x,c.y,c.z);camera.lookAt(c.lookX,c.lookY,c.lookZ);pageGeometry(current);renderer.render(scene,camera);node.dataset.rendered='true';dirty=false;prev=current;oldProgress=progress;
 };raf=requestAnimationFrame(draw);
 return()=>{cancelAnimationFrame(raf);io.disconnect();ro.disconnect();media.removeEventListener('change',onMotion);const geos=new Set<THREE.BufferGeometry>(),mats=new Set<THREE.Material>();scene.traverse(o=>{if(o instanceof THREE.Mesh){geos.add(o.geometry);(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>mats.add(m))}});geos.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());front.dispose();leftTex.dispose();rightTex.dispose();renderer.dispose();renderer.domElement.remove()};
 },[]);return <div className="newsroom" ref={mount}/>;
}
