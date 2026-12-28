# Modern Monogram
![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-111111?style=flat-square)

A fictional cream-and-espresso invitation for Elena and Samuel. Its original tactile letterpress backdrop lets guests physically impress their initials in paper, then travel toward the impression.

## Features
- Authored dimensional press, brass lever, cast iron platen, cotton paper, studio lighting and scroll-linked camera.
- Direct handle drag/tap/keyboard and clear physical reveal and keyboard reset, reduced-motion and static non-WebGL equivalent.
- Authentic licensed photographed rings, guest itinerary, local calendar download, FAQ and explicit local RSVP review/copy.
- Independent static export, responsive type, local fonts/assets, CSP and no external runtime transmission.

## Project structure
```
src/app          invitation page, layout, local styles
src/components   Three.js letterpress and scene
src/lib          guest validation, calendar and gesture helpers
public/templates locally bundled authentic photograph
tests            logic tests
scripts          static CSP and preview server
docs             media provenance, verification and privacy
```

## Stack
Next.js App Router, React, strict TypeScript, Three.js, CSS, Fontsource.

## Run locally
Node.js 22.18 or newer.
```sh
cd template-15
npm ci
npm run dev
npm run typecheck
npm test
npm run build
npm run preview
```
Open localhost:3000. See [media and provenance](docs/ASSETS.md), [security](docs/SECURITY.md) and [design](docs/DESIGN.md).
