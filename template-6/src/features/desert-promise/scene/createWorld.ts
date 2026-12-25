import * as THREE from 'three';
import {addAcacia,addCeremony,addStonesAndGrass,addTrail,makeTerrain} from './geometry';

export function createWorld(canvas:HTMLCanvasElement){
 const context=canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});
 if(!context)throw new Error('WebGL 2 unavailable');
 const renderer=new THREE.WebGLRenderer({canvas,context,antialias:true,alpha:false,powerPreference:'high-performance'});
 const compact=window.innerWidth<640;
 const scene=new THREE.Scene();scene.background=new THREE.Color('#e8c6a0');scene.fog=new THREE.Fog('#e5b78c',36,175);
 const camera=new THREE.PerspectiveCamera(48,1,.1,225);
 renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.06;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
 const sun=new THREE.DirectionalLight('#ffce94',3.5);sun.position.set(48,27,-65);
 sun.castShadow=true;sun.shadow.mapSize.set(compact?512:1024,compact?512:1024);sun.shadow.camera.left=-42;sun.shadow.camera.right=42;sun.shadow.camera.top=42;sun.shadow.camera.bottom=-42;sun.shadow.camera.near=1;sun.shadow.camera.far=130;sun.shadow.bias=-.00016;sun.shadow.normalBias=.09;
 sun.target.position.set(0,0,-18);
 scene.add(sun,sun.target,new THREE.HemisphereLight('#ffe5c3','#79533d',1.1));
 const fill=new THREE.DirectionalLight('#f8ddbf',.86);fill.position.set(-28,24,45);scene.add(fill);
 const disk=new THREE.Mesh(new THREE.SphereGeometry(9,32,16),new THREE.MeshBasicMaterial({color:'#fff1c9',fog:false,toneMapped:false}));disk.position.set(48,29,-128);scene.add(disk);
 scene.add(makeTerrain(compact?115:175));addTrail(scene);addStonesAndGrass(scene);
 addAcacia(scene,-8,-25,1.65,83);addAcacia(scene,8,-19,1.28,25);addAcacia(scene,9,-44,1.1,5);addAcacia(scene,-15,-47,.95,81);addAcacia(scene,9,15,.8,55);
 addCeremony(scene);
 const route=new THREE.CatmullRomCurve3([
  new THREE.Vector3(-13,29,72),new THREE.Vector3(-5,14,40),
  new THREE.Vector3(1.4,5.8,15),new THREE.Vector3(3.3,3.5,-1.6),
  new THREE.Vector3(0,3.05,-10.1)
 ]);
 const sights=new THREE.CatmullRomCurve3([
  new THREE.Vector3(3,4.7,-31),new THREE.Vector3(1,2.5,-23),
  new THREE.Vector3(0,2.0,-22),new THREE.Vector3(-.7,2,-22),
  new THREE.Vector3(0,2.8,-23)
 ]);
 let disposed=false;
 function resize(width:number,height:number){
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,width<600?1.2:1.65));
  renderer.setSize(Math.max(1,width),Math.max(1,height),false);
  camera.aspect=width/Math.max(1,height);camera.fov=width<600?61:48;camera.updateProjectionMatrix();
 }
 const position=new THREE.Vector3(),target=new THREE.Vector3();
 function render(progress:number){
  if(disposed)return;
  route.getPoint(progress,position);sights.getPoint(progress,target);
  camera.position.copy(position);camera.lookAt(target);renderer.render(scene,camera);
  renderer.shadowMap.autoUpdate=false;
 }
 function dispose(){
  if(disposed)return;disposed=true;
  const geometries=new Set<THREE.BufferGeometry>(),materials=new Set<THREE.Material>(),textures=new Set<THREE.Texture>();
  scene.traverse(object=>{
   if(object instanceof THREE.Mesh){geometries.add(object.geometry);for(const mat of Array.isArray(object.material)?object.material:[object.material])materials.add(mat);}
  });
  for(const mat of materials)for(const value of Object.values(mat))if(value instanceof THREE.Texture)textures.add(value);
  for(const geo of geometries)geo.dispose();for(const mat of materials)mat.dispose();for(const texture of textures)texture.dispose();
  sun.shadow.map?.dispose();renderer.dispose();
 }
 return {render,resize,dispose};
}
