# Security and privacy

The site is a static Next.js export. No API endpoints, account system, Supabase, payment code, analytics or external scripts are present. RSVP details exist only in the active React component and are copied solely on the guest's request; they are not saved or sent automatically. Never promise that an RSVP was delivered.

## Production publishing

Run `npm run build`. Next.js writes `out/`, then the security generator creates `out/_headers` and a page-specific header manifest. The generator hashes each inline Next.js hydration script and style so the production CSP does not use unsafe-inline or unsafe-eval. The preview server applies exact page policies and the baseline nosniff, no-referrer, frame denial and permissions restrictions. Serve over HTTPS in production; the chosen host must support the generated _headers file or configure equivalent per-page response headers. Do not serve source files or secrets.

Use `npm ci`, `npm audit`, `npm run typecheck`, `npm test` and `npm run build` before merging. Test desktop and mobile layout and RSVP actions under the real production CSP. Check actual network requests for unexpected external destinations. Never install arbitrary third-party scripts or add a backend without the owner's instruction.

## Local 3D experience

The immersive garden and foreground stationery use local Three.js geometry and an original in-memory canvas texture; one genuine licensed ring photo is bundled as a local WebP texture on a physical keepsake. No additional content origins, camera, microphone, or form permissions are required. The renderer pauses outside the viewport, honors reduced motion, caps pixel density and disposes resources on unmount. If WebGL is unavailable or lost, the browser retains the original botanical artwork, real ring photograph and CSS stationery; all invitation and RSVP content remains ordinary HTML.

Photography sources and license permissions are documented in [PHOTO-CREDITS.md](PHOTO-CREDITS.md). The garden camera and ring keepsake are rendered locally; the ceremony photograph is a secondary editorial detail. There are no externally loaded resources.
