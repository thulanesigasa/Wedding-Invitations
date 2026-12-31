# Lakeside Letters

A standalone cinematic Next.js invitation for fictional Amara and Elias. An original 3D cedar jetty and lake become the backdrop to a letter chest you open by dragging directly, tapping or using arrow keys. The native geometry hinges open and lifts a vellum invitation; a scroll-led camera carries the setting into the story. A genuine ring photograph is credited in [assets](docs/ASSETS.md). Guests can read the itinerary, access details, save a calendar file and prepare an RSVP locally.

## Run
Node 24. `npm ci`, `npm run typecheck`, `npm test`, `npm run build`, `npm run preview`. Each numbered template is an independent Next.js static export, React, TypeScript and Three.js project.

## Structure
`src/app` routes, metadata and layout; `src/components` original WebGL scene; `src/lib` pure interaction and RSVP contracts; `public` bundled fonts, photo and fallback assets; `tests` domain; `scripts` static CSP and secure preview; `docs` artwork provenance and verification.

No account, backend, network submission, payment, tracking or automatic guest contact. Content is fictional. Reduced motion and static no-WebGL fallback preserve interaction; no JavaScript still provides the essential event details.
