# The Vinyl Invitation

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-262626?style=flat-square)

An editorial wedding invitation set in a warm, original archive of record sleeves. A dimensional record can be pulled out and pushed back by direct gesture; the desktop camera follows the archive along scroll. The site is entirely silent, using original graphic art and a genuine wedding ring photograph as a foreground keepsake. The celebration details are fictional and can be replaced.

## Features
- Interactive Three.js archive, directly manipulated sleeve, touch and accessible keyboard equivalents.
- Purposeful responsive typography, genuine credited ring photograph, reduced-motion and offline static scene fallbacks.
- Wedding story, itinerary, guest FAQ, downloadable local calendar attachment, validated RSVP review and copy. Nothing is automatically sent or stored.
- Independent static export with hash-based CSP, local fonts and assets. No backend, tracking, remote runtime requests or audio.

## Project structure
| Directory | Purpose |
| --- | --- |
| `src/app/` | Responsive invitation, metadata, local styles |
| `src/components/` | Original 3D archive and object interaction |
| `src/lib/` | Typed wedding domain, physical geometry transforms, validation |
| `public/fonts/` | Local open-licensed fonts and license texts |
| `public/vinyl/` | Ring photograph and original static fallback captures |
| `scripts/` | Security headers, static preview server and browser checks |
| `tests/` | Domain and interaction tests |
| `docs/` | Design, security, asset provenance and verification |

## Technology stack
Next.js App Router, React 19, strict TypeScript, Three.js, CSS, Node.js and npm. Independent package lock. Local-only, static architecture.

## Run locally
Requires Node.js 22.18 or newer.
```bash
cd template-20
npm ci
npm run dev
```
Open http://localhost:3000. Production checks:
```bash
npm run typecheck
npm test
npm run build
npm audit --omit=dev --audit-level=high
npm run preview
```
`npm run preview` serves the generated `out/` directory and applies the exported security headers. For deployment, serve the static files with equivalent HTTP headers. [Asset provenance](docs/ASSETS.md) · [Design](docs/DESIGN.md) · [Security](docs/SECURITY.md).

[Verification](docs/VERIFICATION.md) · [Actual browser screenshot](docs/preview.webp)
