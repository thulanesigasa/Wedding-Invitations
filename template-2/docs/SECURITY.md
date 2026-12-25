# Security and privacy

Coastal Vows is a static export. There are no server APIs, accounts, analytics, payment services, remote fonts or external scripts. RSVP details exist only in the active React component and are copied solely on the guest's request. No data is stored or transmitted automatically. The site does not claim that an RSVP was sent. The original coastal world and textured photographic keepsake render entirely on-device. The genuine, credited wedding-ring, coastline and ceremony photographs are bundled locally; no camera, microphone, geolocation, motion sensors, external image calls or data collection are used. If WebGL is unavailable or its context is lost, local rendered coastal stills preserve the background and the same real ring photograph can remain visible as an inset keepsake. Reduced-motion preferences freeze the world and snap to the chosen chapter. Animated rendering is skipped outside the visible scene and renderer resources are disposed when the component unmounts. For sourcing and use restrictions, see [Photography credits](PHOTO_CREDITS.md).

## Production publishing

Run `npm run build` to create `out/` and route-specific response headers. The generator hashes Next.js inline hydration scripts and styles; the production CSP uses neither unsafe-inline nor unsafe-eval, disallows form transmission, object embeds and frames, and allows assets/connections solely from the site's origin (plus data images). The preview server applies the policies, nosniff, no-referrer, frame denial and permissions restrictions.

Serve over HTTPS. A static host must support `out/_headers` or configure equivalent page-specific response headers. No source files or secrets should be publicly served. Do not install unreviewed third-party scripts or configure a backend without authorization.

Verify with `npm ci`, `npm run typecheck`, `npm test`, `npm run build`, `npm audit --omit=dev --audit-level=high` and real production browser checks for accessibility, unexpected external requests, and functional RSVP/calendar paths.
