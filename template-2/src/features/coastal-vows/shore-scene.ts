import * as THREE from 'three';
import {blendPosition,clamp,coastX,groundY} from './journey';
import {makeKeepsake} from './keepsake';

const TAU=Math.PI*2;
function rng(seed:number){return ()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};}
export type Shore={draw:(progress:number,angle:number,time:number)=>void;resize:()=>void;dispose:()=>void;};
export async function makeShore(canvas:HTMLCanvasElement):Promise<Shore>{
 const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
 renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.04;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;renderer.shadowMap.autoUpdate=false;
 const scene=new THREE.Scene();scene.background=new THREE.Color('#b5c9cb');scene.fog=new THREE.FogExp2('#b5c9cb',.008);
 const camera=new THREE.PerspectiveCamera(48,1,.1,260);
 scene.add(new THREE.HemisphereLight('#edfaf7','#998468',1.35));
 const sunlight=new THREE.DirectionalLight('#fff1d8',2.6);sunlight.position.set(-16,24,9);sunlight.target.position.set(7,2,-5);sunlight.castShadow=true;sunlight.shadow.mapSize.set(1536,1536);Object.assign(sunlight.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:.5,far:85});sunlight.shadow.normalBias=.035;sunlight.shadow.bias=-.0001;scene.add(sunlight,sunlight.target);
 const rand=rng(27831);
 const material=(color:string,roughness=.88)=>new THREE.MeshStandardMaterial({color,roughness});
 const sandstone=material('#c5a782'),stone=material('#d7c6a8'),white=material('#f3e3c4'),dark=material('#354d49'),timber=material('#71573b'),linen=material('#e9dcc5'),leaf=material('#637c55'),deepLeaf=material('#3d654f'),grass=material('#72906b'),rose=material('#e7c9ab'),roof=material('#8c9c91'),metal=material('#7c8a81',.5);
 const gBox=new THREE.BoxGeometry(1,1,1),gRock=new THREE.DodecahedronGeometry(1,0),gSphere=new THREE.IcosahedronGeometry(1,1);
 function mesh(g:THREE.BufferGeometry,m:THREE.Material,p:[number,number,number],s:[number,number,number]=[1,1,1],parent:THREE.Object3D=scene){const obj=new THREE.Mesh(g,m);obj.position.set(...p);obj.scale.set(...s);obj.castShadow=true;obj.receiveShadow=true;parent.add(obj);return obj;}
 const box=(p:[number,number,number],s:[number,number,number],m:THREE.Material,parent:THREE.Object3D=scene)=>mesh(gBox,m,p,s,parent);
 function beam(a:THREE.Vector3,b:THREE.Vector3,r:number,m:THREE.Material,parent:THREE.Object3D=scene){
  const center=a.clone().add(b).multiplyScalar(.5),diff=b.clone().sub(a),obj=mesh(new THREE.CylinderGeometry(r,r,diff.length(),7),m,[center.x,center.y,center.z],[1,1,1],parent);
  obj.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),diff.normalize());return obj;
 }
 // Sculpted, curved limestone bluff with sandy shallows and grass on its crown.
 const verts:number[]=[],colors:number[]=[],indices:number[]=[];
 const rows=26,cols=112,low=new THREE.Color('#bdb59a'),mid=new THREE.Color('#b79875'),top=new THREE.Color('#7e9670'),pale=new THREE.Color('#dcc7a0');
 for(let j=0;j<=cols;j++){const z=-70+j*140/cols;for(let i=0;i<=rows;i++){
  const u=-1.3+i*37/rows,x=coastX(z)+u,y=groundY(x,z)+.12*Math.sin(i*1.7+j*.41)*Math.min(1,Math.max(0,u)/2);
  verts.push(x,y,z);const c=u<1.4?low.clone().lerp(pale,clamp((u+.5)/2,0,1)):u<5.5?mid.clone().lerp(pale,.35+.3*Math.sin(j*.8+i*1.4)):top.clone().lerp(pale,.12+.11*Math.sin(j*.2+i));
  c.multiplyScalar(.91+rand()*.17);colors.push(c.r,c.g,c.b);
  if(i<rows&&j<cols){const k=j*(rows+1)+i;indices.push(k,k+rows+1,k+1,k+1,k+rows+1,k+rows+2);}
 }}
 const terrain=new THREE.BufferGeometry();terrain.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));terrain.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));terrain.setIndex(indices);terrain.computeVertexNormals();
 const terrainMesh=new THREE.Mesh(terrain,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,flatShading:true,side:THREE.DoubleSide}));terrainMesh.receiveShadow=true;terrainMesh.castShadow=true;scene.add(terrainMesh);
 // Water is a physically displaced surface; foam follows the actual coastline.
 const uniforms={time:{value:0},sky:{value:new THREE.Color('#b5c9cb')}};
 const oceanMat=new THREE.ShaderMaterial({uniforms,vertexShader:`
  uniform float time; varying vec3 worldPos;
  void main(){vec3 p=position;vec4 w=modelMatrix*vec4(p,1.);float coast=1.7+1.25*sin(w.z*.105)+.7*cos(w.z*.25);float fade=clamp((coast-w.x)/8.,.2,1.);w.y+=fade*(.09*sin(w.x*1.2+w.z*.28+time*.8)+.045*sin(w.z*2.1-w.x*.6-time*1.1));worldPos=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}
 `,fragmentShader:`
  uniform float time;uniform vec3 sky;varying vec3 worldPos;
  void main(){float x=worldPos.x,z=worldPos.z;float coast=1.7+1.25*sin(z*.105)+.7*cos(z*.25);float depth=coast-x;
   vec3 nearColor=vec3(.09,.29,.245),deepColor=vec3(.009,.07,.11);vec3 color=mix(nearColor,deepColor,smoothstep(0.,30.,depth));
   float ripples=sin(x*2.1+z*.31-time*1.1)*.45+sin(x*.9-z*.76+time*.7)*.34+sin(z*2.9+x*.4-time*.8)*.21;
   color+=vec3(.018,.042,.035)*ripples;
   float line=sin(depth*2.6-z*.12+sin(z*.8)*.65+sin(z*2.2)*.10-time*1.6);float foam=smoothstep(.85,.98,line)*exp(-max(depth,0.)*.22);
   float wash=1.-smoothstep(.1,1.35,abs(depth+.15*sin(z*1.3-time)));
   float glint=pow(max(0.,sin(x*4.1-z*.3-time*.85)*sin(z*4.5+x*.3)),16.);
   color=mix(color,vec3(.72,.79,.70),clamp(foam*.65+wash*.52+glint*.065,0.,.94));
   float distanceToEye=length(cameraPosition-worldPos);color=mix(color,sky, smoothstep(55.,175.,distanceToEye));
   gl_FragColor=vec4(color,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`,side:THREE.DoubleSide});
 const oceanGeo=new THREE.PlaneGeometry(250,240,125,120);oceanGeo.rotateX(-Math.PI/2);const water=mesh(oceanGeo,oceanMat,[-61,0,-10]);water.castShadow=false;water.receiveShadow=false;
 // Faceted boulders and low coastal foliage are instanced rather than costly individual meshes.
 function scatter(g:THREE.BufferGeometry,m:THREE.Material,count:number,place:(index:number,obj:THREE.Object3D)=>void){
  const inst=new THREE.InstancedMesh(g,m,count),dummy=new THREE.Object3D();for(let i=0;i<count;i++){dummy.rotation.set(0,0,0);place(i,dummy);dummy.updateMatrix();inst.setMatrixAt(i,dummy.matrix);}inst.computeBoundingSphere();inst.castShadow=true;inst.receiveShadow=true;scene.add(inst);
 }
 scatter(gRock,sandstone,180,(_,o)=>{const z=-58+rand()*116;const x=coastX(z)+.1+rand()*3.8;const size=.25+rand()*.8;o.position.set(x,groundY(x,z)-.12,z);o.scale.set(size*(1+rand()),size*.55,size*(.7+rand()));o.rotation.set(rand(),rand()*TAU,rand()*.4);});
 scatter(gRock,deepLeaf,240,(_,o)=>{const z=-60+rand()*120;let x=coastX(z)+6+rand()*19;if(z>-12&&z<5&&x>3&&x<21)x+=18;const size=.18+rand()*.55;o.position.set(x,groundY(x,z)+size*.2,z);o.scale.set(size*1.5,size*.65,size);o.rotation.y=rand()*TAU;});
 // Sand path: ribbon geometry rising to the actual wedding terrace.
 const points:THREE.Vector3[]=[];for(let i=0;i<25;i++){const z=34-i*1.6,x=7.8+1.3*Math.sin(z*.15);points.push(new THREE.Vector3(x,groundY(x,z)+.045,z));}
 const ribbonVerts:number[]=[],ribbonIndices:number[]=[];for(let i=0;i<points.length;i++){const p=points[i];ribbonVerts.push(p.x-.72,p.y,p.z,p.x+.72,p.y,p.z);if(i<points.length-1){const k=i*2;ribbonIndices.push(k,k+1,k+2,k+1,k+3,k+2);}}
 const ribbon=new THREE.BufferGeometry();ribbon.setAttribute('position',new THREE.Float32BufferAttribute(ribbonVerts,3));ribbon.setIndex(ribbonIndices);ribbon.computeVertexNormals();const pathMesh=new THREE.Mesh(ribbon,new THREE.MeshStandardMaterial({color:'#daca9e',roughness:.95,side:THREE.DoubleSide}));pathMesh.receiveShadow=true;scene.add(pathMesh);
 // The Tide House ceremony: real sandstone architecture and individually modelled furniture.
 const base=3.15,cz=-5;
 box([9.3,base-.1,cz],[10.2,.46,10.6],sandstone);
 box([9.3,base+.15,cz],[10,.09,10.4],stone);
 for(let i=0;i<22;i++)box([9.3,base+.206,cz-5.07+i*.47],[9.7,.015,.021],sandstone);
 // Three stairs to path.
 for(let i=0;i<3;i++)box([9.3,base-.07*i,cz+5.22+i*.35],[3.4,.12,.63],stone);
 const arch=new THREE.Group();arch.position.set(5.6,base+.22,cz);scene.add(arch);
 for(const z of [-1.55,1.55]){box([0,.19,z],[.56,.38,.64],stone,arch);box([0,1.24,z],[.33,2.15,.33],white,arch);}
 const upper=mesh(new THREE.TorusGeometry(1.55,.18,10,42,Math.PI),white,[0,2.29,0],[1,1,1],arch);upper.rotation.y=Math.PI/2;
 // Individual ivory petals and sage leaves are instanced in an asymmetric floral spray.
 type ClusterItem={p:[number,number,number];s:[number,number,number];rot:number};
 const foliage:ClusterItem[]=[],petals:ClusterItem[]=[],blush:ClusterItem[]=[],centres:ClusterItem[]=[];
 for(let i=0;i<48;i++){
  const t=(i/47)*1.62,z=-1.55*Math.cos(t),y=2.29+1.55*Math.sin(t),fx=.11+.22*(rand()-.5),fy=y+(rand()-.5)*.64,fz=z+(rand()-.5)*.52;
  for(let j=0;j<3;j++){const a=rand()*TAU;foliage.push({p:[fx-.045,fy+Math.cos(a)*.14,fz+Math.sin(a)*.14],s:[.055,.09+rand()*.09,.14+rand()*.07],rot:a});}
  if(i%3!==1){const radius=.078+rand()*.042;
   for(let j=0;j<6;j++){const a=j*TAU/6;const item:ClusterItem={p:[fx+.07+rand()*.02,fy+Math.cos(a)*radius,fz+Math.sin(a)*radius],s:[.04,radius*.79,radius*.63],rot:a};(i%4===0?blush:petals).push(item);}
   centres.push({p:[fx+.12,fy,fz],s:[.034,.041,.041],rot:0});
  }
 }
 for(let i=0;i<25;i++){const z=-1.55+(rand()-.5)*.46,y=.62+rand()*1.67;foliage.push({p:[.08,y,z],s:[.068,.09,.15],rot:rand()*TAU});
 if(i%4===0){for(let j=0;j<5;j++){const a=j*TAU/5;petals.push({p:[.18,y+Math.cos(a)*.075,z+Math.sin(a)*.075],s:[.04,.067,.052],rot:a});}centres.push({p:[.22,y,z],s:[.034,.04,.04],rot:0});}}
 function cluster(items:ClusterItem[],m:THREE.Material){const inst=new THREE.InstancedMesh(gSphere,m,items.length),d=new THREE.Object3D();items.forEach((v,i)=>{d.position.set(...v.p);d.scale.set(...v.s);d.rotation.set(v.rot,0,0);d.updateMatrix();inst.setMatrixAt(i,d.matrix);});inst.computeBoundingSphere();inst.castShadow=true;inst.receiveShadow=true;arch.add(inst);}
 cluster(foliage,leaf);cluster(petals,white);cluster(blush,rose);cluster(centres,material('#e0b56d'));
 // Two blocks of chairs, centre aisle, and a tiny woven runner.
 box([9.05,base+.225,cz],[6.25,.033,1.0],linen);
 const chairG=new THREE.Group();scene.add(chairG);
 for(let r=0;r<3;r++)for(const side of [-1,1])for(let j=0;j<3;j++){
 const x=8.2+r*1.3,z=cz+side*(1.08+j*.87);
 box([x,base+.57,z],[.61,.09,.66],white,chairG);
 for(const dx of [-.25,.25])for(const dz of [-.25,.25])box([x+dx,base+.356,z+dz],[.055,.43,.055],timber,chairG);
 box([x+.30,base+.87,z],[.075,.63,.67],linen,chairG);
 }
 // Tide House pavilion, balustrade and two mature sea-breeze trees.
 box([18.7,base+.25,cz-1],[7,.5,12],sandstone);
 for(const x of [16,21.4])for(const z of [cz-5.8,cz+.8,cz+4.3])box([x,base+1.85,z],[.29,3.25,.29],white);
 box([18.75,base+3.6,cz-1],[7.65,.28,12.3],roof);
 for(let i=0;i<10;i++)box([18.75,base+3.79,cz-6.4+i*1.2],[7.6,.1,.24],timber);
 // Pergola shadow bars and glazing kept opaque and lightweight.
 box([21.5,base+1.7,cz-1],[.18,2.9,10.2],dark);
 for(let i=0;i<8;i++)box([21.38,base+1.7,cz-5.6+i*1.35],[.13,2.9,.08],metal);
 for(const z of [cz-5.0,cz+5.0]){for(let i=0;i<9;i++){const x=5.2+i*.96;box([x,base+.66,z],[.075,.92,.075],white);}box([9,base+1.13,z],[8.2,.09,.095],timber);}
 function tree(x:number,z:number){
 const y=groundY(x,z);const top=new THREE.Vector3(x+.35,y+3.4,z-.25);
 beam(new THREE.Vector3(x,y,z),top,.115,timber);
 for(let j=0;j<8;j++){const a=j*2.39,h=1.6+rand()*1.8,r=.55+rand()*1.0,tip=new THREE.Vector3(x+Math.cos(a)*r,y+h,z+Math.sin(a)*r);
 beam(new THREE.Vector3(x+.1,y+h*.57,z),tip,.052,timber);
 mesh(gSphere,j%2?leaf:deepLeaf,[tip.x,tip.y+.28,tip.z],[1.15,.65,.98]);}
 }
 tree(13.8,-12.8);tree(13.6,3.3);tree(27.5,-23);
 // Distant coastal hills form a layered, irregular horizon rather than a synthetic flat edge.
 for(let k=0;k<4;k++){
  const z=-68-k*12,x=18+k*8;
  const geo=new THREE.IcosahedronGeometry(1,2),pos=geo.attributes.position;
  for(let i=0;i<pos.count;i++){const xx=pos.getX(i),yy=pos.getY(i),zz=pos.getZ(i);pos.setXYZ(i,xx*(1+.14*Math.cos(zz*11)),yy*(1+.14*Math.sin(xx*8+zz*5)),zz);}
  geo.computeVertexNormals();const hill=mesh(geo,material(k%2?'#91a594':'#aab6a0'),[x,1.8,z],[24+k*4,6+k*2,12+k*4]);hill.castShadow=false;
 }
 // Dune plants and floral accents around the venue; asymmetric colour clusters.
 for(let i=0;i<29;i++){
 const t=i/28;const x=5.2+9.0*t,z=cz-5.6-.22*Math.sin(i*2);
 mesh(gSphere,i%7===0?rose:i%5===0?white:leaf,[x,base+.44+rand()*.21,z],[.21+rand()*.16,.24+rand()*.12,.23+rand()*.12]);
 }
 // Coastal grasses near stairs and coastline.
 const stalk=new THREE.ConeGeometry(.12,1,4);
 scatter(stalk,grass,210,(_,o)=>{const z=-33+rand()*66;let x=coastX(z)+4.9+rand()*1.8;if(z>cz-6&&z<cz+6)x+=8.9;const h=.24+rand()*.43;o.position.set(x,groundY(x,z)+h*.43,z);o.scale.set(.65,h,.6);o.rotation.z=(rand()-.5)*.5;o.rotation.y=rand()*TAU;});
 // Small distant sailboat: geometry rather than a flat illustration.
 const sailboat=new THREE.Group();sailboat.position.set(-22,0,-30);sailboat.rotation.y=-.4;scene.add(sailboat);
 const hull=mesh(gSphere,white,[0,.06,0],[.64,.22,1.75],sailboat);hull.rotation.y=.1;
 box([0,1.73,0],[.055,3.4,.055],timber,sailboat);
 const sailGeom=new THREE.BufferGeometry();sailGeom.setAttribute('position',new THREE.Float32BufferAttribute([0,.61,.18,0,3.25,0,0,.61,-1.45],3));sailGeom.computeVertexNormals();mesh(sailGeom,new THREE.MeshStandardMaterial({color:'#fff4db',side:THREE.DoubleSide}),[0,0,0],[1,1,1],sailboat);
 const target=new THREE.Vector3(),eye=new THREE.Vector3(),offset=new THREE.Vector3();
 // Keep all original 3D world geometry and lighting. Render a single near-camera
 // photographic keepsake only on the shoreline chapter, without fog or world occlusion.
 const keepsake=await makeKeepsake().catch(()=>null);
 const resize=()=>{const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=w/h<.85?60:48;camera.updateProjectionMatrix();};
 let disposed=false;
 function draw(progress:number,angle:number,time:number){if(disposed)return;const pos=blendPosition(progress,'eye'),focus=blendPosition(progress,'target');target.set(...focus);eye.set(...pos);offset.copy(eye).sub(target);offset.applyAxisAngle(new THREE.Vector3(0,1,0),angle);camera.position.copy(target).add(offset);camera.lookAt(target);uniforms.time.value=time;sailboat.position.y=.04+Math.sin(time*.8)*.065;sailboat.rotation.z=Math.sin(time*.6)*.025;renderer.render(scene,camera);if(keepsake){keepsake.draw(progress,angle,camera.aspect);if(keepsake.visible){renderer.autoClear=false;renderer.clearDepth();renderer.render(keepsake.scene,keepsake.camera);renderer.autoClear=true;}}}
 function dispose(){disposed=true;const geometries=new Set<THREE.BufferGeometry>(),materials=new Set<THREE.Material>();scene.traverse(o=>{if(o instanceof THREE.Mesh){geometries.add(o.geometry);const m=Array.isArray(o.material)?o.material:[o.material];m.forEach(v=>materials.add(v));}});geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());keepsake?.dispose();renderer.dispose();}
 resize();renderer.shadowMap.needsUpdate=true;return {draw,resize,dispose};
}
