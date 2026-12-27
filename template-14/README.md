# Sundown on the Veld

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-111111?style=flat-square)

A fictional outdoor Magaliesberg wedding invitation for Lerato and Daniel, with an immersive ochre-and-indigo veld at sundown.

## Features
- Original full-screen dimensional landscape, scroll-linked camera approach and ceremony scene.
- Carried 3D brass lantern with direct drag/tap/keyboard wick adjustment, lighting the terrain.
- Authentic licensed ring photograph, wedding itinerary, guest FAQ, calendar download and explicit local RSVP review/copy.
- Responsive, keyboard accessible, reduced-motion and no-WebGL fallbacks, security headers and no external runtime requests.

## Project structure
```
src/app/           invitation page, metadata and bespoke styles
src/components/    original WebGL landscape and lantern
src/lib/           typed guest, gesture, camera and calendar utilities
public/templates/  local ring photograph
scripts/           static export CSP and preview server
tests/             unit checks
docs/              design, media and privacy notes
```

## Stack
Next.js App Router, React, TypeScript, Three.js, CSS and local fonts.

## Run locally
Node.js 22.18 or newer.
```sh
cd template-14
npm ci
npm run dev
npm run typecheck
npm test
npm run build
npm run preview
```
[Asset provenance](docs/ASSETS.md) · [Security](docs/SECURITY.md) · [Design rationale](docs/DESIGN.md)
