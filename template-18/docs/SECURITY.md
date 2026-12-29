# Privacy and security

Static Next.js export; no API, genuine account, analytics, payment, credential handling or guest-data persistence. The local RSVP form only produces a visible text response; nothing is sent automatically. Guest details are held in component memory and reset on reload. Copy is an explicit clipboard action, and calendar saving is a local Blob download. No external runtime requests or remote font/image loads.

Build generates scoped SHA-256 inline script/style CSP hashes, same-origin script/style/font/image/connect directives, no form submission, framing or plugin-object allowance, and restrictive Permissions Policy. The preview server supports GET/HEAD only; any equivalent deployment must apply the generated security headers. Wedding names, date, venue and story are fictional; the actual venue/travel details are for hosts to confirm. No implication of attendance confirmation.
