'use client';
import {useEffect,useRef,useState,type RefObject} from 'react';
import * as T from 'three';
import {boatAt,cameraAt,clamp} from '../lib/guest';

type Props={position:number;target:RefObject<HTMLButtonElement|null>;journey:RefObject<HTMLDivElement|null>};
export default function RiverScene({position,target,journey}:Props){
 const host=useRef<HTMLDivElement>(null),latest=useRef(position); latest.current=position;
 const [ready,setReady]=useState(false);
 useEffect(()=>{
  const el=host.current;if(!el)return;
  let renderer:T.WebGLRenderer;
  try{renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});}catch{return;}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5));renderer.setClearColor(0x181923);renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;el.appendChild(renderer.domElement);
  renderer.domElement.setAttribute('aria-hidden','true');renderer.domElement.setAttribute('data-river-canvas','true');
  const scene=new T.Scene();scene.background=new T.Color(0x191923);scene.fog=new T.FogExp2(0x1b1c26,.019);
  const camera=new T.PerspectiveCamera(47,1,.1,125);
  const ambient=new T.HemisphereLight(0xb9b6dc,0x614759,1.7);scene.add(ambient);
  const moonLight=new T.DirectionalLight(0xfaead5,1.5);moonLight.position.set(-5,18,14);scene.add(moonLight);
  const bankLight=new T.DirectionalLight(0xeea7a0,1.1);bankLight.position.set(12,5,-18);scene.add(bankLight);
  const mat=(c:number,rough=.8,metal=0)=>new T.MeshStandardMaterial({color:c,roughness:rough,metalness:metal});
  const facade=[mat(0x74616a),mat(0x9b7e77),mat(0x69626d),mat(0x866e70),mat(0x6e666e)];
  const stone=mat(0x76676d),road=mat(0x302d38),roof=mat(0x3d3644),iron=mat(0x483c45,.6,.35),trim=mat(0xab938d),dark=mat(0x292b39),cream=mat(0xe5cfb5,.32),wood=mat(0x855b49,.45);
  const lightMat=new T.MeshBasicMaterial({color:0xffd9a5}),dimLight=new T.MeshBasicMaterial({color:0xac715a}),pinkLight=new T.MeshBasicMaterial({color:0xe59a9b});
  const cube=new T.BoxGeometry(1,1,1),cyl=new T.CylinderGeometry(1,1,1,12);
  const addBox=(p:T.Object3D,m:T.Material,w:number,h:number,d:number,x:number,y:number,z:number)=>{const mesh=new T.Mesh(cube,m);mesh.scale.set(w,h,d);mesh.position.set(x,y,z);p.add(mesh);return mesh};
  const rod=(p:T.Object3D,m:T.Material,a:T.Vector3,b:T.Vector3,r:number)=>{const mesh=new T.Mesh(cyl,m);mesh.position.copy(a).add(b).multiplyScalar(.5);mesh.scale.set(r,a.distanceTo(b),r);mesh.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.clone().sub(a).normalize());p.add(mesh);return mesh};
  const rand=(i:number)=>{const v=Math.sin(i*91.785+9.8)*43758.5453;return v-Math.floor(v)};
  const city=new T.Group();scene.add(city);
  const windows:{pos:T.Vector3;scale:T.Vector3;rot:number;lit:boolean}[]=[];
  for(const side of [-1,1]){
   addBox(city,stone,17,.48,82,side*13.8,-.06,-18);
   addBox(city,road,3.1,.06,80,side*7.2,.22,-18);
   addBox(city,trim,.28,.25,80,side*5.45,.28,-18);
   for(let j=0;j<10;j++){
    const z=12-j*6.05;const h=3.9+rand(j+side*100)*3.6;const w=5.8,d=5.55,x=side*12.4;const f=facade[(j+5+(side===1?2:0))%5];
    addBox(city,f,w,h,d,x,h/2+.21,z);
    for(const y of [h+.14,h-.62,2.1])addBox(city,trim,w+.15,.14,d+.15,x,y,z);
    const mansard=new T.Mesh(new T.CylinderGeometry(1,1.37,1,4,1),roof);mansard.rotation.y=Math.PI/4;mansard.scale.set(w*.52,1.05,d*.49);mansard.position.set(x,h+.73,z);city.add(mansard);
    for(let floor=0;floor<Math.floor(h/1.25);floor++)for(let k=0;k<4;k++){
     const yy=.8+floor*1.18;const zz=z-1.95+k*1.28;const xx=x-side*(w/2+.011);const lit=rand(j*71+floor*13+k*4+side*2)>.30;
     windows.push({pos:new T.Vector3(xx,yy+.35,zz),scale:new T.Vector3(.06,.78,.53),rot:0,lit});
     // Real raised stone lintels and window sills facing the river.
     addBox(city,trim,.13,.09,.67,xx-side*.025,yy-.07,zz);
     if(floor===1) addBox(city,iron,.27,.10,.92,xx-side*.14,yy-.2,zz);
    }
    for(let k=0;k<2;k++)addBox(city,stone,.40,.72,.40,x+side*.8,h+1.59,z-1.65+k*3.25);
    if(j%2===0){for(let k=0;k<4;k++){const zz=z-1.95+k*1.28,xx=x-side*(w/2+.03);addBox(city,iron,.31,.045,.92,xx-side*.20,2.02,zz);for(const zz2 of [-.37,0,.37])addBox(city,iron,.045,.34,.045,xx-side*.34,2.17,zz+zz2);addBox(city,iron,.045,.045,.88,xx-side*.34,2.36,zz)}}
    for(let k=0;k<3;k++){const dormerZ=z-1.6+k*1.6;addBox(city,roof,.65,.63,.75,x-side*1.45,h+.78,dormerZ);windows.push({pos:new T.Vector3(x-side*1.82,h+.83,dormerZ),scale:new T.Vector3(.05,.41,.4),rot:0,lit:rand(j*8+k)>.35})}
   }
  }
  const dummy=new T.Object3D();for(const lit of [true,false]){const data=windows.filter(w=>w.lit===lit);const inst=new T.InstancedMesh(cube,lit?lightMat:dark,data.length);data.forEach((d,i)=>{dummy.position.copy(d.pos);dummy.scale.copy(d.scale);dummy.rotation.set(0,d.rot,0);dummy.updateMatrix();inst.setMatrixAt(i,dummy.matrix);});city.add(inst)}
  const lamps:T.Vector3[]=[];
  for(const side of [-1,1])for(let i=0;i<10;i++){const x=side*5.9,z=13-i*6.4;rod(city,iron,new T.Vector3(x,.25,z),new T.Vector3(x,2.45,z),.045);const lantern=new T.Group();lantern.position.set(x,2.52,z);addBox(lantern,iron,.24,.06,.24,0,.19,0);addBox(lantern,lightMat,.16,.28,.16,0,0,0);addBox(lantern,iron,.24,.07,.24,0,-.18,0);city.add(lantern);lamps.push(new T.Vector3(x,2.52,z));}
  // An original masonry bridge, arch voussoirs and a balustrade.
  const bridge=new T.Group();bridge.position.z=-11.5;city.add(bridge);
  addBox(bridge,stone,12.7,.44,2.5,0,2.02,0);
  for(let arch=0;arch<3;arch++){
   const cx=(arch-1)*3.9;const radius=1.76;
   for(let k=0;k<16;k++){const angle=(k+.5)*Math.PI/16;const y=.33+Math.sin(angle)*radius,x=cx+Math.cos(angle)*radius;
    const voussoir=addBox(bridge,trim,.44,.43,2.56,x,y,0);voussoir.rotation.z=angle-Math.PI/2;
   }
   addBox(bridge,stone,.62,.62,2.66,cx-1.95,.24,0);
  }
  addBox(bridge,stone,.62,.62,2.66,5.85,.24,0);
  for(const side of [-1,1]){addBox(bridge,trim,12.6,.10,.12,0,2.79,side*1.19);for(let x=-6;x<=6;x+=.48)addBox(bridge,stone,.105,.65,.14,x,2.45,side*1.19);}
  for(const x of [-5.3,0,5.3]){rod(bridge,iron,new T.Vector3(x,2.25,.9),new T.Vector3(x,4.05,.9),.04);addBox(bridge,lightMat,.18,.24,.18,x,4.1,.9);}
  // Distant stylised Parisian iron landmark, no replication of an existing light display.
  const tower=new T.Group();const towerMetal=mat(0x9b7d7b,.72,.10);towerMetal.fog=false;tower.position.set(-7.5,0,-49);city.add(tower);const segments=[{y:0,w:8},{y:3,w:5.3},{y:7.5,w:3},{y:13,w:1.6},{y:19,w:.7},{y:24,w:.25}];
  for(let i=0;i<segments.length-1;i++){const a=segments[i],b=segments[i+1];for(const sx of [-1,1])for(const sz of [-1,1]){rod(tower,towerMetal,new T.Vector3(sx*a.w/2,a.y,sz*a.w/2),new T.Vector3(sx*b.w/2,b.y,sz*b.w/2),.13);rod(tower,towerMetal,new T.Vector3(sx*a.w/2,a.y,sz*a.w/2),new T.Vector3(-sx*b.w/2,b.y,sz*b.w/2),.075)}addBox(tower,towerMetal,a.w,.22,a.w,0,a.y+.16,0);if(i===1||i===3)addBox(tower,dimLight,a.w*1.08,.14,a.w*1.08,0,a.y+.31,0)}
  rod(tower,towerMetal,new T.Vector3(0,23.5,0),new T.Vector3(0,27,0),.07);
  scene.updateMatrixWorld(true);
  const batches=new Map<string,{geometry:T.BufferGeometry;material:T.Material;meshes:T.Mesh[]}>();
  city.traverse(obj=>{if(obj instanceof T.Mesh&&!(obj instanceof T.InstancedMesh)&&(obj.geometry===cube||obj.geometry===cyl)&&!Array.isArray(obj.material)){const k=obj.geometry.uuid+obj.material.uuid;const g=batches.get(k)??{geometry:obj.geometry,material:obj.material,meshes:[] as T.Mesh[]};g.meshes.push(obj);batches.set(k,g)}});
  for(const batch of batches.values()){const instances=new T.InstancedMesh(batch.geometry,batch.material,batch.meshes.length);batch.meshes.forEach((mesh,i)=>{instances.setMatrixAt(i,mesh.matrixWorld);mesh.removeFromParent()});city.add(instances)}
  const moon=new T.Mesh(new T.SphereGeometry(3,32,20),new T.MeshBasicMaterial({color:0xf2c6bc,fog:false,toneMapped:false}));moon.position.set(5,21,-79);scene.add(moon);
  const starGeo=new T.BufferGeometry();const stars:number[]=[];for(let i=0;i<100;i++)stars.push(-65+rand(i)*130,12+rand(i+132)*42,-86-rand(i+71)*10);starGeo.setAttribute('position',new T.Float32BufferAttribute(stars,3));scene.add(new T.Points(starGeo,new T.PointsMaterial({color:0x9e9bab,size:.09,transparent:true,opacity:.72,fog:false})));
  const waterMaterial=new T.ShaderMaterial({uniforms:{uTime:{value:0}},vertexShader:`varying vec3 world; void main(){world=(modelMatrix*vec4(position,1.0)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(world,1.0);}`,fragmentShader:`uniform float uTime; varying vec3 world;
   void main(){float x=world.x,z=world.z;float swell=sin(z*3.7+sin(x*2.2)+uTime*.8)*.5+sin(z*7.3-x*5.1-uTime*.4)*.25;
   float strand=pow(max(0., sin(z*19.+sin(x*9.+uTime*.5)*2.8+swell*3.4)),16.);
   float bank=pow(max(0.,abs(x)/5.5),2.3);float warm=pow(max(0.,cos((z+1.)*.98+swell*.26)),4.)*bank;
   float moon=exp(-pow((x-.6+swell*.9)/1.25,2.))*.38;
   vec3 night=vec3(.071,.074,.112);vec3 tint=vec3(.42,.24,.27)*(warm*.45+strand*warm*1.6)+vec3(.33,.29,.39)*(strand*moon*.8+swell*.025);
   float distanceFog=1.-exp(-abs(z-8.)*.010);gl_FragColor=vec4(mix(night+tint,vec3(.105,.101,.14),distanceFog),1.);}`});
  const water=new T.Mesh(new T.PlaneGeometry(11,92),waterMaterial);water.rotation.x=-Math.PI/2;water.position.set(0,-.12,-18);scene.add(water);
  // A field of short broken reflected strokes, slowly shifting along the river surface.
  const reflections=new T.Group();scene.add(reflections);const rippleMaterials=[new T.MeshBasicMaterial({color:0x826477,transparent:true,opacity:.25}),new T.MeshBasicMaterial({color:0xc28c73,transparent:true,opacity:.44}),new T.MeshBasicMaterial({color:0xa65b62,transparent:true,opacity:.26}),new T.MeshBasicMaterial({color:0x545b71,transparent:true,opacity:.40})];
  const rippleBase:{mesh:T.Mesh;x:number;z:number;phase:number}[]=[];
  for(let i=0;i<132;i++){const x=-5.2+rand(i+370)*10.4,z=19-rand(i+80)*74;const mesh=addBox(reflections,rippleMaterials[i%4],.12+rand(i+17)*.8,.008,.07+rand(i+22)*.22,x,-.1+i*.000015,z);rippleBase.push({mesh,x,z,phase:rand(i+789)*Math.PI*2})}
  // The physical river launch: a tapered hull, brass side trim, cabin glazing and two lanterns.
  const boat=new T.Group();scene.add(boat);
  const hullShape=new T.Shape();hullShape.moveTo(0,-1.55);hullShape.quadraticCurveTo(.8,-.4,.67,1.05);hullShape.quadraticCurveTo(0,1.38,-.67,1.05);hullShape.quadraticCurveTo(-.8,-.4,0,-1.55);
  const hullGeo=new T.ExtrudeGeometry(hullShape,{depth:.34,bevelEnabled:true,bevelThickness:.06,bevelSize:.05,bevelSegments:2,steps:1,curveSegments:16});hullGeo.rotateX(Math.PI/2);const hull=new T.Mesh(hullGeo,wood);hull.position.y=.11;boat.add(hull);
  const deck=new T.Mesh(new T.ShapeGeometry(hullShape),cream);deck.rotation.x=Math.PI/2;deck.position.y=.12;deck.material.side=T.DoubleSide;boat.add(deck);
  addBox(boat,cream,1.02,.58,1.35,0,.44,.32);addBox(boat,wood,1.19,.12,1.52,0,.79,.32);for(const side of [-1,1])for(let j=0;j<3;j++)addBox(boat,lightMat,.025,.28,.29,side*.52,.48,-.13+j*.43);
  addBox(boat,dark,.62,.3,.04,0,.5,-.38);addBox(boat,wood,.85,.1,.4,0,.23,-.94);addBox(boat,lightMat,.12,.17,.12,0,.27,-1.22);addBox(boat,pinkLight,.1,.13,.1,0,.21,1.17);
  const wake=new T.Group();boat.add(wake);for(let k=0;k<6;k++)for(const side of [-1,1]){const m=addBox(wake,rippleMaterials[3],.6+k*.2,.012,.047,side*(.29+k*.16),-.40,1.3+k*.29);m.rotation.y=side*.25;}
  const marker=new T.Vector3(0,.55,0);
  const mq=matchMedia('(prefers-reduced-motion: reduce)');let narrow=false,frame=0,last=-1,drawn=0,visible=true,resize=true,disposed=false,prevPosition=-1,prevScroll=-1;
  const resizeObserver=new ResizeObserver(()=>{resize=true});resizeObserver.observe(el);
  const intersection=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??true;},{rootMargin:'100px'});intersection.observe(el);
  const projectTarget=()=>{if(!target.current)return;marker.set(0,.45,0);boat.localToWorld(marker);marker.project(camera);let x=(marker.x*.5+.5)*el.clientWidth,y=(-marker.y*.5+.5)*el.clientHeight;target.current.style.left=Math.max(64,Math.min(el.clientWidth-64,x))+'px';target.current.style.top=Math.max(92,Math.min(el.clientHeight-84,y))+'px';};
  const loop=(ms:number)=>{if(disposed)return;frame=requestAnimationFrame(loop);if(!visible)return;const t=ms*.001;
   const j=journey.current;const scroll=j?clamp(-j.getBoundingClientRect().top/Math.max(1,j.offsetHeight-innerHeight)):0;const p=latest.current;
   if(resize){const w=el.clientWidth,h=el.clientHeight;if(w&&h){renderer.setSize(w,h,false);camera.aspect=w/h;narrow=w<720;camera.fov=narrow?58:47;camera.updateProjectionMatrix();}resize=false;last=-1}
   if(mq.matches&&last!==-1&&p===prevPosition&&Math.abs(scroll-prevScroll)<.0005)return;
   if(!mq.matches&&t-last<1/30&&last!==-1)return;last=t;prevPosition=p;prevScroll=scroll;
   const c=cameraAt(scroll,narrow);camera.position.set(c.x,c.y,c.z);camera.lookAt(c.lookX,c.lookY,c.lookZ);
   const b=boatAt(p);boat.position.set(b.x,b.y+(mq.matches?0:Math.sin(t*1.3)*.024),b.z);boat.rotation.set(mq.matches?0:Math.sin(t*.9)*.018,b.angle,mq.matches?0:Math.sin(t*1.2)*.025);
   if(!mq.matches)for(const q of rippleBase){q.mesh.position.x=q.x+Math.sin(t*.7+q.phase)*.18;q.mesh.position.z=q.z+Math.cos(t*.37+q.phase)*.12}
   waterMaterial.uniforms.uTime.value=mq.matches?0:t;renderer.render(scene,camera);projectTarget();if(target.current){const away=scroll>.48&&document.activeElement!==target.current;target.current.classList.toggle("away",away);target.current.tabIndex=away?-1:0;}if(!drawn++){setReady(true)}
  };frame=requestAnimationFrame(loop);
  const lost=(e:Event)=>{e.preventDefault();setReady(false);disposed=true;cancelAnimationFrame(frame);target.current?.style.removeProperty('left');target.current?.style.removeProperty('top')};renderer.domElement.addEventListener('webglcontextlost',lost);
  return()=>{disposed=true;cancelAnimationFrame(frame);resizeObserver.disconnect();intersection.disconnect();renderer.domElement.removeEventListener('webglcontextlost',lost);const geos=new Set<T.BufferGeometry>(),materials=new Set<T.Material>();scene.traverse(o=>{if(o instanceof T.Mesh||o instanceof T.Points){geos.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material])materials.add(m)}});geos.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());renderer.dispose();renderer.domElement.remove();target.current?.style.removeProperty('left');target.current?.style.removeProperty('top')};
 },[target,journey]);
 return <div ref={host} className={ready?'river-render is-ready':'river-render'} data-webgl={ready?'ready':'fallback'} aria-hidden="true"/>;
}
