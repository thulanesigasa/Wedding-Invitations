'use client';
import {useEffect,useRef} from 'react';
import * as THREE from 'three';
import {clamp,recordTransform,studioCamera} from '../lib/guest';
export default function ArchiveScene({position,journey}:{position:number;journey:React.RefObject<HTMLElement|null>}){
 const host=useRef<HTMLDivElement>(null),value=useRef(position);
 useEffect(()=>{value.current=position},[position]);
 useEffect(()=>{
 if(!host.current)return;const el:HTMLDivElement=host.current;let renderer:THREE.WebGLRenderer;
 try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});}catch{return}
 renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;el.appendChild(renderer.domElement);renderer.domElement.setAttribute('aria-hidden','true');
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x282522);scene.fog=new THREE.Fog(0x282522,13,32);const camera=new THREE.PerspectiveCamera(42,1,.1,60);
 const hemi=new THREE.HemisphereLight(0xffe8d3,0x563028,1.05);scene.add(hemi);
 const key=new THREE.DirectionalLight(0xffe0ba,3.0);key.position.set(-3,7,5);key.castShadow=true;key.shadow.mapSize.set(768,768);key.shadow.camera.left=-9;key.shadow.camera.right=9;key.shadow.camera.top=7;key.shadow.camera.bottom=-7;key.shadow.camera.near=.1;key.shadow.camera.far=25;key.shadow.bias=-.0004;key.shadow.normalBias=.025;scene.add(key);const fill=new THREE.DirectionalLight(0xfda257,1.0);fill.position.set(6,3,-4);scene.add(fill);
 const mat=(color:number,roughness=.75,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});const charcoal=mat(0x2d2b29),oak=mat(0x8e5c42),darkWood=mat(0x512c25),cream=mat(0xf3dfbb),red=mat(0xb1372c),metal=mat(0x9a6d39,.35,.55),vinyl=mat(0x121318,.29,.18),wall=mat(0x302927),floor=mat(0x544037);
 const boxes=new Map<string,THREE.BoxGeometry>();function box(p:THREE.Object3D,w:number,h:number,d:number,x:number,y:number,z:number,m:THREE.Material){const k=[w,h,d].join('/');let geo=boxes.get(k);if(!geo){geo=new THREE.BoxGeometry(w,h,d);boxes.set(k,geo)}const mesh=new THREE.Mesh(geo,m);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;p.add(mesh);return mesh}
 function disk(p:THREE.Object3D,r:number,h:number,x:number,y:number,z:number,m:THREE.Material,segments=96){const v=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,segments),m);v.rotation.x=Math.PI/2;v.position.set(x,y,z);v.castShadow=true;v.receiveShadow=true;p.add(v);return v}
 // Genuine dimensional archive room: floor boards, wall bays, shelving and a solid oak counter.
 box(scene,26,.3,20,0,-.15,0,floor);for(let i=-12;i<=12;i++)box(scene,.018,.015,20,i*.9,.01,0,darkWood);
 box(scene,25,8,.3,0,4,-4.6,wall);box(scene,25,.19,.5,0,.18,-4.45,oak);
 box(scene,25,0.13,.18,0,5.25,-4.4,metal);for(let n=-5;n<=5;n++)box(scene,.075,5.2,.11,n*2.18,2.67,-4.38,darkWood);
 // shelves of anonymous original sleeves; their abstract markings are generated, not copied covers.
 const archive=new THREE.Group();archive.position.set(0,0,-3.3);scene.add(archive);
 for(let row=0;row<3;row++){let y=.72+row*1.42;box(archive,10.7,.11,1.16,3.15,y,0,darkWood);for(let i=0;i<24;i++){let x=-2.05+i*.43;const m=[red,cream,oak,charcoal][(i*7+row*3)%4];const r=box(archive,.095,.99+((i+row)%3)*.055,.79,x,y+.57,.02,m);r.rotation.z=(i%6===0?.10:0);box(archive,.015,.60,.02,x,y+.57,.426,metal);}}
 for(let i=-1;i<=3;i++)box(archive,.14,4.57,1.28,i*2.55,2.30,0,darkWood);
 // counter with recessed legs and brass edging.
 box(scene,7.7,.24,2.1,1.85,1.02,.24,oak);box(scene,7.7,.047,.028,1.85,1.13,1.31,metal);
 for(const x of [-1.45,5.12]){box(scene,.29,1.0,1.88,x,.48,.24,charcoal);box(scene,.31,.064,1.90,x,.065,.24,metal)}
 // Low-left stack of blank paper sleeves under the hero text.
 for(let i=0;i<4;i++){let v=box(scene,1.37,.067,1.24,-.98,1.18+i*.068,.04,i===2?red:cream);v.rotation.y=(i-2)*.045}
 // Custom graphic rendered into local CanvasTexture, no fonts or textures from the network.
 const art=document.createElement('canvas');art.width=1024;art.height=1024;const ctx=art.getContext('2d')!;
 ctx.fillStyle='#b83e30';ctx.fillRect(0,0,1024,1024);ctx.fillStyle='#ead6b7';ctx.fillRect(51,50,922,8);ctx.fillRect(51,963,922,7);
 ctx.save();ctx.translate(515,560);ctx.rotate(-.13);ctx.scale(.84,.84);ctx.strokeStyle='#ead6b7';ctx.lineWidth=12;for(let n=0;n<11;n++){ctx.beginPath();ctx.ellipse(0,0,190+n*18,190+n*18,0,.13,Math.PI*1.7);ctx.stroke()}ctx.fillStyle='#231f20';ctx.beginPath();ctx.arc(0,0,164,0,Math.PI*2);ctx.fill();ctx.fillStyle='#ecd5b1';ctx.beginPath();ctx.arc(-60,-16,72,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(60,16,72,0,Math.PI*2);ctx.fill();ctx.restore();
 ctx.fillStyle='#f3e4ce';ctx.font='bold 76px sans-serif';ctx.fillText('MAYA',53,145);ctx.fillText('JULIAN',52,224);ctx.font='bold 29px sans-serif';ctx.fillText('TOGETHER, ALWAYS',56,911);ctx.textAlign='right';ctx.fillText('23.10.27',969,911);
 const tint=new THREE.CanvasTexture(art);tint.colorSpace=THREE.SRGBColorSpace;tint.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());const cover=new THREE.MeshStandardMaterial({map:tint,roughness:.89});
 const group=new THREE.Group();group.position.set(1.72,2.53,.5);group.rotation.z=-.055;group.rotation.y=-.14;scene.add(group);
 // Open right edge: physical front and back board sandwich the disc.
 box(group,2.82,2.82,.095,0,0,-.216,red);box(group,2.82,2.82,.1,0,0,.184,red);
 box(group,.082,2.82,.40,-1.37,0,-.017,cream);for(const y of [-1.37,1.37])box(group,2.74,.058,.37,0,y,-.01,red);
 const face=new THREE.Mesh(new THREE.PlaneGeometry(2.79,2.79),cover);face.position.z=.237;group.add(face);
 const record=new THREE.Group();group.add(record);disk(record,1.31,.069,0,0,0,vinyl);
 // Concentric original grooves are visual geometry only; no audio information.
 const grooveMat=mat(0x242426,.56,.2);for(let i=0;i<19;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(.60+i*.035,.0024,6,112),grooveMat);ring.position.z=.036;record.add(ring)}
 const lbl=disk(record,.51,.008,0,0,.041,cream);lbl.name='Original label';disk(record,.20,.009,0,0,.05,red);disk(record,.028,.012,0,0,.057,charcoal);
 const labelCanvas=document.createElement('canvas');labelCanvas.width=512;labelCanvas.height=512;const lc=labelCanvas.getContext('2d')!;lc.clearRect(0,0,512,512);lc.fillStyle='#efdbb8';lc.beginPath();lc.arc(256,256,254,0,Math.PI*2);lc.fill();lc.strokeStyle='#a3362a';lc.lineWidth=12;lc.beginPath();lc.arc(256,256,226,0,Math.PI*2);lc.stroke();lc.fillStyle='#a3362a';lc.textAlign='center';lc.font='bold 40px sans-serif';lc.fillText('M & J',256,188);lc.font='24px sans-serif';lc.fillText('23 OCT 2027',256,345);lc.fillStyle='#211f20';lc.beginPath();lc.arc(256,256,16,0,Math.PI*2);lc.fill();const labtex=new THREE.CanvasTexture(labelCanvas);labtex.colorSpace=THREE.SRGBColorSpace;const labmesh=new THREE.Mesh(new THREE.CircleGeometry(.49,96),new THREE.MeshStandardMaterial({map:labtex,roughness:.7}));labmesh.position.z=.058;record.add(labmesh);
 // Warm brass lamp and original equipment with no logos or playable media.
 box(scene,1.12,.12,.83,4.54,1.20,-.18,charcoal);box(scene,.10,2.1,.10,5.24,2.14,-.23,metal);box(scene,.72,.09,.09,4.92,3.21,-.23,metal);
 const shade=new THREE.Mesh(new THREE.CylinderGeometry(.31,.68,.52,32,1,true),mat(0x7e3528,.6,.2));shade.position.set(4.61,3.00,-.23);scene.add(shade);const bulb=new THREE.PointLight(0xffb578,13,7,2);bulb.position.set(4.61,2.74,-.23);scene.add(bulb);const glow=new THREE.Mesh(new THREE.SphereGeometry(.18,20,12),new THREE.MeshBasicMaterial({color:0xffdfae}));glow.position.copy(bulb.position);scene.add(glow);
 let visible=true,dirty=true,disposed=false,frame=0,progress=0,last=-1;const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const size=()=>{if(!el.clientWidth||!el.clientHeight)return;camera.aspect=el.clientWidth/el.clientHeight;camera.fov=el.clientWidth<640?49:42;camera.updateProjectionMatrix();renderer.setSize(el.clientWidth,el.clientHeight,false);dirty=true};
 const scroll=()=>{const b=journey.current?.getBoundingClientRect();if(b)progress=clamp(-b.top/Math.max(1,b.height-el.clientHeight));dirty=true};
 function draw(){if(disposed)return;if(visible&&(dirty||last!==value.current)){const c=studioCamera(reduced.matches?0:progress,el.clientWidth<640);camera.position.set(c.x,c.y,c.z);camera.lookAt(c.lookX,c.lookY,c.lookZ);const t=recordTransform(value.current);record.position.set(t.x,t.y,t.z);record.rotation.z=t.rotation;renderer.render(scene,camera);last=value.current;dirty=false;el.dataset.ready='true'}frame=requestAnimationFrame(draw)}
 const ro=new ResizeObserver(size);ro.observe(el);const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;dirty=true});io.observe(el);const lost=(e:Event)=>{e.preventDefault();visible=false;delete el.dataset.ready};renderer.domElement.addEventListener('webglcontextlost',lost);size();scroll();window.addEventListener('scroll',scroll,{passive:true});reduced.addEventListener('change',scroll);frame=requestAnimationFrame(draw);
 return()=>{disposed=true;cancelAnimationFrame(frame);ro.disconnect();io.disconnect();window.removeEventListener('scroll',scroll);reduced.removeEventListener('change',scroll);renderer.domElement.removeEventListener('webglcontextlost',lost);const gs=new Set<THREE.BufferGeometry>(),ms=new Set<THREE.Material>();scene.traverse(o=>{if(o instanceof THREE.Mesh){gs.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material])ms.add(m)}});gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());tint.dispose();labtex.dispose();renderer.dispose();renderer.domElement.remove();delete el.dataset.ready};
 },[journey]);
 return <div ref={host} className="archive-canvas" role="img" aria-label="A three-dimensional archive of original record sleeves, a timber console and a warm brass lamp, featuring a red wedding record sleeve."/>;
}
