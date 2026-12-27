# Art Deco Soirée

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-111111?style=flat-square)

An evening wedding invitation for the fictional Nandi and Julian, with original black-and-brass dimensional foyer and ballroom architecture.

## Features
- Physical paired brass doors directly opened by click, drag, touch or keyboard.
- Seamless scroll-linked camera travel through foyer, chandelier tiers, banquet tables and ceremony platform.
- Authentic licensed photographed wedding bands; editorial itinerary, guest guidance and calendar download.
- Accessible RSVP review and explicit response copy; no automated message or guest-data persistence.
- Responsive layouts, reduced-motion/no-WebGL fallbacks and static CSP.

## Project structure
```
src/app/           layout, page and bespoke styles
src/components/    original Three.js ballroom
src/lib/           pure gesture, camera, calendar and RSVP utilities
public/templates/  locally optimized photographic asset
scripts/           export CSP and preview server
tests/             unit checks
docs/              provenance, privacy and design notes
```

## Technology stack
Next.js App Router, React, TypeScript, Three.js, CSS, local Fontsource fonts.

## Run locally
Node.js 22.18 or newer.
```sh
cd template-12
npm ci
npm run dev
npm run typecheck
npm test
npm run build
npm run preview
```
See [provenance](docs/ASSETS.md), [privacy](docs/SECURITY.md) and [design rationale](docs/DESIGN.md).
