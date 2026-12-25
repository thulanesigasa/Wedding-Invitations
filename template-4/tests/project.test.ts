import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
test('standalone source, local artwork, lockfile and static security exist',async()=>{
 for(const path of ['next.config.ts','tsconfig.json','package-lock.json','README.md','docs/SECURITY.md','src/app/page.tsx','src/app/layout.tsx','src/features/golden-hour/style.css','src/components/SunsetDial.tsx','src/components/GoldenRsvp.tsx','public/templates/golden-hour/valley-light.webp','public/templates/golden-hour/valley-evening.webp','public/templates/golden-hour/olive-light.webp','scripts/security-headers.mjs'])assert.equal((await stat(path)).isFile(),true,path);
 assert.match(await readFile('next.config.ts','utf8'),/output: 'export'/);
 assert.match(await readFile('src/app/page.tsx','utf8'),/GoldenHour/);
});
test('sun dial is a semantic reversible control; content and RSVP remain ungated',async()=>{
 const dial=await readFile('src/components/SunsetDial.tsx','utf8');
 assert.match(dial,/type="button"/);assert.match(dial,/aria-pressed=\{evening\}/);assert.match(dial,/setEvening\(value=>!value\)/);assert.match(dial,/role="status"/);
 const style=await readFile('src/features/golden-hour/style.css','utf8');
 assert.match(style,/clip-path/);assert.match(style,/rotate\(-57deg\)/);assert.match(style,/rotate\(57deg\)/);
 const page=await readFile('src/features/golden-hour/GoldenHour.tsx','utf8');
 assert.match(page,/id="day"/);assert.match(page,/id="rsvp"/);
 assert.match(await readFile('src/app/globals.css','utf8'),/prefers-reduced-motion/);
});
test('form does not send or persist guest data; static policy blocks native submission',async()=>{
 const form=await readFile('src/components/GoldenRsvp.tsx','utf8');
 assert.match(form,/preventDefault/);assert.match(form,/method="post"/);
 assert.doesNotMatch(form,/localStorage|sessionStorage|fetch\(|XMLHttpRequest|sendBeacon/);
 const headers=await readFile('scripts/security-headers.mjs','utf8');
 assert.match(headers,/form-action 'none'/);assert.match(headers,/frame-ancestors 'none'/);
});
