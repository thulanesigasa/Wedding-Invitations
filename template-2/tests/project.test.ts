import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
import {celebration,schedule} from '../src/features/coastal-vows/content.ts';
import {makeCalendar} from '../src/lib/calendar.ts';

test('standalone Next.js project has its route, scoped feature, assets, and config',async()=>{
 for(const path of ['next.config.ts','tsconfig.json','package-lock.json','src/app/page.tsx','src/app/layout.tsx','src/features/coastal-vows/CoastalVows.tsx','src/features/coastal-vows/style.css','src/components/CoastalRsvp.tsx','scripts/security-headers.mjs','public/templates/coastal-vows/scene-horizon.webp','public/templates/coastal-vows/scene-shore.webp','public/templates/coastal-vows/scene-terrace.webp','src/features/coastal-vows/keepsake.ts','public/templates/coastal-vows/horizon.webp','public/templates/coastal-vows/shore.webp','public/templates/coastal-vows/terrace.webp','src/features/coastal-vows/shore-scene.ts','src/features/coastal-vows/CoastalJourney.tsx','README.md','docs/SECURITY.md','docs/PHOTO_CREDITS.md'])assert.equal((await stat(path)).isFile(),true,path);
 const p=JSON.parse(await readFile('package.json','utf8'));assert.ok(p.dependencies.next);assert.ok(p.dependencies.react);assert.ok(p.dependencies.three);
 assert.match(await readFile('src/app/page.tsx','utf8'),/CoastalVows/);
});
test('calendar and itinerary refer to the same wedding and arrival time',()=>{
 assert.equal(schedule[0].time,'15:30');assert.equal(celebration.startUtc,'20271211T133000Z');
 assert.match(makeCalendar(celebration),/SUMMARY:Nia and Luca wedding/);
 assert.ok(schedule.every((entry,index)=>index===0||entry.time>schedule[index-1].time));
});
