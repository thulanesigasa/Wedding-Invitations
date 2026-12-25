# Coastal Vows

![Next.js](https://img.shields.io/badge/Next.js-16.5-App_Router?style=flat-square&logo=nextdotjs&logoColor=white&color=000000)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-172B32?style=flat-square&logo=threedotjs)
![Template](https://img.shields.io/badge/Template-02-214d67?style=flat-square)

Coastal Vows is a standalone, modern wedding invitation inspired by the South African coastline. Nia and Luca's invitation unfolds as a continuous photographic journey: genuine Hermanus coastline, real gold wedding rings and coastal floral ceremony inspiration. Authored WebGL photo relief gives these licensed real pictures spatial perspective, tied to scroll and drag, before the practical wedding details.

## Features

- Real licensed photography takes centre stage, mapped to physically displaced WebGL photo-relief geometry using authored depth masks with an actual perspective camera.
- Scroll moves the lens through three distinct photographic exposures with a reversible soft tidal reveal, spatial dolly and parallax. Native chapter links, pointer drag and keyboard-operable orbit controls offer direct exploration.
- On-demand, visibility-aware rendering, capped pixel ratio, reduced-motion camera snaps and the same real photo stills when WebGL is unavailable.
- Preserved invitation, story, four-part wedding itinerary, travel and guest guidance, FAQ and RSVP.
- Local calendar file export with matching event dates.
- Accessible, responsive RSVP review and copy workflow; no backend, guest-data storage or automatic transmission.
- Responsive desktop and phone layouts, keyboard navigation, reduced-motion support, locally stored photos, fallback stills and fonts.
- Strict TypeScript, dependency lockfile, static export and route-specific Content Security Policy.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/` | Root route, metadata, application layout, icon and global styles |
| `src/features/coastal-vows/` | Template-specific React composition, content, lens mathematics, Three.js photo-relief scene and scoped styles |
| `src/components/` | RSVP form, calendar download and CSS arrow |
| `src/lib/` | Typed RSVP formatting and iCalendar serialization |
| `public/templates/coastal-vows/` | Real optimized WebP photographs and authored depth maps |
| `scripts/` | Production security-header generator and local preview |
| `tests/` | Project, lens/reveal/crop, RSVP and calendar tests |
| `docs/` | Security and privacy guidance, photography sources and license |

## Technology stack

Next.js App Router, React, Three.js (MIT), strict TypeScript, WebGL/GLSL, CSS, Fontsource variable Manrope and Newsreader (SIL Open Font License), licensed local WebP photography, Node.js 22.18+ and npm. Fully independent static production export, no backend.

## Run locally

Prerequisite: Node.js 22.18 or newer. From this directory:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For production validation:

```bash
npm run typecheck
npm test
npm run build
npm run preview
npm audit --omit=dev --audit-level=high
```

The export is in `out/`. See [Security and privacy](docs/SECURITY.md) for required response headers and [Photography credits](docs/PHOTO_CREDITS.md) for the verified source links and license. Design follows the [six-source collection standards](../AGENTS.md). All people, venue details and event arrangements are fictional and customizable.
