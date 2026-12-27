'use client';
import {useEffect,useRef,useState} from 'react';
import * as T from 'three';
import {cameraAt,clamp} from '../lib/guest';
function rng(seed:number){return()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}}
function height(x:number,z:number){return .32*Math.sin(x*.15+z*.08)+.26*Math.sin(z*.18-x*.13)+.11*Math.cos(x*.32+z*.15)}
export default function Veld({light}:{light:number}){
 const ref=useRef<HTMLDivElement>(null),latest=useRef(light),[ready,setReady]=useState(false);useEffect(()=>{latest.current=light},[light]);
 useEffect(()=>{const node=ref.current;if(!node)return;let renderer:T.WebGLRenderer;try{renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'})}catch{return}
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(47,1,.1,250);scene.add(cam);scene.fog=new T.FogExp2('#a47970',.011);
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.35));renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;node.appendChild(renderer.domElement);renderer.domElement.setAttribute('aria-hidden','true');
 const mats:T.Material[]=[],geos:T.BufferGeometry[]=[];const g=<A extends T.BufferGeometry>(geo:A)=>{geos.push(geo);return geo};const m=(c:string,rough=.88,metal=0)=>{const a=new T.MeshStandardMaterial({color:c,roughness:rough,metalness:metal});mats.push(a);return a};
 const wood=m('#3b2f2c'),woodLit=m('#594839'),gold=m('#9e703d',.4,.55),earth=m('#a07644'),grassA=m('#b28a47'),grassB=m('#755633'),grassC=m('#d3ac63'),green=m('#554b38'),leaf=m('#625238'),stone=m('#8b7769'),cloth=m('#ddbb85'),charcoal=m('#252a39'),warm=m('#fff2cb',.7);
 const skyMat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,vertexShader:'varying vec3 vPos;void main(){vPos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 vPos;void main(){float h=clamp(normalize(vPos).y,0.,1.);vec3 horizon=vec3(.71,.39,.19);vec3 dusk=vec3(.075,.11,.235);vec3 c=mix(horizon,dusk,smoothstep(.015,.23,h));gl_FragColor=vec4(c,1.);}'});
 mats.push(skyMat);scene.add(new T.Mesh(g(new T.SphereGeometry(180,40,20)),skyMat));
 const sunMat=new T.MeshBasicMaterial({color:'#ffe4a9',fog:false});mats.push(sunMat);const sun=new T.Mesh(g(new T.SphereGeometry(4.6,32,24)),sunMat);sun.position.set(43,20,-112);scene.add(sun);
 const ambient=new T.HemisphereLight('#babedc','#58453e',1.65);scene.add(ambient);const key=new T.DirectionalLight('#ffd3a1',2.5);key.position.set(10,7,-22);scene.add(key);
 const boxGeo=g(new T.BoxGeometry(1,1,1)),sphere=g(new T.IcosahedronGeometry(1,2)),smallSphere=g(new T.IcosahedronGeometry(1,1)),cylinder=g(new T.CylinderGeometry(1,1,1,12)),cone=g(new T.ConeGeometry(1,1,6));
 function mesh(geo:T.BufferGeometry,mat:T.Material,x:number,y:number,z:number,sx:number,sy:number,sz:number,parent:T.Object3D=scene){const a=new T.Mesh(geo,mat);a.position.set(x,y,z);a.scale.set(sx,sy,sz);parent.add(a);return a}
 const box=(mat:T.Material,x:number,y:number,z:number,sx:number,sy:number,sz:number,parent:T.Object3D=scene)=>mesh(boxGeo,mat,x,y,z,sx,sy,sz,parent);
 const ball=(mat:T.Material,x:number,y:number,z:number,sx:number,sy:number,sz:number,parent:T.Object3D=scene)=>mesh(sphere,mat,x,y,z,sx,sy,sz,parent);
 const tube=(mat:T.Material,x:number,y:number,z:number,r:number,h:number,parent:T.Object3D=scene)=>mesh(cylinder,mat,x,y,z,r,h,r,parent);
 function branch(a:T.Vector3,b:T.Vector3,r:number,mat:T.Material,parent:T.Object3D=scene){let d=b.clone().sub(a),p=a.clone().add(b).multiplyScalar(.5);let o=tube(mat,p.x,p.y,p.z,r,d.length(),parent);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o}
 const ground=g(new T.PlaneGeometry(180,180,100,100));ground.rotateX(-Math.PI/2);const gp=ground.attributes.position;const cols=[];const random=rng(141127);const a=new T.Color('#987243'),b=new T.Color('#b89352');for(let i=0;i<gp.count;i++){let x=gp.getX(i),z=gp.getZ(i);gp.setY(i,height(x,z));const c=a.clone().lerp(b,.5+.3*Math.sin(x*.18+z*.23)+random()*.14);cols.push(c.r,c.g,c.b)}ground.setAttribute('color',new T.Float32BufferAttribute(cols,3));ground.computeVertexNormals();const groundMat=new T.MeshStandardMaterial({vertexColors:true,roughness:1});mats.push(groundMat);scene.add(new T.Mesh(ground,groundMat));
 // Layered distant landforms fade naturally into the dusk haze.
 for(let i=0;i<15;i++){const x=-85+i*12,z=-58-random()*22;const hill=ball(i%3===0?charcoal:stone,x,-2.8,z,18+random()*12,4+random()*8,10+random()*15);hill.rotation.y=random()*2;}
 // Curving compacted-earth aisle and scattering of stones.
 const verts:number[]=[],indices:number[]=[];for(let i=0;i<=70;i++){const z=18-i*.47,x=-1+Math.sin((z+8)*.12)*1.5;for(const off of [-1,1])verts.push(x+off*1.25,height(x+off*1.25,z)+.025,z);if(i>0){let j=i*2;indices.push(j-2,j-1,j,j,j-1,j+1)}}const path=g(new T.BufferGeometry());path.setAttribute('position',new T.Float32BufferAttribute(verts,3));path.setIndex(indices);path.computeVertexNormals();scene.add(new T.Mesh(path,earth));
 // Acacia trees: branched silhouettes with irregular flattened crowns.
 const tree=(x:number,z:number,h:number)=>{const y=height(x,z),root=new T.Vector3(x,y,z),fork=new T.Vector3(x-.12*h,y+h*.59,z+.06*h);branch(root,fork,.078*h,wood);for(let j=0;j<5;j++){let an=j*2.399+random()*.4,reach=.25*h+random()*.15*h,end=new T.Vector3(x+Math.cos(an)*reach,y+h*(.75+random()*.16),z+Math.sin(an)*reach);branch(fork,end,.025*h,wood);for(let k=0;k<4;k++){const end2=end.clone().add(new T.Vector3((random()-.5)*h*.38,random()*h*.13,(random()-.5)*h*.38));branch(end,end2,.012*h,woodLit);const crown=ball(k%2?green:leaf,end2.x,end2.y+.09*h,end2.z,h*(.16+random()*.13),h*.07,h*(.12+random()*.12));crown.rotation.y=random()*6.28}}};
 for(const p of [[-8,2,6],[9,-7,5.8],[-13,-12,5.7],[18,-21,6],[ -20,-30,5],[7,-39,4.8],[-9,-44,4.5],[24,-46,6],[-28,-15,5.2],[31,-11,6.5]])tree(p[0],p[1],p[2]);
 // Thousands of tapered grass blades, distributed outside aisle using instancing.
 const bladeGeo=g(new T.BufferGeometry());bladeGeo.setAttribute('position',new T.Float32BufferAttribute([-.035,0,0,.035,0,0,.023,.53,.04,-.013,.53,.04,.01,1,.16],3));bladeGeo.setIndex([0,1,2,0,2,3,3,2,4]);bladeGeo.computeVertexNormals();const grassMat=new T.MeshStandardMaterial({color:'#b68b49',roughness:1,side:T.DoubleSide});mats.push(grassMat);
 const total=5400,blades=new T.InstancedMesh(bladeGeo,grassMat,total),dummy=new T.Object3D(),palette=[grassA,grassB,grassC];for(let i=0;i<total;i++){let z=-33+random()*55,x=(random()-.5)*62,road=-1+Math.sin((z+8)*.12)*1.5;if(Math.abs(x-road)<1.7)x+=x>road?2:-2;const scale=.2+random()*.72;dummy.position.set(x,height(x,z),z);dummy.rotation.set((random()-.5)*.24,random()*6.28,(random()-.5)*.45);dummy.scale.set(.62+random()*.4,scale,1);dummy.updateMatrix();blades.setMatrixAt(i,dummy.matrix);blades.setColorAt(i,palette[i%3].color)}scene.add(blades);
 for(let i=0;i<32;i++){const z=16-random()*29,x=(i%2?1:-1)*(2.5+random()*3);const rock=mesh(smallSphere,stone,x,height(x,z)+.1,z,.17+random()*.27,.12+random()*.1,.2+random()*.25);rock.rotation.set(0,random()*5,.3)}
 // Ceremony: circular brass hoop set on a low stone platform, fabric and benches.
 const az=-12.7,ay=height(0,az);const platform=tube(stone,0,ay+.1,az,3.0,.2);platform.scale.z=.58;
 const ringGeo=g(new T.TorusGeometry(1.65,.055,10,80));const ring=new T.Mesh(ringGeo,gold);ring.position.set(0,ay+2,az);scene.add(ring);
 for(const x of [-1.25,1.25])box(wood,x,ay+.35,az,.24,.65,.24);
 // Real curved linen ribbons draped from the hoop.
 for(const sign of [-1,1]){const pts:number[]=[],ids:number[]=[];for(let i=0;i<=20;i++){const t=i/20,y=ay+3.25-t*2.28,x=sign*(.91+.42*Math.sin(t*Math.PI)*.9),z=az-.03+.12*Math.sin(t*6);pts.push(x-.25,y,z,x+.25,y,z+.06);if(i){let j=i*2;ids.push(j-2,j-1,j,j,j-1,j+1)}}const ribbon=g(new T.BufferGeometry());ribbon.setAttribute('position',new T.Float32BufferAttribute(pts,3));ribbon.setIndex(ids);ribbon.computeVertexNormals();const cm=new T.MeshStandardMaterial({color:cloth.color,side:T.DoubleSide,roughness:.9});mats.push(cm);scene.add(new T.Mesh(ribbon,cm))}
 for(let row=0;row<4;row++)for(const side of [-1,1]){const x=side*2.7,z=-9.6+row*1.65,y=height(x,z),seat=box(woodLit,x,y+.52,z,2.05,.12,.55);box(wood,x,y+.95,z-.23,2.05,.64,.09);for(const dx of [-.87,.87])for(const dz of [-.19,.19])box(wood,x+dx,y+.25,z+dz,.085,.5,.085);seat.rotation.y=side*.03;}
 // Small path lanterns sit at ground level and are lit from the carried lantern control.
 const fire=new T.MeshBasicMaterial({color:'#fff1ba'});mats.push(fire);for(let i=0;i<6;i++)for(const side of [-1,1]){const z=8-i*3.25,x=side*1.9,y=height(x,z);box(wood,x,y+.07,z,.28,.14,.28);tube(gold,x,y+.28,z,.14,.37);ball(fire,x,y+.36,z,.067,.12,.067)}
 // A carried lantern is real camera-relative geometry, not a flat illustration: wick light projects onto terrain.
 const lantern=new T.Group();cam.add(lantern);const bronze=m('#71482e',.33,.64),black=m('#262333',.55,.28);
 tube(bronze,0,-.32,0,.245,.10,lantern);tube(bronze,0,.32,0,.245,.085,lantern);mesh(cone,black,0,.41,0,.265,.15,.265,lantern);
 for(let i=0;i<6;i++){const angle=i*Math.PI/3;const x=.215*Math.cos(angle),z=.215*Math.sin(angle);box(bronze,x,0,z,.031,.66,.031,lantern)}
 const glassMat=new T.MeshPhysicalMaterial({color:'#e6b77e',transparent:true,opacity:.15,roughness:.12,metalness:0,depthWrite:false});mats.push(glassMat);tube(glassMat,0,0,0,.208,.61,lantern);
 const handleGeo=g(new T.TorusGeometry(.175,.023,8,36,Math.PI));mesh(handleGeo,bronze,0,.46,0,1,1,1,lantern);
 const flameMat=m('#ffbc5f',.5);flameMat.emissive.set('#ff992e');flameMat.emissiveIntensity=1;const flame=ball(flameMat,0,-.15,0,.085,.18,.085,lantern);
 const point=new T.PointLight('#ffb84a',9,13,1.55);point.position.set(0,0,-.05);lantern.add(point);
 // Batch repeated static meshes by exact geometry and material; keep the carried lantern movable.
 const batches=new Map<string,T.Mesh<T.BufferGeometry,T.Material>[]>();
 for(const obj of [...scene.children])if(obj instanceof T.Mesh&&!(obj instanceof T.InstancedMesh)&&!Array.isArray(obj.material)){
 const sm=obj as T.Mesh<T.BufferGeometry,T.Material>;const key=sm.geometry.uuid+sm.material.uuid;const group=batches.get(key)??[];group.push(sm);batches.set(key,group);
 }
 for(const group of batches.values())if(group.length>1){const inst=new T.InstancedMesh(group[0].geometry,group[0].material,group.length);group.forEach((obj,i)=>{obj.updateMatrix();inst.setMatrixAt(i,obj.matrix);scene.remove(obj)});inst.computeBoundingSphere();scene.add(inst)}
 const mq=matchMedia('(prefers-reduced-motion: reduce)');let visible=true,frame=0,current=0,wick=latest.current,dirty=true,dead=false,last=0,didRender=false;
 const resize=()=>{const {width,height}=node.getBoundingClientRect();if(width&&height){renderer.setSize(width,height,false);cam.aspect=width/height;cam.fov=width<600?55:47;cam.updateProjectionMatrix();const dz=width<600?2.25:2.7,half=Math.tan(cam.fov*Math.PI/360)*dz;lantern.position.set(half*cam.aspect*(width<600?.62:.73),-half*.60,-dz);lantern.scale.setScalar(width<600?.52:.9);dirty=true}};
 const ro=new ResizeObserver(resize);ro.observe(node);resize();const io=new IntersectionObserver(e=>{visible=!!e[0]?.isIntersecting});io.observe(node);
 const render=(now:number)=>{if(dead)return;frame=requestAnimationFrame(render);if(!visible||now-last<32)return;last=now;const section=node.closest('.journey'),r=section?.getBoundingClientRect(),target=mq.matches?0:r?clamp(-r.top/Math.max(1,r.height-innerHeight)):0;const changing=Math.abs(target-current)>.0006||Math.abs(latest.current-wick)>.001;
 if(!dirty&&!changing&&didRender)return;dirty=false;current=mq.matches?0:Math.abs(target-current)<.001?target:current+(target-current)*.13;wick=mq.matches?latest.current:Math.abs(latest.current-wick)<.002?latest.current:wick+(latest.current-wick)*.19;
 const c=cameraAt(current);cam.position.set(c.x,c.y,c.z);cam.lookAt(0,c.lookY,c.lookZ);flame.scale.set(.086,.04+.18*wick,.086);flame.visible=wick>.015;flameMat.emissiveIntensity=.2+wick*3;point.intensity=wick*60;renderer.render(scene,cam);if(!didRender){didRender=true;setReady(true)}};
 frame=requestAnimationFrame(render);const lost=(e:Event)=>{e.preventDefault();dead=true;setReady(false);cancelAnimationFrame(frame)};renderer.domElement.addEventListener('webglcontextlost',lost);return()=>{dead=true;cancelAnimationFrame(frame);io.disconnect();ro.disconnect();renderer.domElement.removeEventListener('webglcontextlost',lost);geos.forEach(o=>o.dispose());mats.forEach(o=>o.dispose());renderer.dispose();renderer.domElement.remove()};
 },[]);
 return <div className="veld" data-scene={ready?'webgl':'fallback'} ref={ref}/>
}