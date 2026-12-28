# Spring in Bloom

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?style=flat-square)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-black?style=flat-square)

A complete standalone frontend wedding invitation in lilac, sage and white. Enter a spring conservatory, tip the physical watering can and watch flowers develop along the flower bed. Authentic ring photography complements the original dimensional scene. The wedding details are fictional; guest information never leaves the page.

## Features
- Scroll-led Three.js camera path, authored flower meshes and reversible direct watering-can interaction with keyboard equivalent.
- Local photography and fonts, responsive desktop/mobile, reduced-motion and non-WebGL fallback.
- Ceremony itinerary, FAQs, calendar download and local RSVP validation/review/copy; no submission or storage.
- Static export with generated CSP/security headers.

## Structure
```
src/app/            Invitation, metadata and styling
src/components/     Editable Three.js scene
src/lib/            Pure gesture, RSVP, calendar helpers
public/templates/   Optimized local photograph
docs/               Design, provenance, security and verification
scripts/            Static preview and CSP
tests/              Unit checks
```

## Technology and local development
Next.js App Router, React, TypeScript, Three.js, Fontsource, Node 22+.

```sh
npm ci
npm run dev
npm run typecheck
npm test
npm run build
npm run preview
```

Open http://localhost:3000. No API keys or backend required. See [media provenance](docs/ASSETS.md) and [design](docs/DESIGN.md).
