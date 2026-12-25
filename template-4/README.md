# Golden Hour

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square&logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript)
![Template](https://img.shields.io/badge/Template-04-86502F?style=flat-square)

A standalone immersive wedding invitation celebrating Mila and Daniel in Stellenbosch. The original interactive vineyard, floral ceremony arch and candlelit garden form the continuous cinematic 3D background. Real gold wedding rings travel above the landscape in one circular sun-glass photographic keepsake, and authentic wedding photographs accompany the native invitation details.

## Features

- Original local WebGL vineyard as the default immersive backdrop. Scroll physically moves the camera from the hillside through the vines to the ceremony arch and reception tables. A semantic sunlight dial changes the actual scene's sky, shadows, directional light, candlelight and stars; it also supports manual keyboard and touch operation.
- One continuous foreground photographic keepsake. Its real gold-band photograph remains crisp inside a simple circular sun-glass aperture. The rim and subtle luminosity follow the sunlight dial, while the object moves along a reversible path into the story stage with bounded pointer tilt. It recedes before the reception rather than obscuring the landscape.
- Genuine licensed photographic details: real gold wedding bands, floral ceremony arch, South African vineyard and candlelit dinner photographs are retained locally and credited. A dedicated mobile image beat preserves the rings without covering the 3D environment.
- Wedding story, date, ceremony and reception itinerary, travel and accessible FAQ. Independent calendar download, local RSVP accept/decline/review/edit/copy.
- Responsive, native keyboard and touch controls. Real still photography remains independently available without WebGL, without JavaScript or with reduced motion; native content is never gated behind the renderer.
- Static export, strict TypeScript and generated Content Security Policy. No guest-data transmission, persistence, analytics, backend, music or remote runtime assets.
- [Photographic credits and license](docs/PHOTO-CREDITS.md): four genuine pictures, not AI-added imagery. Photo subjects are illustrative rather than the fictional named people or venue.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/` | Root route, local fonts, metadata and global styles |
| `src/features/golden-hour/` | Original composition, content and styles |
| `src/components/` | Interactive journey, calendar download and RSVP |
| `src/features/golden-hour/scene/` | Original 3D vineyard, instanced geometry, camera/sun path, moving photo keepsake and still-photo sequencing |
| `src/lib/` | Typed calendar and RSVP validation utilities |
| `public/templates/golden-hour/` | Optimized licensed WebP photographs, local illustrations and static stylesheet |
| `scripts/` | Security policy, local static server, original artwork generator |
| `tests/` | Calendar, RSVP and interaction-contract coverage |
| `docs/` | Security and photographic license guidance |

## Technology stack

Next.js App Router, React 19, strict TypeScript, Three.js, WebGL, CSS, Node.js, npm, and Fontsource Bodoni Moda / Plus Jakarta Sans (SIL Open Font License 1.1, included with the pinned font packages). Photographs are locally optimized WebP; attribution is recorded in the image credits. Legacy illustrations are retained for source continuity; no Python runtime dependency is required for the website.

The design follows the repository's AGENTS.md. Its original continuous 3D scene and scroll choreography draw visual inspiration from [PeachWeb](https://peachweb.io/), [MotionSites](https://motionsites.ai/), and the owner's five cinematic architecture and product-motion references. No third-party model, paid template, video or sound is embedded; only the documented licensed photographs are used. Additional interaction references from [60fps](https://60fps.design/), [Motion accessibility guidance](https://motion.dev/docs/react-accessibility), and [shadcn accordion semantics](https://ui.shadcn.com/docs/components/accordion). No component library, external imagery, remote service or copied implementation is necessary.

## Run locally

From this folder, Node.js 22.18 or later:

```bash
npm ci
npm run dev
```

Open http://localhost:3000. For a production preview and release validation:

```bash
npm run typecheck
npm test
npm run build
npm audit --omit=dev --audit-level=high
npm run preview
```

See [security](docs/SECURITY.md) before hosting. Couple, venue and details are fictional; change them in `src/features/golden-hour/content.ts`.

## Release verification

- Pinned npm install, strict typecheck, 19 automated tests, static production build and dependency audit.
- Authentic photographs and native HTML guest information remain independently accessible without the WebGL renderer. See [security](docs/SECURITY.md) and [photographic credits](docs/PHOTO-CREDITS.md).
