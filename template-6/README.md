# Desert Promise

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)

An independent wedding invitation for Amara and Elias, set among the dunes of Namibia. The oversized editorial typography, clay and sand palette and original landscape prints express a quiet celebration under the open sky.

## Features

- Landscape-led responsive layout, distinct typography, and original local raster art.
- A reversible native range interaction traces the couple's story across the dunes with keyboard and touch access.
- Ceremony and reception schedule, calendar download, guest information, and FAQ.
- Review, edit and copy an RSVP for direct sharing; no guest information is sent or persisted.
- Reduced-motion treatment, strict TypeScript, local assets, reproducible builds and static security headers.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/` | App Router entry point and global styles |
| `src/features/desert-promise/` | Invitation content, composition and styles |
| `src/components/` | Interactive path, RSVP and calendar |
| `src/lib/` | RSVP and calendar formatting |
| `public/templates/desert-promise/` | Original WebP artwork |
| `scripts/` | Artwork generator, static server and CSP generator |
| `tests/` | Unit and project checks |
| `docs/` | Security and privacy documentation |

## Technology stack

Next.js, React, strict TypeScript, CSS, Pillow-generated local WebP artwork, Node.js and npm. Locally bundled Italiana and Urbanist fonts are available under SIL Open Font License from Fontsource. No backend or third-party runtime requests.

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

For production, serve the contents of `out/` with the generated per-page policy and security headers. See [SECURITY.md](docs/SECURITY.md).

All celebration details are fictional and may be adapted for a real invitation. Artwork is original and reproducible with `python scripts/create-artwork.py` (Pillow).
