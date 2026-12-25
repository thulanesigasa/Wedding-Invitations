# Security and privacy

A Classic Affair is a standalone static Next.js export. RSVP input stays in memory during the current page session. Nothing is stored or sent by the invitation. Guests can copy the prepared plain text and share it with the hosts through their chosen channel. The explicit native POST fallback is blocked by the production CSP even with scripting disabled.

The build creates a static export and per-page hash-based CSP, X-Content-Type-Options, Referrer-Policy, X-Frame-Options and Permissions-Policy headers. The local preview applies those headers, permits only GET and HEAD and excludes hidden files and sensitive build configuration. Preserve equivalent policy on any authorized static host.

There are no analytics, third-party runtime scripts, external font/image requests, cookies or storage APIs. The couple, venue and wedding arrangements are fictional and should be replaced before real client use.

The WebGL scene uses locally bundled Three.js and procedurally created geometry, textures and reflections, with a same-origin photographic texture and no remote shaders, outside requests or device permissions. It stops drawing when the scene is out of view, disposes its resources on unmount and gracefully substitutes locally rendered studio artwork and genuine foreground photographs for unavailable/lost WebGL or reduced-motion preferences. Visible wedding details are independent of the renderer.

The photographs are optimized local WebP files. Their exact source credits and permitted commercial website uses are documented in [PHOTOGRAPHY.md](PHOTOGRAPHY.md). No live stock-image service is contacted by the application.
