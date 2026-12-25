import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
test('standalone static site, genuine photographic details and 3D fallback exist',async()=>{
 for(const path of ['next.config.ts','tsconfig.json','package-lock.json','README.md','docs/SECURITY.md','docs/PHOTOGRAPHY.md','src/app/page.tsx','src/app/layout.tsx','src/features/classic-affair/style.css','src/features/classic-affair/RingJourney.tsx','src/features/classic-affair/ring-scene.ts','src/components/ClassicRsvp.tsx','public/templates/classic-affair/rings-macro-print.webp','public/templates/classic-affair/rings-gold-print.webp','public/templates/classic-affair/rings-keepsake.webp','public/templates/classic-affair/keepsake-closed.webp','public/templates/classic-affair/keepsake-open.webp','public/templates/classic-affair/keepsake-rings.webp','public/templates/classic-affair/ceremony-inspiration.webp','public/templates/classic-affair/reception-inspiration.webp','scripts/security-headers.mjs'])assert.equal((await stat(path)).isFile(),true,path);
 assert.match(await readFile('next.config.ts','utf8'),/output: 'export'/);
 const credits=await readFile('docs/PHOTOGRAPHY.md','utf8');
 for(const id of ['7093179','33039738','33467658','17315417','35985244'])assert.ok(credits.includes(id));
 assert.match(credits,/pexels\.com\/license/);
});
test('symbolic 3D studio and genuine foreground photography are separate layers',async()=>{
 const scene=await readFile('src/features/classic-affair/RingJourney.tsx','utf8');
 assert.match(scene,/type="button"/);assert.match(scene,/aria-expanded=\{opened\}/);
 assert.match(scene,/setOpened\(value=>/);assert.match(scene,/aria-controls="case-note"/);assert.match(scene,/role="status"/);
 assert.match(scene,/prefers-reduced-motion/);assert.match(scene,/mountRingScene/);
 assert.match(scene,/static-keepsake/);assert.match(scene,/photographic-print/);
 assert.match(scene,/rings-macro-print\.webp/);assert.match(scene,/rings-gold-print\.webp/);
 const page=await readFile('src/features/classic-affair/ClassicAffair.tsx','utf8');
 assert.match(scene,/id="celebration"/);assert.match(page,/id="rsvp"/);
 const three=await readFile('src/features/classic-affair/ring-scene.ts','utf8');
 assert.match(three,/WebGLRenderer/);assert.match(three,/TorusGeometry/);assert.match(three,/TextureLoader/);
 assert.match(three,/rings-keepsake\.webp/);assert.match(three,/clearRingLift/);
 assert.match(three,/webglcontextlost/);assert.match(three,/renderer\.dispose\(\)/);
 const style=await readFile('src/features/classic-affair/style.css','utf8');
 assert.match(style,/position:sticky/);assert.match(style,/prefers-reduced-motion/);assert.match(style,/perspective\(850px\)/);
});
test('privacy: form does not send or persist guest data even without scripting',async()=>{
 const form=await readFile('src/components/ClassicRsvp.tsx','utf8');
 assert.match(form,/preventDefault/);assert.match(form,/method="post"/);
 assert.doesNotMatch(form,/localStorage|sessionStorage|fetch\(|XMLHttpRequest|sendBeacon/);
 const csp=await readFile('scripts/security-headers.mjs','utf8');
 assert.match(csp,/form-action 'none'/);assert.match(csp,/frame-ancestors 'none'/);
});
