# Golden Hour

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square&logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript)
![Template](https://img.shields.io/badge/Template-04-86502F?style=flat-square)

A standalone immersive wedding invitation celebrating Mila and Daniel in Stellenbosch. Guests glide from the vineyard hillside down the vines to a floral ceremony arch, then around the candlelit dinner terrace. Apricot, copper, olive and plum, an editorial Bodoni Moda display, and original procedural 3D art give the invitation its own cinematic identity.

## Features

- A continuous locally rendered WebGL vineyard journey. Scroll travels through three actual camera poses with eased, reversible movement, the full landscape remains spatially consistent, and desktop pointer motion subtly shifts the viewpoint.
- The semantic sunlight dial moves the physical sun from ceremony to evening. Lighting, sky, shadows, stars and candlelight respond in the same live 3D scene; guests can keep their chosen time or resume the scroll-driven sunlight.
- Instanced original leaf, trellis, flower, grass, candle and chair geometry keeps the scene lean; an original procedural soil texture adds tactile detail. Rendering runs only during changes and pauses offscreen.
- Responsive static WebP stills remain available without WebGL, with JavaScript disabled or with reduced motion; the invitation text and navigation never depend on the canvas.
- Wedding story, date, ceremony and reception timeline, travel information and accessible FAQ.
- Independent calendar file download, local RSVP acceptance/decline, review, editing and copying.
- Responsive composition, readable labels, native keyboard operation and reduced-motion support.
- Static export, strict TypeScript and generated Content Security Policy. No guest-data transmission, persistence, analytics or backend.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/` | Root route, local fonts, metadata and global styles |
| `src/features/golden-hour/` | Original composition, content and styles |
| `src/components/` | Interactive journey, calendar download and RSVP |
| `src/features/golden-hour/scene/` | Original 3D vineyard, instanced geometry, camera/sun path mathematics |
| `src/lib/` | Typed calendar and RSVP validation utilities |
| `public/templates/golden-hour/` | Original locally generated WebP illustrations |
| `scripts/` | Security policy, local static server, original artwork generator |
| `tests/` | Calendar, RSVP and interaction-contract coverage |
| `docs/` | Security guidance |

## Technology stack

Next.js App Router, React 19, strict TypeScript, Three.js, WebGL, CSS, Node.js, npm, and Fontsource Bodoni Moda / Plus Jakarta Sans (SIL Open Font License 1.1, included with the pinned font packages). Original WebP imagery is generated offline from the optional Python artwork script (Pillow and NumPy); no Python runtime dependency is required for the website.

The design follows the repository's AGENTS.md. Its original continuous 3D scene and scroll choreography draw visual inspiration from [PeachWeb](https://peachweb.io/), [MotionSites](https://motionsites.ai/), and the owner's five cinematic architecture and product-motion references. No third-party model, paid template, video or sound is embedded. Additional interaction references from [60fps](https://60fps.design/), [Motion accessibility guidance](https://motion.dev/docs/react-accessibility), and [shadcn accordion semantics](https://ui.shadcn.com/docs/components/accordion). No component library, external imagery, remote service or copied implementation is necessary.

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

- Pinned npm install, strict typecheck, 13 automated tests, static production build and dependency audit.
- The local artwork and HTML guest information remain accessible independently of the renderer. See the security document for deployment requirements.
- Production Chromium verified live WebGL on desktop 1280 × 800 and phone 390 × 844, scroll camera travel, both dial directions, keyboard and touchscreen input, local calendar download, FAQ, RSVP accept/decline/review/edit/copy, and empty guest-data storage. Reduced-motion layouts at 320 × 740, 768 × 1024, and 844 × 390, plus unavailable WebGL, rendered the still fallback. With JavaScript disabled, native RSVP submission was blocked by CSP before making a network POST. The browser was tested with a software WebGL renderer; physical GPUs and handsets were not accessed.
