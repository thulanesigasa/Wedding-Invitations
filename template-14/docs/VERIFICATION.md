# Verification

- npm ci, strict TypeScript, 18 unit checks, static production export with hash-based CSP and npm audit --omit=dev (zero vulnerabilities).
- Actual Chromium software-WebGL at 1440, 768, 390 and 320 px; screenshots visually reviewed, no overflow or page/console errors, no external requests. Click, pointer drag, true touchscreen drag and keyboard brightness; camera journey, FAQ, calendar, RSVP validation, accept/decline and copy.
- Independently tested reduced motion with WebGL, no-WebGL fallback and no-JavaScript readable invitation. Static batched geometry improves rendering workload; no physical-device performance claims.
- All guest records used for testing were synthetic and remained local, with no storage, real submissions or APIs.
