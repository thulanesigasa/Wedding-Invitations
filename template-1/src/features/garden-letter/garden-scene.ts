import * as THREE from 'three';
import { clamp, gardenProgress, mix } from './motion';

type Inputs = { scroll: number; opened: boolean; pointerX: number; pointerY: number; reduced: boolean };
const paper=0xe9dfc7, gold=0xab833e;
const surface = (color: number, roughness = .72, metalness = 0) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness, side: THREE.DoubleSide });

function box(w: number, h: number, d: number, material: THREE.Material) {
  return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
}
function shape(points: [number, number][], material: THREE.Material, depth = .025) {
  const outline = new THREE.Shape();
  points.forEach(([x, y], index) => index ? outline.lineTo(x, y) : outline.moveTo(x, y));
  outline.closePath();
  return new THREE.Mesh(new THREE.ExtrudeGeometry(outline, { depth, bevelEnabled: true, bevelThickness: .012, bevelSize: .012, bevelSegments: 2, steps: 1 }), material);
}
function curveTube(points: THREE.Vector3[], radius: number, material: THREE.Material, segments = 24) {
  return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), segments, radius, 6, false), material);
}

function stationeryTexture() {
  const canvas = document.createElement('canvas'); canvas.width = 768; canvas.height = 512;
  const c = canvas.getContext('2d')!;
  c.fillStyle = '#f8efd8'; c.fillRect(0, 0, 768, 512);
  c.strokeStyle = '#b59a67'; c.lineWidth = 2; c.strokeRect(24, 24, 720, 464);
  c.fillStyle = '#2d4334'; c.textAlign = 'center';
  c.font = '27px Georgia'; c.fillText('Together with our families', 384, 97);
  c.font = '61px Georgia'; c.fillText('Amara & Daniel', 384, 221);
  c.font = '25px Georgia'; c.fillText('16 October 2027', 384, 288);
  c.fillText('Cape Town', 384, 324);
  c.strokeStyle = '#827647'; c.beginPath(); c.moveTo(345, 368); c.quadraticCurveTo(420, 405, 434, 362); c.stroke();
  c.fillStyle = '#827647'; for (let i = 0; i < 5; i++) { c.beginPath(); c.ellipse(361 + 12 * i, 371 + 3 * i, 11, 5, -.6, 0, Math.PI * 2); c.fill(); }
  const tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; return tex;
}

// Only the bespoke paper object remains a 3D mesh. Both photographic scenes
// sit behind this independently rendered, transparent layer.
export function createGarden(canvas: HTMLCanvasElement, inputs: () => Inputs, onLost: () => void) {
  const renderer = new THREE.WebGLRenderer({canvas, alpha:true, antialias:true, powerPreference:'low-power'});
  renderer.setClearColor(0x000000,0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,window.innerWidth<=800?1.25:1.5));
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(34,1,.1,30);
  const ambient=new THREE.HemisphereLight(0xfff0d0,0x6a705b,2.25);scene.add(ambient);
  const key=new THREE.DirectionalLight(0xffecd1,2.9);key.position.set(-4,7,6);scene.add(key);
  const rim=new THREE.DirectionalLight(0xe6eee4,1.2);rim.position.set(5,1,-4);scene.add(rim);
  // Wax-sealed physical envelope and an embossed letter that rises from its pocket.
  const mail = new THREE.Group(); mail.position.set(0,-.05,1.0); scene.add(mail);
  const shellMat = surface(0xd4bea0,.8), foldMat = surface(0xe6d1ad,.82), lineMat = surface(0xae9875,.9);
  const back = box(3.55, 2.42,.12,shellMat); back.castShadow = true; mail.add(back);
  const pocket = new THREE.Group(); pocket.position.z=.17; mail.add(pocket);
  const leftFold = shape([[-1.77,-1.20],[-1.77,1.18],[.13,-.23]],foldMat);
  const rightFold = shape([[1.77,-1.20],[1.77,1.18],[-.13,-.23]],foldMat);
  const lower = shape([[-1.77,-1.2],[0,.13],[1.77,-1.2]],surface(0xe7d5b4,.79)); lower.position.z = .045;
  pocket.add(leftFold,rightFold,lower);
  const border = curveTube([new THREE.Vector3(-1.73,-1.16,.11),new THREE.Vector3(0,.12,.11),new THREE.Vector3(1.73,-1.16,.11)],.012,lineMat,18); pocket.add(border);
  const letter = new THREE.Group(); letter.position.set(0,-.04,.09); mail.add(letter);
  const letterBody = box(3.29,2.20,.045,surface(paper,.76)); letterBody.castShadow = true; letter.add(letterBody);
  const tex = stationeryTexture();
  const print = new THREE.Mesh(new THREE.PlaneGeometry(3.23,2.15),new THREE.MeshStandardMaterial({map:tex,roughness:.83})); print.position.z=.027; letter.add(print);
  const hinge = new THREE.Group(); hinge.position.set(0,1.20,.24); mail.add(hinge);
  const flap = shape([[-1.77,0],[1.77,0],[.03,-1.57]],surface(0xe6ceac,.75)); flap.castShadow = true; hinge.add(flap);
  const seal = new THREE.Mesh(new THREE.CylinderGeometry(.27,.29,.09,32),surface(0x7d4b38,.39)); seal.rotation.x=Math.PI/2; seal.position.set(0,-1.22,.07); hinge.add(seal);
  const emboss = new THREE.Mesh(new THREE.TorusGeometry(.15,.015,6,24),surface(gold,.45,.4)); emboss.position.set(0,-1.22,.128); hinge.add(emboss);
  const monogram = curveTube([new THREE.Vector3(-.09,-1.31,.132),new THREE.Vector3(0,-1.14,.132),new THREE.Vector3(.09,-1.31,.132)],.012,surface(gold,.5,.4),12); hinge.add(monogram);


  let disposed=false, raf=0, visible=true, last=0, aspect=1, fold=0, travel=0, pointerX=0,pointerY=0,initialized=false;
  const request=()=>{if(!raf&&!disposed&&visible&&!document.hidden)raf=requestAnimationFrame(render)};
  function resize(){
    const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;
    aspect=rect.width/rect.height;renderer.setSize(rect.width,rect.height,false);camera.aspect=aspect;camera.updateProjectionMatrix();request();
  }
  function render(time:number){
    raf=0;if(disposed||!visible||document.hidden)return;
    const current=inputs(),target=gardenProgress(current.scroll,current.opened);
    const dt=last?Math.min(.2,(time-last)/1000):.016;last=time;
    const ease=current.reduced||!initialized?1:1-Math.exp(-dt*8);initialized=true;
    fold=mix(fold,target.unfold,ease);travel=mix(travel,target.journey,ease);
    pointerX=mix(pointerX,current.reduced?0:clamp(current.pointerX,-1,1),ease);
    pointerY=mix(pointerY,current.reduced?0:clamp(current.pointerY,-1,1),ease);
    const mobile=aspect<1;
    // A restrained, real dimensional stationery accent stays off the rings.
    // The letter unfolds, rises and exits the frame as the ceremony is revealed.
    mail.scale.setScalar((mobile?.44:.54)*(1-.18*travel));
    mail.position.set(mix(mobile?-.72:-1.63,mobile?-5:-6,travel),mix(-.90,-1.08,fold)-.45*travel,.8);
    mail.rotation.set(-.13+pointerY*.06,.08-pointerX*.12-travel*.38,-.10-travel*.18);
    hinge.rotation.x=mix(0,Math.PI*.94,clamp(fold*1.6));
    letter.position.y=mix(-.04,1.38,clamp((fold-.28)/.72));
    letter.position.z=mix(.09,.42,clamp((fold-.56)/.44));
    camera.position.set(pointerX*.14,.15+pointerY*.10,8.7);camera.lookAt(0,.0,0);
    mail.visible=travel<.94;
    renderer.render(scene,camera);
    const remaining=Math.abs(fold-target.unfold)+Math.abs(travel-target.journey)+Math.abs(pointerX-current.pointerX)+Math.abs(pointerY-current.pointerY);
    if(!current.reduced&&remaining>.005)request();
  }
  const observer=new ResizeObserver(resize);observer.observe(canvas);
  const inView=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)request();else if(raf){cancelAnimationFrame(raf);raf=0;}},{rootMargin:'100px'});inView.observe(canvas);
  const contextLost=(event:Event)=>{event.preventDefault();onLost()};
  const visibility=()=>{if(!document.hidden){last=0;request()}else if(raf){cancelAnimationFrame(raf);raf=0}};
  canvas.addEventListener('webglcontextlost',contextLost);document.addEventListener('visibilitychange',visibility);
  resize();request();
  return {
    invalidate(){request()},
    dispose(){
      disposed=true;if(raf)cancelAnimationFrame(raf);observer.disconnect();inView.disconnect();
      canvas.removeEventListener('webglcontextlost',contextLost);document.removeEventListener('visibilitychange',visibility);
      const geometries=new Set<THREE.BufferGeometry>(),materials=new Set<THREE.Material>(),textures=new Set<THREE.Texture>();
      scene.traverse(obj=>{if(obj instanceof THREE.Mesh){geometries.add(obj.geometry);for(const mat of Array.isArray(obj.material)?obj.material:[obj.material]){materials.add(mat);if(mat instanceof THREE.MeshStandardMaterial&&mat.map)textures.add(mat.map)}}});
      geometries.forEach(item=>item.dispose());materials.forEach(item=>item.dispose());textures.forEach(item=>item.dispose());renderer.dispose();
    }
  }
}
