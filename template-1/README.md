# The Garden Letter

![Next.js](https://img.shields.io/badge/Next.js-16.5-App_Router?style=flat-square&logo=nextdotjs&logoColor=white&color=000000)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-22.18%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Template](https://img.shields.io/badge/Template-01-405843?style=flat-square)

The Garden Letter is a standalone wedding invitation website composed for an intimate garden celebration. A forest-green cinematic opening layers genuine photographed wedding rings, fresh roses, and a garden ceremony beneath a bespoke interactive wax-sealed letter. The opening invites direct interaction, pointer perspective and a continuous scroll-scrubbed photographic push from the rings into the aisle; the invitation stays readable below with locally bundled Cormorant Garamond and DM Sans.

## Features

- Genuine, locally optimized wedding photography with scroll-linked optical motion, separate dimensional wax-sealed stationery, and a CSS photographic fallback. [Photography credits and licenses](docs/PHOTO-CREDITS.md).
- Complete invitation, personal story, ceremony and reception schedule, guest guidance and FAQ.
- Downloadable calendar event and interactive RSVP review and copy flow.
- Responsive, keyboard-accessible layouts, reduced-motion support, local OFL typography and licensed photography; offscreen rendering suspension and device-capped pixel density.
- Next.js App Router metadata and static production output with page-specific Content Security Policy.
- No backend, accounts, analytics, data persistence or automatic RSVP transmission.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/` | Root invitation route, document layout, metadata, icon and global CSS |
| `src/features/garden-letter/` | Template-specific React composition, typed content, motion math, WebGL scene and scoped styles |
| `src/components/` | RSVP form, calendar export and vector icon |
| `src/lib/` | Typed RSVP formatting and calendar serialization |
| `public/templates/garden-letter/` | Licensed wedding detail photographs and original fallback artwork |
| `scripts/` | Production security-header generation and local preview |
| `tests/` | RSVP, calendar, bounded scroll state and standalone project validation |
| `docs/` | Security and production guidance |

## Technology stack

Next.js 16, React 19, TypeScript, Three.js (local transparent foreground stationery geometry and lighting), scoped CSS, locally bundled Fontsource variable fonts (Cormorant Garamond and DM Sans, SIL Open Font License), local SVG artwork, Node.js 22.18+ and npm. The website is a static export, with client-only React components for interactive functionality.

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
