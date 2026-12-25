# Desert Promise

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-000000?style=flat-square&logo=threedotjs&logoColor=white)

An independent wedding invitation for Amara and Elias, set among the dunes of Namibia. An original animated 3D Namib landscape carries visitors from the dunes to a modelled lantern-lit ceremony. A real macro gold-ring photograph enters as one dimensional foreground moment, and authentic destination, ceremony and camp photographs accompany the practical information. Native scroll controls one continuous reversible 3D camera, rather than an automatically playing slideshow.

## Features

- Real, licensed photographs of Sossusvlei dunes, gold wedding rings, a floral wedding arch and a lantern-lined desert camp.
- Original Three.js modelled dune terrain, acacias, meandering trail, ceremony canopy and seating, with physical light and scroll-linked camera depth. A single actual-ring macro print arcs into the foreground, with a clean print edge, grounded shadow, spatial perspective and an interruptible scroll-controlled reveal. The background never switches to a photo slideshow.
- Responsive editorial captions, native touch and keyboard scroll, reversible movement and on-demand rendering paused off screen.
- Reduced-motion, no-WebGL and context-loss alternatives show equivalent stills from the original world, the ring photograph and practical-information photographs without animation.
- Full ceremony/reception itinerary, guest information, calendar download, FAQ, and local RSVP review, edit and copy. The website never sends or stores guest responses.
- Strict TypeScript, local fonts and photo assets, reproducible dependency lockfile, static production export and security headers.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/` | App Router entry point and global styles |
| `src/features/desert-promise/` | Invitation content, composition and styles |
| `src/features/desert-promise/scene/` | Original terrain and venue geometry, continuous camera and foreground photo pose |
| `src/components/` | Cinematic route lifecycle, RSVP and calendar |
| `src/lib/` | RSVP and calendar formatting |
| `public/templates/desert-promise/` | Optimized real local photographs and equivalent original scene stills |
| `scripts/` | Static server and CSP generator |
| `tests/` | Unit and project checks |
| `docs/` | Security/privacy and [exact photography sources/licenses](docs/PHOTO-SOURCES.md) |

## Technology stack

Next.js, React, strict TypeScript, CSS, Three.js/WebGL 2, locally bundled WebP photographs and scene stills, Node.js and npm. Italiana and Urbanist fonts are bundled locally under the SIL Open Font License from Fontsource. All photograph credits, sources, modifications and licenses are documented in [PHOTO-SOURCES.md](docs/PHOTO-SOURCES.md). No backend or external runtime requests.

## Run locally

Use Node.js 22.18 or later.

```bash
cd template-6
npm ci
npm run dev
```

Open http://localhost:3000.

```bash
npm run typecheck
npm test
npm run build
npm audit --omit=dev --audit-level=high
npm run preview
```

For production, serve `out/` with the generated per-page CSP/security headers. See [SECURITY.md](docs/SECURITY.md). Celebration details are fictional and photographs illustrate the atmosphere, not the actual venue or couple.

