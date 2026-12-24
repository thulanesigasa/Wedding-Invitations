# Security and privacy

The City Ceremony is an independent static Next.js export. The RSVP is a local form that prepares plain text for the guest to copy and share; no response is sent or stored by the site. The form uses an explicit POST fallback; the production policy denies all form submission, including when client JavaScript is disabled. No analytics, cookies, external fonts, network integrations or storage APIs are used.

The production build hashes emitted inline Next.js scripts/styles and writes per-route Content Security Policy and standard hardening headers to `out/_headers` and `out/security-headers.json`. The supplied static preview applies the same headers and rejects non-GET/HEAD requests. If hosting elsewhere, configure the equivalent headers before publishing; do not remove script hashes or add unsafe-inline. Keep dependencies locked and run `npm audit` before release.

Calendar download is a local generated .ics; browser clipboard access occurs only after the guest activates Copy RSVP. It does not post the response. Wedding details are fictional.
