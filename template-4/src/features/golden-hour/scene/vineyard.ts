import * as THREE from 'three';
import {clamp,journeyAt,lerp,sunPosition} from './journey';

type Instance={p:THREE.Vector3;s:THREE.Vector3;r:THREE.Euler;c?:THREE.Color};
const v=(x:number,y:number,z:number)=>new THREE.Vector3(x,y,z);
const palette={ground:0x847c4c,path:0xc3a47b,wood:0x59412f,stone:0xb99b78,linen:0xf7ddad,leaf:0x7c8a52,darkLeaf:0x465d39,rose:0xe4ad99};
function seeded(seed=44){return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;}}
export function terrainHeight(x:number,z:number){
 const weight=clamp((z+11)/8)*clamp((Math.abs(x)-2.1)/8);
 return weight*(.25*Math.sin(x*.26+z*.2)+.13*Math.cos(z*.55)+.16*Math.sin(x*.65));
}
export function createVineyard(canvas:HTMLCanvasElement){
 const random=seeded(),scene=new THREE.Scene();
 const camera=new THREE.PerspectiveCamera(47,1,.12,160);
 const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.4));renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;renderer.shadowMap.autoUpdate=false;
 const fog=new THREE.Fog(0xcda88a,35,127);scene.fog=fog;scene.background=new THREE.Color(0xe7bd91);
 const skyUniforms={horizon:{value:new THREE.Color(0xf1c39b)},zenith:{value:new THREE.Color(0xb98b82)},sunDir:{value:v(-.6,.6,-.7).normalize()},glow:{value:.65}};
 const sky=new THREE.Mesh(new THREE.SphereGeometry(115,24,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:skyUniforms,
 vertexShader:'varying vec3 direction; void main(){ direction=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
 fragmentShader:'varying vec3 direction;uniform vec3 horizon;uniform vec3 zenith;uniform vec3 sunDir;uniform float glow; void main(){ vec3 d=normalize(direction);float h=pow(clamp(d.y,0.,1.),.62);vec3 color=mix(horizon,zenith,h);float halo=pow(max(dot(d,sunDir),0.),24.)*glow; color+=vec3(.21,.105,.04)*halo;gl_FragColor=vec4(color,1.); #include <colorspace_fragment> }'.replace(' #include','\n#include').replace('fragment> }','fragment>\n}')}));
 sky.renderOrder=-100;scene.add(sky);
 const hemi=new THREE.HemisphereLight(0xffe9c6,0x737750,2);scene.add(hemi);
 const sunlight=new THREE.DirectionalLight(0xffd8a8,3.5);sunlight.position.set(-20,24,6);sunlight.castShadow=true;
 sunlight.shadow.mapSize.set(1024,1024);sunlight.shadow.camera.left=-28;sunlight.shadow.camera.right=28;sunlight.shadow.camera.top=28;sunlight.shadow.camera.bottom=-28;sunlight.shadow.camera.far=85;
 sunlight.shadow.normalBias=.045;sunlight.shadow.bias=-.0002;scene.add(sunlight,sunlight.target);
 sunlight.target.position.set(0,0,-7);
 const fill=new THREE.DirectionalLight(0xbcbfe8,.5);fill.position.set(16,8,15);scene.add(fill);
 const lightOrb=new THREE.Mesh(new THREE.SphereGeometry(1.35,24,16),new THREE.MeshBasicMaterial({color:0xffedbd}));scene.add(lightOrb);
 const skyColors=[new THREE.Color(0xe9be8b),new THREE.Color(0xd68261),new THREE.Color(0x292f45)];
 const fogColors=[new THREE.Color(0xc4af8b),new THREE.Color(0xb47763),new THREE.Color(0x363745)];
 const skyTemp=new THREE.Color(),fogTemp=new THREE.Color(),lightTemp=new THREE.Color();
 const material=(color:number,roughness=.88,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
 // Original procedural stone/soil grain is a small local GPU texture; no fetch.
 const texture=(base:number,repeatX:number,repeatY:number)=>{
  const c=document.createElement('canvas');c.width=c.height=128;
  const ctx=c.getContext('2d')!;ctx.fillStyle='rgb('+base+','+base+','+base+')';ctx.fillRect(0,0,128,128);
  const rand=seeded(base);
  for(let i=0;i<3600;i++){const tone=Math.round(base-20+rand()*40);ctx.fillStyle='rgb('+tone+','+tone+','+tone+')';ctx.fillRect(rand()*128,rand()*128,1+rand()*2,1+rand()*2)}
  const result=new THREE.CanvasTexture(c);result.wrapS=result.wrapT=THREE.RepeatWrapping;result.repeat.set(repeatX,repeatY);result.colorSpace=THREE.SRGBColorSpace;result.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());return result;
 };
 const soilTexture=texture(235,52,43),gravelTexture=texture(235,2,25);
 const groundMat=material(palette.ground),pathMat=material(palette.path),wood=material(palette.wood),stone=material(palette.stone),linen=material(palette.linen),metal=material(0xad8650,.45,.5);
 const leafMaterial=material(0xffffff),flowerMaterial=material(0xffffff),grapeMaterial=material(0xffffff);
 const candleMaterial=new THREE.MeshStandardMaterial({color:0xffd69a,emissive:0xffa849,emissiveIntensity:.15,roughness:.4});
 const terrain=new THREE.PlaneGeometry(190,175,105,90);terrain.rotateX(-Math.PI/2);terrain.translate(0,0,-29);
 const pos=terrain.getAttribute('position');
 const colors:number[]=[];
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),z=pos.getZ(i);
  const height=terrainHeight(x,z)-.06;pos.setY(i,height);
  const tone=new THREE.Color(palette.ground).lerp(new THREE.Color(0x8a905f),clamp(.35+.2*Math.sin(x*.18)+.13*Math.cos(z*.31)));
  tone.multiplyScalar(.88+.18*random());colors.push(tone.r,tone.g,tone.b);
 }
 terrain.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));terrain.computeVertexNormals();
 groundMat.color.set(0xffffff);groundMat.vertexColors=true;groundMat.map=soilTexture;pathMat.map=gravelTexture;
 const floor=new THREE.Mesh(terrain,groundMat);floor.receiveShadow=true;scene.add(floor);
 const boxes=new Map<THREE.Material,Instance[]>(), cylinders=new Map<THREE.Material,Instance[]>();
 const noShadowBoxes=new Map<THREE.Material,Instance[]>(),noShadowCylinders=new Map<THREE.Material,Instance[]>();
 const store=(map:Map<THREE.Material,Instance[]>,mat:THREE.Material,instance:Instance)=>{const list=map.get(mat)||[];list.push(instance);map.set(mat,list)};
 function box(w:number,h:number,d:number,x:number,y:number,z:number,mat:THREE.Material,cast=true){
  store(cast?boxes:noShadowBoxes,mat,{p:v(x,y,z),s:v(w,h,d),r:new THREE.Euler()});
 }
 function cylinder(radius:number,height:number,x:number,y:number,z:number,mat:THREE.Material,r2=radius,cast=true){
  const width=(radius+r2)*.5;
  store(cast?cylinders:noShadowCylinders,mat,{p:v(x,y,z),s:v(width,height,width),r:new THREE.Euler()});
 }
 const strip=(points:THREE.Vector3[],width:number)=>{
  const arr:number[]=[],indices:number[]=[],uv:number[]=[];
  for(let i=0;i<points.length;i++){const p=points[i];arr.push(p.x-width/2,p.y,p.z,p.x+width/2,p.y,p.z);uv.push(0,i/(points.length-1),1,i/(points.length-1));if(i>0){const j=(i-1)*2;indices.push(j,j+1,j+2,j+1,j+3,j+2)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(arr,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals();
  const m=new THREE.Mesh(g,pathMat);m.material.side=THREE.DoubleSide;m.receiveShadow=true;scene.add(m);
 }
 strip(Array.from({length:41},(_,i)=>v(.12*Math.sin(i*.23),.026,24-i*1.03)),3.75);
 // Broad, rounded ridges are terrain meshes, not planes with cut-out edges.
 for(let layer=0;layer<3;layer++){
  const geom=new THREE.PlaneGeometry(210,30,110,22);geom.rotateX(-Math.PI/2);
  const attr=geom.getAttribute('position'),tone:number[]=[];
  const base=new THREE.Color([0x95816f,0x8c8069,0x717e54][layer]);
  for(let i=0;i<attr.count;i++){
   const x=attr.getX(i),z=attr.getZ(i);
   const envelope=Math.pow(Math.max(0,Math.cos(z/15*Math.PI/2)),.72);
   const peaks=6.4+2.7*Math.sin(x*.11+layer*1.4)+2.8*Math.cos(x*.058+layer*2.3)+.7*Math.sin(x*.28+z*.26);
   const surface=envelope*(peaks+layer*.26)-.4;
   attr.setXYZ(i,x,surface,z-82+layer*11);
   const high=base.clone().lerp(new THREE.Color(0xd6af86),clamp(surface*.025+.035*Math.sin(x*.24+z*.6)));
   tone.push(high.r,high.g,high.b);
  }
  geom.setAttribute('color',new THREE.Float32BufferAttribute(tone,3));geom.computeVertexNormals();
  scene.add(new THREE.Mesh(geom,new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:1})));
 }
 // Instanced deciduous foliage: separate meshes for leaves, stems, trellis posts and fruit.
 const leaves:Instance[]=[],olives:Instance[]=[],grass:Instance[]=[],posts:Instance[]=[],trunks:Instance[]=[],flowers:Instance[]=[],grapes:Instance[]=[],bulbs:Instance[]=[];
 const inst=(target:Instance[],x:number,y:number,z:number,sx:number,sy:number,sz:number,rx=0,ry=0,rz=0,c?:THREE.Color)=>target.push({p:v(x,y,z),s:v(sx,sy,sz),r:new THREE.Euler(rx,ry,rz),c});
 const leafColors=[0x465d2c,0x739343,0x869849,0x3e5b36,0x9a9e4c].map(c=>new THREE.Color(c));
 for(let row=-6;row<=6;row++){
  if(row===0)continue;
  const x=row*3.1+(row>0?.2:-.2);
  for(let z=19;z>-12;z-=1.45){
   const y=terrainHeight(x,z),height=1.1+random()*.23;
   inst(trunks,x,y+.48,z,.055,.96,.055,0,0,(random()-.5)*.18);
   for(let k=0;k<22;k++){
    const dx=(random()-.5)*.95,dz=(random()-.5)*1.45,dy=(random()-.5)*.75;
    inst(leaves,x+dx,y+height+dy,z+dz,.25+random()*.22,.27+random()*.23,.25+random()*.1,(random()-.5)*2.4,random()*6,(random()-.5)*2.1,leafColors[(random()*leafColors.length)|0]);
   }
   if(random()>.38)for(let k=0;k<4;k++)inst(grapes,x+(random()-.5)*.3,y+height-.32-k*.06,z+(random()-.5)*.24,.09,.09,.09,0,0,0,new THREE.Color(0x63526a));
  }
  for(let z=20;z>-13;z-=4.6)inst(posts,x,terrainHeight(x,z)+.88,z,.12,1.75,.12,0,0,-.025);
  const wireCurve=new THREE.CatmullRomCurve3(Array.from({length:11},(_,i)=>v(x,terrainHeight(x,20-i*3.1)+1.17,20-i*3.1)));
  scene.add(new THREE.Mesh(new THREE.TubeGeometry(wireCurve,22,.014,4,false),material(0x8c7853,.6,.2)));
 }
 // Grass clumps make the vine rows an actual lawn rather than a uniform plane.
 for(let i=0;i<2400;i++){
  const x=(random()-.5)*57,z=-9+random()*30;if(Math.abs(x)<2.2)continue;
  const size=.06+random()*.13;
  inst(grass,x,terrainHeight(x,z),z,size,size,size,0,random()*6.28,0,new THREE.Color(0x7e8a4b).multiplyScalar(.82+random()*.24));
 }
 // A ceremony terrace is a real volume at the end of the walk.
 box(16,.34,7,0,.15,-15.2,stone);
 for(let i=0;i<3;i++)box(7,.12+i*.1,1.1,0,.06+i*.05,-10.65-i*.72,stone);
 const archZ=-16.5;
 const archCurve=new THREE.CatmullRomCurve3([v(-2.25,.34,archZ),v(-2.25,2.6,archZ),v(-1.72,3.68,archZ),v(0,4.36,archZ),v(1.72,3.68,archZ),v(2.25,2.6,archZ),v(2.25,.34,archZ)]);
 const arch=new THREE.Mesh(new THREE.TubeGeometry(archCurve,42,.095,10,false),wood);arch.castShadow=true;scene.add(arch);
 for(let i=0;i<35;i++){const t=.23+i*.016,p=archCurve.getPoint(t);
  for(let k=0;k<5;k++)inst(leaves,p.x+(random()-.5)*.42,p.y+(random()-.5)*.38,p.z+(random()-.5)*.25,.25,.12,.18,random()*1.8,random()*3,random(),leafColors[(random()*leafColors.length)|0]);
  if(i%3===0)for(let k=0;k<5;k++)inst(flowers,p.x+(random()-.5)*.35,p.y+(random()-.5)*.35,p.z+.12+(random()-.5)*.2,.11,.11,.105,0,random()*3,0,new THREE.Color(i%2?0xf4cdad:0xd89380));
 }
 // Silk aisle runner and guest chairs; no flat stickers.
 box(2.2,.025,5.7,0,.345,-13.7,linen,false);
 for(const side of [-1,1])for(let row=0;row<3;row++)for(let col=0;col<4;col++){
  const x=side*(1.68+col*.77),z=-12.3-row*1.08;
  box(.49,.09,.43,x,.91,z,wood);box(.49,.51,.065,x,1.16,z+.19,wood);
  for(const dx of [-.18,.18])for(const dz of [-.15,.15])inst(posts,x+dx,.62,z+dz,.045,.56,.045);
 }
 // Olive groves define the estate border and frame the arch.
 for(const [x,z,scale] of [[-9,-13,1],[8.8,-16,.9],[-10,-24,1.2],[8.5,-29,.86],[-6.5,-30,1],[-18,-5,1.1],[20,4,1.1]]){
  const h=3.2*scale;
  inst(trunks,x,h*.45,z,.27*scale,h*.9,.3*scale,0,0,.11);
  for(let b=0;b<6;b++){
   const a=b*Math.PI/3,dx=Math.cos(a)*1.28*scale,dz=Math.sin(a)*1.28*scale;
   const curve=new THREE.CatmullRomCurve3([v(x,1.5*scale,z),v(x+dx*.55,2.45*scale,z+dz*.55),v(x+dx,3.1*scale,z+dz)]);
   const branch=new THREE.Mesh(new THREE.TubeGeometry(curve,9,.085*scale,5,false),wood);scene.add(branch);
  }
  for(let i=0;i<85;i++){
   const a=random()*Math.PI*2,r=Math.sqrt(random())*2*scale;
   inst(olives,x+Math.cos(a)*r,h+(random()-.4)*1.55*scale,z+Math.sin(a)*r,.46*scale,.32*scale,.36*scale,random(),a,random(),new THREE.Color(0x859474).multiplyScalar(.78+random()*.32));
  }
 }
 // The reception garden: cypress borders, long linen tables, lights and chairs.
 const receptionZ=-26.4;
 box(19,.2,12,0,.08,receptionZ,material(0xaa936f));
 for(const x of [-5.3,1.5]){
  box(3.1,.16,7,x,.92,receptionZ,linen);box(3.17,.5,7.07,x,.65,receptionZ,linen);
  for(const s of [-1,1])for(let i=0;i<7;i++){
   const z=receptionZ-2.85+i*.95;
   box(.55,.1,.55,x+s*1.97,.63,z,wood);
   box(.09,.49,.55,x+s*2.19,.9,z,wood);
   for(const dz of [-.2,.2])for(const dx of [-.18,.18])inst(posts,x+s*1.97+dx,.34,z+dz,.055,.6,.055);
   cylinder(.23,.035,x+s*1.04,1.03,z,linen,.23,false);
  }
  for(let i=0;i<5;i++){
   const z=receptionZ-2.6+i*1.3;
   cylinder(.06,.37,x,1.2,z,metal,.075);
   inst(bulbs,x,1.42,z,.065,.1,.065);
   for(let k=0;k<6;k++)inst(flowers,x+(random()-.5)*.35,1.1+random()*.12,z+(random()-.5)*.28,.11,.1,.085,0,random()*3,0,new THREE.Color(0xd8a17d));
  }
 }
 for(const x of [-8.2,7.6])for(const z of [-21,-31.8])cylinder(.1,5,x,2.5,z,wood,.1);
 const stringMaterial=material(0x504333,.7);
 for(let row=0;row<4;row++){
  const z=-21.6-row*3.14;
  const cable=new THREE.CatmullRomCurve3([v(-8.2,4.75,z),v(-4.2,3.9,z),v(0,3.61,z),v(4,3.9,z),v(7.6,4.75,z)]);
  scene.add(new THREE.Mesh(new THREE.TubeGeometry(cable,22,.022,6,false),stringMaterial));
  for(let i=1;i<17;i++){const p=cable.getPoint(i/17);inst(bulbs,p.x,p.y-.09,p.z,.085,.112,.085);}
 }
 for(let i=0;i<12;i++){
  const x=-8.5+i*1.55,z=-32.9;
  inst(trunks,x,.9,z,.08,1.8,.075);
  for(let j=0;j<8;j++)inst(olives,x+(random()-.5)*.6,1.35+j*.31,z+(random()-.5)*.47,.48-j*.04,.66,.46-j*.04,0,random()*3,0,new THREE.Color(0x546545));
 }
 function batch(items:Instance[],geometry:THREE.BufferGeometry,mat:THREE.Material,cast=false){
  const mesh=new THREE.InstancedMesh(geometry,mat,items.length);const obj=new THREE.Object3D();
  for(let i=0;i<items.length;i++){const s=items[i];obj.position.copy(s.p);obj.scale.copy(s.s);obj.rotation.copy(s.r);obj.updateMatrix();mesh.setMatrixAt(i,obj.matrix);if(s.c)mesh.setColorAt(i,s.c)}
  mesh.instanceMatrix.needsUpdate=true;mesh.castShadow=cast;mesh.receiveShadow=true;mesh.computeBoundingSphere();scene.add(mesh);
 }
 // Leaf blades have a central vein, scalloped edges and a gently cambered surface.
 const blade=new THREE.BufferGeometry();
 blade.setAttribute('position',new THREE.Float32BufferAttribute([0,-.65,0,-.35,-.25,-.06,-.53,.18,0,-.29,.5,-.1,0,.83,0,.31,.48,-.1,.55,.17,0,.38,-.24,-.06,0,.08,.17],3));
 blade.setIndex([8,0,1,8,1,2,8,2,3,8,3,4,8,4,5,8,5,6,8,6,7,8,7,0]);blade.computeVertexNormals();leafMaterial.side=THREE.DoubleSide;
 const grassShape=new THREE.BufferGeometry();grassShape.setAttribute('position',new THREE.Float32BufferAttribute([-.12,0,0,.07,0,0,-.22,.86,0,-.03,0,.01,.1,0,.01,.22,1,.12,0,0,-.1,0,0,.1,.09,.73,.37],3));grassShape.computeVertexNormals();
 batch(grass,grassShape,leafMaterial);batch(leaves,blade,leafMaterial);batch(olives,new THREE.SphereGeometry(1,9,7),leafMaterial);
 for(const [mat,list] of boxes)batch(list,new THREE.BoxGeometry(1,1,1),mat,true);
 for(const [mat,list] of noShadowBoxes)batch(list,new THREE.BoxGeometry(1,1,1),mat);
 for(const [mat,list] of cylinders)batch(list,new THREE.CylinderGeometry(1,1,1,10),mat,true);
 for(const [mat,list] of noShadowCylinders)batch(list,new THREE.CylinderGeometry(1,1,1,10),mat);batch(posts,new THREE.BoxGeometry(1,1,1),wood,true);batch(trunks,new THREE.CylinderGeometry(.5,.6,1,7),wood,true);
 batch(flowers,new THREE.SphereGeometry(1,7,5),flowerMaterial);batch(grapes,new THREE.SphereGeometry(1,7,5),grapeMaterial);batch(bulbs,new THREE.SphereGeometry(1,8,6),candleMaterial);
 // The star field belongs to the sky and appears only after sunset.
 const starPositions:number[]=[];for(let i=0;i<360;i++){
  const az=random()*Math.PI*2,alt=.13+random()*1.4,r=97;
  starPositions.push(Math.cos(az)*Math.cos(alt)*r,Math.sin(alt)*r,Math.sin(az)*Math.cos(alt)*r);
 }
 const starGeometry=new THREE.BufferGeometry();starGeometry.setAttribute('position',new THREE.Float32BufferAttribute(starPositions,3));
 const starMaterial=new THREE.PointsMaterial({color:0xffecce,size:.17,transparent:true,opacity:0,sizeAttenuation:true,depthWrite:false});
 const stars=new THREE.Points(starGeometry,starMaterial);stars.renderOrder=-90;scene.add(stars);
 const lamps=[new THREE.PointLight(0xffc07c,0,15,2),new THREE.PointLight(0xffd1a1,0,15,2)];lamps[0].position.set(-5,3.1,-26);lamps[1].position.set(3,3.1,-26);scene.add(...lamps);
 let lastWidth=0,lastHeight=0,lastShadow=-1;
 function resize(width:number,height:number){
  if(width===lastWidth&&height===lastHeight)return;lastWidth=width;lastHeight=height;
  camera.aspect=width/Math.max(1,height);camera.fov=width<600?58:47;camera.updateProjectionMatrix();renderer.setSize(width,height,false);
 }
 function frame(progress:number,phase:number,pointer:{x:number;y:number}){
  const view=journeyAt(progress);camera.position.set(...view.position);camera.position.x+=pointer.x*.85;camera.position.y+=pointer.y*.32;
  sky.position.copy(camera.position);stars.position.copy(camera.position);stars.visible=phase>.63;starMaterial.opacity=clamp((phase-.63)/.37);camera.lookAt(view.target[0]+pointer.x*.44,view.target[1]+pointer.y*.2,view.target[2]);
  const dawn=phase<=.55;const t=dawn?phase/.55:(phase-.55)/.45;
  skyTemp.copy(skyColors[dawn?0:1]).lerp(skyColors[dawn?1:2],clamp(t));fogTemp.copy(fogColors[dawn?0:1]).lerp(fogColors[dawn?1:2],clamp(t));scene.background=skyTemp;fog.color.copy(fogTemp);
  lightOrb.position.set(...sunPosition(phase));sunlight.position.copy(lightOrb.position).add(v(7,8,28));
  skyUniforms.horizon.value.copy(skyTemp).lerp(new THREE.Color(0xffbc91),.18*(1-phase));skyUniforms.zenith.value.copy(skyTemp).lerp(new THREE.Color(0x7f98a5),.43*(1-phase)).multiplyScalar(.72+phase*.2);skyUniforms.sunDir.value.copy(lightOrb.position).sub(camera.position).normalize();skyUniforms.glow.value=.7*(1-phase);
  if(Math.abs(phase-lastShadow)>.025){renderer.shadowMap.needsUpdate=true;lastShadow=phase}
  sunlight.intensity=lerp(3.45,.08,Math.pow(phase,1.2));lightTemp.set(0xffe2b5).lerp(new THREE.Color(0xf48d58),phase);sunlight.color.copy(lightTemp);hemi.intensity=lerp(1.55,.4,phase);fill.intensity=lerp(.5,1.5,phase);
  candleMaterial.emissiveIntensity=.2+phase*phase*3.6;lamps.forEach(lamp=>lamp.intensity=75*Math.pow(phase,4));renderer.render(scene,camera);
 }
 function dispose(){
  scene.traverse(object=>{if(object instanceof THREE.Mesh){object.geometry.dispose();const list=Array.isArray(object.material)?object.material:[object.material];list.forEach(mat=>mat.dispose())}});
  sunlight.shadow.map?.dispose();starGeometry.dispose();starMaterial.dispose();soilTexture.dispose();gravelTexture.dispose();renderer.dispose();
 }
 return {resize,frame,dispose};
}
