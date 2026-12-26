# Mountain Weekend

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square&logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-24372b?style=flat-square)

An immersive mountain wedding invitation with a cinematic valley, real ring photography and an intimate weekend journal. Details are fictional and customizable.

## Features
- Original procedural mountain terrain, conifer forest, lake and ceremony terrace with scroll-driven camera travel and pointer parallax.
- Tactile folding keepsake with authentic locally licensed ring photography.
- Responsive weekend itinerary, travel guidance, FAQ, local calendar file, and private RSVP review/copy.
- Reduced motion, keyboard access, static landscape fallback, no third-party runtime assets or guest-data transmission.

## Project structure
- `src/app/` — invitation, layout and styles
- `src/components/` — dimensional valley
- `src/lib/` — itinerary, reply validation and calendar
- `public/templates/mountain-weekend/` — local imagery
- `tests/` — functional tests
- `scripts/` — security headers and static preview
- `docs/` — media licenses and privacy

## Technology stack
Next.js App Router, React, strict TypeScript, Three.js, CSS, Fontsource, Node.js 22.18+ and npm.

## Run locally
```bash
cd Wedding-Invitations/template-8
npm ci
npm run dev
```
Open http://localhost:3000.

```bash
npm run typecheck
npm test
npm run build
npm run preview
npm audit --omit=dev --audit-level=high
```
See [asset attribution](docs/ASSETS.md) and [security notes](docs/SECURITY.md).
