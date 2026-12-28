# The Wedding Gazette

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-black?style=flat-square)

A standalone fictional wedding invitation shaped as a special-edition newspaper. Turn a genuine curved paper leaf, read the news, explore the celebration and prepare an RSVP with no backend.

## Features

- Original dimensional newsroom and scroll-led camera travel.
- Curved, reversible page control via direct drag, touch and keyboard; reduced-motion and CSS fallback.
- Authentic wedding ring photograph and local variable fonts.
- Guest itinerary, FAQ, calendar download, local RSVP validation, review and explicit copy. No automatic send or persistence.
- Static production export with generated CSP/security headers.

## Project structure

```
src/app/          Invitation routes, styles and metadata
src/components/   Procedural Three.js newsroom and page
src/lib/          Pure gesture, geometry and guest utilities
public/templates/ Optimized local photograph
docs/             Provenance, design, security and test evidence
scripts/          Static export security and preview server
tests/            Unit tests
```

## Run locally

Node 22+, Next.js App Router, React, strict TypeScript and Three.js.

```sh
npm ci
npm run dev
npm run typecheck
npm test
npm run build
npm run preview
```

Open http://localhost:3000. No external services or credentials. See [provenance](docs/ASSETS.md) and [design notes](docs/DESIGN.md).
