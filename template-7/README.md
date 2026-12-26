# Modern Museum

![Next.js](https://img.shields.io/badge/Next.js-App_Router-000000?style=flat-square) ![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square) ![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square) ![Three.js](https://img.shields.io/badge/Three.js-WebGL-222222?style=flat-square)

Modern Museum is a standalone architectural wedding invitation with a white, ink and cobalt palette. A camera travels through an original gallery of arches and interlocking sculptures as the guest moves through the invitation. A genuine licensed ring photo appears as a foreground exhibit.

## Features

- Physically lit Three.js gallery, scroll-driven camera travel through five poses, pointer tilt and tactile sculpture rotation.
- Responsive editorial invitation, story, itinerary, transport/lodging, FAQ and calendar file.
- Local review/edit/copy RSVP with honest manual sharing, keyboard access and no guest data storage or transmission.
- Reduced motion and no-WebGL fallback, local fonts and photo, static production export.

## Project structure

- src/app — independent page, layout and editorial design.
- src/components — gallery renderer and accessible RSVP.
- src/features/content.ts — editable fictional wedding details.
- src/lib — camera poses, calendar and RSVP rules.
- public — ring photo, font licenses and calendar file.
- tests, scripts, docs — verification, security, photo rights and preview.

## Technology stack

Next.js App Router, React, strict TypeScript, Three.js, CSS, locally bundled Space Grotesk and Public Sans (OFL-1.1), Node.js and npm.

## Run locally

Install Node.js 22.18+.

```sh
cd template-7
npm ci
npm run dev
```

Open http://localhost:3000. For validation use npm run typecheck, npm test, npm run build and npm run preview.

See [PHOTO-SOURCES.md](docs/PHOTO-SOURCES.md) for photographer and license. All names and venue details are fictional and editable; no real wedding event or RSVP delivery is implied.
