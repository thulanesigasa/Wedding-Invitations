# Coastal Vows

![Next.js](https://img.shields.io/badge/Next.js-16.5-App_Router?style=flat-square&logo=nextdotjs&logoColor=white&color=000000)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-172B32?style=flat-square&logo=threedotjs)
![Template](https://img.shields.io/badge/Template-02-214d67?style=flat-square)

Coastal Vows is a standalone, modern wedding invitation inspired by the South African coastline. Nia and Luca's invitation unfolds through the original cinematic 3D architectural coastline. The camera glides from the ocean to the shoreline and into the sculpted floral ceremony terrace; a real photographic ring keepsake rises in the foreground at the couple's story. Authentic local coastline and ceremony-reference photographs accompany the practical invitation details.

## Features

- Original interactive WebGL coastal backdrop: sculpted limestone, visible moving waves and foam, hills, sailboat, hand-modelled pavilion, floral arch and seating.
- Continuous three-stop camera journey through the invitation chapters, with pointer drag, native chapter links and keyboard-accessible orbit control.
- A single dimensional gold-edged keepsake with an authentic wedding-ring photograph rises and exits with reversible scroll progress, leaving the coast visible.
- Editorial real photography of Hermanus and a coastal floral arch, attributed to the original photographers and clearly distinguished from the fictitious venue.
- Responsive layouts, capped device pixel ratio, reduced motion and a local static 3D still plus real photo fallback when WebGL is unavailable.
- Preserved itinerary, travel details, FAQ, local calendar file export and accessible front-end RSVP review/edit/copy. No backend, guest data persistence or transmission.
- Strict TypeScript, dependency lockfile, local fonts/assets, static export and route-specific Content Security Policy.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/` | Root route, metadata, application layout, icon and global styles |
| `src/features/coastal-vows/` | Template-specific React composition, content, camera mathematics, original coastal scene and photographic keepsake and scoped styles |
| `src/components/` | RSVP form, calendar download and CSS arrow |
| `src/lib/` | Typed RSVP formatting and iCalendar serialization |
| `public/templates/coastal-vows/` | Licensed original photographs and locally rendered 3D fallback stills |
| `scripts/` | Production security-header generator and local preview |
| `tests/` | Project, camera/keepsake/terrain, RSVP and calendar tests |
| `docs/` | Security and privacy guidance, photography sources and license |

## Technology stack

Next.js App Router, React, Three.js (MIT), strict TypeScript, WebGL/GLSL (original spatial world and photo-textured keepsake), CSS, Fontsource variable Manrope and Newsreader (SIL Open Font License), licensed local WebP photography, Node.js 22.18+ and npm. Fully independent static production export, no backend.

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
