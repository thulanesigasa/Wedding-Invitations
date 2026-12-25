# Security and privacy

Desert Promise is a standalone static Next.js export. RSVP input stays in memory during the current page session. Nothing is stored or sent by the invitation. Guests can copy the prepared plain text and share it with the hosts through their chosen channel. The explicit native POST fallback is blocked by the production CSP even with scripting disabled.

The build creates a static export and per-page hash-based CSP, X-Content-Type-Options, Referrer-Policy, X-Frame-Options and Permissions-Policy headers. The local preview applies those headers, permits only GET and HEAD and excludes hidden files and sensitive build configuration. Preserve equivalent policy on any authorized static host.

There are no analytics, third-party runtime scripts, external font/image requests, cookies or storage APIs. The couple, venue and wedding arrangements are fictional and should be replaced before real client use.

The original cinematic 3D background is created in the browser using pinned, locally bundled Three.js. The only photographic foreground and supporting imagery is served from the local licensed source assets. It loads no remote textures, models or shaders. It never reads camera, microphone, location or device motion, writes no storage, and does not run when reduced motion is requested. If WebGL 2 cannot initialise, or its context is lost, the complete invitation remains available with static original scene captures and local photographs. Rendering pauses when the scene is off screen, and resources are disposed on unmount.
