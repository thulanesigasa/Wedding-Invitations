'use client';
import {useEffect,useRef} from 'react';
import * as T from 'three';

const smooth=(a:number,b:number,x:number)=>{const n=Math.min(1,Math.max(0,(x-a)/(b-a)));return n*n*(3-2*n)};
const noise=(x:number,z:number)=>Math.sin(x*.061+Math.sin(z*.053)*1.3)*Math.cos(z*.071)+.32*Math.sin(x*.19+z*.23)+.16*Math.cos(x*.49-z*.43)+.06*Math.sin(x*.91+z*1.2);
function height(x:number,z:number){
 const center=10*Math.sin(z*.011);
 const side=Math.abs(x-center);
 const ridge=smooth(23,156,side)*(.76+.19*Math.sin(z*.016+side*.025));
 const far=smooth(-100,-310,z);
 const h=4+ridge*(76+42*noise(x,z))+far*(54+29*noise(x+38,z+80));
 return h*(.85+.15*Math.sin(x*.021+z*.024));
}
export default function Valley(){
 const host=useRef<HTMLDivElement>(null);
 useEffect(()=>{
 const el=host.current;if(!el)return;
 let renderer:T.WebGLRenderer;try{renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'})}catch{return}
 const scene=new T.Scene();scene.background=new T.Color('#d3cbbb');scene.fog=new T.FogExp2('#c6c7b7',.0034);
 renderer.setPixelRatio(Math.min(1.5,devicePixelRatio));renderer.outputColorSpace=T.SRGBColorSpace;renderer.setClearColor('#d3cbbb');renderer.domElement.setAttribute('aria-hidden','true');el.appendChild(renderer.domElement);
 const camera=new T.PerspectiveCamera(47,1,.2,900);
 scene.add(new T.HemisphereLight('#eee7cb','#2a372d',2.0));
 const sun=new T.DirectionalLight('#ffdfac',2.3);sun.position.set(-140,100,-50);scene.add(sun);
 const terrain=new T.PlaneGeometry(520,650,190,222);terrain.rotateX(-Math.PI/2);terrain.translate(0,0,-130);
 const pos=terrain.attributes.position;const colors:number[]=[];
 const grass=new T.Color('#435d41'),stone=new T.Color('#7e8774'),snow=new T.Color('#e7dfcc'),dark=new T.Color('#243e31'),sand=new T.Color('#a99a7c');
 for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i),y=height(x,z);pos.setY(i,y);const n=(noise(x*.8,z*.8)+1)*.5;const c=dark.clone().lerp(grass,n*.88).lerp(sand,smooth(15,28,Math.abs(x-10*Math.sin(z*.011)))*.10).lerp(stone,smooth(45,100,y)).lerp(snow,smooth(104,155,y+noise(x*2,z*2)*12));colors.push(c.r,c.g,c.b)}
 terrain.setAttribute('color',new T.Float32BufferAttribute(colors,3));terrain.computeVertexNormals();
 scene.add(new T.Mesh(terrain,new T.MeshStandardMaterial({vertexColors:true,roughness:1})));
 // Water in the valley, with fine animated specular ripples
 const water=new T.PlaneGeometry(1,1,58,100);water.rotateX(-Math.PI/2);
 const wpos=water.attributes.position;
 for(let i=0;i<wpos.count;i++){const z=wpos.getZ(i)*305-52;const center=5*Math.sin(z*.025)+4*Math.cos(z*.012);const width=32+8*Math.sin(z*.031)+5*Math.sin(z*.076);const x=wpos.getX(i)*width+center;wpos.setXYZ(i,x,0,z)}
 water.computeVertexNormals();
 const lakeMat=new T.ShaderMaterial({uniforms:{time:{value:0}},vertexShader:`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 p;uniform float time;void main(){float w=sin(p.z*2.1+p.x*.14+sin(p.x*.28+p.z*.21)+time*.35)+.35*sin(p.z*4.8-p.x*.48-time*.6);float r=pow(max(0.,w*.5+.45),6.);float h=sin(p.z*.095+p.x*.17)*.5+.5;vec3 c=mix(vec3(.16,.25,.23),vec3(.36,.44,.39),h*.65);c=mix(c,vec3(.71,.70,.55),r*.22);gl_FragColor=vec4(c,1.);}`});
 const lake=new T.Mesh(water,lakeMat);lake.position.set(0,5.4,0);scene.add(lake);
 // Dense conifers: jittered tiered, elongated crowns with natural height and color variation.
 let seed=319;const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 const count=2050,geo=new T.ConeGeometry(1,1,12),trunkGeo=new T.CylinderGeometry(.08,.12,1,6);
 const foliage=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:1}),count*3);
 const trunks=new T.InstancedMesh(trunkGeo,new T.MeshStandardMaterial({color:'#574f37',roughness:1}),count);
 const o=new T.Object3D();const col=new T.Color();let j=0;
 for(let i=0;i<count;i++){let x=(rand()-.5)*340,z=110-rand()*420;let y=height(x,z);if(y>101||Math.abs(x-(5*Math.sin(z*.025)+4*Math.cos(z*.012)))<23||Math.hypot(x-29,z-10)<12){i--;continue}const h=1.3+rand()*5.2,r=.28+h*.14;const spin=rand()*6.28;o.rotation.set(0,spin,0);o.position.set(x,y+h*.29,z);o.scale.set(h*.3,h*.6,h*.3);o.updateMatrix();trunks.setMatrixAt(i,o.matrix);
 for(let tier=0;tier<3;tier++){o.position.set(x,y+h*(.39+tier*.24),z);o.scale.set(r*(1-tier*.23),h*.61,r*(1-tier*.23));o.updateMatrix();foliage.setMatrixAt(j,o.matrix);col.set('#254735').lerp(new T.Color('#64704c'),rand()*.65);foliage.setColorAt(j++,col)}
 }
 scene.add(foliage,trunks);
 // Sandstone ceremony terrace beside the lake: two rows of seats, simple timber arch.
 const rockMat=new T.MeshStandardMaterial({color:'#b7aa89',roughness:.95});const timber=new T.MeshStandardMaterial({color:'#624e38',roughness:.92});const linen=new T.MeshStandardMaterial({color:'#e2d7bb',roughness:.9});
 const terraceY=height(29,10);
 const terrace=new T.Mesh(new T.CylinderGeometry(10,12,.65,42),rockMat);terrace.position.set(29,terraceY+.15,10);scene.add(terrace);
 for(let i=0;i<4;i++)for(const side of [-1,1]){const chair=new T.Mesh(new T.BoxGeometry(2.7,.6,.65),linen);chair.position.set(29+side*2.5,terraceY+.76,10+i*1.45);scene.add(chair)}
 for(const side of [-1,1]){const post=new T.Mesh(new T.BoxGeometry(.28,3.6,.28),timber);post.position.set(29+side*2,terraceY+1.8,6);scene.add(post)}
 const beam=new T.Mesh(new T.BoxGeometry(4.3,.28,.35),timber);beam.position.set(29,terraceY+3.6,6);scene.add(beam);
 let active=true,progress=0,frame=0,mx=0,my=0,visible=true;const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const resize=()=>{if(!el.clientHeight)return;renderer.setSize(el.clientWidth,el.clientHeight);camera.aspect=el.clientWidth/el.clientHeight;camera.updateProjectionMatrix();draw(0)};
 const pointer=(e:PointerEvent)=>{mx=(e.clientX/innerWidth-.5)*2;my=(e.clientY/innerHeight-.5)*2};
 const draw=(now:number)=>{const end=document.documentElement.scrollHeight-innerHeight;const wanted=end>0?Math.min(1,scrollY/end):0;progress=reduced.matches?wanted:progress+(wanted-progress)*.065;
 const p=progress;camera.position.set(-8+38*Math.sin(p*2.0)+mx*(reduced.matches?0:1.6),21-8*p-my*(reduced.matches?0:1),78-91*p);camera.lookAt(4+26*p,13-4*p,-115+95*p);lakeMat.uniforms.time.value=reduced.matches?0:now*.001;renderer.render(scene,camera);el.dataset.progress=progress.toFixed(3)};
 const loop=(t:number)=>{if(!active)return;frame=requestAnimationFrame(loop);if(visible&&!document.hidden)draw(t)};
 const observer=new IntersectionObserver(e=>{visible=e[0]?.isIntersecting??false});observer.observe(el);window.addEventListener('resize',resize);window.addEventListener('pointermove',pointer,{passive:true});resize();frame=requestAnimationFrame(loop);el.dataset.rendered='true';
 const lost=(e:Event)=>{e.preventDefault();el.dataset.rendered='false';active=false;cancelAnimationFrame(frame)};
 renderer.domElement.addEventListener('webglcontextlost',lost);
 return()=>{active=false;cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener('resize',resize);window.removeEventListener('pointermove',pointer);renderer.domElement.removeEventListener('webglcontextlost',lost);scene.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose())}});renderer.dispose();renderer.domElement.remove()}
 },[]);
 return <div ref={host} className="valley" aria-hidden="true" data-rendered="false"/>;
}
