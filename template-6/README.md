# Desert Promise

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-000000?style=flat-square&logo=threedotjs&logoColor=white)

An independent wedding invitation for Amara and Elias, set among the dunes of Namibia. One original three-dimensional landscape carries the guest from the desert ridge to a lantern-lined acacia ceremony beneath a sculpted linen canopy. The camera follows native scroll (including touch and keyboard), through the same physical space rather than swapping static scenes.

## Features

- Original procedurally modelled dunes, terrain, acacias, rocks, path, lanterns, seats and tensile-cloth ceremony setting with warm directional lighting, fog and real spatial parallax.
- A continuous, reversible camera journey coupled to native scrolling. Rendering is on-demand and pauses when the cinematic route is outside the viewport.
- Responsive editorial captions preserve the complete invitation story. Reduced motion, unavailable WebGL and context loss show equivalent locally captured 3D stills without the scrolling animation.
- Ceremony and reception schedule, calendar download, guest information, FAQ, and review, edit and copy RSVP for direct sharing; no guest data is stored or sent.
- Strict TypeScript, local art/fonts, reproducible build and static security headers.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/` | App Router entry point and global styles |
| `src/features/desert-promise/` | Invitation content, composition and styles |
| `src/features/desert-promise/scene/` | Original terrain/venue geometry, camera route and renderer |
| `src/components/` | Cinematic route lifecycle, RSVP and calendar |
| `src/lib/` | RSVP and calendar formatting |
| `public/templates/desert-promise/` | Local original artwork and equivalent static scene stills |
| `scripts/` | Artwork generator, static server and CSP generator |
| `tests/` | Unit and project checks |
| `docs/` | Security and privacy documentation |

## Technology stack

Next.js, React, strict TypeScript, CSS, Three.js/WebGL 2, local WebP artwork, Node.js and npm. Italiana and Urbanist fonts are bundled locally under the SIL Open Font License from Fontsource. The entire 3D scene is procedural; there are no externally hosted models, textures or fonts, no backend and no third-party runtime requests.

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

For production, serve `out/` with the generated per-page CSP/security headers. See [SECURITY.md](docs/SECURITY.md).

All celebration details are fictional and may be adapted for a real invitation. The artwork and 3D geometry are original. The existing illustrated guest artwork is reproducible with `python scripts/create-artwork.py` (Pillow); fallback images are actual captures of the scene.
