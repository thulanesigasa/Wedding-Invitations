import * as THREE from 'three';
import {depthAt,photoRoute,shotTime,type Shot} from './photoRoute';

const ART='/templates/desert-promise/';
const files=['dunes.webp','photo-ripple.webp','photo-rings.webp','photo-ceremony.webp'] as const;
const aspects=[1600/900,1400/900,1120/700,1600/1000] as const;
const focus=[{x:.50,y:.66},{x:.53,y:.59},{x:.52,y:.55},{x:.50,y:.55}] as const;
const cameraDistance=6;
const vertexShader=`
 varying vec2 vUv;
 void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}
`;
const fragmentShader=`
 uniform sampler2D oldFrame;
 uniform sampler2D newFrame;
 uniform float transition;
 uniform float mode;
 uniform vec2 aspect;
 varying vec2 vUv;
 void main(){
  vec4 before=texture2D(oldFrame,vUv);
  vec4 after=texture2D(newFrame,vUv);
  float edge;
  if(mode<0.5){
    // The sand crest flows past the lens, exposing the closer aerial texture.
    edge=vUv.y+0.12*sin(vUv.x*3.14159265)-0.06*vUv.x;
  }else if(mode<1.5){
    // The curve of the dune continues into the rock beneath the real rings.
    edge=0.74*vUv.x+0.26*vUv.y+0.055*sin(vUv.y*3.14159265);
  }else{
    // A circular lens reveal picks up the form of the rings before the aisle.
    vec2 delta=(vUv-vec2(.52,.50))*vec2(aspect.x,1.0);
    edge=length(delta)/max(.72,aspect.x*.65);
  }
  float wave=mix(-0.12,1.24,transition);
  float reveal=smoothstep(edge-.045,edge+.045,wave);
  if(transition<=.001)reveal=0.0;
  if(transition>=.999)reveal=1.0;
  gl_FragColor=mix(before,after,reveal);
  #include <colorspace_fragment>
 }
`;

function makeShot(index:Shot,texture:THREE.Texture){
 const scene=new THREE.Scene();
 scene.background=new THREE.Color('#875337');
 const camera=new THREE.PerspectiveCamera(46,1,.05,40);
 const geometry=new THREE.PlaneGeometry(1,1,80,50);
 const material=new THREE.MeshBasicMaterial({map:texture,toneMapped:false,side:THREE.DoubleSide});
 const mesh=new THREE.Mesh(geometry,material);scene.add(mesh);
 function resize(width:number,height:number){
  camera.aspect=width/Math.max(1,height);camera.updateProjectionMatrix();
  const viewHeight=2*Math.tan(THREE.MathUtils.degToRad(camera.fov/2))*cameraDistance;
  const viewWidth=viewHeight*camera.aspect;
  const compact=camera.aspect<1;
  const imageHeight=Math.max(viewHeight,viewWidth/aspects[index])*(compact?1.16:index===0?1.27:index===2?1.19:index===3?1.11:1.22);
  const imageWidth=imageHeight*aspects[index];
  const anchor=focus[index];
  const ox=THREE.MathUtils.clamp((.5-anchor.x)*imageWidth,-(imageWidth-viewWidth)/2,(imageWidth-viewWidth)/2);
  const oy=THREE.MathUtils.clamp(((compact?.50:anchor.y)-.5)*imageHeight,-(imageHeight-viewHeight)/2,(imageHeight-viewHeight)/2);
  const uv=geometry.attributes.uv,position=geometry.attributes.position;
  for(let i=0;i<position.count;i++){
   const u=uv.getX(i),v=uv.getY(i),depth=depthAt(index,u,v);
   // Project the original photo exactly at the neutral camera, then physically
   // move the lens around the resulting relief for differential parallax.
   const projection=(cameraDistance-depth)/cameraDistance;
   position.setXYZ(i,((u-.5)*imageWidth+ox)*projection,((v-.5)*imageHeight+oy)*projection,depth);
  }
  position.needsUpdate=true;
  geometry.computeBoundingSphere();
 }
 function aim(time:number){
  const t=THREE.MathUtils.smoothstep(time,0,1);
  const compact=camera.aspect<1;
  const swing=(index===1?-.18:index===2?.16:.24)*(compact?.58:1);
  const x=swing*(t*2-1),y=compact?0:-.15-.06*t;
  const z=cameraDistance-(index===2?.40:index===3?.18:.50)*t;
  camera.position.set(x,y,z);
  // The ring photograph remains centred throughout the macro push-in.
  camera.lookAt(x*.48,compact?0:index===0?-.36-.05*t:index===2?-.18:index===3?-.13:-.22,0);
 }
 function dispose(){geometry.dispose();material.dispose();texture.dispose()}
 return {scene,camera,resize,aim,dispose};
}
export async function createWorld(canvas:HTMLCanvasElement){
 const context=canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});
 if(!context)throw new Error('WebGL 2 unavailable');
 const renderer=new THREE.WebGLRenderer({canvas,context,antialias:true,alpha:false,powerPreference:'high-performance'});
 renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.NoToneMapping;
 const loader=new THREE.TextureLoader();
 let textures:THREE.Texture[]=[];
 try{
  textures=await Promise.all(files.map(async file=>{
   const texture=await loader.loadAsync(ART+file);
   texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
   return texture;
  }));
 }catch(error){for(const texture of textures)texture.dispose();renderer.dispose();throw error;}
 const shots=textures.map((texture,i)=>makeShot(i as Shot,texture));
 const targetA=new THREE.WebGLRenderTarget(1,1,{depthBuffer:true}),targetB=new THREE.WebGLRenderTarget(1,1,{depthBuffer:true});
 const mixScene=new THREE.Scene(),mixCamera=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
 const mixGeometry=new THREE.PlaneGeometry(2,2);
 const mixMaterial=new THREE.ShaderMaterial({
  vertexShader,fragmentShader,depthTest:false,depthWrite:false,toneMapped:false,
  uniforms:{oldFrame:{value:targetA.texture},newFrame:{value:targetB.texture},transition:{value:0},mode:{value:0},aspect:{value:new THREE.Vector2(1,1)}}
 });
 mixScene.add(new THREE.Mesh(mixGeometry,mixMaterial));
 let disposed=false;
 const viewport=new THREE.Vector2();
 function resize(width:number,height:number){
  if(disposed)return;
  const w=Math.max(1,width),h=Math.max(1,height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,w<640?1.2:1.5));renderer.setSize(w,h,false);renderer.getDrawingBufferSize(viewport);
  targetA.setSize(viewport.x,viewport.y);targetB.setSize(viewport.x,viewport.y);
  const aspect=w/h;mixMaterial.uniforms.aspect.value.set(aspect,1);
  for(const shot of shots)shot.resize(w,h);
 }
 function draw(index:Shot,p:number,target:THREE.WebGLRenderTarget|null){
  const shot=shots[index];shot.aim(shotTime(index,p));renderer.setRenderTarget(target);renderer.render(shot.scene,shot.camera);
 }
 function render(progress:number){
  if(disposed)return;
  const plan=photoRoute(progress);
  canvas.dataset.shot=String(plan.mix>=.5?plan.to:plan.from);
  canvas.dataset.transition=plan.mix.toFixed(4);
  if(plan.from===plan.to||plan.mix<=.001){draw(plan.from,plan.progress,null);return;}
  draw(plan.from,plan.progress,targetA);draw(plan.to,plan.progress,targetB);
  mixMaterial.uniforms.transition.value=plan.mix;mixMaterial.uniforms.mode.value=plan.from;
  renderer.setRenderTarget(null);renderer.render(mixScene,mixCamera);
 }
 function dispose(){
  if(disposed)return;disposed=true;
  for(const shot of shots)shot.dispose();
  targetA.dispose();targetB.dispose();mixGeometry.dispose();mixMaterial.dispose();renderer.dispose();
 }
 return {resize,render,dispose};
}
