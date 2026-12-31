# A Celebration of Colour

A playful, editorial, responsive wedding invitation with an original 3D ceremony courtyard, articulated twelve-petal colour flower, locally licensed ring photography and local-only RSVP.

## Features

- Original dimensional iron and coloured-panel sculpture. Drag it right to unfold or left to close, or use arrow keys, Home and End.
- Cinematic desktop scroll travel, responsive stacked phone layout and reduced-motion preference.
- Opening/folded captures provide an accessible static WebGL fallback.
- Story, itinerary, FAQ, local calendar download and validated in-memory RSVP review/copy. Nothing is submitted or saved automatically.

## Run

Node.js 22.18+.

```bash
npm ci
npm run dev
npm run typecheck
npm test
npm run build
npm run preview
```

Next.js App Router, React, strict TypeScript, Three.js, CSS and local fonts/images. `src/app` contains the invitation and styles; `src/components` contains the original 3D scene; `src/lib` contains shared scene and guest logic; `tests` covers domain contracts; `scripts` contains static CSP, server, browser and preview tooling. See [design](docs/DESIGN.md), [asset rights](docs/ASSETS.md), [security](docs/SECURITY.md) and [verification](docs/VERIFICATION.md). All names/event details are illustrative, not a reservation.
