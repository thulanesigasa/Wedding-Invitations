# Wedding Invitations

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Templates](https://img.shields.io/badge/Templates-25%20of%2025-405843?style=flat-square)
![Validation](https://github.com/thulanesigasa/Wedding-Invitations/actions/workflows/validate.yml/badge.svg?branch=main)

Wedding Invitations is a collection of 25 individually designed, responsive invitation websites. Each numbered folder contains a fully independent Next.js application with its own composition, typography, colour palette, artwork and project configuration. Couples can choose an invitation design without deploying any other template.

The completed collection includes original cinematic, interactive 3D invitation environments with purposeful motion, immersive 3D backgrounds complemented by genuine licensed photographic foreground details, accessible static fallbacks and distinct spatial art direction.

## Features

- Individually runnable, deployable Next.js App Router projects.
- Bespoke invitation designs with wedding story, ceremony and reception itinerary, guest information, FAQ and RSVP response preparation.
- Responsive layout, accessibility, reduced-motion support, route-specific metadata and local imagery.
- Reproducible dependency lockfiles, strict TypeScript, automated tests and static production exports with security headers.
- Front end only: no backend, third-party scripts, analytics, guest data persistence or automatic RSVP transmission.

## Project structure

| Path | Purpose |
| --- | --- |
| `template-1/` | [The Garden Letter](template-1/README.md), complete standalone website |
| `template-2/` | [Coastal Vows](template-2/README.md), complete standalone website |
| `template-3/` | [The City Ceremony](template-3/README.md), complete standalone website |
| `template-4/` | [Golden Hour](template-4/README.md), complete standalone website |
| `template-5/` | [A Classic Affair](template-5/README.md), complete standalone website |
| `template-6/` | [Desert Promise](template-6/README.md), complete standalone website |
| `template-7/` | [Modern Museum](template-7/README.md), complete standalone website |
| `template-8/` | [Mountain Weekend](template-8/README.md), complete standalone website |
| `template-9/` | [The Velvet Evening](template-9/README.md), complete standalone website |
| `template-10/` | [Little White Chapel](template-10/README.md), complete standalone website |
| `template-11/` | [Tropical Union](template-11/README.md), complete standalone website |
| `template-12/` | [Art Deco Soirée](template-12/README.md), complete standalone website |
| `template-13/` | [Country Table](template-13/README.md), complete standalone website |
| `template-14/` | [Sundown on the Veld](template-14/README.md), complete standalone website |
| `template-15/` | [Modern Monogram](template-15/README.md), complete standalone website |
| `template-16/` | [Spring in Bloom](template-16/README.md), complete standalone website |
| `template-17/` | [The Wedding Gazette](template-17/README.md), complete standalone website |
| `template-18/` | [A Night in Paris](template-18/README.md), complete standalone website |
| `template-19/` | [Mediterranean Terrace](template-19/README.md), complete standalone website |
| `template-20/` | [The Vinyl Invitation](template-20/README.md), complete standalone website |
| `template-21/` | [Winter Assembly](template-21/README.md), complete standalone website |
| `template-22/` | [Heritage & Home](template-22/README.md), complete standalone website |
| `template-23/` | [Lakeside Letters](template-23/README.md), complete standalone website |
| `template-24/` | [The Grand Reception](template-24/README.md), complete standalone website |
| `template-25/` | [A Celebration of Colour](template-25/README.md), complete standalone website |
| `templates.json` | Portfolio inventory and completion status |
| `ROADMAP.md` | Distinct design directions for the 25 invitations |
| `AGENTS.md` | [Design and development quality standards](AGENTS.md) |
| `.github/workflows/` | Repository-wide validation of completed projects |

Every finished template contains its own `src/`, `public/`, `scripts/`, `tests/`, `docs/`, `package.json`, `package-lock.json`, Next.js configuration, TypeScript configuration and README. There is no shared root website or cross-template runtime dependency.

## Technology stack

Next.js App Router, React, TypeScript, CSS, local SVG or raster assets, Node.js and npm. Each project uses independent static production export and client-side components for interactions, with no backend dependency.

## Run locally

Prerequisite: Node.js 22.18 or newer.

```bash
git clone https://github.com/thulanesigasa/Wedding-Invitations.git
cd Wedding-Invitations/template-1
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To run another completed template, change to its numbered directory and follow its README.

Inside each completed template, use `npm run typecheck`, `npm test`, `npm run build` and `npm run preview` to validate and preview the static production output.

## Collection progress

| Template | Name | Style | Status |
| --- | --- | --- | --- |
| 01 | [The Garden Letter](template-1/) | Botanical editorial, warm ivory and olive | Complete |
| 02 | [Coastal Vows](template-2/) | Chalk blue and sand, panoramic coast | Complete |
| 03 | [The City Ceremony](template-3/) | Black, ivory and vermilion; interactive urban poster | Complete |
| 04 | [Golden Hour](template-4/) | Apricot and bronze, cinematic sunset dial | Complete |
| 05 | [A Classic Affair](template-5/) | Navy and pearl, tactile sealed stationery | Complete |
| 06 | [Desert Promise](template-6/) | Terracotta and cream, desert editorial with an interactive story trail | Complete |
| 07 | [Modern Museum](template-7/) | White and cobalt; interactive gallery, interlocked sculpture and ring exhibit | Complete |
| 08 | [Mountain Weekend](template-8/) | Forest green and stone; cinematic alpine valley and real ring keepsake | Complete |
| 09 | [The Velvet Evening](template-9/) | Aubergine and champagne; dimensional theatre curtain and real ring exhibit | Complete |
| 10 | [Little White Chapel](template-10/) | White and charcoal; chapel aisle journey, bell rope and photographic keepsake | Complete |
| 11 | [Tropical Union](template-11/) | Emerald and coral garden; hinged hibiscus, pavilion travel, photographic keepsake | Complete |
| 12 | [Art Deco Soirée](template-12/) | Black and brass geometric foyer, hinged doors, chandelier ballroom and photographed rings | Complete |
| 13 | [Country Table](template-13/) | Oat, cranberry and pine; orchard banquet, tactile place card and real rings | Complete |
| 14 | [Sundown on the Veld](template-14/) | Ochre and indigo; immersive veld, carried lantern and photographed rings | Complete |
| 15 | [Modern Monogram](template-15/) | Cream and espresso, tactile press and photographic keepsake | Complete |
| 16 | [Spring in Bloom](template-16/) | Lilac and sage, cinematic conservatory and tactile watering | Complete |
| 17 | [The Wedding Gazette](template-17/) | Cream, maroon and navy editorial newsroom; curved newspaper turn | Complete |
| 18 | [A Night in Paris](template-18/) | Rose, charcoal and bone; cinematic riverside, tactile launch route and photographed rings | Complete |
| 19 | [Mediterranean Terrace](template-19/) | Azure and olive-oil yellow; cinematic terrace, painted shutters and photographic rings | Complete |
| 20 | [The Vinyl Invitation](template-20/) | Warm red, cream and charcoal; 3D record sleeve and direct disc pull | Complete |
| 21 | [Winter Assembly](template-21/) | Ice blue and pine; dimensional glasshouse and lantern wheel | Complete |
| 22 | [Heritage & Home](template-22/) | Rust and cream atelier, direct loom weaving and real photographed rings | Complete |
| 23 | [Lakeside Letters](template-23/) | Pine and ivory lakeside, hinged letter chest and photographed rings | Complete |
| 24 | [The Grand Reception](template-24/) | Burgundy, cream and gold ballroom, direct ceremonial runner and photographed rings | Complete |
| 25 | [A Celebration of Colour](template-25/) | Butter yellow and ocean blue; original courtyard, directly unfolding colour flower and photographed rings | Complete |

See [the design roadmap](ROADMAP.md) for all design directions and [the design standards](AGENTS.md) for the six reviewed UI/UX reference sources and quality gates. Invitation details are fictional and can be replaced for a real celebration.
