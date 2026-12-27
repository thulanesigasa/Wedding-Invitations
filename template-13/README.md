# Country Table
![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-111111?style=flat-square)

An intimate fictional countryside wedding invitation for Amara and Theo, with an orchard banquet and a tactile keepsake.

## Features
- Original dimensional outdoor banquet with a scroll-led camera journey and responsive scene-first mobile layout.
- Place-card reveal by tap, drag or keyboard, with authentic licensed wedding rings photograph and synchronized 3D place card.
- Editorial itinerary, guest guidance, calendar download and local RSVP preparation with explicit copy.
- Accessible controls, reduced motion, no-WebGL fallback and frontend-only static export with hash-based CSP.

## Project structure
```
src/app/          page, layout and bespoke styles
src/components/   original Three.js banquet
src/lib/          pure gesture, camera, calendar and RSVP utilities
public/templates/ local optimized photograph
scripts/          static export CSP and preview
tests/            unit checks
docs/             provenance, design, privacy
```

## Technology stack
Next.js App Router, React, strict TypeScript, Three.js, CSS, local Fontsource fonts.

## Run locally
Node.js 22.18 or newer.
```sh
cd template-13
npm ci
npm run dev
npm run typecheck
npm test
npm run build
npm run preview
```
[Asset provenance](docs/ASSETS.md) · [Privacy](docs/SECURITY.md) · [Design rationale](docs/DESIGN.md)
