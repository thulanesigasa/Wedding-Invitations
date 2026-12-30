# Verification — 30 December 2026

Actual local gates:
- `npm ci`: exact independent lock installed.
- `npm run typecheck`: strict TypeScript passes.
- `npm test`: ten domain tests pass (direct reversible slat motion, camera path, responsive framing, bounded drag, response validation and privacy, calendar).
- `NEXT_TELEMETRY_DISABLED=1 npm run build`: static production export, generated per-page CSP; successful.
- `npm audit --omit=dev --audit-level=high`: zero vulnerabilities.
- Root catalog script: 25 reserved directories and 19 independently complete projects, all required files checked.
- Actual Chromium (local CPU SwiftShader WebGL implementation), four viewport sizes: 320×720, 390×844 (mobile touch emulation), 768×900 and 1440×900 (pointer/keyboard). Real direct horizontal movement reached 100% across all four, Home/End/arrows work, all reduced-motion paths accept direct state changes, no horizontal overflow, no external requests, no POST, no errors or failed requests, empty local/session storage. Verified real calendar download and UTC time, FAQ, response validation, accept/review/copy, decline suppression of dietary/seat information and reset on reload.
- Forced unavailable WebGL: actual scene-only static captures display and change open/closed state. With JavaScript disabled the title, static terrace and guest information remain readable, and the no-script response guidance is present.
- Detailed captured results in [browser-verification.json](browser-verification.json). Browser checks simulate viewport/touch, not physical iOS or Android hardware.

To reproduce the optional browser walk-through, run `PORT=8391 npm run preview` from this template in one terminal and `CHROMIUM_EXECUTABLE=/path/to/chromium TERRACE_URL=http://127.0.0.1:8391/ python scripts/browser-verify.py` in another, with Python Playwright and a WebGL-capable Chromium installation or SwiftShader configured. This local evidence is separate from the repository-hosted CI.
