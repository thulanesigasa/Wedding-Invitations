# Verification

Validated 29 December 2026 (catch-up for the scheduled 28 December start).

- npm ci; strict TypeScript; 11 independent unit tests; production static export; production audit 0 vulnerabilities.
- Actual headless Chromium running the exported app with SwiftShader WebGL. 320×720 and 390×844 touch drag; 768×900 and 1440×900 mouse drag. Drag on the physical watering-can region tilted the can to 100%, Escape reset, End/Home selected both endpoints. Same-width no horizontal overflow. Keyboard interaction and reduced-motion state render tested.
- Real local calendar download (02 Oct 2027 13:00 UTC), FAQ, invalid RSVP, declining and attending state, seat and dietary edit, actual clipboard copy, no browser storage and refresh reset. No observed page/console errors, failed requests or external runtime requests. CSP served with form-action none.
- A separate browser disabled WebGL and verified the original CSS botanical composition and functional slider/guest information. No claim of a physical device test.
- Actual 1280×800 production screenshots captured for the silent gesture/scroll preview; image in this directory is an actual exported-app frame.
