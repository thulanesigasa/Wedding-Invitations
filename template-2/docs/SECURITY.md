# Security and privacy

Coastal Vows is a static export. There are no server APIs, accounts, analytics, payment services, remote fonts or external scripts. RSVP details exist only in the active React component and are copied solely on the guest's request. No data is stored or transmitted automatically. The site does not claim that an RSVP was sent. The coastal scene is generated entirely on-device with locally bundled Three.js and authored geometry/shaders; no image processing, camera, microphone, geolocation, motion sensors or remote asset requests are used. A WebGL-disabled or context-lost browser receives the authored static stills. Reduced-motion preferences stop autonomous wave animation and snap between requested chapter views. Rendering work is skipped outside the visible scene and resources are disposed when its component unmounts.

## Production publishing

Run `npm run build` to create `out/` and route-specific response headers. The generator hashes Next.js inline hydration scripts and styles; the production CSP uses neither unsafe-inline nor unsafe-eval, disallows form transmission, object embeds and frames, and allows assets/connections solely from the site's origin (plus data images). The preview server applies the policies, nosniff, no-referrer, frame denial and permissions restrictions.

Serve over HTTPS. A static host must support `out/_headers` or configure equivalent page-specific response headers. No source files or secrets should be publicly served. Do not install unreviewed third-party scripts or configure a backend without authorization.

Verify with `npm ci`, `npm run typecheck`, `npm test`, `npm run build`, `npm audit --omit=dev --audit-level=high` and real production browser checks for accessibility, unexpected external requests, and functional RSVP/calendar paths.
