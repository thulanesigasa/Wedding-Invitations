'use client';
import {useEffect,useRef} from 'react';
import * as THREE from 'three';
import {clamp,journeyDoor,cameraPath} from '../lib/guest';

export default function Ballroom({opening}:{opening:number}){
 const host=useRef<HTMLDivElement>(null);
 const amount=useRef(opening);amount.current=opening;
 useEffect(()=>{
  const node=host.current;if(!node)return;const el:HTMLDivElement=node;
  let renderer:THREE.WebGLRenderer;
  try{renderer=new THREE.WebGLRenderer({alpha:false,antialias:true,powerPreference:'low-power'});}catch{el.dataset.scene='fallback';return;}
  el.appendChild(renderer.domElement);renderer.domElement.setAttribute('aria-hidden','true');
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.35;
  const scene=new THREE.Scene();scene.background=new THREE.Color('#111014');scene.fog=new THREE.FogExp2('#151216',.016);
  const camera=new THREE.PerspectiveCamera(52,1,.1,85);
  const black=new THREE.MeshStandardMaterial({color:'#19171b',roughness:.58,metalness:.12});
  const dark=new THREE.MeshStandardMaterial({color:'#242129',roughness:.38,metalness:.22});
  const brass=new THREE.MeshStandardMaterial({color:'#d4a85e',roughness:.27,metalness:.55,emissive:'#5c3c12',emissiveIntensity:.11});
  const edge=new THREE.MeshStandardMaterial({color:'#6a4725',roughness:.45,metalness:.45});
  const pale=new THREE.MeshStandardMaterial({color:'#cabda4',roughness:.5});
  const ivory=new THREE.MeshStandardMaterial({color:'#fff1c8',emissive:'#f9c36e',emissiveIntensity:.9,roughness:.36});
  const glow=new THREE.MeshStandardMaterial({color:'#ffe9b4',emissive:'#eac875',emissiveIntensity:2.2,roughness:.35});
  const velvet=new THREE.MeshStandardMaterial({color:'#32251f',roughness:.85});
  const glass=new THREE.MeshStandardMaterial({color:'#38454b',roughness:.18,metalness:.35,transparent:true,opacity:.84});
  const mats=[black,dark,brass,edge,pale,ivory,glow,velvet,glass];
  const cube=new THREE.BoxGeometry(1,1,1), cylinder=new THREE.CylinderGeometry(1,1,1,24), ball=new THREE.IcosahedronGeometry(1,1);
  const data=new Map<THREE.Material,THREE.Matrix4[]>();
  const dummy=new THREE.Object3D();
  const fixed=(m:THREE.Material,x:number,y:number,z:number,w:number,h:number,d:number,rz=0,ry=0)=>{
    dummy.position.set(x,y,z);dummy.rotation.set(0,ry,rz);dummy.scale.set(w,h,d);dummy.updateMatrix();
    const a=data.get(m)??[];a.push(dummy.matrix.clone());data.set(m,a);
  };
  const item=(parent:THREE.Object3D,m:THREE.Material,x:number,y:number,z:number,w:number,h:number,d:number,rz=0,ry=0)=>{
    const o=new THREE.Mesh(cube,m);o.position.set(x,y,z);o.rotation.set(0,ry,rz);o.scale.set(w,h,d);parent.add(o);return o;
  };
  const rod=(m:THREE.Material,a:THREE.Vector3,b:THREE.Vector3,th=.045,parent:THREE.Object3D|null=null)=>{
    const mid=a.clone().add(b).multiplyScalar(.5),delta=b.clone().sub(a),q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),delta.clone().normalize());
    if(parent){const o=new THREE.Mesh(cube,m);o.position.copy(mid);o.quaternion.copy(q);o.scale.set(th,delta.length(),th);parent.add(o);}
    else{dummy.position.copy(mid);dummy.quaternion.copy(q);dummy.scale.set(th,delta.length(),th);dummy.updateMatrix();const aa=data.get(m)??[];aa.push(dummy.matrix.clone());data.set(m,aa);}
  };
  // A polished geometric stone foyer leads to the ballroom beyond.
  fixed(black,0,-.16,-7,21,.3,50);
  for(let z=15;z>-30;z-=2.4)for(let i=-4;i<=4;i++){
    const x=i*2.4;fixed((i+Math.round(z/2.4))%2===0?dark:black,x,.005,z,2.35,.035,2.35,0);
  }
  for(const x of [-6.2,-5.9,-3.7,3.7,5.9,6.2])fixed(edge,x,.034,-6,.045,.025,43);
  for(let z=13;z>=-27;z-=5){
    fixed(brass,0,.041,z,12.4,.018,.032);
    fixed(edge,0,.041,z-.25,12.4,.018,.032);
  }
  // Stepped facade with pilasters, architraves and brass inlay.
  for(const side of [-1,1]){
    fixed(black,side*6.4,3.6,3.1,7.15,7.2,.7);
    for(let step=0;step<4;step++){
      const x=side*(3.05+step*.30);const h=5.15+step*.38;
      fixed(step%2?dark:black,x,h/2,3.35+step*.10,.38,h,.6);
      fixed(brass,x-side*.17,h/2,3.73+step*.10,.045,h,.06);
    }
    for(let k=0;k<5;k++){
      fixed(brass,side*(5.9+k*.17),3.55,3.51,.034,5.4,.08);
    }
    fixed(dark,side*5.6,.45,3.35,1.4,.9,1.05);
    fixed(brass,side*5.6,.94,3.4,1.56,.08,1.10);
    fixed(dark,side*5.6,6.55,3.35,1.4,.92,1.0);
    fixed(brass,side*5.6,6.08,3.4,1.56,.08,1.10);
  }
  for(let step=0;step<5;step++){
    fixed(step%2?dark:black,0,5.25+step*.34,3.4+step*.10,6.15+step*.65,.35,.7);
    fixed(brass,0,5.12+step*.34,3.80+step*.10,6.12+step*.65,.055,.055);
  }
  fixed(black,0,7.2,3.2,16,1,.75);
  // A central angular sunrise medallion above the doorway.
  for(let i=0;i<15;i++){
    const a=Math.PI*i/14;rod(brass,new THREE.Vector3(0,5.48,3.94),new THREE.Vector3(Math.cos(a)*1.8,5.48+Math.sin(a)*1.10,3.94),.038);
  }
  fixed(brass,0,5.48,3.96,3.8,.05,.055);
  // Doors: independently hinged gilded leaves, with real depth, floating handles and geometric sunburst bars.
  const leaves:THREE.Group[]=[];
  for(const side of [-1,1]){
    const pivot=new THREE.Group();pivot.position.set(side*2.82,0,3.60);scene.add(pivot);leaves.push(pivot);
    const inward=-side;const w=2.79,h=4.95;
    item(pivot,black,inward*w/2,h/2,0,w,h,.22);
    item(pivot,glass,inward*w/2,2.74,.126,w-.28,3.96,.035);
    for(const f of [-1,1]){
      item(pivot,brass,inward*w/2,.12+Math.max(0,f)*4.72,.18,w,.075,.055);
      item(pivot,brass,inward*(f===-1?.11:w-.11),h/2,.18,.075,h-.11,.055);
    }
    // radial divisions mirrored across the two joined leaves
    const origin=new THREE.Vector3(inward*(w-.12),.74,.205);
    for(let i=0;i<7;i++){
      const t=i/6, dest=new THREE.Vector3(inward*(.14+t*(w-.28)),4.55,.205);
      rod(brass,origin,dest,.042,pivot);
    }
    for(let j=0;j<3;j++){
      const radius=.48+j*.42;const parts=9;
      for(let i=0;i<parts;i++){
        const a=Math.PI/2*i/parts,b=Math.PI/2*(i+1)/parts;
        const A=new THREE.Vector3(origin.x-inward*Math.sin(a)*radius,origin.y+Math.cos(a)*radius,.23);
        const B=new THREE.Vector3(origin.x-inward*Math.sin(b)*radius,origin.y+Math.cos(b)*radius,.23);
        rod(brass,A,B,.05,pivot);
      }
    }
    item(pivot,edge,inward*(w-.29),2.71,.23,.24,1.12,.09);
    item(pivot,brass,inward*(w-.29),2.71,.34,.09,.88,.11);
    for(let j=0;j<2;j++)item(pivot,brass,inward*(w-.29),2.36+j*.7,.28,.23,.10,.15);
    // hinge knuckles
    for(let y=.7;y<4.5;y+=1.5)item(pivot,brass,inward*.02,y,.025,.16,.26,.23);
  }
  // Ballroom architecture. Repeated individualized stepped portals give a continuous camera dolly.
  for(let z=.6;z>-27;z-=5.1){
    for(const side of [-1,1]){
      fixed(black,side*8,3.6,z,1.0,7.25,4.9);
      fixed(dark,side*6.8,3.35,z,.9,6.7,1.0);
      for(let j=0;j<3;j++)fixed(brass,side*(6.42+j*.27),3.4,z+.55,.045,6.3,.12);
      fixed(brass,side*6.8,6.66,z,1.27,.10,1.35);
      fixed(brass,side*6.8,.21,z,1.27,.13,1.35);
      fixed(black,side*7.4,3.5,z+2.56,1.36,7,.19);
      // prism-like wall sconces
      fixed(glow,side*6.3,4.05,z,.22,.95,.34);
      fixed(brass,side*6.3,3.49,z,.43,.10,.43);
      fixed(brass,side*6.3,4.62,z,.43,.10,.43);
    }
    fixed(dark,0,7.1,z,15,.35,.8);
    fixed(brass,0,6.9,z,15,.045,.85);
  }
  fixed(black,0,7.7,-11,18,.25,37);
  for(const z of [-4,-14,-23]){
    // Spectacular chandelier tiers, each prism is actual lit geometry.
    const ring=new THREE.Group();ring.position.set(0,6.3,z);scene.add(ring);
    for(let tier=0;tier<3;tier++){
      const radius=1.16-tier*.30,y=-tier*.4;
      for(let i=0;i<24;i++){
        const a=i/24*Math.PI*2,b=(i+1)/24*Math.PI*2;
        rod(brass,new THREE.Vector3(Math.cos(a)*radius,y,Math.sin(a)*radius),new THREE.Vector3(Math.cos(b)*radius,y,Math.sin(b)*radius),.055,ring);
        if(i%2===0){const crystal=new THREE.Mesh(ball,ivory);crystal.position.set(Math.cos(a)*radius,y-.21,Math.sin(a)*radius);crystal.scale.set(.095,.25,.095);ring.add(crystal)}
      }
    }
  }
  // Banquet tables, seating and candles surrounding the clear dance floor.
  for(const side of [-1,1])for(let i=0;i<3;i++){
    const x=side*4.65,z=-4.5-i*6.9;
    const table=new THREE.Mesh(cylinder,velvet);table.position.set(x,.88,z);table.scale.set(1.2,.16,1.2);scene.add(table);
    fixed(brass,x,.40,z,.18,.83,.18);
    for(let j=0;j<5;j++){
      const a=(j/5)*Math.PI*2+.4,cx=x+Math.cos(a)*1.66,cz=z+Math.sin(a)*1.66;
      fixed(dark,cx,.43,cz,.66,.13,.64,0,Math.PI/2-a);
      fixed(velvet,cx+Math.cos(a)*.23,.87,cz+Math.sin(a)*.23,.63,.75,.15,0,Math.PI/2-a);
      fixed(brass,cx+Math.cos(a)*.23,1.24,cz+Math.sin(a)*.23,.65,.035,.16,0,Math.PI/2-a);
      fixed(edge,cx,.22,cz,.065,.43,.065);
    }
    for(let k=0;k<3;k++){
      const cx=x+(k-1)*.24;fixed(brass,cx,1.13,z,.05,.37+k*.055,.05);
      fixed(glow,cx,1.34+k*.04,z,.07,.12,.07);
    }
  }
  // Ceremony backdrop and stepped plinth at the far end of the room.
  fixed(dark,0,.22,-26,11,.45,3.3);
  fixed(edge,0,.45,-24.5,11,.085,.12);
  fixed(black,0,3.8,-29,17,7.5,.5);
  for(let j=0;j<6;j++){
    const r=1.8+j*.55;fixed(brass,-r,3.1,-28.66,.04,4.6+j*.27,.04);
    fixed(brass,r,3.1,-28.66,.04,4.6+j*.27,.04);
    fixed(brass,0,5.4+j*.25,-28.66,r*2,.04,.04);
  }
  for(const [mat,matrices] of data){const inst=new THREE.InstancedMesh(cube,mat,matrices.length);matrices.forEach((matrix,i)=>inst.setMatrixAt(i,matrix));inst.instanceMatrix.needsUpdate=true;scene.add(inst)}
  scene.add(new THREE.HemisphereLight('#fff1d0','#292533',2.00));
  const key=new THREE.DirectionalLight('#ffddb0',3.1);key.position.set(-6,10,12);scene.add(key);
  const cooler=new THREE.DirectionalLight('#b1c9ff',1.3);cooler.position.set(7,4,-9);scene.add(cooler);
  const spot=new THREE.PointLight('#ffc47e',70,16,1.7);spot.position.set(0,4,-8);scene.add(spot);
  const back=new THREE.PointLight('#ffd6a0',120,20,1.6);back.position.set(0,5,-23);scene.add(back);
  let raf=0,visible=true,disposed=false,door=amount.current,progress=0,dx=0,mobile=false,last=performance.now();
  const rm=matchMedia('(prefers-reduced-motion: reduce)');
  const size=()=>{const r=el.getBoundingClientRect();mobile=r.width<700;camera.aspect=r.width/Math.max(r.height,1);camera.fov=mobile?64:52;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,1.25));renderer.setSize(r.width,r.height,false)};
  const scroll=()=>{
    const parent=el.closest('.journey');if(!parent)return;
    const r=parent.getBoundingClientRect(),max=Math.max(1,r.height-innerHeight);
    progress=clamp(-r.top/max);
  };
  const move=(e:PointerEvent)=>{if(e.pointerType==='mouse')dx=(e.clientX/innerWidth-.5)*.32};
  const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible&&!raf&&!disposed)raf=requestAnimationFrame(render)});observer.observe(el);
  const resize=new ResizeObserver(()=>{size();scroll()});resize.observe(el);size();scroll();
  function render(now=performance.now()){
    raf=0;if(disposed||!visible)return;
    const p=rm.matches?0:progress;
    const target=journeyDoor(amount.current,p);
    const dt=Math.min(.25,Math.max(0,(now-last)/1000));last=now;door=rm.matches?target:THREE.MathUtils.lerp(door,target,1-Math.exp(-13*dt));
    leaves[0].rotation.y=door*1.48;leaves[1].rotation.y=-door*1.48;
    const path=cameraPath(p,mobile);
    camera.position.set(path.x+(rm.matches?0:dx),path.y,path.z);
    camera.lookAt(path.lookX,path.lookY,path.lookZ);
    renderer.render(scene,camera);el.dataset.scene='webgl';el.dataset.door=door.toFixed(3);el.dataset.progress=p.toFixed(3);
    raf=requestAnimationFrame(render);
  }
  render();window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('pointermove',move,{passive:true});
  const lost=(event:Event)=>{event.preventDefault();el.dataset.scene='fallback';visible=false;cancelAnimationFrame(raf);raf=0};
  renderer.domElement.addEventListener('webglcontextlost',lost);
  return ()=>{disposed=true;cancelAnimationFrame(raf);observer.disconnect();resize.disconnect();window.removeEventListener('scroll',scroll);window.removeEventListener('pointermove',move);renderer.domElement.removeEventListener('webglcontextlost',lost);scene.traverse(o=>{if(o instanceof THREE.InstancedMesh)o.dispose()});cube.dispose();cylinder.dispose();ball.dispose();mats.forEach(m=>m.dispose());renderer.dispose();renderer.domElement.remove()};
 },[]);
 return <div ref={host} className="world" data-scene="loading" aria-hidden="true"/>;
}
