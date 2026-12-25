import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { clamp, gardenProgress, keepsakePose, mix } from './motion';

type Inputs = { scroll: number; opened: boolean; pointerX: number; pointerY: number; reduced: boolean };
const ink = 0x20382a;
const paper = 0xe9dfc7;
const ivory = 0xf8efdd;
const blush = 0xe6a99c;
const moss = 0x4e6a45;
const olive = 0x87935a;
const gold = 0xab833e;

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

// The sculpted leaves and petals are original geometry, not image planes.
function leafGeometry() {
  const positions: number[] = [], indices: number[] = [];
  const rows = 12, cols = 6;
  for (let r = 0; r <= rows; r++) {
    const t = r / rows, width = Math.pow(Math.sin(Math.PI * t), .82) * .27;
    for (let c = 0; c <= cols; c++) {
      const u = c / cols * 2 - 1;
      positions.push(u * width, t, .16 * Math.sin(Math.PI * t) - .08 * u * u * Math.sin(Math.PI * t));
    }
  }
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const a = r * (cols + 1) + c, b = a + cols + 1;
    indices.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3)); g.setIndex(indices); g.computeVertexNormals();
  return g;
}
function petalGeometry() {
  const positions: number[] = [], indices: number[] = [];
  const rows = 14, cols = 14;
  for (let r = 0; r <= rows; r++) {
    const t = r / rows, width = (.12 + .64 * Math.pow(Math.sin(Math.PI*Math.min(.99,t)*.82),.68)) * Math.pow(Math.max(.006, t), .48);
    for (let c = 0; c <= cols; c++) {
      const u = c / cols * 2 - 1;
      // Petals flare out and curl back at the lip, catching soft rim light.
      positions.push(u * width, t * .86 - .13*u*u*Math.pow(t,2), .13 + .4 * Math.sin(Math.PI * t * .83) + .18 * u * u - .10 * Math.pow(t, 5));
    }
  }
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const a = r * (cols + 1) + c, b = a + cols + 1;
    indices.push(a, a + 1, b, a + 1, b + 1, b);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3)); g.setIndex(indices); g.computeVertexNormals();
  return g;
}
function seeded(seed: number) {
  let state = seed | 0;
  return () => { state = (Math.imul(state, 1664525) + 1013904223) | 0; return (state >>> 0) / 4294967296; };
}
function stationeryTexture() {
  const canvas = document.createElement('canvas'); canvas.width = 768; canvas.height = 512;
  const c = canvas.getContext('2d')!;
  c.fillStyle = '#f8efd8'; c.fillRect(0, 0, 768, 512);
  c.strokeStyle = '#b59a67'; c.lineWidth = 2; c.strokeRect(24, 24, 720, 464);
  c.fillStyle = '#516548'; c.textAlign = 'center';
  c.font = 'italic 27px Georgia'; c.fillText('Together with our families', 384, 97);
  c.font = '61px Georgia'; c.fillText('Amara & Daniel', 384, 221);
  c.font = '25px Georgia'; c.fillText('16 October 2027', 384, 288);
  c.fillText('Cape Town', 384, 324);
  c.strokeStyle = '#827647'; c.beginPath(); c.moveTo(345, 368); c.quadraticCurveTo(420, 405, 434, 362); c.stroke();
  c.fillStyle = '#827647'; for (let i = 0; i < 5; i++) { c.beginPath(); c.ellipse(361 + 12 * i, 371 + 3 * i, 11, 5, -.6, 0, Math.PI * 2); c.fill(); }
  const tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; return tex;
}

export function createGarden(canvas: HTMLCanvasElement, inputs: () => Inputs, onLost: () => void) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: false, antialias: true, powerPreference: 'low-power', failIfMajorPerformanceCaveat: false });
  renderer.setClearColor(ink, 1);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth <= 800 ? 1.25 : 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.26;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(ink);
  scene.fog = new THREE.FogExp2(0x20382a, .035);
  const camera = new THREE.PerspectiveCamera(36, 1, .1, 45);
  const ambient = new THREE.HemisphereLight(0xf7f1d7, 0x30452c, 2.8); scene.add(ambient);
  const key = new THREE.DirectionalLight(0xfff0cd, 4.3);
  key.position.set(-4, 7, 6); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); key.shadow.camera.left = -6; key.shadow.camera.right = 6;
  key.shadow.camera.top = 6; key.shadow.camera.bottom = -5; key.shadow.normalBias = .035;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xd5e6be, 2.6); rim.position.set(4, 4, -6); scene.add(rim);
  const warm = new THREE.PointLight(0xffcc86, 10, 12, 2); warm.position.set(0, 1.5, -7); scene.add(warm);
  const leafMat = surface(moss), paleLeaf = surface(olive), twigMat = surface(0x60553a);
  const creamMat = surface(ivory, .61), pinkMat = surface(blush, .69), petalInner = surface(0xd9b991, .56);
  const leafGeo = leafGeometry(), singlePetal = petalGeometry(), seedRand = seeded(765);
  // Bake the twenty-four petals to one shared draw per flower.
  const petals: THREE.BufferGeometry[] = [];
  for (let ring = 0; ring < 3; ring++) {
    const count=5+ring*3, scale=.45+ring*.28;
    for(let i=0;i<count;i++){
      const g=singlePetal.clone(); g.scale(scale,scale,scale);
      g.rotateX(.57-ring*.19+Math.sin(i*2.2)*.08);
      g.translate(0,.035+ring*.06,.16-ring*.08);
      g.rotateZ(i/count*Math.PI*2+ring*.64);petals.push(g);
    }
  }
  const petalGeo=mergeGeometries(petals); petals.forEach(g=>g.dispose());singlePetal.dispose();

  function foliage(parent: THREE.Object3D, at: THREE.Vector3, size: number, angle: number) {
    const blade = new THREE.Mesh(leafGeo, seedRand() > .52 ? paleLeaf : leafMat);
    blade.position.copy(at); blade.rotation.set((seedRand() - .5) * .8, (seedRand() - .5) * 1.6, angle);
    blade.scale.setScalar(size); blade.castShadow = true; parent.add(blade);
  }
  function rose(parent: THREE.Object3D, x: number, y: number, z: number, size: number, roseColor: THREE.Material, tilt: number) {
    const flower = new THREE.Group(); flower.position.set(x, y, z); flower.rotation.set(tilt, (seedRand() - .5) * .6, seedRand() * 2);
    flower.scale.setScalar(size);
    const center = new THREE.Mesh(new THREE.SphereGeometry(.23, 12, 8), petalInner); center.scale.set(1, 1, .7); center.position.z = .23; flower.add(center);
    const flowerMesh=new THREE.Mesh(petalGeo,roseColor);flowerMesh.castShadow=true;flower.add(flowerMesh);
    parent.add(flower);
  }

  // A stone path, soft ground and sculpted garden arch occupy the same continuous space.
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), surface(0x304530, .94));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -1.78; floor.receiveShadow = true; scene.add(floor);
  const pathMat = surface(0xa49675, .87);
  for (let i = 0; i < 15; i++) {
    const stone = box(2.65 + .17 * Math.sin(i), .065, .95, pathMat);
    stone.position.set(.15 * Math.sin(i * .5), -1.745, 2.0 - i * 1.03); stone.rotation.y = .035 * Math.cos(i * 2); stone.receiveShadow = true; scene.add(stone);
  }
  // Intimate ceremony beyond the arch, with sculpted olive canopies and pale seats.
  const distant=new THREE.Group();distant.position.z=-11.2;scene.add(distant);
  const trunkMat=surface(0x5c4d30), canopyMats=[surface(0x466541),surface(0x577550),surface(0x70865b)];
  for(const side of [-1,1])for(let i=0;i<3;i++){
    const x=side*(3.45+i*.88), z=-i*.9;
    const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.12,.31,3.3,9),trunkMat);trunk.position.set(x,0,z);trunk.rotation.z=side*.12;distant.add(trunk);
    for(let k=0;k<13;k++){
      const tree=new THREE.Mesh(new THREE.IcosahedronGeometry(.75+seedRand()*.37,2),canopyMats[k%3]);tree.position.set(x+(seedRand()-.5)*2,1.6+seedRand()*2,z+(seedRand()-.5)*1.85);tree.scale.set(1.25,.70,1);distant.add(tree);
    }
  }
  const seatingMat=surface(0xd4c3a1,.71), legsMat=surface(0x917b59,.85);
  for(const side of [-1,1])for(let row=0;row<3;row++)for(let col=0;col<2;col++){
    const chair=new THREE.Group();chair.position.set(side*(1.9+col*.72),-1.72,2.3-row*.75);
    const seat=box(.56,.08,.49,seatingMat);seat.position.y=.53; chair.add(seat);
    const back=box(.58,.43,.07,seatingMat);back.position.set(0,.78,.22);chair.add(back);
    for(const x of [-.22,.22])for(const z of [-.19,.19]){const leg=box(.055,.52,.055,legsMat);leg.position.set(x,.27,z);chair.add(leg);}
    distant.add(chair);
  }
  const altar=box(2.25,.13,.95,seatingMat);altar.position.set(0,-.56,-.2);distant.add(altar);
  for(const side of [-1,1]){const leg=box(.1,1.12,.68,legsMat);leg.position.set(side*.91,-1.13,-.2);distant.add(leg);}
  for(let i=0;i<6;i++){const candle=new THREE.Mesh(new THREE.CylinderGeometry(.056,.056,.32+.14*(i%3),12),creamMat);candle.position.set(-.72+i*.29,-.32+.07*(i%3),-.24);distant.add(candle);}
  const arch = new THREE.Group(); arch.position.z = -5.6; scene.add(arch);
  const archMat = surface(0xc6b48b, .88);
  const archPoints: THREE.Vector3[] = [new THREE.Vector3(-2.15,-1.7,0),new THREE.Vector3(-2.15,1.15,0)];
  for (let i = 0; i <= 30; i++) { const a = Math.PI - i * Math.PI / 30; archPoints.push(new THREE.Vector3(Math.cos(a)*2.15,1.15+Math.sin(a)*2.15,0)); }
  archPoints.push(new THREE.Vector3(2.15,-1.7,0));
  for (const z of [-.23,.23]) {
    const outer = curveTube(archPoints.map(p=>new THREE.Vector3(p.x,p.y,z)), .11, archMat, 72); outer.castShadow = true; arch.add(outer);
  }
  for (let i = 0; i < 27; i++) {
    const t = i / 26, angle = Math.PI - t * Math.PI, p = new THREE.Vector3(Math.cos(angle)*2.15,1.15+Math.sin(angle)*2.15,.15);
    foliage(arch, p, .86, angle + .64); foliage(arch, p, .68, angle - .9);
    if (i % 4 === 0) rose(arch, p.x+.11,p.y+.06,p.z+.18,.39,i % 8 ? pinkMat : creamMat,.08);
  }
  for (const side of [-1,1]) {
    for (let i = 0; i < 9; i++) {
      const p = new THREE.Vector3(side * (2.1 + seedRand()*.32), -1.5 + i*.32, .18);
      foliage(arch,p,.82, side*.86 + (i%2)*1.2);
      if (i % 3 === 0) rose(arch,p.x,p.y,p.z+.17,.36, i % 2 ? pinkMat : creamMat,.08);
    }
    for (let i = 0; i < 13; i++) {
      const z = -8.5 + i*.8, x = side*(3.15 + seedRand()*.56);
      const height = .65 + seedRand()*1.4, plant = new THREE.Group(); plant.position.set(x,-1.68,z); scene.add(plant);
      const stemPoints = [new THREE.Vector3(0,0,0),new THREE.Vector3(-side*.13,height*.51,.09),new THREE.Vector3(-side*.25,height,0)];
      plant.add(curveTube(stemPoints,.025,twigMat,12));
      foliage(plant,stemPoints[1],.79,side*.78); foliage(plant,new THREE.Vector3(-side*.19,height*.74,0),.72,-side*1.0);
      if (i % 2 === 0) rose(plant,-side*.25,height,.02,.43,i%4 ? pinkMat : creamMat,-.3);
    }
  }
  // Foreground bouquet with actual dimensional layers and branches.
  const bouquet = new THREE.Group(); scene.add(bouquet);
  for (const side of [-1, 1]) for (let i = 0; i < 6; i++) {
    const x = side * (1.95 + i*.24), y = -1.3+i*.43, z = .08 + .25 * Math.cos(i*1.2);
    const stem = curveTube([new THREE.Vector3(side*2.6,-1.65,.3),new THREE.Vector3(side*(2.5+i*.06),y-.4,z-.05),new THREE.Vector3(x,y,z)], .026, twigMat); stem.castShadow=true; bouquet.add(stem);
    foliage(bouquet,new THREE.Vector3(x,y-.25,z), .9,-side*(.65+i*.09));
    foliage(bouquet,new THREE.Vector3(x+side*.14,y-.4,z),.68,side*.92);
    if (i%2===0 || i===5) rose(bouquet,x,y,z,.48 + seedRand()*.23,i%3===0 ? pinkMat : creamMat,-.16);
  }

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

  // A real wedding photograph printed into a sculpted oval stationery keepsake.
  // Unlike the garden geometry, its actual rings and flower detail are photographic.
  const keepsake=new THREE.Group();scene.add(keepsake);
  const frameBody=new THREE.Mesh(new THREE.CylinderGeometry(1.0,1.03,.072,64),surface(0xe5d3ad,.74));
  frameBody.rotation.x=Math.PI/2; frameBody.scale.set(1.20,1,1.0);frameBody.castShadow=true;keepsake.add(frameBody);
  const edge=new THREE.Mesh(new THREE.TorusGeometry(.985,.035,8,80),surface(0xa58757,.38,.5));
  edge.scale.set(1.20,1,1);edge.position.z=.055;keepsake.add(edge);
  const mat=new THREE.Mesh(new THREE.CircleGeometry(.927,80),surface(0xf3e7cb,.84));
  mat.scale.set(1.20,1,1);mat.position.z=.044;keepsake.add(mat);
  const photoMaterial=new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false});
  const photo=new THREE.Mesh(new THREE.CircleGeometry(.875,80),photoMaterial);
  photo.scale.set(1.20,1,1);photo.position.z=.055;keepsake.add(photo);
  const ringTexture=new THREE.TextureLoader().load('/templates/garden-letter/wedding-rings.webp',()=>{
    ringTexture.colorSpace=THREE.SRGBColorSpace;ringTexture.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());ringTexture.repeat.set(.61,.73);ringTexture.offset.set(.32,.13);
    photoMaterial.map=ringTexture;photoMaterial.needsUpdate=true;request();
  });
  // Bake stationary geometry by material into a small number of draw calls.
  // Keep the letter/hinge and foreground bouquet separate because they move through the scene.
  function batchMeshes(root: THREE.Object3D, exclude: Set<THREE.Object3D>) {
    root.updateMatrixWorld(true);
    const inverse=new THREE.Matrix4().copy(root.matrixWorld).invert();
    const buckets=new Map<string,{mat:THREE.Material;cast:boolean;receive:boolean;parts:THREE.BufferGeometry[]}>();
    const remove: THREE.Mesh[]=[];
    const sourceGeometries=new Set<THREE.BufferGeometry>();
    function walk(object:THREE.Object3D) {
      if(exclude.has(object))return;
      if(object instanceof THREE.Mesh && !Array.isArray(object.material)){
        const mat=object.material as THREE.Material;
        if(mat instanceof THREE.MeshStandardMaterial && !mat.map){
          const id=mat.uuid+':'+object.castShadow+':'+object.receiveShadow;
          let entry=buckets.get(id);
          if(!entry){entry={mat,cast:object.castShadow,receive:object.receiveShadow,parts:[]};buckets.set(id,entry);}
          const g=object.geometry.index?object.geometry.toNonIndexed():object.geometry.clone();
          const matrix=new THREE.Matrix4().multiplyMatrices(inverse,object.matrixWorld);
          g.applyMatrix4(matrix);
          for(const key of Object.keys(g.attributes))if(key!=='position'&&key!=='normal')g.deleteAttribute(key);
          entry.parts.push(g);remove.push(object);sourceGeometries.add(object.geometry);
        }
      }
      for(const child of object.children)walk(child);
    }
    walk(root);
    for(const object of remove)object.removeFromParent();
    for(const entry of buckets.values()){
      const geometry=mergeGeometries(entry.parts);entry.parts.forEach(g=>g.dispose());
      if(!geometry)continue;
      const mesh=new THREE.Mesh(geometry,entry.mat);mesh.castShadow=entry.cast;mesh.receiveShadow=entry.receive;root.add(mesh);
    }
    // Shared petals/leaves still belong to the other batch until both are complete.
    return sourceGeometries;
  }
  const staticGeometry=batchMeshes(scene,new Set([mail,bouquet,keepsake]));
  const bouquetGeometry=batchMeshes(bouquet,new Set());
  const removedGeometry=new Set([...staticGeometry,...bouquetGeometry]);removedGeometry.forEach(g=>g.dispose());

  let disposed = false, raf = 0, visible = true, last = 0;
  let fold = 0, travel = 0, pointerX=0, pointerY=0, progressInitialized = false;
  let aspect = 1;
  function resize() {
    const rect=canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    aspect=rect.width / rect.height;
    renderer.setSize(rect.width,rect.height,false);
    camera.aspect=aspect; camera.updateProjectionMatrix();
    request();
  }
  const observer = new ResizeObserver(resize); observer.observe(canvas);
  const inView = new IntersectionObserver(([entry]) => { visible=entry.isIntersecting; if (visible) request(); else if (raf) {cancelAnimationFrame(raf);raf=0;} }, {rootMargin:'100px'});
  inView.observe(canvas);
  function render(time: number) {
    raf=0; if(disposed || !visible || document.hidden) return;
    const current=inputs(), target=gardenProgress(current.scroll,current.opened);
    const dt=last ? Math.min(.20,(time-last)/1000) : .016; last=time;
    const damping = current.reduced || !progressInitialized ? 1 : 1-Math.exp(-dt*6.5);
    fold=mix(fold,target.unfold,damping); travel=mix(travel,target.journey,damping);
    pointerX=mix(pointerX,current.reduced?0:clamp(current.pointerX,-1,1),damping);
    pointerY=mix(pointerY,current.reduced?0:clamp(current.pointerY,-1,1),damping);
    progressInitialized=true;
    hinge.rotation.x=mix(0,Math.PI*.94,clamp(fold*1.6));
    letter.position.y=mix(-.04,1.38,clamp((fold-.28)/.72));
    letter.position.z=mix(.09,.42,clamp((fold-.56)/.44));
    const desktop=window.innerWidth>800;
    mail.scale.setScalar(desktop?.90:.79);
    mail.position.y=mix(-.18,-.70,fold);
    mail.position.x=mix(-.64,-8.0,travel);
    const detail=keepsakePose(fold,travel,desktop);
    keepsake.position.set(detail.x,detail.y,detail.z);
    keepsake.scale.setScalar(detail.size);
    keepsake.rotation.set(.08+pointerY*.04,-.12-pointerX*.08,.085+fold*.07-travel*.18);
    keepsake.visible=travel<.9;
    mail.rotation.set(mix(-.12,-.29,travel)+pointerY*.055,.05-pointerX*.12-travel*.62,-.075-travel*.1);
    const wide=aspect>1.05;
    const cameraDistance = (wide ? 9.5 : 11.9) + (aspect<.83?(.83-aspect)*5:0);
    const offset=desktop?mix(-1.90,-1.45,travel):0;
    camera.position.set(offset+mix(0,-.14,travel)+pointerX*.46,mix(.98,1.16,travel)+pointerY*.24,mix(cameraDistance,2.65,travel));
    camera.lookAt(offset,mix(.23,.52,travel),mix(0,-7.6,travel));
    bouquet.position.z=mix(.0,1.28,travel);
    const remaining=Math.abs(fold-target.unfold)+Math.abs(travel-target.journey)+Math.abs(pointerX-current.pointerX)+Math.abs(pointerY-current.pointerY);
    if(remaining<.005) renderer.shadowMap.needsUpdate=true;
    renderer.render(scene,camera);
    if (!current.reduced && remaining>.005) request();
  }
  function request() { if(!raf && !disposed && visible && !document.hidden) raf=requestAnimationFrame(render); }
  const contextLost = (event: Event) => {event.preventDefault(); onLost();};
  const visibility=()=>{if(!document.hidden){last=0;request();}else if(raf){cancelAnimationFrame(raf);raf=0;}};
  canvas.addEventListener('webglcontextlost',contextLost); document.addEventListener('visibilitychange',visibility);
  resize(); request();
  return {
    invalidate(){request();},
    dispose(){
      disposed=true;if(raf)cancelAnimationFrame(raf);observer.disconnect();inView.disconnect();
      canvas.removeEventListener('webglcontextlost',contextLost);document.removeEventListener('visibilitychange',visibility);
      const geometries=new Set<THREE.BufferGeometry>(),materials=new Set<THREE.Material>(), textures=new Set<THREE.Texture>();
      scene.traverse(obj=>{if(obj instanceof THREE.Mesh){geometries.add(obj.geometry);for(const mat of Array.isArray(obj.material)?obj.material:[obj.material]){materials.add(mat);if(mat instanceof THREE.MeshStandardMaterial && mat.map)textures.add(mat.map);}}});
      geometries.forEach(item=>item.dispose());materials.forEach(item=>item.dispose());textures.forEach(item=>item.dispose());ringTexture.dispose();renderer.dispose();
    }
  };
}
