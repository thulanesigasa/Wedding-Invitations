# The Grand Reception
![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square) ![React](https://img.shields.io/badge/React-19-20232A?style=flat-square) ![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square)

A standalone cinematic wedding invitation for a formal evening in the Cape Winelands, featuring an original dimensional reception hall, directly unrolled ceremonial runner, genuine photographed rings, and practical guest information.

## Features
- Original Three.js hall with six set tables, tall arches, a head table, chandeliers and reversible velvet runner.
- Real local ring photograph, locally licensed type, responsive editorial hierarchy, reduced-motion and static scene alternatives.
- Local calendar download, FAQ, reviewable/copyable RSVP preparation. No backend, tracking, guest storage or transmissions.
- Strict typed React, Next.js static export, generated CSP and independent deterministic unit tests.

## Project structure
- `src/app/`: independent root invitation and styles.
- `src/components/`: original dimensional hall renderer.
- `src/lib/`: deterministic runner/camera, response and calendar helpers.
- `public/`: licensed imagery, type notices and original capture assets.
- `scripts/`, `tests/`, `docs/`: static preview server, CSP, checks and asset/design evidence.

## Run locally
Node.js 22.18 or newer.
```sh
npm ci
npm run dev
```
Visit http://localhost:3000.
```sh
npm run typecheck
npm test
npm run build
npm run preview
```
The preview server applies the generated response headers. See [design](docs/DESIGN.md), [asset provenance](docs/ASSETS.md), and [security](docs/SECURITY.md). Names, venue and event details are illustrative; no real RSVP is sent.
