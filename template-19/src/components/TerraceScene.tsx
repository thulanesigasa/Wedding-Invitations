'use client';
import {useEffect,useRef} from 'react';
import * as THREE from 'three';
import {shutterAngle,terraceCamera,clamp} from '../lib/guest';
type Props={position:number; journey:React.RefObject<HTMLElement|null>};
const cream=0xf1e8d2, ochre=0xd4a84a, blue=0x275b88;
export default function TerraceScene({position,journey}:Props){
 const host=useRef<HTMLDivElement>(null), current=useRef(position);
 useEffect(()=>{current.current=position},[position]);
 useEffect(()=>{
  if(!host.current)return;const el:HTMLDivElement=host.current;
  let renderer:THREE.WebGLRenderer;
  try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});}catch{return}
  const scene=new THREE.Scene();scene.background=new THREE.Color(0xa8d3db);scene.fog=new THREE.FogExp2(0xb3d8df,.008);
  const camera=new THREE.PerspectiveCamera(44,1,.1,190);
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.22;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  renderer.domElement.setAttribute('aria-hidden','true');el.appendChild(renderer.domElement);
  const sky=new THREE.HemisphereLight(0xe0f3ff,0xc8ad7c,2.9);scene.add(sky);
  const sun=new THREE.DirectionalLight(0xffe8b7,3.1);sun.position.set(-9,13,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-11;sun.shadow.camera.right=11;sun.shadow.camera.top=11;sun.shadow.camera.bottom=-11;sun.shadow.camera.near=.1;sun.shadow.camera.far=38;sun.shadow.bias=-.0003;sun.shadow.normalBias=.025;scene.add(sun);
  const mat=(color:number,roughness=.75)=>new THREE.MeshStandardMaterial({color,roughness});
  const lime=mat(cream), stone=mat(0xcebba0), plaster=mat(0xe9d6ab), amber=mat(ochre,.46), glaze=mat(blue,.26), darkBlue=mat(0x184b70,.38), mortar=mat(0xe0d4b8), soil=mat(0x6f573c), brass=mat(0x8f713d,.3), bark=mat(0x67543b);
  const geos=new Map<string,THREE.BoxGeometry>();const box=(parent:THREE.Object3D,w:number,h:number,d:number,x:number,y:number,z:number,m:THREE.Material,cast=true)=>{let key=[w,h,d].join('/'),g=geos.get(key);if(!g){g=new THREE.BoxGeometry(w,h,d);geos.set(key,g)}const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;parent.add(o);return o};
  function cyl(parent:THREE.Object3D,rt:number,rb:number,h:number,x:number,y:number,z:number,m:THREE.Material,n=24){const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,n),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
  const textureCanvas=document.createElement('canvas');textureCanvas.width=256;textureCanvas.height=256;const ctx=textureCanvas.getContext('2d')!;
  ctx.fillStyle='#efe7c8';ctx.fillRect(0,0,256,256);ctx.strokeStyle='#235c8c';ctx.lineWidth=7;ctx.strokeRect(7,7,242,242);
  for(let i=0;i<4;i++){ctx.save();ctx.translate(128,128);ctx.rotate(i*Math.PI/2);ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-95,-65,-111,-106,0,-116);ctx.bezierCurveTo(111,-106,95,-65,0,0);ctx.fillStyle='#376c99';ctx.fill();ctx.beginPath();ctx.moveTo(0,-12);ctx.quadraticCurveTo(-38,-87,0,-104);ctx.quadraticCurveTo(38,-87,0,-12);ctx.fillStyle='#f0c76b';ctx.fill();ctx.restore()}
  ctx.beginPath();ctx.arc(128,128,18,0,Math.PI*2);ctx.fillStyle='#244e75';ctx.fill();ctx.strokeStyle='#e4ba54';ctx.stroke();
  const tex=new THREE.CanvasTexture(textureCanvas);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
  const tile=new THREE.MeshStandardMaterial({map:tex,roughness:.43,metalness:.015});
  box(scene,22,.65,20,0,-.4,2,stone,false);
  // Terrace tiles are separately shaded and slightly separated by pale grout.
  box(scene,19,.14,16,0,-.02,2,mortar,false);
  for(let ix=-7;ix<=7;ix++)for(let iz=-5;iz<=7;iz++){
    let x=ix*1.22,z=iz*1.22;const featured=Math.abs(ix)<=2||Math.abs(ix)===6||iz===-4;
    const m=featured?lime:((ix+iz)%3===0?lime:plaster);
    const o=box(scene,1.2,.07,1.2,x,.08,z,m,false);if(featured){const face=new THREE.Mesh(new THREE.PlaneGeometry(1.16,1.16),tile);face.rotation.x=-Math.PI/2;face.position.set(x,.119,z);face.receiveShadow=true;scene.add(face);o.material=lime}
  }
  // Stepped limestone balustrade, sea beyond terrace.
  for(let k=-12;k<=12;k++){let x=k*.73;box(scene,.23,.61,.36,x,.44,-5.3,lime);cyl(scene,.12,.20,.32,x,.48,-5.3,plaster,16)}
  box(scene,19,.19,.8,0,.14,-5.3,stone);box(scene,19,.26,.71,0,.91,-5.3,lime);
  for(const x of [-8.9,8.9]){box(scene,.55,.98,11,x,.5,0,plaster);box(scene,.73,.16,11,x,1.04,0,lime)}
  // Rounded double mouldings constructed as individual voussoirs, with inset azure bands.
  function arch(cx:number,z:number,span:number,top:number){
    const r=span/2,spring=top-r,th=.44;
    for(const sign of [-1,1]){
      const x=cx+sign*(r+th*.43);box(scene,.44,spring,.7,x,spring/2,z,lime);
      box(scene,.68,.19,.94,x,.2,z,stone);box(scene,.72,.14,.94,x,spring-.11,z,plaster);box(scene,.47,.14,.76,x,.48,z,plaster);
      box(scene,.09,spring-.6,.043,x+sign*.22,spring/2,z+.369,glaze);
    }
    const ring=(radius:number,width:number,depth:number,m:THREE.Material,zz:number)=>{
      const s=new THREE.Shape();s.absarc(cx,spring,radius+width,0,Math.PI,false);s.lineTo(cx-radius,spring);s.absarc(cx,spring,radius,Math.PI,0,true);s.closePath();
      const mesh=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelThickness:.025,bevelSize:.023,bevelSegments:2,curveSegments:36}),m);mesh.position.z=zz;mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);
    };
    ring(r,.40,.66,lime,z-.35);ring(r+.10,.065,.025,glaze,z+.36);ring(r+.42,.08,.68,plaster,z-.36);
    for(let i=0;i<=12;i++){let a=i*Math.PI/12;const key=box(scene,.075,.31,.04,cx+(r+.24)*Math.cos(a),spring+(r+.24)*Math.sin(a),z+.368,plaster,false);key.rotation.z=a-Math.PI/2}
    return spring;
  }
  // Main seaward shutter has genuine rotating slats; every lamella pivots on its own spindle.
  const archZ=1.1;arch(0,archZ,5.4,5.85);
  arch(-5.7,archZ,4.6,5.1);arch(5.7,archZ,4.6,5.1);
  // Upper pergola structure with terracotta trim and open gaps.
  for(let i=-5;i<=5;i++){box(scene,.18,.28,7.9,i*1.62,6.05,1.1,amber)}
  const slats:THREE.Group[]=[];for(let i=0;i<12;i++){
    const y=.55+i*.216;const g=new THREE.Group();g.position.set(0,y,archZ+.07);scene.add(g);
    box(g,5.27,.185,.065,0,0,0,amber);
    for(let j=0;j<12;j++){const motif=new THREE.Mesh(new THREE.PlaneGeometry(.3,.145),tile);motif.position.set(-2.48+j*.45,0,.034);g.add(motif)}
    cyl(g,.083,.083,.14,2.64,0,0,brass,16).rotation.z=Math.PI/2;
    cyl(g,.083,.083,.14,-2.64,0,0,brass,16).rotation.z=Math.PI/2;
    slats.push(g)
  }
  for(const x of [-2.68,2.68])box(scene,.11,2.9,.16,x,1.83,archZ+.04,darkBlue);
  const water=new THREE.Mesh(new THREE.PlaneGeometry(175,140,1,1),new THREE.ShaderMaterial({uniforms:{time:{value:0}},vertexShader:`varying vec2 worldXZ; void main(){vec4 p=modelMatrix*vec4(position,1.);worldXZ=p.xz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec2 worldXZ;uniform float time;
 void main(){float d=smoothstep(0.,105.,-worldXZ.y);float f=sin(worldXZ.y*3.6+sin(worldXZ.x*.62+time*.19)*1.8-time*.75)+sin(worldXZ.y*6.1+worldXZ.x*.35+time*.27)*.4;
 float s=pow(max(0.,f*.64+.18),7.)*.21;vec3 c=mix(vec3(.035,.35,.52),vec3(.35,.65,.72),d);c+=s*vec3(.68,.88,.81)*(1.-d*.65);gl_FragColor=vec4(c,1.);}`}));
  water.rotation.x=-Math.PI/2;water.position.set(0,-1,-47);scene.add(water);
  // Distant rugged islands, layered light-toned slopes and small pale hillside houses.
  const hillMats=[mat(0x718f93),mat(0x85a39e),mat(0xa1b2a4)];
  for(let k=0;k<15;k++){const x=-33+k*5.3,z=-45-(k%3)*7;const o=new THREE.Mesh(new THREE.IcosahedronGeometry(1,2),hillMats[k%3]);o.scale.set(7+(k%3)*2,2.8+3.9*Math.abs(Math.sin(k*1.5)),7);o.position.set(x,-.8,z);scene.add(o)}
  for(let i=0;i<18;i++){const x=-33+i*.95,z=-40-i%4*.9,y=.8+(i%5)*.21;box(scene,.82,.75,.84,x,y,z,mat(i%4===0?0xbf8f5d:0xf0e5cd),false);box(scene,.9,.13,.95,x,y+.41,z,mat(0xad7756),false)}
  // Two urn-planters support hand-shaped olive foliage; lemon display and bench.
  let seed=89;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  function olive(x:number,z:number,scale=1){
    const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(scale);scene.add(g);
    cyl(g,.74,.4,.87,0,.43,0,amber);cyl(g,.79,.79,.12,0,.86,0,glaze);cyl(g,.68,.68,.025,0,.93,0,soil);
    const branch=(a:THREE.Vector3,b:THREE.Vector3,r1:number,r2:number)=>{let delta=b.clone().sub(a),l=delta.length(),m=new THREE.Mesh(new THREE.CylinderGeometry(r2,r1,l,10),bark);m.position.copy(a.clone().add(b).multiplyScalar(.5));m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());m.castShadow=true;g.add(m)};
    const leafMats=[mat(0x75876c),mat(0x526d55),mat(0x9ba67f)];
    branch(new THREE.Vector3(0,.91,0),new THREE.Vector3(.12,2.65,.05),.12,.075);
    for(let j=0;j<10;j++){let a=j*Math.PI*2/10;let b=new THREE.Vector3(Math.cos(a)*(.8+rnd()*.7),2.9+rnd()*.9,Math.sin(a)*(.8+rnd()*.6));branch(new THREE.Vector3(.1,1.8+rnd()*.6,0),b,.06,.018);
      for(let k=0;k<6;k++){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(.3+rnd()*.21,1),leafMats[(j+k)%3]);m.position.copy(b).add(new THREE.Vector3((rnd()-.5)*.6,(rnd()-.5)*.7,(rnd()-.5)*.7));m.scale.set(1.1,.65,.95);m.rotation.set(rnd(),rnd(),rnd());m.castShadow=true;g.add(m)}}
  }
  olive(-4.9,-2.7,1.04);olive(4.8,-3.1,.96);
  box(scene,3.7,.20,.84,-4.8,.69,-4.2,plaster);box(scene,.5,.7,.66,-6.15,.36,-4.2,lime);box(scene,.5,.7,.66,-3.45,.36,-4.2,lime);
  // Round garden table and lemons in ochre, on the viewer's right.
  cyl(scene,.91,.91,.11,4.15,.98,2.6,glaze,48);cyl(scene,.18,.32,.9,4.15,.49,2.6,lime,20);
  cyl(scene,.47,.36,.18,4.15,1.11,2.6,lime,36);
  for(let i=0;i<11;i++){const lemon=new THREE.Mesh(new THREE.SphereGeometry(.14,16,12),mat(0xefbd3a,.36));lemon.position.set(4.15+(rnd()-.5)*.56,1.23+rnd()*.12,2.6+(rnd()-.5)*.57);lemon.scale.set(.85,1,1.22);lemon.castShadow=true;scene.add(lemon)}
  // Distant sun disc in the three-dimensional sky.
  const sunDisc=new THREE.Mesh(new THREE.SphereGeometry(3.1,32,16),new THREE.MeshBasicMaterial({color:0xffedbb}));sunDisc.position.set(-25,20,-100);scene.add(sunDisc);
  let frame=0,visible=true,dirty=true,t0=performance.now(),progress=0,disposed=false;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  let lastPosition=-1,lastProgress=-1;
  const size=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.fov=w/h<.78?49:44;camera.updateProjectionMatrix();renderer.setSize(w,h,false);dirty=true};
  const onScroll=()=>{const rect=journey.current?.getBoundingClientRect();const own=el.getBoundingClientRect();if(rect)progress=clamp(-rect.top/Math.max(rect.height-own.height,1));dirty=true};
  function draw(now:number){
    if(disposed)return;
    if(visible&&(dirty||!reduced.matches||current.current!==lastPosition||progress!==lastProgress)){
      const p=reduced.matches?0:progress;
      const c=terraceCamera(p,el.clientWidth<620);camera.position.set(c.x,c.y,c.z);camera.lookAt(c.lookX,c.lookY,c.lookZ);
      slats.forEach((g,i)=>g.rotation.x=-shutterAngle(current.current,i));
      (water.material as THREE.ShaderMaterial).uniforms.time.value=reduced.matches?0:(now-t0)/1000;
      renderer.render(scene,camera);dirty=false;lastPosition=current.current;lastProgress=progress;
      if(!el.hasAttribute('data-ready'))el.setAttribute('data-ready','true');
    }
    frame=requestAnimationFrame(draw)
  }
  const observer=new ResizeObserver(size);observer.observe(el);
  const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;dirty=true});io.observe(el);
  const lost=(e:Event)=>{e.preventDefault();visible=false;el.removeAttribute('data-ready')};renderer.domElement.addEventListener('webglcontextlost',lost);
  size();onScroll();window.addEventListener('scroll',onScroll,{passive:true});reduced.addEventListener('change',onScroll);frame=requestAnimationFrame(draw);
  return()=>{disposed=true;cancelAnimationFrame(frame);observer.disconnect();io.disconnect();window.removeEventListener('scroll',onScroll);reduced.removeEventListener('change',onScroll);renderer.domElement.removeEventListener('webglcontextlost',lost);const gset=new Set<THREE.BufferGeometry>(),mset=new Set<THREE.Material>();scene.traverse(o=>{if(o instanceof THREE.Mesh){gset.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material])mset.add(m)}});gset.forEach(g=>g.dispose());mset.forEach(m=>m.dispose());tex.dispose();renderer.dispose();renderer.domElement.remove();el.removeAttribute('data-ready')};
 },[journey]);
 return <div ref={host} className="terrace-canvas" role="img" aria-label="A Mediterranean limestone colonnade above the sea, hand-painted ceramic tiles, olive trees and a rotating lamella screen"/>;
}
