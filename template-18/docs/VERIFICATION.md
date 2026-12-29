# Verification

Tested on 30 December 2026, South African time, in the isolated cloud checkout.

- `npm ci`, strict `npm run typecheck`, `npm test` (11/11), `npm run build` (static export and generated CSP), and `npm audit --omit=dev --audit-level=high` (0 vulnerabilities).
- Real headless Chromium with software WebGL, 320×720, 390×844, 768×900 and 1440×900. Touch drag reached 97% at both mobile widths; pointer drag reached 100% at both larger widths. Home/End restored 0/100 at every size. The reduced-motion browser preference produced settled camera/boat states, while the separate actual motion capture exercised the ordinary animated experience.
- Local calendar file download, FAQ expansion, empty response validation, two-seat acceptance and dietary text, local clipboard, decline without stale dietary data, no horizontal overflow, no storage or non-GET/external requests, no console/page errors. Separate WebGL-disabled browser verified the fallback and keyboard route control. Separate JavaScript-disabled browser confirmed server-rendered guest information and the honest RSVP note.
- Real desktop and mobile screenshots inspected and the first review's sticky-scene click interception corrected before re-running all four sizes. `browser-verification.json` records the observed outcomes; `preview.webp` is an actual exported-browser frame.

Software WebGL and browser touch are not a claim of testing a physical mobile device or production hosting. No external deployment occurred.
