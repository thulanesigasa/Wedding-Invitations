'use client';
import {useEffect,useRef} from 'react';
import type {MutableRefObject} from 'react';
import type {WebGLRenderer,Scene,PerspectiveCamera,Group} from 'three';
import {cameraFrame,clamp} from '@/lib/city-motion';

type Controls={progress:number;orbitX:number;orbitY:number;reduced:boolean};
type WorldProps={controls:MutableRefObject<Controls>;onStatus:(status:'ready'|'fallback')=>void};

export default function CityWorld({controls,onStatus}:WorldProps){
 const canvas=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  let disposed=false,frame=0,renderer:WebGLRenderer|undefined,scene:Scene|undefined;
  let resize:ResizeObserver|undefined,observe:IntersectionObserver|undefined;
  let visible=true;
  const element=canvas.current;
  if(!element)return;
  const onContextLost=(event:Event)=>{event.preventDefault();cancelAnimationFrame(frame);onStatus('fallback');};
  element.addEventListener('webglcontextlost',onContextLost);
  void (async()=>{
   try{
    const T=await import('three');
    if(disposed)return;
    renderer=new T.WebGLRenderer({canvas:element,alpha:false,antialias:true,powerPreference:'low-power'});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
    renderer.setClearColor('#191918');
    renderer.outputColorSpace=T.SRGBColorSpace;
    renderer.toneMapping=T.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1.12;
    renderer.shadowMap.enabled=true;
    renderer.shadowMap.type=T.PCFShadowMap;
    renderer.shadowMap.autoUpdate=false;
    renderer.shadowMap.needsUpdate=true;
    const world=new T.Scene();scene=world;
    world.background=new T.Color('#191918');
    const camera:PerspectiveCamera=new T.PerspectiveCamera(39,1,.15,170);
    const city=new T.Group();world.add(city);
    const material=(color:string,roughness=.86,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
    const ivory=material('#d2c7b3'),limestone=material('#b0a18d'),ink=material('#292b2a');
    const facadeDark=material('#414340'),brick=material('#8e7666'),red=material('#bb3928'),pavement=material('#7b7164');
    const glass=material('#444945',.3,.16),warm=new T.MeshStandardMaterial({color:'#ffbd78',emissive:'#bf6329',emissiveIntensity:.4,roughness:.5});
    const darkWindow=material('#20211f',.45,.08),white=material('#e7ddc8'),roof=material('#674f42');
    const concrete=material('#847b6e'),lane=material('#c8b89b');
    const boxGeo=new T.BoxGeometry(1,1,1),cylinderGeo=new T.CylinderGeometry(1,1,1,16),sphereGeo=new T.SphereGeometry(1,16,12);
    function box(parent:Group|Scene,m:InstanceType<typeof T.Material>,x:number,y:number,z:number,w:number,h:number,d:number,shadow=true){
     const mesh=new T.Mesh(boxGeo,m);mesh.position.set(x,y,z);mesh.scale.set(w,h,d);mesh.castShadow=shadow;mesh.receiveShadow=true;parent.add(mesh);return mesh;
    }
    function cylinder(parent:Group|Scene,m:InstanceType<typeof T.Material>,x:number,y:number,z:number,r:number,h:number){
     const mesh=new T.Mesh(cylinderGeo,m);mesh.position.set(x,y,z);mesh.scale.set(r,h,r);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;
    }
    function sphere(parent:Group|Scene,m:InstanceType<typeof T.Material>,x:number,y:number,z:number,rx:number,ry:number,rz:number){
     const mesh=new T.Mesh(sphereGeo,m);mesh.position.set(x,y,z);mesh.scale.set(rx,ry,rz);mesh.castShadow=true;parent.add(mesh);return mesh;
    }
    // A single sculptural city block: raised stone model, asphalt avenue, kerbs and a red arrival route.
    box(city,ink,0,-.55,-3,32,.9,46);
    box(city,concrete,0,-.075,-3,31.4,.15,45.4);
    box(city,ink,0,.04,-2.3,6.2,.08,44);
    box(city,pavement,-4.02,.19,-2,1.8,.35,44);
    box(city,pavement,4.02,.19,-2,1.8,.35,44);
    box(city,red,0,.11,2.7,1.54,.06,20);
    for(let z=-19;z<20;z+=2.1){
      box(city,lane,-2.78,.11,z,.06,.055,.63,false);
      box(city,lane,2.78,.11,z,.06,.055,.63,false);
    }
    // Use instanced glazing to keep several hundred distinct windows efficient.
    const windows:{m:InstanceType<typeof T.Material>;x:number;y:number;z:number;w:number;h:number;d:number}[]=[];
    function glazing(m:InstanceType<typeof T.Material>,x:number,y:number,z:number,w:number,h:number,d:number){windows.push({m,x,y,z,w,h,d})}
    const buildings=[
     [-8.3,-14.7,6.5,7.2,5.6,ivory],[-7.6,-6.5,4.9,10.2,5.3,facadeDark],[-7.1,3.5,4.5,5,5.5,brick],[-8.1,13.5,5.6,3.4,6,limestone],
     [8,-15,5.8,9.5,5.3,limestone],[7.15,-5.1,4.7,6.7,6.2,ivory],[8,4.5,5.8,8.2,5.2,facadeDark],[8,14.4,5.8,4.2,6.5,brick],
     [-13,-1,3.3,5.8,6,facadeDark],[13,-7,3.3,7.3,7,brick],[-13,-17,3.3,9,6,limestone],[13,9,3.3,6.5,5.5,ivory],
     [-2,-21.5,5.7,8.8,3.2,facadeDark],[4.7,-21.3,4.6,6.5,4,brick]
    ] as const;
    buildings.forEach(([x,z,w,h,d,m],i)=>{
     box(city,m,x,h/2,z,w,h,d);
     box(city,roof,x,h+.12,z,w+.14,.24,d+.14);
     if(i%3===1){box(city,m,x,h+.55,z,w*.55,.85,d*.62);box(city,ink,x,h+1.02,z,w*.6,.12,d*.66);}
     if(i===1){cylinder(city,ink,x+.25,h+1.95,z,.08,2.1);cylinder(city,red,x+.25,h+2.65,z,.36,.13);}
     const rows=Math.max(2,Math.floor(h/1.24));
     const columns=Math.max(2,Math.floor(w/.95));
     for(let floor=0;floor<rows;floor++){
      const y=.86+floor*1.15;if(y+.36>=h)continue;
      for(let c=0;c<columns;c++){
       const wx=x-w*.5+(c+.5)*w/columns;
       const use=((i*11+floor*7+c*3)%7<2)?warm:darkWindow;
       glazing(use,wx,y,z+d/2+.016,.51,.64,.035);
       glazing(use,wx,y,z-d/2-.016,.51,.64,.035);
      }
      const depthCount=Math.max(2,Math.floor(d/1.06));
      for(let c=0;c<depthCount;c++){
       const wz=z-d*.5+(c+.5)*d/depthCount;
       const use=((i+floor*3+c*2)%6<2)?warm:darkWindow;
       glazing(use,x+w/2+.016,y,wz,.035,.65,.57);
       glazing(use,x-w/2-.016,y,wz,.035,.65,.57);
      }
     }
     // Cast-concrete facade bands and plinth.
     box(city,ink,x,.16,z,w+.13,.32,d+.13);
     if(i%3===0){
      for(let j=1;j<rows;j++)box(city,white,x,j*1.15+.36,z+d/2+.05,w,.075,.1,false);
     }
    });
    for(const mat of [warm,darkWindow]){
     const items=windows.filter(w=>w.m===mat),batch=new T.InstancedMesh(boxGeo,mat,items.length);
     const dummy=new T.Object3D();
     items.forEach((w,i)=>{dummy.position.set(w.x,w.y,w.z);dummy.scale.set(w.w,w.h,w.d);dummy.updateMatrix();batch.setMatrixAt(i,dummy.matrix)});
     batch.instanceMatrix.needsUpdate=true;city.add(batch);
    }
    // The wedding hall is the hero of the scene: raised stair, colonnade and warm luminous interior.
    const hall=new T.Group();hall.position.set(0,0,-10.2);city.add(hall);
    box(hall,limestone,0,.16,0,6.5,.32,8.6);
    box(hall,white,0,.36,0,6.15,.16,8.1);
    box(hall,brick,0,2.15,-3.55,6.1,3.5,.45);
    for(const x of [-2.78,2.78]){
     box(hall,ivory,x,2.15,-.3,.48,3.5,7.1);
     for(let z=-2.6;z<3;z+=1.65)box(hall,glass,x+Math.sign(x)*.25,2.15,z,.08,1.95,.95);
    }
    box(hall,ivory,0,4.02,-.2,6.45,.3,7.9);
    // A clean pitched roof between a row of fine columns.
    const leftRoof=box(hall,roof,-1.58,4.62,-.2,3.65,.22,8.05);leftRoof.rotation.z=.32;
    const rightRoof=box(hall,roof,1.58,4.62,-.2,3.65,.22,8.05);rightRoof.rotation.z=-.32;
    for(const x of [-2.65,-1.75,1.75,2.65]){
     box(hall,white,x,2.12,3.35,.26,3.5,.32);
     box(hall,limestone,x,.43,3.35,.42,.19,.5);
     box(hall,limestone,x,3.82,3.35,.42,.22,.5);
    }
    // Open centre portal and tall warm sidelights lead into the ceremony room.
    for(const x of [-1.95,1.95]){
      box(hall,warm,x,2.17,2.76,.75,2.74,.06,false);
      box(hall,ink,x,2.83,2.82,.76,.075,.09,false);
    }
    box(hall,limestone,0,3.59,2.76,3.0,.35,.16);
    box(hall,white,0,.47,-.4,5.7,.08,6.7);
    box(hall,red,0,.525,-.3,1.04,.035,6.1,false);
    // Two blocks of wooden seating, an inner aisle and a geometric ceremony backdrop.
    const seat=material('#664d38'),brass=material('#b1915d',.45,.4);
    for(let row=0;row<4;row++){
      const z=1.4-row*1.04;
      for(const x of [-1.75,1.75]){
        box(hall,seat,x,.94,z,1.7,.15,.46);
        box(hall,white,x,1.25,z+.24,1.7,.46,.10);
        for(const leg of [-.64,.64])for(const offset of [-.18,.18])box(hall,ink,x+leg,.68,z+offset,.075,.45,.075);
      }
    }
    box(hall,ivory,0,.61,-2.91,4.9,.21,.82);
    box(hall,brass,-1.25,1.73,-3.01,.12,2.15,.12);
    box(hall,brass,1.25,1.73,-3.01,.12,2.15,.12);
    box(hall,brass,0,2.81,-3.01,2.62,.12,.12);
    for(const x of [-1.35,1.35]){
      cylinder(hall,ivory,x,.95,-2.72,.19,.4);
      sphere(hall,brick,x,1.24,-2.72,.3,.3,.25);
      sphere(hall,red,x-.16,1.33,-2.7,.19,.21,.18);
      sphere(hall,white,x+.17,1.4,-2.7,.18,.15,.19);
    }
    const pendant=new T.PointLight('#ffbd78',12,8,2);pendant.position.set(0,2.9,-.8);hall.add(pendant);
    for(const z of [-2,0,2]){box(hall,brass,0,3.31,z,.045,.62,.045,false);sphere(hall,warm,0,3.01,z,.28,.12,.28);}

    for(let i=0;i<3;i++)box(hall,limestone,0,.11+i*.11,4.05-i*.22,5.6-i*.16,.22,1.18+i*.11);
    // A small red geometric arch frames the doorway and marks the arrival.
    box(hall,red,-1.68,1.81,4.28,.22,2.92,.22);
    box(hall,red,1.68,1.81,4.28,.22,2.92,.22);
    box(hall,red,0,3.28,4.28,3.58,.23,.22);
    box(hall,red,0,.43,4.1,1.54,.07,1.1);
    const plant=material('#484d3c');
    for(const x of [-3.64,3.64]){
     for(const z of [1.75,10.5,16.6]){
      cylinder(city,roof,x,.82,z,.09,1.3);
      sphere(city,plant,x,1.88,z,.57,.8,.55);
      sphere(city,plant,x+.28,1.66,z+.16,.38,.45,.36);
     }
     for(const z of [-1.5,6,13.2]){
      cylinder(city,ink,x,1.15,z,.045,2.02);
      box(city,ink,x,2.18,z,.28,.12,.18);
      box(city,warm,x,2.12,z,.18,.065,.13,false);
     }
    }
    // A vermilion disc beyond the built environment; no external textures.
    const sun=new T.Mesh(new T.CircleGeometry(6.0,64),new T.MeshBasicMaterial({color:'#bd422e',side:T.DoubleSide}));sun.position.set(-5,8.9,-36);world.add(sun);
    const hemi=new T.HemisphereLight('#fff3dc','#262b2a',2.55);world.add(hemi);
    const key=new T.DirectionalLight('#ffe7c2',3.3);key.position.set(-14,22,13);key.castShadow=true;key.shadow.mapSize.set(1024,1024);
    key.shadow.camera.left=-24;key.shadow.camera.right=24;key.shadow.camera.top=24;key.shadow.camera.bottom=-24;key.shadow.camera.far=65;key.shadow.bias=-.0002;world.add(key);
    const rim=new T.DirectionalLight('#bfc7cf',1.3);rim.position.set(14,12,-18);world.add(rim);
    let aspect=1,dirty=true,current=controls.current.progress,orbitX=0,orbitY=0,last=0,lastFrame=performance.now();
    function draw(now=performance.now()){
     if(disposed||!renderer)return;
     const state=controls.current;
     const elapsed=Math.min(250,Math.max(1,now-lastFrame));lastFrame=now;
     const speed=state.reduced?1:1-Math.exp(-elapsed/105);
     const delta=state.progress-current;
     current=Math.abs(delta)<.001?state.progress:current+delta*speed;
     const dx=clamp(state.orbitX,-1,1)-orbitX,dy=clamp(state.orbitY,-1,1)-orbitY;
     orbitX=Math.abs(dx)<.002?state.orbitX:orbitX+dx*speed;
     orbitY=Math.abs(dy)<.002?state.orbitY:orbitY+dy*speed;
     const {position,look}=cameraFrame(current);
     // Fit a narrower mobile viewport without changing the destination.
     const mobile=aspect<.94;
     camera.fov=mobile?49:39;
     camera.position.set(position[0]+orbitX*(current<.4?4:current<.75?1.8:.35),position[1]+orbitY*(current<.75?1.9:.25),position[2]+(mobile?(current<.3?3.8:current<.75?1.2:0):0));
     camera.lookAt(look[0],look[1],look[2]);
     camera.updateProjectionMatrix();
     if(visible&&(dirty||Math.abs(delta)>.0005||Math.abs(dx)>.001||Math.abs(dy)>.001)){
      renderer.render(world,camera);dirty=false;
     }
     frame=requestAnimationFrame(draw);
    }
    function fit(){
     if(!renderer||!element)return;
     const {width,height}=element.getBoundingClientRect();
     if(width<1||height<1)return;
     if(width===last&&aspect===width/height)return;
     last=width;aspect=width/height;camera.aspect=aspect;
     renderer.setSize(width,height,false);dirty=true;
    }
    resize=new ResizeObserver(fit);resize.observe(element);
    observe=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??true;if(visible)dirty=true;},{rootMargin:'100px'});
    observe.observe(element);
    fit();draw();if(!disposed)onStatus('ready');
   }catch{
    if(!disposed)onStatus('fallback');
   }
  })();
  return ()=>{
   disposed=true;cancelAnimationFrame(frame);resize?.disconnect();observe?.disconnect();
   element.removeEventListener('webglcontextlost',onContextLost);
   const geometries=new Set<import('three').BufferGeometry>(),materials=new Set<import('three').Material>();
   scene?.traverse(object=>{if('geometry' in object)geometries.add(object.geometry as import('three').BufferGeometry);if('material' in object){const m=object.material as import('three').Material|import('three').Material[];for(const item of Array.isArray(m)?m:[m])materials.add(item)}});
   geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());renderer?.dispose();
  };
 },[controls,onStatus]);
 return <canvas ref={canvas} className="world-canvas" aria-hidden="true"/>;
}
