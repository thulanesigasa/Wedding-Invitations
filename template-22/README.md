# Heritage & Home
![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-3c3026?style=flat-square)
An independent textile-inspired wedding invitation for Amara & Elias, with an original 3D timber handloom, directly moved wooden shuttle and genuine rings-on-woven-surface photograph.

## Features
- Original workshop with 1,280 instanced weaving crossings, reversible shuttle gesture and scroll camera.
- Responsive composition, keyboard slider, reduced-motion and static fallback.
- Story, schedule, guest FAQ, calendar download and review/copy-only RSVP. No backend, data persistence or transmission.
- Static production output, hash-based CSP, strict TypeScript and unit/browser validation.

## Structure
`src/app` invitation and styles, `src/components` scene, `src/lib` typed interaction/calendar/guest validation, `public` local assets, `tests`, `scripts`, `docs`.

## Run
Node.js 22.18 or newer.
```sh
cd template-22
npm ci
npm run dev
```
```sh
npm run typecheck
npm test
npm run build
npm run preview
npm audit --omit=dev --audit-level=high
```
The preview server applies generated security headers; production operators must configure equivalent headers. See [Design](docs/DESIGN.md), [Assets](docs/ASSETS.md), [Security](docs/SECURITY.md) and [Verification](docs/VERIFICATION.md). Invitation details are fictional.
