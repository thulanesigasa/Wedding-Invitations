# Golden Hour

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square&logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript)
![Template](https://img.shields.io/badge/Template-04-86502F?style=flat-square)

A standalone warm cinematic wedding invitation celebrating Mila and Daniel in Stellenbosch. Apricot and bronze, elegant Bodoni Moda display typography, Plus Jakarta Sans, and original illustrated local landscape imagery give this invitation a distinct editorial rhythm.

## Features

- A cinematic landscape shifts from late afternoon to candlelit evening when guests move the sun dial. The semantic toggle follows an arc, and the scene uses a reversible 720 ms masked reveal. The full wedding itinerary remains available independently.
- Wedding story, date, ceremony and reception timeline, travel information and accessible FAQ.
- Independent calendar file download, local RSVP acceptance/decline, review, editing and copying.
- Responsive composition, readable labels, native keyboard operation and reduced-motion support.
- Static export, strict TypeScript and generated Content Security Policy. No guest-data transmission, persistence, analytics or backend.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/` | Root route, local fonts, metadata and global styles |
| `src/features/golden-hour/` | Original composition, content and styles |
| `src/components/` | Sunset dial, calendar download and RSVP |
| `src/lib/` | Typed calendar and RSVP validation utilities |
| `public/templates/golden-hour/` | Original locally generated WebP illustrations |
| `scripts/` | Security policy, local static server, original artwork generator |
| `tests/` | Calendar, RSVP and interaction-contract coverage |
| `docs/` | Security guidance |

## Technology stack

Next.js App Router, React 19, strict TypeScript, CSS, Node.js, npm, and Fontsource Bodoni Moda / Plus Jakarta Sans (SIL Open Font License 1.1, included with the pinned font packages). Original WebP imagery is generated offline from the optional Python artwork script (Pillow and NumPy); no Python runtime dependency is required for the website.

The design follows the repository's AGENTS.md and draws on interaction references from [60fps](https://60fps.design/), [Motion accessibility guidance](https://motion.dev/docs/react-accessibility), and [shadcn accordion semantics](https://ui.shadcn.com/docs/components/accordion). No component library, external imagery or copied implementation is necessary.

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

- Pinned npm install, strict type checking, ten automated tests, static build and dependency audit (zero reported vulnerabilities).
- Actual production Chromium at 1440×900, 768×1024, 390×844, 320×740 and 844×390, plus reduced-motion at 390×844. Tested both scene directions, direct touch, Space/Enter, rapid reversals, focus, calendar download, FAQ keyboard operation, RSVP acceptance/decline/review/edit/copy, no guest storage or outside requests.
- With JavaScript disabled, a valid native RSVP submission was blocked by CSP before making a request. Actual silent browser capture shows the sunset dial and reversible masked scene changes.
