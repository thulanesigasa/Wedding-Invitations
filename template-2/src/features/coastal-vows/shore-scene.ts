import * as THREE from 'three';
import {lensFrame,photoCrop,stops} from './journey';

export type Shore={draw:(progress:number,angle:number,time?:number)=>void;resize:()=>void;dispose:()=>void;};
/**
 * Real photographic relief. A subdivided WebGL plane is physically displaced by
 * hand-authored depth masks, then viewed by a perspective camera. The original
 * photographs remain the texture: no generated scenery, synthetic jewellery or
 * invented venue. A soft tidal edge connects adjacent exposures as the lens
 * advances down the page.
 */
export async function makeShore(canvas:HTMLCanvasElement):Promise<Shore>{
 const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
 renderer.outputColorSpace=THREE.SRGBColorSpace;
 const scene=new THREE.Scene();scene.background=new THREE.Color('#b8c4c0');
 const camera=new THREE.PerspectiveCamera(40,1,.1,30);
 const loader=new THREE.TextureLoader();
 const textures:THREE.Texture[]=[];
 let geometry:THREE.PlaneGeometry|undefined,material:THREE.ShaderMaterial|undefined;
 function dispose(){textures.forEach(t=>t.dispose());geometry?.dispose();material?.dispose();renderer.dispose();}
 try{
  const loaded=await Promise.allSettled(stops.flatMap(stop=>[
   loader.loadAsync(stop.photo).then(t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());textures.push(t);return t;}),
   loader.loadAsync(stop.depth).then(t=>{t.colorSpace=THREE.NoColorSpace;t.magFilter=THREE.LinearFilter;textures.push(t);return t;}),
  ]));
  const failed=loaded.find(r=>r.status==='rejected');if(failed)throw new Error('Photo relief unavailable');
  const maps=loaded.map(r=>(r as PromiseFulfilledResult<THREE.Texture>).value);
  const uniforms={
   photoA:{value:maps[0]},photoB:{value:maps[2]},depthA:{value:maps[1]},depthB:{value:maps[3]},
   scaleA:{value:new THREE.Vector2(1,1)},scaleB:{value:new THREE.Vector2(1,1)},
   centerA:{value:new THREE.Vector2(.5,.5)},centerB:{value:new THREE.Vector2(.5,.5)},
   reveal:{value:0}
  };
  const helpers=`
    uniform sampler2D depthA; uniform sampler2D depthB;
    uniform vec2 scaleA;uniform vec2 scaleB;uniform vec2 centerA;uniform vec2 centerB;
    uniform float reveal;
    vec2 crop(vec2 p,vec2 scale,vec2 center){return (p-.5)*scale+center;}
    float tidalEdge(vec2 p){
      float shoreline=p.x*.74+p.y*.26+.045*sin(p.y*9.0+p.x*2.0);
      return smoothstep(shoreline-.11,shoreline+.11,reveal*1.26-.13);
    }
  `;
  material=new THREE.ShaderMaterial({uniforms,vertexShader:`
    ${helpers}
    varying vec2 filmUV;
    void main(){
      filmUV=uv;
      float zA=texture2D(depthA,crop(uv,scaleA,centerA)).r;
      float zB=texture2D(depthB,crop(uv,scaleB,centerB)).r;
      float depth=mix(zA,zB,tidalEdge(uv));
      // Preserve the underlying image, while giving near rock, ring and floral
      // planes real perspective separation when the guest moves the lens.
      vec3 point=position;point.z+=(depth-.4)*.43;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(point,1.0);
    }`,fragmentShader:`
    ${helpers}
    uniform sampler2D photoA;uniform sampler2D photoB;
    varying vec2 filmUV;
    void main(){
      vec3 a=texture2D(photoA,crop(filmUV,scaleA,centerA)).rgb;
      vec3 b=texture2D(photoB,crop(filmUV,scaleB,centerB)).rgb;
      gl_FragColor=vec4(mix(a,b,tidalEdge(filmUV)),1.0);
      #include <colorspace_fragment>
    }`,side:THREE.DoubleSide});
  geometry=new THREE.PlaneGeometry(2,2,72,72);const print=new THREE.Mesh(geometry,material);scene.add(print);
  let disposed=false,lastFrom=-1,lastTo=-1;
  function resize(){
   const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);renderer.setSize(w,h,false);
   camera.aspect=w/h;camera.updateProjectionMatrix();
   // Slight overscan protects every screen edge during the perspective orbit.
   const halfH=Math.tan(THREE.MathUtils.degToRad(camera.fov/2))*3.1;
   print.scale.set(halfH*camera.aspect*1.22,halfH*1.22,1);lastFrom=-1;lastTo=-1;
  }
  function draw(progress:number,angle:number){if(disposed)return;
   const frame=lensFrame(progress,angle);
   if(frame.from!==lastFrom||frame.to!==lastTo){
    const a=stops[frame.from],b=stops[frame.to],ca=photoCrop(a.aspect,camera.aspect,a.focus),cb=photoCrop(b.aspect,camera.aspect,b.focus);
    uniforms.photoA.value=maps[frame.from*2];uniforms.depthA.value=maps[frame.from*2+1];
    uniforms.photoB.value=maps[frame.to*2];uniforms.depthB.value=maps[frame.to*2+1];
    uniforms.scaleA.value.set(...ca.scale);uniforms.scaleB.value.set(...cb.scale);
    uniforms.centerA.value.set(...ca.center);uniforms.centerB.value.set(...cb.center);
    lastFrom=frame.from;lastTo=frame.to;
   }
   uniforms.reveal.value=frame.reveal;camera.position.set(...frame.eye);camera.lookAt(...frame.target);renderer.render(scene,camera);
  }
  resize();
  return {draw,resize,dispose:()=>{if(disposed)return;disposed=true;dispose();}};
 }catch(error){dispose();throw error;}
}
