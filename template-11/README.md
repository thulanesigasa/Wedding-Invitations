# Tropical Union
![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-111111?style=flat-square)

A coastal tropical garden wedding invitation for Amara and Luca. Emerald, coral and ivory combine living original dimensional foliage, a walk through an open wedding pavilion and a real ring photograph.

## Features
- Scroll-linked camera advances through palms, garden paths, seats and an altar.
- Click, drag or use keyboard arrows on the hibiscus to open its hinged petals.
- Authentic ring keepsake, local calendar download, itinerary and native guest FAQs.
- Accessible, local-only RSVP review and explicit copy; no account, guest data services or transmission.
- Reduced-motion and non-WebGL fallback, responsive, static exported CSP/security headers.

## Project structure
```
src/app/           layout, page and bespoke styles
src/components/    original Three.js garden
src/lib/           pure RSVP, calendar and gesture utilities
public/templates/  locally optimized ring photograph
scripts/           CSP and preview server
tests/             functional unit checks
docs/              licensing, privacy and design rationale
```
## Technology stack
Next.js App Router, React, strict TypeScript, Three.js, CSS and local Fontsource fonts. All fictional content editable in source.

## Run locally
Node.js 22.18 or newer.
```sh
cd template-11
npm ci
npm run dev
npm run typecheck
npm test
npm run build
npm run preview
```
See [asset provenance](docs/ASSETS.md), [security and privacy](docs/SECURITY.md) and [design notes](docs/DESIGN.md).
