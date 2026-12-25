import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {caseAngle} from './journey-motion';

type Input = {opened:boolean;active:boolean;x:number;y:number};
const smooth=(current:number,target:number,factor:number)=>current+(target-current)*factor;

export function mountRingScene(canvas:HTMLCanvasElement, getInput:()=>Input, failed:()=>void) {
  const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.setClearColor(0x000000,0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.65));
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=.96;
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(38,1,.1,65);
  const pmrem=new THREE.PMREMGenerator(renderer);
  const environment=new RoomEnvironment();
  const envTexture=pmrem.fromScene(environment,.06);
  scene.environment=envTexture.texture;
  scene.environmentIntensity=.88;
  environment.dispose();
  pmrem.dispose();

  const key=new THREE.DirectionalLight(0xffe4bf,2.6);key.position.set(3,7,5);scene.add(key);
  const rim=new THREE.DirectionalLight(0x91b9e9,1.6);rim.position.set(-5,2,-4);scene.add(rim);
  const fill=new THREE.HemisphereLight(0xeff5ff,0x51412b,1.05);scene.add(fill);
  const accent=new THREE.PointLight(0xffb67d,14,16);accent.position.set(-3,2,3);scene.add(accent);
  const gold=new THREE.MeshStandardMaterial({color:0xd1a254,metalness:1,roughness:.2,envMapIntensity:1.28});
  const velvet=new THREE.MeshStandardMaterial({color:0x14263f,roughness:.97,metalness:0});
  // Fine woven material: a deterministic local procedural texture, no downloaded assets.
  const textileCanvas=document.createElement('canvas');textileCanvas.width=128;textileCanvas.height=128;
  const ctx=textileCanvas.getContext('2d');
  if(ctx){
    const image=ctx.createImageData(128,128);
    for(let y=0;y<128;y++)for(let x=0;x<128;x++){
      const pixel=(y*128+x)*4;
      const v=152+Math.round(Math.sin(x*1.83)*18+Math.sin(y*2.13)*16+Math.sin((x+y)*3.19)*16);
      image.data[pixel]=v;image.data[pixel+1]=v;image.data[pixel+2]=v;image.data[pixel+3]=255;
    }
    ctx.putImageData(image,0,0);
    const texture=new THREE.CanvasTexture(textileCanvas);texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.repeat.set(4,4);velvet.bumpMap=texture;velvet.bumpScale=.035;
  }
  const lining=new THREE.MeshStandardMaterial({color:0xc7b8a0,roughness:.84,metalness:0});
  const trim=new THREE.MeshStandardMaterial({color:0x0d1827,roughness:.82});
  const stone=new THREE.MeshStandardMaterial({color:0x14202d,roughness:.78,metalness:.08});
  const stoneLip=new THREE.MeshStandardMaterial({color:0xc9ac7d,roughness:.35,metalness:.7});

  const product=new THREE.Group();scene.add(product);
  const pedestal = new THREE.Group();product.add(pedestal);
  const mesh=(geo:THREE.BufferGeometry,mat:THREE.Material,parent:THREE.Object3D,x=0,y=0,z=0)=>{
    const obj=new THREE.Mesh(geo,mat);obj.position.set(x,y,z);parent.add(obj);return obj;
  };
  mesh(new THREE.CylinderGeometry(2.74,2.84,.44,96),stone,pedestal,0,-.95,0);
  mesh(new THREE.CylinderGeometry(2.75,2.75,.025,96),stoneLip,pedestal,0,-.735,0);
  mesh(new THREE.CylinderGeometry(2.7,2.7,.05,96),stone,pedestal,0,-.70,0);

  const box=new THREE.Group();product.add(box);
  const rounded=(w:number,h:number,d:number,r=.09)=>new RoundedBoxGeometry(w,h,d,4,r);
  mesh(rounded(3.7,.65,2.74,.13),velvet,box,0,-.36,0);
  mesh(rounded(3.51,.1,2.55,.04),trim,box,0,-.01,0);
  mesh(rounded(3.35,.13,2.39,.065),lining,box,0,.04,0);
  // A real photograph is mounted inside the physical case. The actual rings
  // appear in the photo, not as synthetic metal geometry.
  mesh(rounded(3.10,.055,2.12,.025),lining,box,0,.14,0);
  const photoTexture=new THREE.TextureLoader().load('/templates/classic-affair/rings-keepsake.webp');
  photoTexture.colorSpace=THREE.SRGBColorSpace;
  photoTexture.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
  const photoMaterial=new THREE.MeshBasicMaterial({map:photoTexture});
  const photo=mesh(new THREE.PlaneGeometry(2.94,1.96),photoMaterial,box,0,.174,0);
  photo.rotation.x=-Math.PI/2;
  mesh(rounded(.48,.19,.08,.025),gold,box,0,-.24,1.392);
  mesh(rounded(.27,.07,.09,.016),trim,box,0,-.24,1.438);

  const hinge=new THREE.Group();hinge.position.set(0,.15,-1.35);box.add(hinge);
  mesh(rounded(3.77,.46,2.75,.12),velvet,hinge,0,.22,1.36);
  mesh(rounded(3.48,.065,2.47,.025),lining,hinge,0,-.025,1.36);
  mesh(rounded(3.34,.035,2.32,.016),trim,hinge,0,-.07,1.36);
  mesh(rounded(3.22,.035,2.22,.016),lining,hinge,0,-.09,1.36);
  mesh(rounded(.47,.14,.08,.025),gold,hinge,0,.07,2.735);
  let monogramTexture:THREE.CanvasTexture|undefined,monogramMaterial:THREE.MeshBasicMaterial|undefined;
  const monogramCanvas=document.createElement('canvas');monogramCanvas.width=512;monogramCanvas.height=256;
  const monogramContext=monogramCanvas.getContext('2d');
  if(monogramContext){
    monogramContext.fillStyle='#735433';monogramContext.textAlign='center';monogramContext.textBaseline='middle';
    monogramContext.font='104px Georgia';monogramContext.fillText('E & J',256,102);
    monogramContext.font='27px Georgia';monogramContext.fillText('23 October 2027',256,183);
    monogramTexture=new THREE.CanvasTexture(monogramCanvas);
    monogramMaterial=new THREE.MeshBasicMaterial({map:monogramTexture,transparent:true,depthWrite:false,side:THREE.DoubleSide});
    const mark=mesh(new THREE.PlaneGeometry(1.95,.975),monogramMaterial,hinge,0,-.113,1.38);mark.rotation.x=Math.PI/2;
  }

  for (const x of [-1.05,1.05]) {
    const pin=mesh(new THREE.CylinderGeometry(.035,.035,.48,20),gold,box,x,.155,-1.38);
    pin.rotation.z=Math.PI/2;
  }

  // Soft shadow textures stay in the renderer; they do not style the site's background.
  const shadowCanvas=document.createElement('canvas');shadowCanvas.width=128;shadowCanvas.height=128;
  const shadowCtx=shadowCanvas.getContext('2d');
  let shadowTexture:THREE.CanvasTexture|undefined;
  if(shadowCtx){
    const gradient=shadowCtx.createRadialGradient(64,64,8,64,64,62);gradient.addColorStop(0,'rgba(0,0,0,.7)');gradient.addColorStop(1,'rgba(0,0,0,0)');
    shadowCtx.fillStyle=gradient;shadowCtx.fillRect(0,0,128,128);
    shadowTexture=new THREE.CanvasTexture(shadowCanvas);
    const shadowMaterial=new THREE.MeshBasicMaterial({map:shadowTexture,transparent:true,depthWrite:false});
    const shadow=mesh(new THREE.PlaneGeometry(8,6),shadowMaterial,pedestal,0,-1.22,0);shadow.rotation.x=-Math.PI/2;
  }

  let disposed=false,frame=0,visible=true,last=performance.now();
  let lid=caseAngle(getInput().opened);
  let pointerX=0,pointerY=0, width=1,height=1;
  const resize=()=>{
    const r=canvas.getBoundingClientRect();width=Math.max(1,Math.round(r.width));height=Math.max(1,Math.round(r.height));
    renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();
  };
  const observer=new ResizeObserver(resize);observer.observe(canvas);resize();
  const intersection=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??false;if(visible&&!frame)frame=requestAnimationFrame(draw)},{threshold:0});
  intersection.observe(canvas);
  function draw(now:number){
    frame=0;if(disposed||!visible)return;
    const dt=Math.min(.05,(now-last)/1000);last=now;
    const input=getInput();
    if(input.active){
      const amount=1-Math.exp(-dt*7.7);
      lid=smooth(lid,caseAngle(input.opened),amount);
      pointerX=smooth(pointerX,input.x,amount);pointerY=smooth(pointerY,input.y,amount);
      const z=camera.aspect<1.15?12.9:10.5;
      camera.position.set(3.2+pointerX*.28,3.15+pointerY*.14,z);
      camera.lookAt(0,.18,0);
      product.rotation.y=pointerX*.075;
      box.position.y=-.2;
      pedestal.position.y=0;
      hinge.rotation.x=lid;
      renderer.render(scene,camera);
    }
    frame=requestAnimationFrame(draw);
  }
  const contextLost=(event:Event)=>{event.preventDefault();failed();};
  canvas.addEventListener('webglcontextlost',contextLost);
  frame=requestAnimationFrame(draw);
  return ()=>{
    disposed=true;cancelAnimationFrame(frame);observer.disconnect();intersection.disconnect();
    canvas.removeEventListener('webglcontextlost',contextLost);
    scene.traverse(object=>{
      if(object instanceof THREE.Mesh) {
        object.geometry.dispose();
      }
    });
    [gold,velvet,lining,trim,stone,stoneLip,photoMaterial].forEach(material=>material.dispose());
    photoTexture.dispose();velvet.bumpMap?.dispose();shadowTexture?.dispose();monogramTexture?.dispose();monogramMaterial?.dispose();envTexture.dispose();renderer.dispose();
  };
}
