# Little White Chapel

![Next.js](https://img.shields.io/badge/Next.js-App_Router-000000?style=flat-square)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-000000?style=flat-square)

An intimate single-column wedding invitation in paper white and charcoal. Guests approach an original dimensional chapel, pull its bell rope and travel down the aisle as they scroll before discovering the celebration details.

## Features
- Original garden, plaster chapel, pitched roof, working bronze bell and nave with pews, high windows and altar.
- Direct drag-and-release bell rope, tap and keyboard equivalent; scroll-driven 3D camera travel, responsive and reduced-motion fallback.
- Genuine licensed wedding-ring photograph presented as a paper keepsake.
- Ceremony itinerary, calendar download and accessible FAQ.
- Local-only RSVP validation, review, edit and copy; no submission or persistence.

## Project structure
- `src/app`: standalone App Router layout, page and CSS.
- `src/components/Chapel.tsx`: original procedural 3D chapel.
- `src/lib`: invitation utilities and gesture math.
- `public`: locally bundled licensed imagery.
- `scripts`: security headers and static preview server.
- `tests`: validation and gesture tests.
- `docs`: photo provenance and privacy.

## Technology stack
Next.js App Router, React, strict TypeScript, Three.js, CSS and locally bundled Fontsource variable fonts. Node 22.18+.

## Run locally
```sh
npm ci
npm run dev
# http://localhost:3000
npm run typecheck
npm test
npm run build
npm run preview
```

See [asset provenance](docs/ASSETS.md) and [security](docs/SECURITY.md). Event details are fictional and customizable. Production uses a static export with hash-based CSP.
