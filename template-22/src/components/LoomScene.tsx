'use client';
import {useEffect,useRef,type RefObject} from 'react';
import * as THREE from 'three';
import {camera as travel,clamp,rowLevel,shuttleX,pattern,ROWS,COLS} from '../lib/guest';
export default function LoomScene({position,journey}:{position:number;journey:RefObject<HTMLElement|null>}){
 const host=useRef<HTMLDivElement>(null),progress=useRef(position);progress.current=position;
 useEffect(()=>{
  const el=host.current;if(!el)return;const canvas=document.createElement('canvas');
  const context=canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'low-power'});if(!context)return;
  let renderer:THREE.WebGLRenderer;try{renderer=new THREE.WebGLRenderer({canvas,context,antialias:true,alpha:false,powerPreference:'low-power'})}catch{return}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.22;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  const scene=new THREE.Scene();scene.background=new THREE.Color('#b28a6b');scene.fog=new THREE.Fog('#b28a6b',17,32);
  const cam=new THREE.PerspectiveCamera(40,1,.1,45);el.appendChild(canvas);scene.add(new THREE.HemisphereLight('#fff1d5','#6a3526',2.1));
  const sun=new THREE.DirectionalLight('#fff0cf',3.1);sun.position.set(-4.7,7.8,6.2);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-6;sun.shadow.camera.right=6;sun.shadow.camera.top=6;sun.shadow.camera.bottom=-6;sun.shadow.bias=-.0004;scene.add(sun);
  const fill=new THREE.DirectionalLight('#f5b39a',.7);fill.position.set(6,4,-3);scene.add(fill);
  const mat=(color:string,roughness=.86,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
  const walnut=mat('#633c29'),edge=mat('#9c5e39'),woodgrain=mat('#472819'),plaster=mat('#b49a7a'),floor=mat('#8b5f41'),cream=mat('#ebd6aa'),rust=mat('#b34d32'),ink=mat('#472e25'),bronze=mat('#bd9464',.35,.5),cotton=mat('#e6cba0'),clay=mat('#9c4d34');
  const boxGeom=new THREE.BoxGeometry(1,1,1),cylinderGeom=new THREE.CylinderGeometry(1,1,1,12),sphereGeom=new THREE.SphereGeometry(1,18,10);
  function mesh(g:THREE.BufferGeometry,m:THREE.Material,x:number,y:number,z:number,parent:THREE.Object3D=scene){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
  function box(x:number,y:number,z:number,w:number,h:number,d:number,m:THREE.Material,parent:THREE.Object3D=scene){const o=mesh(boxGeom,m,x,y,z,parent);o.scale.set(w,h,d);return o}
  function cyl(x:number,y:number,z:number,r:number,h:number,m:THREE.Material,parent:THREE.Object3D=scene){const o=mesh(cylinderGeom,m,x,y,z,parent);o.scale.set(r,h,r);return o}
  box(0,-.14,-1,24,.25,25,floor).castShadow=false;box(0,4.4,-5.2,22,9,.25,plaster).castShadow=false;box(-6.8,4.4,-.2,.18,9,10,mat('#b9a082')).castShadow=false;
  // Floor planks and exposed structural ceiling beams.
  const lighter=mat('#96684a');for(let k=0;k<28;k++){const x=-10+k*.72;box(x,.002,-.7,.708,.026,17,k%3===0?lighter:floor).castShadow=false;for(let j=0;j<3;j++)box(x+.12-.08*j,.018,-4.7+j*4.2,.018,.003,1.55,woodgrain).castShadow=false}
  for(let i=0;i<5;i++)box(-6+i*3,5.83,-2.4,.22,.3,6,walnut);
  box(-3.88,3.5,-5.03,2.6,3.3,.05,mat('#e5cc9c')).castShadow=false;
  for(const x of [-5.14,-3.88,-2.62])box(x,3.5,-4.95,.10,3.42,.12,walnut);
  for(const y of [1.84,3.50,5.16])box(-3.88,y,-4.95,2.72,.09,.12,walnut);
  // Hand-dyed bobbins, rolled fabric and thrown clay vases.
  box(4.45,2.8,-4.65,2.6,.12,.76,walnut);box(4.45,1.7,-4.65,2.6,.12,.76,walnut);
  for(let i=0;i<5;i++){let x=3.43+i*.49;for(const y of [1.95,3.05]){let m=[rust,cotton,ink,cream,clay][(i+(y>2?2:0))%5];cyl(x,y,-4.65,.19,.45,m);cyl(x,y-.235,-4.65,.25,.055,walnut);cyl(x,y+.235,-4.65,.25,.055,walnut);cyl(x,y+.27,-4.65,.07,.04,woodgrain)}}
  for(let i=0;i<3;i++){const roll=cyl(4.7,.28+i*.37,-3.95,.22,1.4,[rust,cream,ink][i]);roll.rotation.z=Math.PI/2;const end=cyl(5.41,.28+i*.37,-3.95,.09,.025,cotton);end.rotation.z=Math.PI/2}
  box(-3.55,.88,-2.05,1.4,.1,1.1,walnut);for(const dx of [-.55,.55])for(const dz of [-.43,.43])box(-3.55+dx,.41,-2.05+dz,.09,.82,.09,walnut);
  const profile=[new THREE.Vector2(.01,0),new THREE.Vector2(.25,0),new THREE.Vector2(.38,.2),new THREE.Vector2(.37,.43),new THREE.Vector2(.21,.62),new THREE.Vector2(.18,.68),new THREE.Vector2(.22,.7)];
  mesh(new THREE.LatheGeometry(profile,24),clay,-3.75,.94,-2.05);mesh(new THREE.LatheGeometry(profile.map(p=>p.clone().multiplyScalar(.72)),24),cream,-3.12,.94,-2.02);
  // Hand-pegged timber frame and take-up roller.
  for(const x of [-1.96,1.96]){box(x,2.05,0,.27,4.1,.28,walnut);box(x,.16,.17,.54,.28,1.62,walnut);box(x,2.02,-.48,.18,3.75,.20,walnut);for(const y of [.5,1.12,3.62,3.96]){const pin=cyl(x,y,.17,.067,.10,bronze);pin.rotation.x=Math.PI/2}for(let g=0;g<3;g++)box(x+.04*g-.07,2.05,.151,.012,3.9,.013,woodgrain).castShadow=false}
  for(const y of [.65,3.8,4.08]){box(0,y,0,4.25,.23,.28,walnut);box(0,y+.08,.16,3.92,.035,.024,edge)}
  for(const x of [-1.83,1.83]){box(x,2.23,-.35,.1,3.1,.12,edge);box(x,2.23,.12,.08,3,.09,edge)}
  for(const y of [.87,3.55]){const beam=cyl(0,y,.23,.13,3.75,edge);beam.rotation.z=Math.PI/2;for(const x of [-1.83,1.83])cyl(x,y,.23,.17,.14,bronze).rotation.z=Math.PI/2}
  const minY=.98,maxY=3.42,width=3.28,cell=width/COLS,dy=(maxY-minY)/ROWS;
  for(let col=0;col<COLS;col++)cyl(-width/2+cell*(col+.5),(maxY+minY)/2,.255,.012,maxY-minY,cotton).castShadow=false;
  // The 1,280 woven crossings are dimensional instanced yarn segments, with alternating depth.
  const threadGeometry=new THREE.CylinderGeometry(.037,.037,cell*1.11,6);threadGeometry.rotateZ(Math.PI/2);
  const groups=[cream,rust,ink].map(m=>({mesh:new THREE.InstancedMesh(threadGeometry,m,COLS*ROWS),cells:[] as {row:number;col:number}[]}));
  for(let row=0;row<ROWS;row++)for(let col=0;col<COLS;col++)groups[pattern(row,col)].cells.push({row,col});
  for(const g of groups){g.mesh.count=g.cells.length;g.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);g.mesh.castShadow=false;g.mesh.receiveShadow=true;g.mesh.frustumCulled=false;scene.add(g.mesh)}
  const obj=new THREE.Object3D();
  function weave(amount:number){for(const g of groups){g.cells.forEach(({row,col},i)=>{const fraction=clamp(rowLevel(amount,row)*COLS-col);obj.position.set(-width/2+(col+.5)*cell-(1-fraction)*cell/2,minY+(row+.5)*dy,.264+((row+col)%2===0?.017:-.017));obj.scale.set(fraction,.91,.91);if(fraction===0)obj.scale.set(0,0,0);obj.updateMatrix();g.mesh.setMatrixAt(i,obj.matrix)});g.mesh.instanceMatrix.needsUpdate=true}}
  // The actual polished shuttle, inset spool and moving yarn.
  const shuttle=new THREE.Group();scene.add(shuttle);shuttle.position.set(shuttleX(0),1.01,.53);
  const hull=mesh(new THREE.CapsuleGeometry(.095,.5,4,13),edge,0,0,0,shuttle);hull.rotation.z=Math.PI/2;hull.scale.z=1.15;
  box(0,.008,.097,.36,.078,.023,woodgrain,shuttle);
  cyl(0,.008,.117,.056,.24,rust,shuttle).rotation.z=Math.PI/2;
  for(const x of [-.12,.12])cyl(x,.008,.117,.07,.035,bronze,shuttle).rotation.z=Math.PI/2;
  const thread=cyl(0,1.01,.44,.011,1,rust);thread.rotation.z=Math.PI/2;
  box(0,.53,1.8,2.35,.1,.62,walnut);for(const x of [-.93,.93])for(const z of [1.58,2.01])box(x,.25,z,.12,.50,.12,walnut);
  box(0,.035,2.35,3.7,.032,4.25,mat('#92654e')).castShadow=false;
  for(let i=0;i<11;i++)box(0,.054,.38+i*.39,3.45,.006,.07,i%2===0?cream:ink).castShadow=false;
  const basket=new THREE.Group();basket.position.set(2.66,.17,.76);scene.add(basket);
  for(let i=0;i<13;i++){const r=.31+.014*i;mesh(new THREE.TorusGeometry(r,.027,6,36),i%3===0?walnut:edge,0,i*.033,0,basket).rotation.x=Math.PI/2}
  mesh(sphereGeom,rust,0,.33,0,basket).scale.set(.24,.19,.24);mesh(sphereGeom,cotton,.22,.34,0,basket).scale.set(.22,.18,.22);
  const mq=window.matchMedia('(prefers-reduced-motion: reduce)');let visible=true,raf=0,rendered=false,shown=-1,display=0,lastScroll=-1,dirty=true;
  const resize=()=>{const w=el.clientWidth,h=el.clientHeight;if(w&&h){cam.aspect=w/h;cam.updateProjectionMatrix();renderer.setSize(w,h,false);dirty=true}};
  const ro=new ResizeObserver(resize);ro.observe(el);resize();const io=new IntersectionObserver(es=>{visible=es.some(e=>e.isIntersecting);if(visible)dirty=true},{threshold:.01});io.observe(el);
  const render=()=>{raf=requestAnimationFrame(render);if(!visible)return;
   const b=journey.current?.getBoundingClientRect(),scroll=mq.matches?0:b?clamp(-b.top/Math.max(1,b.height-window.innerHeight)):0;
   const wanted=progress.current;display=mq.matches?wanted:THREE.MathUtils.lerp(display,wanted,.23);if(Math.abs(display-wanted)<.001)display=wanted;
   if(!dirty&&Math.abs(shown-display)<.0005&&Math.abs(lastScroll-scroll)<.0005)return;
   const c=travel(scroll);cam.position.set(c.x,c.y,c.z+(cam.aspect<.9?1.4:0));cam.lookAt(0,c.lookY,0);
   if(Math.abs(shown-display)>.0005||shown<0){weave(display);shuttle.position.x=shuttleX(display);shuttle.position.y=minY+Math.min(ROWS-.25,display*ROWS)*dy;thread.position.set((-width/2+shuttle.position.x)/2,shuttle.position.y,.40);thread.scale.y=Math.max(.001,shuttle.position.x+width/2);shown=display}
   renderer.render(scene,cam);lastScroll=scroll;dirty=false;if(!rendered){el.dataset.ready='true';rendered=true}
  };render();
  return()=>{cancelAnimationFrame(raf);ro.disconnect();io.disconnect();const geometries=new Set<THREE.BufferGeometry>(),materials=new Set<THREE.Material>();scene.traverse(o=>{if(o instanceof THREE.Mesh){geometries.add(o.geometry);(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>materials.add(m))}});geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());renderer.dispose();renderer.forceContextLoss();canvas.remove();delete el.dataset.ready}
 },[journey]);return <div className="loom-scene" aria-hidden="true" ref={host}/>
}
