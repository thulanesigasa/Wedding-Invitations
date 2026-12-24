import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
test('template is standalone and complete',async()=>{
 for(const path of ['next.config.ts','tsconfig.json','package-lock.json','README.md','docs/SECURITY.md','src/app/page.tsx','src/app/layout.tsx','src/features/city-ceremony/style.css','src/components/CityTicket.tsx','src/components/CityRsvp.tsx','scripts/security-headers.mjs'])assert.equal((await stat(path)).isFile(),true,path);
 const dependencies=JSON.parse(await readFile('package.json','utf8')).dependencies;
 assert.ok(dependencies.next&&dependencies.react);
 assert.match(await readFile('src/app/page.tsx','utf8'),/CityCeremony/);
});
test('ticket remains a semantic reversible button and the full day is ungated',async()=>{
 const ticket=await readFile('src/components/CityTicket.tsx','utf8');
 assert.match(ticket,/aria-expanded=\{open\}/);assert.match(ticket,/setOpen\(v=>!v\)/);assert.match(ticket,/inert=\{!open\}/);
 const main=await readFile('src/features/city-ceremony/CityCeremony.tsx','utf8');
 assert.match(main,/id="the-day"/);assert.match(main,/id="rsvp"/);
});
test('client form prevents submission and storage',async()=>{
 const form=await readFile('src/components/CityRsvp.tsx','utf8');
 assert.match(form,/preventDefault/);assert.match(form,/method="post"/);
 assert.doesNotMatch(form,/localStorage|sessionStorage|fetch\(|XMLHttpRequest|sendBeacon/);
 const security=await readFile('scripts/security-headers.mjs','utf8');
 assert.match(security,/form-action 'none'/);assert.match(security,/frame-ancestors 'none'/);
});
