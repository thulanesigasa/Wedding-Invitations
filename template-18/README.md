# A Night in Paris

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square&logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-26212B?style=flat-square)

An original rose, charcoal and bone digital wedding invitation for a fictional evening beside the Seine. A dimensional Paris-inspired city, stone bridge, little river launch, ripple shader and original iron landmark compose a continuous immersive backdrop. The launch itself is a directly manipulated object. Guide it toward the bridge or reverse the gesture, then scroll through the couple's story, the genuine ring keepsake and a readable evening itinerary.

## Features

- Responsive original Three.js environment, a scroll-linked camera and bounded animated water; instanced architecture, local-only assets and reduced-motion/HTML fallback.
- Boat interaction: drag its physical hit area left toward the bridge, right to return; tap to switch endpoints; keyboard arrows and Home/End/Escape.
- Authentic ring photograph with documented license; fictional story and guest logistics.
- Locally composed RSVP review and clipboard copy, downloadable calendar and FAQ. No backend, tracking, data transmission or persistence.

## Project structure

- `src/app/` — page, visual system, metadata and guest flow
- `src/components/RiverScene.tsx` — original geometry, material lighting, projection and motion lifecycle
- `src/lib/guest.ts` — pure route, camera, validation, response and calendar functions
- `public/templates/night-in-paris/` — optimized licensed real image
- `scripts/` — static export CSP generator and production preview server
- `tests/` — pure mechanism and RSVP tests
- `docs/` — design, license, security and actual verification

## Technology stack and local use

Next.js App Router, React, strict TypeScript, Three.js, CSS, Fontsource DM Sans and Cormorant Garamond, Node.js 22.18+.

```bash
git clone https://github.com/thulanesigasa/Wedding-Invitations.git
cd Wedding-Invitations/template-18
npm ci
npm run dev
```

For the static production export, run `npm run typecheck && npm test && npm run build`, followed by `npm run preview`. Open http://localhost:3000. Use the generated `out/_headers` on a compatible static host. No deployment is needed to inspect the project.

See [design](docs/DESIGN.md), [asset provenance](docs/ASSETS.md), [security](docs/SECURITY.md) and [verification](docs/VERIFICATION.md).
