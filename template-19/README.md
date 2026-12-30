# Mediterranean Terrace

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square&logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-222222?style=flat-square&logo=threedotjs)

A sunlit Mediterranean invitation for fictional Sofia and Matteo. The web experience pairs an editorial invitation with an original, tactile ceramic-and-limestone terrace above the sea. The terrace remains a spatial backdrop while the narrative advances. Turn its actual screen of independently pivoting glazed shutters by dragging left/right, tapping or using a keyboard.

![Invitation desktop preview](docs/preview.webp)

## Features
- Actual geometry: hand-painted tile motifs, moulded arches, articulated shutters, olive trees, limestone balustrade and a stylized water shader.
- Scroll-led camera travel with static reduced-motion scene and photographed WebGL fallbacks.
- Licensed, genuine ring photograph in the foreground, distinct from the fictional venue.
- Date, itinerary, practical FAQ and downloadable local calendar event.
- Accessible response validation, review and copy, without signup, backend, submission or storage.
- Independent strict TypeScript source, static export, local fonts, restrictive security headers and unit tests.

## Structure

| Path | Responsibility |
| --- | --- |
| `src/app/` | App Router, semantic invitation, typography and responsive layout |
| `src/components/TerraceScene.tsx` | Original Three.js geometry, shaders, camera, shutter motion and lifecycle |
| `src/lib/guest.ts` | Pure guest validation, response/calendar composition and motion functions |
| `public/` | Local licensed fonts, ring photograph, scene fallback images |
| `tests/` | Domain, accessibility-mechanism and calendar unit checks |
| `scripts/` | Static export CSP and local preview server |
| `docs/` | Design, assets, security and actual verification |

## Stack and local run

Node 22.18+, Next.js App Router, React, strict TypeScript, Three.js and CSS. No runtime external resources or service.

```bash
cd template-19
npm ci
npm run dev
npm run typecheck
npm test
npm run build
npm audit --omit=dev --audit-level=high
npm run preview
```

Open http://localhost:3000. Static output is `out/`; apply generated `_headers` or equivalent CSP and security headers on your host. This repository does not deploy or send responses. Guest details are illustrative. For precise test evidence see [verification](docs/VERIFICATION.md), [design](docs/DESIGN.md), [asset rights](docs/ASSETS.md) and [privacy](docs/SECURITY.md).
