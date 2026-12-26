# The Velvet Evening
![Next.js](https://img.shields.io/badge/Next.js-App_Router-000000?style=flat-square)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-000000?style=flat-square)

A theatre-inspired wedding invitation in aubergine velvet and champagne. It places original interactive 3D space behind restrained theatre-programme typography and a genuine licensed wedding-ring photograph.
## Features
- Scroll-driven camera travel through architectural arches, shaded velvet curtains, chandelier and stage candlelight.
- Tactile curtain tassel opens or closes the pleated 3D panels with direct left/right pull or click; reachable keyboard button and reduced-motion static fallback.
- Fictional ceremony programme, guest information, accessible FAQ and calendar download.
- Local-only RSVP review, edit and clipboard copy; no submission, persistence, or analytics.
- Responsive static production export with strict CSP, locally hosted art and fonts, WebGL fallback and bounded render cost.
## Project structure
- `src/app`: independent Next.js layout, page and responsive styling
- `src/components`: procedural WebGL theatre and fallback
- `src/lib`: invitation data, local validation, curtain response math and calendar utilities
- `public`: licensed optimized foreground imagery
- `scripts`: static preview and CSP header generation
- `tests`: Node test suite
- `docs`: asset provenance and security model
## Technology stack
Next.js App Router, React, strict TypeScript, Three.js and CSS. Node 22.18+.
## Local development
```sh
npm ci
npm run dev
# http://localhost:3000
npm run typecheck
npm test
npm run build
npm run preview
```
See [security](docs/SECURITY.md) and [assets](docs/ASSETS.md). All wedding details are fictional and intended for customization.

## Verification
Clean install, strict TypeScript, 14 unit tests, static CSP export, production audit (zero vulnerabilities), real Chromium at 320, 390, 768 and 1440 pixels with WebGL, gesture/keyboard, RSVP review/edit/copy, calendar download, FAQ, and explicit no-WebGL/reduced-motion fallbacks. No external runtime requests, client errors or horizontal overflow in normal tests.
