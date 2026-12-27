# Verification

- npm ci, strict TypeScript, 18 pure utility tests, static Next.js production export with hash-based headers, and npm audit --omit=dev (zero vulnerabilities).
- Actual Chromium (software WebGL) screenshots reviewed at 1440, 768, 390 and 320 px, with no horizontal overflow, page/console errors or external requests.
- Direct desktop pointer drag, click, touch tap on mobile, keyboard arrow control, explicit calendar download, FAQ, validation, acceptance/decline, clipboard response and no-WebGL/reduced-motion fallback verified.
- Browser tests use simulated guests in memory only. No physical-device benchmark or genuine venue/guest data. This design is frontend-only.
