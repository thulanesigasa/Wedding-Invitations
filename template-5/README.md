# A Classic Affair

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square&logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript)
![Template](https://img.shields.io/badge/Template-05-182B3D?style=flat-square)

A standalone formal wedding invitation for Elena and James. Deep navy, pearl stationery, original ink artwork of their fictional country house and tactile wax-sealed invitation set the tone for a timeless celebration.

## Features

- Tap or click the wax seal to lift the envelope flap and slide out a formal invitation. The reversible sequence uses spatially consistent paper folds and a rising letter; the main wedding content never depends on the animation.
- Date, story, ceremony and reception itinerary, travel guidance and accessible FAQ.
- Calendar download, local RSVP acceptance/decline, review, edit and copy.
- Responsive composition, local typography, accessible native controls and reduced-motion support.
- Static export with strict TypeScript and generated Content Security Policy; no backend, analytics or guest-data persistence/transmission.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/` | Root route, local fonts, metadata, global styles |
| `src/features/classic-affair/` | Bespoke formal stationery composition, content, styles |
| `src/components/` | Sealed invitation, calendar download and RSVP |
| `src/lib/` | Typed calendar and RSVP validation |
| `public/templates/classic-affair/` | Original local ink engraving |
| `scripts/` | Static security headers, local server, optional artwork generator |
| `tests/` | Automated calendar, RSVP and interaction-contract tests |
| `docs/` | Security guidance |

## Technology stack

Next.js App Router, React 19, strict TypeScript, CSS, Node.js, npm and local Fontsource Libre Caslon Display / Gantari (SIL Open Font License 1.1, included with the pinned packages). The artwork is generated offline with an optional Python/Pillow script; Python is not a website runtime dependency.

The project follows the repository AGENTS.md, especially the original composition and motion requirements. The tactile envelope uses CSS transform and clipped paper folds rather than an external animation library. Its native button supports touch, keyboard and reduced motion.

## Run locally

Node.js 22.18 or later; from this folder:

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Validate and preview static production output:

```bash
npm run typecheck
npm test
npm run build
npm audit --omit=dev --audit-level=high
npm run preview
```

See [security](docs/SECURITY.md). All couple, venue and event details are fictional; edit `src/features/classic-affair/content.ts` and the invitation composition before client use.

## Release verification

- Clean npm install, strict TypeScript, ten automated tests, static production build and dependency audit (zero reported vulnerabilities).
- Actual production Chromium at 1440×900, 768×1024, 390×844, 320×740 and 844×390, with touch, keyboard, rapid reversible motion, responsive no-overflow layout, FAQ, calendar file, RSVP acceptance/decline/review/edit/copy and focus checks. Reduced-motion viewport confirmed separately.
- No outside requests or guest storage, and a valid native no-JavaScript RSVP was blocked by the production CSP before transmitting information. Actual silent browser recording shows the stationery opening and closing.
