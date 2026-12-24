import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
test('standalone Next.js project contains its route, configuration, security and assets',async()=>{
 for(const path of ['src/app/page.tsx','src/app/layout.tsx','src/features/garden-letter/GardenLetter.tsx','src/components/RsvpForm.tsx','next.config.ts','tsconfig.json','scripts/security-headers.mjs','public/templates/garden-letter/garden-illustration.svg','README.md','docs/SECURITY.md'])assert.equal((await stat(path)).isFile(),true,path);
 const pkg=JSON.parse(await readFile('package.json','utf8'));
 assert.ok(pkg.dependencies.next);assert.ok(pkg.dependencies.react);
 const route=await readFile('src/app/page.tsx','utf8');assert.match(route,/GardenLetter/);
});
