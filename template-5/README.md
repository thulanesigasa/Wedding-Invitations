# A Classic Affair

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square&logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-182B3D?style=flat-square&logo=threedotjs)
![Template](https://img.shields.io/badge/Template-05-182B3D?style=flat-square)

A standalone classic wedding invitation for Elena and James. Deep navy, pearl stationery, an original architectural engraving and a cinematic three-dimensional wedding keepsake set the tone for a timeless celebration.

## Features

- A full-width persistent 3D scene with an original velvet ring case, brass fittings, polished gold and platinum rings, a faceted diamond and studio lighting. Open or close the case using its physical surface or the accessible invitation control.
- Scroll from the personal invitation to the ceremony and the couple's story as the camera and rings move through their continuous scene. The optical perspective, occlusion, ring orientation and light change together; scrolling backwards reverses the journey.
- WebGL is progressively enhanced. Static original scene artwork presents the same invitation states when WebGL fails, JavaScript is disabled, or reduced motion is requested. The guest information is ordinary HTML, never hidden behind the 3D interaction.
- Date, story, ceremony and reception itinerary, travel guidance and an accessible FAQ.
- Calendar download, local RSVP acceptance/decline, review, edit and copy.
- Responsive layout, local typography and reduced-motion support.
- Static export with strict TypeScript and generated Content Security Policy; no backend, analytics or guest-data persistence/transmission.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/` | Root route, local fonts, metadata, global styles |
| `src/features/classic-affair/` | Invitation content, styling, scroll journey, procedural 3D scene and camera pose logic |
| `src/components/` | Calendar download and RSVP |
| `src/lib/` | Typed calendar and RSVP validation |
| `public/templates/classic-affair/` | Original fallback scene artwork and ink engraving |
| `scripts/` | Static security headers, local server, optional artwork generator |
| `tests/` | Automated motion, calendar, RSVP and privacy-contract tests |
| `docs/` | Security guidance |

## Technology stack

Next.js App Router, React 19, strict TypeScript, Three.js (local WebGL renderer, procedural geometry, textures and lighting), CSS, Node.js, npm and local Fontsource Libre Caslon Display / Gantari (SIL Open Font License 1.1, included with the pinned packages). The engraving is generated offline with an optional Python/Pillow script; Python is not a website runtime dependency.

The original 3D scene takes general inspiration from PeachWeb's scroll-triggered dimensional experiences and MotionSites' cinematic object-led layouts, without reusing their assets, models, code, branding or music. The scene loads lazily, limits pixel ratio, suspends rendering outside the viewport and disposes its GPU resources on teardown.

## Run locally

Node.js 22.18 or later; from this folder:

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Validate and preview static production output:

```bash
npm run typecheck
npm test
npm run build
npm audit --omit=dev --audit-level=high
npm run preview
```

See [security](docs/SECURITY.md). All couple, venue and event details are fictional; edit `src/features/classic-affair/content.ts` and the invitation composition before client use.

## Release verification

- Clean npm install, strict TypeScript, 13 automated checks, static production build and production dependency audit.
- Production Chromium exercised at 1440×900, 768×1024, 390×844, 320×740 and 844×390, with native touch/keyboard case interaction, responsive framing, scrolling between scenes, FAQ, calendar file and RSVP acceptance/decline/review/edit/copy.
- No outside runtime requests or guest data storage/transmission; the no-script native form submission is blocked by Content Security Policy. WebGL-disabled and reduced-motion clients retain the original still artwork and the wedding information.
