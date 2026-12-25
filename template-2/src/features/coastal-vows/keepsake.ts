import * as THREE from 'three';
import {keepsakePose} from './journey';

export type Keepsake={scene:THREE.Scene;camera:THREE.PerspectiveCamera;visible:boolean;draw:(progress:number,angle:number,aspect:number)=>void;dispose:()=>void};
/**
 * A small real ring photograph inside a dimensional, gilt-edged keepsake.
 * This foreground camera is independent of the original coastal backdrop,
 * so the sea and ceremony remain visible either side of the physical object.
 */
export async function makeKeepsake():Promise<Keepsake>{
 const scene=new THREE.Scene();const camera=new THREE.PerspectiveCamera(45,1,.1,20);camera.position.z=4.3;camera.lookAt(0,0,0);
 scene.add(new THREE.HemisphereLight('#fff5e2','#826144',1.65));
 const key=new THREE.DirectionalLight('#fff3d4',3.15);key.position.set(-3,4,5);scene.add(key);
 const rim=new THREE.DirectionalLight('#d8f2ff',1.4);rim.position.set(4,-1,3);scene.add(rim);
 const texture=await new THREE.TextureLoader().loadAsync('/templates/coastal-vows/shore.webp');
 texture.colorSpace=THREE.SRGBColorSpace;texture.repeat.set(.39,.585);texture.offset.set(.295,.1475);texture.needsUpdate=true;
 const group=new THREE.Group();scene.add(group);
 const brass=new THREE.MeshStandardMaterial({color:'#b3915b',roughness:.31,metalness:.66});
 const edge=new THREE.MeshStandardMaterial({color:'#e6cb89',roughness:.25,metalness:.51});
 const paper=new THREE.MeshStandardMaterial({color:'#f5e8cd',roughness:.86,metalness:0});
 const photo=new THREE.MeshBasicMaterial({map:texture,toneMapped:false,side:THREE.DoubleSide});
 function add(g:THREE.BufferGeometry,m:THREE.Material,p:[number,number,number],rotateX=0){
  const o=new THREE.Mesh(g,m);o.position.set(...p);o.rotation.x=rotateX;group.add(o);return o;
 }
 add(new THREE.CylinderGeometry(.98,1,.12,80),brass,[0,0,0],Math.PI/2);
 add(new THREE.CircleGeometry(.95,96),paper,[0,0,.068]);
 add(new THREE.CircleGeometry(.865,96),photo,[0,0,.074]);
 add(new THREE.TorusGeometry(.966,.029,10,96),edge,[0,0,.081]);
 add(new THREE.TorusGeometry(.872,.012,8,96),brass,[0,0,.081]);
 // The tiny bail is visible as the keepsake rises, reading as an object
 // rather than a floating flat image or an interface badge.
 add(new THREE.TorusGeometry(.117,.031,10,40),brass,[0,1.025,.005]);
 add(new THREE.TorusGeometry(.085,.012,8,36),edge,[0,1.025,.044]);
 let visible=false;
 const result:Keepsake={scene,camera,get visible(){return visible;},draw(progress,angle,aspect){
  const pose=keepsakePose(progress,angle,aspect);visible=pose.shown>.01;group.visible=visible;
  camera.aspect=aspect;camera.updateProjectionMatrix();group.position.set(...pose.position);group.rotation.set(...pose.rotation);group.scale.setScalar(pose.scale);
 },dispose(){texture.dispose();scene.traverse(o=>{if(o instanceof THREE.Mesh)o.geometry.dispose()});[brass,edge,paper,photo].forEach(m=>m.dispose());}};
 return result;
}
