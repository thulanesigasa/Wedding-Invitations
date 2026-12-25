# The City Ceremony

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square&logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript)
![Template](https://img.shields.io/badge/Template-03-B92E1D?style=flat-square)

A standalone city-inspired wedding invitation celebrating Leila and Sizwe in Johannesburg. A cinematic black/ivory/vermilion architectural journey with a living 3D city background guides guests from skyline to Braamfontein, Foundry Hall and the ceremony interior. Large, real photographic prints appear in the foreground, starting with gold wedding rings. Condensed Archivo display typography and locally hosted DM Sans give it a bold architectural identity.

## Features

- Original WebGL procedural architectural world as a continuous animated background: skyline, Braamfontein avenue, Foundry Hall and the ceremony interior share one 3D space. Crisp real foreground photographic prints of gold rings, city street, architecture and ceremony aisle complement each camera stop. Scroll, direct drag, arrows and keyboard control the same spatial journey.
- Responsive, fully readable invitation with story, chronology, venue and accessible FAQ. Reduced motion uses instant chapter changes; the four original local scene renders and the same foreground photographs preserve the composition without WebGL.
- Interactive perforated city ticket: clicking the ticket detaches its stub and reveals the arrival details; folding reverses the sequence. It is keyboard-operable, interruptible and supports reduced motion. Details remain freely available elsewhere.
- Local calendar export; accessible RSVP review, edit and copy for accepting or declining.
- No backend, analytics, runtime network integrations, guest persistence or automatic transmission.
- Independent strict TypeScript project, security headers and static production export.

## Project structure

| Path | Role |
| --- | --- |
| `src/app/` | Root route, metadata, global styles |
| `src/features/city-ceremony/` | Original layout, artwork styling and fictional event content |
| `src/components/` | Three.js city geometry and separate foreground photographic prints, WebGL lifecycle, scroll-driven journey, ticket, calendar and RSVP |
| `src/lib/` | Camera interpolation and chapter math, typed validation and calendar generation |
| `public/templates/city-ceremony/` | Five local licensed WebP photos, four original background stills and real skyline catalog preview |
| `scripts/` | Production security headers and preview server |
| `tests/` | Calendar, RSVP, structure and interaction-contract tests |
| `docs/` | Security, privacy and photography licensing |

## Technology stack

Next.js App Router, React 19, strict TypeScript, CSS and local Fontsource Archivo/DM Sans (SIL Open Font License 1.1, distributed in the pinned font packages), Node.js and npm. Three.js (MIT) renders procedural architectural geometry, instanced windows, shadows, ambient and directional lighting, and a time-based spatial camera path. Actual photographic prints are a separate crisp foreground layer. The non-WebGL and no-JavaScript fallback retains local rendered world stills plus the same foreground photographs. Native controls, CSS transitions, bounded orbit, capped device pixel ratio, reduced-motion support and viewport-aware rendering keep the experience accessible.

PeachWeb and MotionSites informed the cinematic spatial journey: one physical world, architectural depth, a scroll-connected camera, oversized foreground typography and arrival at a meaningful destination. References are conceptual inspiration, not embedded content. The design references in the collection's AGENTS.md informed visual hierarchy, touch targets and keyboard behavior. The ticket follows a natural tactile metaphor and the trigger/reveal patterns emphasized by 60fps.design and Motion.dev. No external component code or imagery is embedded.

## Run locally

From this folder, using Node.js 22.18 or later:

```bash
npm ci
npm run dev
```

Visit http://localhost:3000. For release verification:

```bash
npm run typecheck
npm test
npm run build
npm audit --omit=dev --audit-level=high
npm run preview
```

The preview serves the static export with generated headers. See [photography credits and licensing](docs/PHOTOGRAPHY.md) and [security](docs/SECURITY.md) before hosting elsewhere. All couple details are fictional and can be changed in `src/features/city-ceremony/content.ts`.

## Release verification

- Pinned npm install, strict typecheck, 16 automated tests, static production build and production dependency audit (zero reported vulnerabilities).
- Production Chromium checks at 1440×1000, 768×1024, 390×844, 320×740 and 844×390; reduced-motion check at 390×844. Ticket opens/closes via pointer, Space/Enter and rapid state changes; actual captured browser animation verifies the physical stub and masked reveal.
- Calendar file inspected; FAQ keyboard operation; RSVP required fields, acceptance, decline, review, copy and edit/focus restoration; no storage, no outside requests. With JavaScript disabled, CSP blocks native form submission.
