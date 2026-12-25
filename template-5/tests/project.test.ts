import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
test('standalone website, local artwork and static security exist',async()=>{
 for(const path of ['next.config.ts','tsconfig.json','package-lock.json','README.md','docs/SECURITY.md','src/app/page.tsx','src/app/layout.tsx','src/features/classic-affair/style.css','src/components/SealedInvitation.tsx','src/components/ClassicRsvp.tsx','public/templates/classic-affair/merewood-house.webp','scripts/security-headers.mjs'])assert.equal((await stat(path)).isFile(),true,path);
 assert.match(await readFile('next.config.ts','utf8'),/output: 'export'/);
 assert.match(await readFile('src/app/page.tsx','utf8'),/ClassicAffair/);
});
test('envelope is a native reversible control with accessible state and ungated full content',async()=>{
 const envelope=await readFile('src/components/SealedInvitation.tsx','utf8');
 assert.match(envelope,/type="button"/);
 assert.match(envelope,/aria-expanded=\{opened\}/);
 assert.match(envelope,/setOpened\(value=>!value\)/);
 assert.match(envelope,/aria-controls="letter-detail"/);
 assert.match(envelope,/role="status"/);
 const page=await readFile('src/features/classic-affair/ClassicAffair.tsx','utf8');
 assert.match(page,/id="celebration"/);
 assert.match(page,/id="rsvp"/);
 const style=await readFile('src/features/classic-affair/style.css','utf8');
 assert.match(style,/rotateX\(178deg\)/);assert.match(style,/translateY\(-53%\)/);
 assert.match(await readFile('src/app/globals.css','utf8'),/prefers-reduced-motion/);
});
test('privacy: form does not send or persist guest data even without scripting',async()=>{
 const form=await readFile('src/components/ClassicRsvp.tsx','utf8');
 assert.match(form,/preventDefault/);assert.match(form,/method="post"/);
 assert.doesNotMatch(form,/localStorage|sessionStorage|fetch\(|XMLHttpRequest|sendBeacon/);
 const csp=await readFile('scripts/security-headers.mjs','utf8');
 assert.match(csp,/form-action 'none'/);assert.match(csp,/frame-ancestors 'none'/);
});
