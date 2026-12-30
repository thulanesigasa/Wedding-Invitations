# Winter Assembly

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square) ![React](https://img.shields.io/badge/React-19-20232A?style=flat-square) ![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square) ![Three.js](https://img.shields.io/badge/Three.js-WebGL-203B4B?style=flat-square)

A complete standalone cinematic wedding invitation with an original winter glasshouse, snow-covered trees and interactive lantern winding wheel. Authentic licensed ring photography complements the 3D world. It is a static frontend only, with local review/copy RSVP, calendar and accessible FAQ.

## Features
- Eight reversible pathway lanterns controlled by the physical wheel, with pointer, touch and keyboard slider.
- Scroll camera approach, reduced-motion and no-WebGL static alternative.
- Fictional wedding story, timeline, guest details, local calendar and RSVP.
- No account, network requests, storage or guest-data transmission. Entirely silent.

## Structure
`src/app/` page, styles, metadata; `src/components/` original Three.js scene; `src/lib/` deterministic model and guest response; `public/` local licensed assets; `tests/` domain verification; `scripts/` security and local preview; `docs/` license, privacy and design.

## Run locally
Node 22.18+; independent Next.js App Router, React, strict TypeScript, Three.js and CSS.
```sh
cd template-21
npm ci
npm run dev
npm run typecheck
npm test
npm run build
npm run preview
npm audit --omit=dev --audit-level=high
```
See [design](docs/DESIGN.md), [assets](docs/ASSETS.md) and [security](docs/SECURITY.md).
