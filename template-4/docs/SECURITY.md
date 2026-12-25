# Security and privacy

Golden Hour is a standalone static Next.js export. RSVP details stay in memory in the current browser session and are never stored or sent by the invitation. The user may copy the prepared plain text and share it through their chosen channel. The form uses an explicit POST fallback; the production CSP blocks every form action even without JavaScript. No analytics, cookies, external fonts, geolocation calls, remote scripts, or storage APIs are used.

The build creates a static export plus per-page hash-based Content Security Policy, X-Content-Type-Options, Referrer-Policy, X-Frame-Options and Permissions-Policy. The local preview sets those headers, permits only GET and HEAD, and excludes private files. Retain equivalent headers on the static hosting platform. Do not add a real RSVP service or publish real addresses without consent.
