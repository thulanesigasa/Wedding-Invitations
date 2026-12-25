import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
test('standalone website and local art',async()=>{
 for(const path of ['next.config.ts','tsconfig.json','package-lock.json','README.md','docs/SECURITY.md','src/app/page.tsx','src/app/layout.tsx','src/features/desert-promise/style.css','src/components/DesertTrail.tsx','src/components/DesertRsvp.tsx','public/templates/desert-promise/dunes.webp','public/templates/desert-promise/trail.webp','public/templates/desert-promise/acacia.webp','scripts/security-headers.mjs'])assert.equal((await stat(path)).isFile(),true,path);
 assert.match(await readFile('next.config.ts','utf8'),/output: 'export'/);
});
test('trail has a native reversible range, accessible feedback, and full content ungated',async()=>{
 const source=await readFile('src/components/DesertTrail.tsx','utf8');
 assert.match(source,/type="range"/);assert.match(source,/aria-valuetext/);assert.match(source,/role="status"/);
 const page=await readFile('src/features/desert-promise/DesertPromise.tsx','utf8');
 assert.match(page,/id="celebration"/);assert.match(page,/id="rsvp"/);
 assert.match(await readFile('src/app/globals.css','utf8'),/prefers-reduced-motion/);
});
test('form privacy and production CSP',async()=>{
 const form=await readFile('src/components/DesertRsvp.tsx','utf8');
 assert.match(form,/preventDefault/);assert.match(form,/method="post"/);
 assert.doesNotMatch(form,/localStorage|sessionStorage|fetch\(|XMLHttpRequest|sendBeacon/);
 const csp=await readFile('scripts/security-headers.mjs','utf8');
 assert.match(csp,/form-action 'none'/);assert.match(csp,/frame-ancestors 'none'/);
});
