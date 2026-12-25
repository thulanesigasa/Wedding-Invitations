# Security and privacy

Golden Hour is a standalone static Next.js export. RSVP details stay in memory in the current browser session and are never stored or sent by the invitation. The user may copy the prepared plain text and share it through their chosen channel. The form uses an explicit POST fallback; the production CSP blocks every form action even without JavaScript. No analytics, cookies, external fonts, geolocation calls, remote scripts, or storage APIs are used.

The build creates a static export plus per-page hash-based Content Security Policy, X-Content-Type-Options, Referrer-Policy, X-Frame-Options and Permissions-Policy. The local preview sets those headers, permits only GET and HEAD, and excludes private files. Retain equivalent headers on the static hosting platform. Do not add a real RSVP service or publish real addresses without consent.

The local Three.js renderer generates geometry and a procedural grain texture in the browser itself. It imports only the pinned local JavaScript bundle and makes no external media, model or shader requests. The scene has no permission prompts, tracking or data collection. The real RSVP and calendar paths remain independent of WebGL. Reduced-motion preferences and WebGL errors return visitors to original local photographs, and the renderer releases resources when disposed.

Authentic local WebP files are shipped as static assets; source links in the credit disclosure are ordinary user-initiated navigation, not remote runtime requests. The scene rendering, foreground keepsake motion and photo fallback grading happen locally. The four photographs are documented in PHOTO-CREDITS.md.
