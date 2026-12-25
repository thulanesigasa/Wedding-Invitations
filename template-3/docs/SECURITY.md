# Security and privacy

The City Ceremony is an independent static Next.js export. The RSVP is a local form that prepares plain text for the guest to copy and share; no response is sent or stored by the site. The form uses an explicit POST fallback; the production policy denies all form submission, including when client JavaScript is disabled. No analytics, cookies, external fonts, network integrations or storage APIs are used.

The production build hashes emitted inline Next.js scripts/styles and writes per-route Content Security Policy and standard hardening headers to `out/_headers` and `out/security-headers.json`. The supplied static preview applies the same headers and rejects non-GET/HEAD requests. If hosting elsewhere, configure the equivalent headers before publishing; do not remove script hashes or add unsafe-inline. Keep dependencies locked and run `npm audit` before release.

Calendar download is a local generated .ics; browser clipboard access occurs only after the guest activates Copy RSVP. It does not post the response. Wedding details are fictional.

The photographic scene uses a locally bundled Three.js module and five locally stored licensed, optimized WebP photographs, mounted on depth-separated image planes. The same photo files form the non-WebGL and no-JavaScript fallback. WebGL context loss switches to the static views; the scene does not request camera, microphone, location, images from outside the app, or any other personal input. Scroll and drag control a local virtual camera only. GPU resources and listeners are released on unmount. No guest data is passed to WebGL. See PHOTOGRAPHY.md for source and license links; navigating these is an explicit guest action only.
