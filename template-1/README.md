# The Garden Letter

![Next.js](https://img.shields.io/badge/Next.js-16.5-App_Router?style=flat-square&logo=nextdotjs&logoColor=white&color=000000)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-22.18%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Template](https://img.shields.io/badge/Template-01-405843?style=flat-square)

The Garden Letter is a standalone wedding invitation website composed for an intimate garden celebration. A forest-green cinematic opening reveals hand-built three-dimensional roses, a wax-sealed envelope and a continuous garden arch. Open the letter directly, move your pointer for subtle perspective, or scroll to travel into the garden. The original editorial invitation remains accessible below with locally bundled Cormorant Garamond and DM Sans.

## Features

- Original Three.js WebGL scene with dimensional petal geometry, wax seal, scroll-linked camera and tactile opening; static CSS artwork fallback.
- Complete invitation, personal story, ceremony and reception schedule, guest guidance and FAQ.
- Downloadable calendar event and interactive RSVP review and copy flow.
- Responsive, keyboard-accessible layouts, reduced-motion support, local OFL typography and original artwork; offscreen rendering suspension and device-capped pixel density.
- Next.js App Router metadata and static production output with page-specific Content Security Policy.
- No backend, accounts, analytics, data persistence or automatic RSVP transmission.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/` | Root invitation route, document layout, metadata, icon and global CSS |
| `src/features/garden-letter/` | Template-specific React composition, typed content, motion math, WebGL scene and scoped styles |
| `src/components/` | RSVP form, calendar export and vector icon |
| `src/lib/` | Typed RSVP formatting and calendar serialization |
| `public/templates/garden-letter/` | Original botanical artwork |
| `scripts/` | Production security-header generation and local preview |
| `tests/` | RSVP, calendar, bounded scroll state and standalone project validation |
| `docs/` | Security and production guidance |

## Technology stack

Next.js 16, React 19, TypeScript, Three.js (local WebGL geometry and lighting), scoped CSS, locally bundled Fontsource variable fonts (Cormorant Garamond and DM Sans, SIL Open Font License), local SVG artwork, Node.js 22.18+ and npm. The website is a static export, with client-only React components for interactive functionality.

The redesign follows the [collection design standards](../AGENTS.md), including the six requested design-skill sources.

## Run locally

Prerequisite: Node.js 22.18 or newer. From this directory:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). This template runs independently of every other folder.

### Production and validation

```bash
npm run typecheck
npm test
npm run build
npm run preview
```

The production output is `out/`; see [Security and privacy](docs/SECURITY.md) for the host response-header requirements. The couple, venue and details are fictional and customizable.
