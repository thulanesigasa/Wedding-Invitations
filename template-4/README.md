# Golden Hour

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square&logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript)
![Template](https://img.shields.io/badge/Template-04-86502F?style=flat-square)

A standalone immersive wedding invitation celebrating Mila and Daniel in Stellenbosch. The primary experience is now a cinematic photographic journey through real South African Winelands, a floral ceremony arch, two gold wedding rings and a candlelit reception. The original interactive 3D garden remains available as a secondary view. Apricot, copper and warm plum pair with Bodoni Moda display typography and local photography.

## Features

- Genuine photographer-sourced, optimized local wedding photographs occupy the entire screen. Scroll travels through a continuous four-shot photographic sequence with reversible depth, light grading and subtle pointer motion.
- The physical sunlight dial adjusts photographic atmosphere from ceremony to evening, or the natural scroll journey if released. This is a visual simulation, not a claim that the images depict a real event or the fictional estate.
- An optional original locally rendered WebGL vineyard journey with three spatial camera poses, physically animated sunlight, shadows, stars and candlelight. The 3D engine is loaded only if a guest chooses the garden.
- Wedding story, date, ceremony and reception itinerary, travel and accessible FAQ. Independent calendar file download, local RSVP accept/decline/review/edit/copy.
- Responsive, native keyboard and touch controls, photography for no-WebGL, and an independent still-photo reading flow for reduced motion or JavaScript-disabled browsers.
- Static export, strict TypeScript and generated Content Security Policy. No guest-data transmission, persistence, analytics, backend or remote runtime assets.
- [Photographic credits and license](docs/PHOTO-CREDITS.md): four genuine pictures, not AI-generated images. Photo subjects are illustrative rather than the fictional named people or venue.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/` | Root route, local fonts, metadata and global styles |
| `src/features/golden-hour/` | Original composition, content and styles |
| `src/components/` | Interactive journey, calendar download and RSVP |
| `src/features/golden-hour/scene/` | Original 3D vineyard, instanced geometry, camera/sun path and photographic sequencing |
| `src/lib/` | Typed calendar and RSVP validation utilities |
| `public/templates/golden-hour/` | Optimized licensed WebP photographs, legacy illustrative assets and static stylesheet |
| `scripts/` | Security policy, local static server, original artwork generator |
| `tests/` | Calendar, RSVP and interaction-contract coverage |
| `docs/` | Security and photographic license guidance |

## Technology stack

Next.js App Router, React 19, strict TypeScript, Three.js, WebGL, CSS, Node.js, npm, and Fontsource Bodoni Moda / Plus Jakarta Sans (SIL Open Font License 1.1, included with the pinned font packages). Photographs are locally optimized WebP; attribution is recorded in the image credits. Legacy illustrations are retained for source continuity; no Python runtime dependency is required for the website.

The design follows the repository's AGENTS.md. Its original continuous 3D scene and scroll choreography draw visual inspiration from [PeachWeb](https://peachweb.io/), [MotionSites](https://motionsites.ai/), and the owner's five cinematic architecture and product-motion references. No third-party model, paid template, video or sound is embedded; only the documented licensed photographs are used. Additional interaction references from [60fps](https://60fps.design/), [Motion accessibility guidance](https://motion.dev/docs/react-accessibility), and [shadcn accordion semantics](https://ui.shadcn.com/docs/components/accordion). No component library, external imagery, remote service or copied implementation is necessary.

## Run locally

From this folder, Node.js 22.18 or later:

```bash
npm ci
npm run dev
```

Open http://localhost:3000. For a production preview and release validation:

```bash
npm run typecheck
npm test
npm run build
npm audit --omit=dev --audit-level=high
npm run preview
```

See [security](docs/SECURITY.md) before hosting. Couple, venue and details are fictional; change them in `src/features/golden-hour/content.ts`.

## Release verification

- Pinned npm install, strict typecheck, 16 automated tests, static production build and dependency audit.
- Original photographs and native HTML guest information remain independently accessible without the optional WebGL renderer. See [security](docs/SECURITY.md) and [photographic credits](docs/PHOTO-CREDITS.md).
- Actual production Chromium: 1280 × 800 full photographic journey forwards and backwards, local photo grading in both directions, original optional WebGL garden and return, native keyboard dial, local RSVP paths, FAQ, calendar and credits. At 390 × 844 the real ring portrait has a dedicated unobstructed stage and daylight dial supports touchscreen operation. Reduced-motion static photo layouts checked at 320 × 740, 768 × 1024 and 844 × 390; unavailable WebGL returns to photographs and a JavaScript-disabled browser retains visible photographs and CSP-blocked native RSVP. No external runtime requests, guest storage or uncaught browser errors in the checked interactive flow. Physical devices were not accessed; Chromium used software WebGL.
