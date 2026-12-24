# Wedding Invitations

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Responsive-1572B6?style=flat-square&logo=css3&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-22.18%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Templates](https://img.shields.io/badge/Templates-1%20of%2025-405843?style=flat-square)

Wedding Invitations is a Next.js collection of 25 individually designed, responsive invitation websites. Each invitation tells its own visual story through distinctive typography, colour, layout, artwork and interactions. Couples can explore the collection and choose a design for their celebration.

## Features

- React-powered collection and independently designed App Router pages.
- Wedding story, ceremony and reception itinerary, guest information, venue guidance, FAQs and RSVP response preparation.
- Calendar export and copyable RSVP responses without accounts or data transmission.
- Keyboard-friendly controls, semantic layouts, reduced-motion support, local artwork, responsive styles and route-specific SEO metadata.
- Strict TypeScript, reproducible dependencies, automated tests and static production export with page-specific Content Security Policy.
- No backend, analytics, third-party scripts, guest data persistence or automatic RSVP transmission.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/` | Next.js App Router, layout, collection, invitation routes and metadata |
| `src/components/` | Reusable interactive RSVP, calendar and icon components |
| `src/lib/` | Typed invitation inventory, RSVP and calendar helpers |
| `template-1/` | Garden Letter design-specific React components, content and scoped CSS |
| `template-2/` – `template-25/` | Reserved directories for the remaining designs |
| `public/templates/` | Local template artwork and public assets |
| `templates.json` | Completed-template inventory and progress |
| `scripts/` | Static production CSP generation and secure local preview |
| `tests/` | Validation of RSVP, calendar and template catalog |
| `docs/` | Design roadmap and security guidance |

## Technology stack

- Next.js 16 App Router and React 19 with pre-rendered routes and interactive client components.
- TypeScript with strict compiler checks and independently scoped CSS.
- Node.js 22.18+ native test runner, SPA-free static export, and production security-header generation.
- Local SVG artwork and system fonts; no third-party network requests at runtime.

## Run locally

Prerequisite: Node.js 22.18 or newer.

```bash
git clone https://github.com/thulanesigasa/Wedding-Invitations.git
cd Wedding-Invitations
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the collection or [Template 01](http://localhost:3000/template-1/) directly.

### Validate and prepare production output

```bash
npm run typecheck
npm test
npm run build
npm run preview
```

The production directory is `out/`. The build creates the page-specific CSP and host-compatible security headers. See [security and privacy](docs/SECURITY.md) for hosting requirements. No backend or external deployment is required.

## Collection progress

| Template | Name | Style | Status |
| --- | --- | --- | --- |
| 01 | The Garden Letter | Botanical editorial, warm ivory and olive | Complete |
| 02–25 | Reserved | Independently designed | Planned |

See [the design roadmap](docs/DESIGN_ROADMAP.md) for the 25 design directions. Invitation details are fictional and can be replaced for a real celebration.
