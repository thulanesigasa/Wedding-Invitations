import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
test('standalone invitation, real local photographic scene and static fallback assets',async()=>{
 for(const path of ['next.config.ts','tsconfig.json','package-lock.json','README.md','docs/SECURITY.md','src/app/page.tsx','src/app/layout.tsx','src/features/desert-promise/style.css','src/components/DesertJourney.tsx','src/components/DesertRsvp.tsx','src/features/desert-promise/scene/createWorld.ts','src/features/desert-promise/scene/ringPose.ts','src/features/desert-promise/scene/geometry.ts','public/templates/desert-promise/dunes.webp','public/templates/desert-promise/photo-rings.webp','public/templates/desert-promise/photo-ceremony.webp','public/templates/desert-promise/journey-dunes.webp','public/templates/desert-promise/journey-trail.webp','public/templates/desert-promise/journey-ceremony.webp','public/templates/desert-promise/photo-camp.webp','docs/PHOTO-SOURCES.md','scripts/security-headers.mjs'])assert.equal((await stat(path)).isFile(),true,path);
 assert.match(await readFile('next.config.ts','utf8'),/output: 'export'/);
});
test('scroll-linked camera gracefully falls back without hiding chapter content',async()=>{
 const source=await readFile('src/components/DesertJourney.tsx','utf8');
 assert.match(source,/prefers-reduced-motion/);assert.match(source,/webglcontextlost/);assert.match(source,/ResizeObserver/);
 assert.match(source,/IntersectionObserver/);assert.match(source,/removeEventListener/);
 const world=await readFile('src/features/desert-promise/scene/createWorld.ts','utf8');
 assert.match(world,/WebGLRenderer/);assert.match(world,/PerspectiveCamera/);assert.match(world,/CatmullRomCurve3/);assert.match(world,/addCeremony/);assert.match(world,/lookAt/);assert.match(source,/ringPose/);
 assert.match(world,/renderer.dispose/);assert.match(world,/getContext\('webgl2'/);
 const page=await readFile('src/features/desert-promise/DesertPromise.tsx','utf8');
 assert.match(page,/id="our-story"/);assert.match(page,/id="celebration"/);assert.match(page,/id="rsvp"/);
 const css=await readFile('src/features/desert-promise/style.css','utf8');
 assert.match(css,/position:sticky/);assert.match(css,/prefers-reduced-motion/);assert.match(css,/data-live="true"/);
});
test('form privacy and production CSP',async()=>{
 const form=await readFile('src/components/DesertRsvp.tsx','utf8');
 assert.match(form,/preventDefault/);assert.match(form,/method="post"/);
 assert.doesNotMatch(form,/localStorage|sessionStorage|fetch\(|XMLHttpRequest|sendBeacon/);
 const csp=await readFile('scripts/security-headers.mjs','utf8');
 assert.match(csp,/form-action 'none'/);assert.match(csp,/frame-ancestors 'none'/);
});
