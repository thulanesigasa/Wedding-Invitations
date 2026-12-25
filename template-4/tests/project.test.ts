import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
test('standalone source, local artwork, lockfile and static security exist',async()=>{
 for(const path of ['next.config.ts','tsconfig.json','package-lock.json','README.md','docs/SECURITY.md','src/app/page.tsx','src/app/layout.tsx','src/features/golden-hour/style.css','src/components/SunsetDial.tsx','src/features/golden-hour/scene/vineyard.ts','src/features/golden-hour/scene/journey.ts','src/components/GoldenRsvp.tsx','public/templates/golden-hour/valley-light.webp','public/templates/golden-hour/valley-evening.webp','public/templates/golden-hour/olive-light.webp','scripts/security-headers.mjs'])assert.equal((await stat(path)).isFile(),true,path);
 assert.match(await readFile('next.config.ts','utf8'),/output: 'export'/);
 assert.match(await readFile('src/app/page.tsx','utf8'),/GoldenHour/);
});
test('vineyard renderer and semantic sunlight controls leave content available in HTML',async()=>{
 const dial=await readFile('src/components/SunsetDial.tsx','utf8');
 assert.match(dial,/type="range"/);assert.match(dial,/phaseOverride.current=null/);assert.match(dial,/id="story"/);assert.match(dial,/prefers-reduced-motion/);assert.match(dial,/webglcontextlost/);assert.doesNotMatch(dial,/Explore the 3D garden|Return to photographs/);assert.match(dial,/setHydrated\(true\);request\(\);void init\(\)/);assert.match(dial,/ring-keepsake/);assert.match(dial,/keepsakePose/);assert.match(dial,/photoFrames/);assert.match(dial,/static.css/);
 const scene=await readFile('src/features/golden-hour/scene/vineyard.ts','utf8');
 assert.match(scene,/PerspectiveCamera/);assert.match(scene,/WebGLRenderer/);assert.match(scene,/InstancedMesh/);assert.match(scene,/renderer.dispose/);
 const style=await readFile('src/features/golden-hour/style.css','utf8');
 assert.match(style,/position:sticky/);assert.match(style,/photo-stage/);assert.match(style,/photo-layer/);assert.match(style,/keepsake-bezel/);assert.match(style,/data-ready=true.*photo-stage/);assert.match(style,/prefers-reduced-motion/);
 const page=await readFile('src/features/golden-hour/GoldenHour.tsx','utf8');
 assert.match(page,/id="day"/);assert.match(page,/id="rsvp"/);
});
test('form does not send or persist guest data; static policy blocks native submission',async()=>{
 const form=await readFile('src/components/GoldenRsvp.tsx','utf8');
 assert.match(form,/preventDefault/);assert.match(form,/method="post"/);
 assert.doesNotMatch(form,/localStorage|sessionStorage|fetch\(|XMLHttpRequest|sendBeacon/);
 const headers=await readFile('scripts/security-headers.mjs','utf8');
 assert.match(headers,/form-action 'none'/);assert.match(headers,/frame-ancestors 'none'/);
});
