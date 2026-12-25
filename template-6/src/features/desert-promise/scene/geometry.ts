import * as THREE from 'three';

const clamp=(value:number,min:number,max:number)=>Math.max(min,Math.min(max,value));
const gauss=(v:number,sigma:number)=>Math.exp(-v*v/(2*sigma*sigma));

export function desertHeight(x:number,z:number){
 const center=2.4*Math.sin(z*.045);
 const offset=x-center;
 const left=-24+5*Math.sin(z*.058),right=26+6*Math.sin(z*.071+1.4);
 // The untouched valley floor follows the same meander as the journey.
 const edge=1-Math.exp(-offset*offset/90);
 const ridge=(13+7*Math.sin(z*.047+.8))*gauss(offset-left,offset<left?13:5.9)
  +(13+6*Math.sin(z*.051+2.6))*gauss(offset-right,offset<right?6.4:15)
  +(10+5*Math.cos(z*.064))*gauss(offset+51,14)
  +(8+4*Math.sin(z*.065))*gauss(offset-55,15);
 const back=10*gauss(z+97,22)*(0.6+0.4*Math.sin(x*.06+1.2)**2);
 const raw=.13+.14*Math.sin(x*.17+z*.092)+edge*(ridge+1.05*Math.sin(x*.26+z*.068)**2)+back;
 // A deliberately cleared, level wedding site with a feathered edge into the dunes.
 const fx=clamp((10-Math.abs(x))/3.3,0,1),fz=clamp((15-Math.abs(z+20))/3.5,0,1);
 const blend=fx*fx*(3-2*fx)*fz*fz*(3-2*fz);
 return raw*(1-blend)+.22*blend;
}
export function trailCenter(z:number){return 2.4*Math.sin(z*.045)-.35;}

function rippleTexture(){
 const size=128,data=new Uint8Array(size*size*4);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const angle=(x/size)*Math.PI*2;
  const phase=(y/size)*Math.PI*18+Math.sin(angle*2)*.65+Math.sin(angle)*.18;
  const grain=Math.sin(x*13.173+y*27.19)*Math.sin(y*8.53);
  const v=clamp(128+Math.sin(phase)*18+grain*6,0,255),i=(y*size+x)*4;
  data[i]=v;data[i+1]=v;data[i+2]=v;data[i+3]=255;
 }
 const texture=new THREE.DataTexture(data,size,size,THREE.RGBAFormat);
 texture.wrapS=texture.wrapT=THREE.RepeatWrapping;
 texture.repeat.set(16,22); texture.magFilter=THREE.LinearFilter;
 texture.minFilter=THREE.LinearMipmapLinearFilter;texture.generateMipmaps=true;texture.needsUpdate=true;
 return texture;
}
export function makeTerrain(detail:number){
 const geometry=new THREE.PlaneGeometry(150,220,detail,detail+50);
 geometry.rotateX(-Math.PI/2);geometry.translate(0,0,-22);
 const positions=geometry.attributes.position;
 const colors=new Float32Array(positions.count*3);
 const light=new THREE.Color('#df985c'),dark=new THREE.Color('#a5462b'),valley=new THREE.Color('#d9a269'),c=new THREE.Color();
 for(let i=0;i<positions.count;i++){
  const x=positions.getX(i),z=positions.getZ(i),h=desertHeight(x,z);
  positions.setY(i,h);
  const shading=clamp(.44+.28*Math.sin(x*.13-z*.025)+.13*Math.sin(z*.16+x*.065),0,1);
  c.copy(light).lerp(dark,shading);
  c.lerp(valley,(1-Math.min(1,Math.abs(x-trailCenter(z))/12))*.55);
  colors.set([c.r,c.g,c.b],i*3);
 }
 geometry.setAttribute('color',new THREE.BufferAttribute(colors,3));
 geometry.computeVertexNormals();
 const map=rippleTexture();
 const material=new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:0,bumpMap:map,bumpScale:.15});
 const mesh=new THREE.Mesh(geometry,material);
 mesh.receiveShadow=true;
 return mesh;
}

export function addTrail(scene:THREE.Scene){
 const vertices:number[]=[],indices:number[]=[],colors:number[]=[];
 const sand=new THREE.Color('#c78955'),edge=new THREE.Color('#dca36e');
 const sections=145,lateral=6;
 for(let i=0;i<=sections;i++){
  const z=67-i*(87/sections),x=trailCenter(z);
  for(let k=0;k<=lateral;k++){
   const p=k/lateral,dx=(p-.5)*2.5;
   vertices.push(x+dx,desertHeight(x+dx,z)+.024,z);
   const c=sand.clone().lerp(edge,Math.pow(Math.abs(p-.5)*2,2));
   colors.push(c.r,c.g,c.b);
   if(i<sections&&k<lateral){const a=i*(lateral+1)+k;indices.push(a,a+lateral+1,a+1,a+1,a+lateral+1,a+lateral+2);}
  }
 }
 const geo=new THREE.BufferGeometry();
 geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
 geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));geo.setIndex(indices);geo.computeVertexNormals();
 const ribbon=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2}));
 ribbon.receiveShadow=true;scene.add(ribbon);
}
const wood=new THREE.Color('#4b3123');
function cylinderBetween(a:THREE.Vector3,b:THREE.Vector3,r1:number,r2:number,mat:THREE.Material){
 const delta=new THREE.Vector3().subVectors(b,a);
 const mesh=new THREE.Mesh(new THREE.CylinderGeometry(r2,r1,delta.length(),7),mat);
 mesh.position.copy(a).add(b).multiplyScalar(.5);mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());
 mesh.castShadow=true;mesh.receiveShadow=true;
 return mesh;
}
function deterministic(seed:number){
 let state=seed>>>0;
 return ()=>{state=(state*1664525+1013904223)>>>0;return state/4294967296};
}
export function addAcacia(scene:THREE.Scene,x:number,z:number,scale:number,seed:number){
 const rand=deterministic(seed),group=new THREE.Group();
 group.position.set(x,desertHeight(x,z),z);group.scale.setScalar(scale);
 const trunkMat=new THREE.MeshStandardMaterial({color:wood,roughness:.97});
 const v=(x:number,y:number,z:number)=>new THREE.Vector3(x,y,z);
 const base=v(0,0,0),joint=v(.17,1.35,-.13),fork=v(-.12,2.46,.08);
 group.add(cylinderBetween(base,joint,.20,.14,trunkMat),cylinderBetween(joint,fork,.14,.075,trunkMat));
 const leaves=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({color:'#7b7540',roughness:1,flatShading:true}),104);
 const dummy=new THREE.Object3D();
 let count=0;
 for(let branch=0;branch<8;branch++){
  const angle=branch*Math.PI/4+.24*rand();
  const reach=1.65+rand()*.85,tip=v(Math.cos(angle)*reach,3.15+rand()*.43,Math.sin(angle)*reach*.73);
  const elbow=v(tip.x*.48,2.82+rand()*.26,tip.z*.53);
  group.add(cylinderBetween(fork,elbow,.065,.038,trunkMat),cylinderBetween(elbow,tip,.038,.014,trunkMat));
  for(let twig=0;twig<3;twig++){
   const t=v(tip.x+(rand()-.5)*1.1,tip.y+.13+rand()*.15,tip.z+(rand()-.5)*.95);
   group.add(cylinderBetween(elbow,t,.024,.007,trunkMat));
  }
  for(let k=0;k<13;k++){
   dummy.position.set(tip.x+(rand()-.5)*1.65,tip.y+(rand()-.5)*.43,tip.z+(rand()-.5)*1.25);
   dummy.scale.set(.31+rand()*.48,.1+rand()*.17,.27+rand()*.42);
   dummy.rotation.set((rand()-.5)*.3,rand()*6.28,(rand()-.5)*.3);dummy.updateMatrix();
   leaves.setMatrixAt(count,dummy.matrix);
   leaves.setColorAt(count,new THREE.Color().setHSL(.135+rand()*.04,.25+rand()*.15,.26+rand()*.14));
   count++;
  }
 }
 leaves.castShadow=true;leaves.receiveShadow=true;group.add(leaves);scene.add(group);
}

export function addStonesAndGrass(scene:THREE.Scene){
 const rand=deterministic(15611),dummy=new THREE.Object3D();
 const stones=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),new THREE.MeshStandardMaterial({color:'#aa714e',roughness:1}),240);
 for(let i=0;i<240;i++){
  const z=-53+rand()*110;
  let x=trailCenter(z)+(rand()<.5?-1:1)*(2.1+Math.pow(rand(),1.7)*15);
  if(z>-31&&z<-8&&Math.abs(x)<7.1)x=(x<0?-1:1)*(7.3+rand()*4);
  const size=.04+Math.pow(rand(),3)*.75;
  dummy.position.set(x,desertHeight(x,z)+size*.12,z);dummy.scale.set(size*(.8+rand()),size*.45,size*(.6+rand()));
  dummy.rotation.set(rand()*2,rand()*6,rand()*2);dummy.updateMatrix();stones.setMatrixAt(i,dummy.matrix);
  stones.setColorAt(i,new THREE.Color().setHSL(.066+rand()*.045,.28+rand()*.10,.32+rand()*.25));
 }
 stones.receiveShadow=true;scene.add(stones);
 const tufts=new THREE.InstancedMesh(new THREE.ConeGeometry(.07,.9,3),new THREE.MeshStandardMaterial({color:'#ac935e',roughness:1}),480);
 let index=0;
 for(let i=0;i<80;i++){
  const z=-48+rand()*99;let x=trailCenter(z)+(rand()<.5?-1:1)*(2.9+rand()*14);
  if(z>-31&&z<-8&&Math.abs(x)<7.1)x=(x<0?-1:1)*(7.3+rand()*4);
  const h=desertHeight(x,z);
  for(let n=0;n<6;n++){
   const scale=.3+rand()*.6;dummy.position.set(x+(rand()-.5)*.19,h+scale*.30,z+(rand()-.5)*.19);dummy.scale.set(.24,scale,.24);
   dummy.rotation.set((rand()-.5)*.8,rand()*6,(rand()-.5)*.8);dummy.updateMatrix();tufts.setMatrixAt(index++,dummy.matrix);
  }
 }
 scene.add(tufts);
}

const material=(color:string,roughness=.8)=>new THREE.MeshStandardMaterial({color,roughness});
function makeBox(x:number,y:number,z:number,w:number,h:number,d:number,mat:THREE.Material,parent:THREE.Object3D){
 const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
 mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;
}
function addLantern(parent:THREE.Object3D,x:number,z:number,y:number,scale:number){
 const group=new THREE.Group();group.position.set(x,y,z);group.scale.setScalar(scale);
 const metal=new THREE.MeshStandardMaterial({color:'#422e22',metalness:.65,roughness:.63});
 const glass=new THREE.MeshStandardMaterial({color:'#ffab47',emissive:'#ff9b30',emissiveIntensity:2.8,roughness:.28});
 makeBox(0,.05,0,.31,.1,.31,metal,group);
 makeBox(0,.48,0,.35,.075,.35,metal,group);
 for(const dx of [-.135,.135])for(const dz of [-.135,.135])makeBox(dx,.26,dz,.026,.42,.026,metal,group);
 const glow=new THREE.Mesh(new THREE.CylinderGeometry(.068,.085,.30,7),glass);glow.position.y=.24;group.add(glow);
 const roof=new THREE.Mesh(new THREE.ConeGeometry(.24,.13,4),metal);roof.rotation.y=Math.PI/4;roof.position.y=.58;group.add(roof);
 parent.add(group);
}

export function addCeremony(scene:THREE.Scene){
 const group=new THREE.Group();
 // The clearing sits at the end of the same traversable valley.
 const base=desertHeight(0,-22)+.06;group.position.set(0,base,-22);scene.add(group);
 const timber=material('#765135'),cloth=new THREE.MeshStandardMaterial({color:'#f3d8ac',roughness:.95,side:THREE.DoubleSide}),runner=material('#d9b48a'),seat=material('#d3aa6b'),brass=new THREE.MeshStandardMaterial({color:'#795532',metalness:.65,roughness:.46});
 makeBox(0,.011,1.8,2.05,.022,17,runner,group).receiveShadow=true;
 // Timber posts, crossbeams and an original tensioned linen roof over the reception.
 for(const x of [-4.7,4.7])for(const z of [-3.4,3.4]){
  makeBox(x,1.72,z,.18,3.44,.18,timber,group);
  makeBox(x,.11,z,.38,.22,.38,timber,group);
 }
 for(const z of [-3.4,3.4])makeBox(0,3.35,z,9.7,.16,.18,timber,group);
 makeBox(0,4.58,0,.18,.15,7.3,timber,group);
 for(const side of [-1,1]){
  const verts:number[]=[],indices:number[]=[];const nx=28,nz=28;
  for(let i=0;i<=nx;i++)for(let j=0;j<=nz;j++){
   const u=i/nx,v=j/nz,z=(v-.5)*7.6;
   const x=side*(.015+u*5);
   const y=4.58-u*1.32-Math.sin(u*Math.PI)*.42*Math.sin(v*Math.PI)+.065*Math.cos(v*6.28);
   verts.push(x,y,z);
   if(i<nx&&j<nz){const a=i*(nz+1)+j;indices.push(a,a+1,a+nz+1,a+1,a+nz+2,a+nz+1);}
  }
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));geo.setIndex(indices);geo.computeVertexNormals();
  const mesh=new THREE.Mesh(geo,cloth);mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);
 }
 // Fabric curtains tied at side pillars, sculpted into gentle folds.
 for(const x of [-4.7,4.7]){
  const geo=new THREE.PlaneGeometry(1.6,3.2,18,12);
  const pos=geo.attributes.position;
  for(let i=0;i<pos.count;i++){
   const py=pos.getY(i),px=pos.getX(i),u=(py+1.6)/3.2;
   const cinch=.45+.55*Math.abs(u-.48)*2;
   pos.setX(i,px*cinch);pos.setZ(i,Math.sin(px*13)*.09*Math.sin(u*Math.PI));
  }
  geo.computeVertexNormals();const drape=new THREE.Mesh(geo,cloth);drape.position.set(x,1.7,3.4);drape.castShadow=true;drape.receiveShadow=true;group.add(drape);
  const tie=new THREE.Mesh(new THREE.TorusGeometry(.29,.025,8,24),brass);tie.rotation.x=Math.PI/2;tie.position.set(x,1.64,3.4);group.add(tie);
 }
 // Recessed tables beneath canopy; ceremony arch and seats in the clearing.
 const archPoints=[new THREE.Vector3(-1.75,0,3.65),new THREE.Vector3(-1.72,2.1,3.65),new THREE.Vector3(-1.15,3.05,3.65),new THREE.Vector3(0,3.32,3.65),new THREE.Vector3(1.15,3.05,3.65),new THREE.Vector3(1.72,2.1,3.65),new THREE.Vector3(1.75,0,3.65)];
 const archMesh=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(archPoints),40,.082,8,false),timber);archMesh.castShadow=true;group.add(archMesh);
 // Individual petal geometry, tiny centres and leaves form a real floral garland.
 const flowerCount=34,petalCount=flowerCount*6;
 const floral=new THREE.InstancedMesh(new THREE.SphereGeometry(1,9,6),new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.98}),petalCount);
 const centerMesh=new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,6),material('#8d6137'),flowerCount);
 const garlandLeaves=new THREE.InstancedMesh(new THREE.SphereGeometry(1,7,5),material('#827c45'),flowerCount*2);
 const rand=deterministic(81),dummy=new THREE.Object3D();
 for(let i=0;i<flowerCount;i++){
  const t=i/(flowerCount-1),angle=Math.PI*(.14+.71*t);
  const cx=Math.cos(angle)*1.67+(rand()-.5)*.15,cy=1.9+Math.sin(angle)*1.4+(rand()-.5)*.10,cz=3.76+(rand()-.5)*.15;
  const hue=i%4===0?'#e3b78c':i%4===1?'#e1bd96':'#f3e1c5';
  for(let petal=0;petal<6;petal++){
   const a=2*Math.PI*petal/6+rand()*.25;
   dummy.position.set(cx+Math.cos(a)*.071,cy+Math.sin(a)*.071,cz);
   dummy.scale.set(.105,.05,.041);dummy.rotation.set(.2*Math.sin(a),.15*Math.cos(a),a);dummy.updateMatrix();
   floral.setMatrixAt(i*6+petal,dummy.matrix);floral.setColorAt(i*6+petal,new THREE.Color(hue));
  }
  dummy.position.set(cx,cy,cz+.035);dummy.rotation.set(0,0,0);dummy.scale.set(.038,.038,.03);dummy.updateMatrix();centerMesh.setMatrixAt(i,dummy.matrix);
  for(let side=0;side<2;side++){const a=angle+(side===0?-1:1)*.9;dummy.position.set(cx+Math.cos(a)*.15,cy+Math.sin(a)*.12,cz-.055);dummy.scale.set(.16,.048,.029);dummy.rotation.z=a;dummy.updateMatrix();garlandLeaves.setMatrixAt(i*2+side,dummy.matrix);}
 }
 group.add(floral,centerMesh,garlandLeaves);
 // Warm hanging lanterns, suspended from real roof beams.
 const cord=material('#684a32'),amber=new THREE.MeshStandardMaterial({color:'#ffd9a4',emissive:'#ffb260',emissiveIntensity:2.1,roughness:.6});
 for(const x of [-2.6,-1.3,0,1.3,2.6]){
  const top=4.5-Math.abs(x)*.28,y=3.02+.15*Math.cos(x);
  makeBox(x,(top+y)/2,-.6,.016,top-y,.016,cord,group);
  const bulb=new THREE.Mesh(new THREE.SphereGeometry(.075,12,10),amber);bulb.position.set(x,y,-.6);group.add(bulb);
  const trim=new THREE.Mesh(new THREE.CylinderGeometry(.045,.057,.062,8),brass);trim.position.set(x,y+.071,-.6);group.add(trim);
 }
 const chairGeometry=new THREE.BoxGeometry(1,1,1),parts:{x:number,y:number,z:number,sx:number,sy:number,sz:number,seat:boolean}[]=[];
 for(const x of [-3.8,-2.55,2.55,3.8])for(const z of [5.65,7.05,8.45,9.85]){
  parts.push({x,y:.47,z,sx:.73,sy:.09,sz:.72,seat:true},{x,y:.91,z:z+.32,sx:.73,sy:.66,sz:.085,seat:true});
  for(const dx of [-.29,.29])for(const dz of [-.29,.29])parts.push({x:x+dx,y:.24,z:z+dz,sx:.065,sy:.48,sz:.065,seat:false});
 }
 for(const isSeat of [false,true]){
  const entries=parts.filter(p=>p.seat===isSeat),mesh=new THREE.InstancedMesh(chairGeometry,isSeat?seat:timber,entries.length);
  entries.forEach((part,i)=>{dummy.position.set(part.x,part.y,part.z);dummy.scale.set(part.sx,part.sy,part.sz);dummy.rotation.set(0,0,0);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix)});
  mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);
 }
 for(const x of [-2.4,2.4]){
  makeBox(x,.84,-1.6,2.7,.10,1.1,cloth,group);
  for(const dx of [-1.12,1.12])for(const dz of [-.41,.41])makeBox(x+dx,.42,-1.6+dz,.095,.84,.095,timber,group);
 }
 for(const x of [-1.33,1.33])for(const z of [4.25,7.2,10.2])addLantern(group,x,z,.045,.85);
 for(const x of [-4.2,4.2])addLantern(group,x,-2.8,.06,1.2);
 const lanternLight=new THREE.PointLight('#ffbb75',10,10,2);lanternLight.position.set(0,2.7,.2);group.add(lanternLight);
 for(const z of [16,7,-2,-10]){
  for(const side of [-1,1]){
   const x=trailCenter(z)+side*2.05;
   addLantern(scene,x,z,desertHeight(x,z)+.03,.64);
  }
 }
}
