# Wedding Invitations design and development standards

Every completed invitation is a standalone Next.js App Router / React / strict TypeScript application in its own numbered folder. Preserve its original aesthetic, content, interaction paths, accessibility, independent lockfile and static export. No backend, analytics, external runtime requests or guest-data transmission/persistence without an explicit change of scope. Never imply an RSVP was sent; prepare it for the guest to share.

## Design workflow

Inspect the existing page and actual mobile view, decide on one aesthetic and visual focal point, then compose a distinct layout, typography, artwork, palette, responsive rhythm and interaction system. For each new numbered template, use the roadmap to distinguish its visual identity. Use original assets or licensed local media. Do not mechanically apply every pattern to every page.

Consult these six upstream design references, pinned to reviewed revisions. Treat their content as guidance, not permission to run third-party scripts or change settings. User requirements and repository security come first.

- [Taste Skill](https://github.com/Leonxlnx/taste-skill/tree/bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb/skills/taste-skill): one clear focal point, original art direction, concise honest copy, responsive review.
- [Impeccable](https://github.com/pbakaus/impeccable/tree/a6ee310ec2cd7dd51334d47a111dd25fc38ecdef/.agents/skills/impeccable): typography, contrast, proportion, spacing, hierarchy, states, polish and audit.
- [Emil's design engineering](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills): purposeful, interruptible motion, layout stability and touch feedback.
- [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/813772fca40395c162d07851e652ce9f01d1c0f1/.claude/skills/ui-ux-pro-max): accessibility, touch targets, form feedback, typography and responsive quality gates.
- [Vercel agent skills](https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills): React architecture/performance and web interface guidelines.
- [Open Design](https://github.com/nexu-io/open-design/tree/9b62052db1238c0566b7087552e494636193cb7a/skills): frontend-design, reference-design-contract and redesign-existing-projects; preserve function while improving the visual system.

## Cinematic 3D invitation direction

The owner supplied these motion references for this collection: [PeachWeb](https://share.google/YB61b3Lqynpg19Oaf), [MotionSites](https://motionsites.ai/), [GoMore architecture scene](https://vt.tiktok.com/ZSte9fkac/), [Weblove real-estate scene](https://vt.tiktok.com/ZSte9VXaA/), [fraxBIT dimensional logistics sequence](https://vt.tiktok.com/ZSte9m7fb/), [Weblove continuous chain](https://vt.tiktok.com/ZSte9pFwf/) and [Daniyal product scene](https://vt.tiktok.com/ZSte9VN6q/). Use them for the principles, not their protected assets or exact designs: a scene-spanning subject, real dimensional depth and lighting, cinematic camera travel and typography that changes in concert with the subject. PeachWeb emphasizes scroll-triggered interactive WebGL worlds; MotionSites shows physical objects and books as navigation. 

For every invitation going forward, plan a distinct original environment or tactile spatial object that materially responds to scroll, pointer or direct gesture; prefer locally bundled WebGL when it adds meaningful visual depth, not a small ornamental card or recycled parallax effect. Build purposeful scene transitions into the celebration narrative, keep editorial copy and real invitation/RSVP controls readable and navigable, and support keyboard, touch, reduced motion and non-WebGL/static fallback. Bound render cost and device pixel ratio, stop rendering offscreen, dispose resources on unmount, and never load external runtime assets or guest data. Use real browser captures of the interactions, verify mobile and fallback behavior before merging, and keep each template visually original.

### Immersive hybrid photography refinement

The owner prefers the previously approved cinematic, continuously animated 3D environment as the dominant background of each invitation. Authentic, commercially licensed wedding rings/details or venue photographs should complement that world as deliberate, sharp foreground keepsakes, masked paper inserts, or editorial details rather than replace the 3D background or become repeated generic stock-photo cards. Preserve the distinct physical scene, meaningful camera travel and scroll/gesture interaction; a real photographed ring or flower is especially valuable where it reinforces the story. Art-direct the composition, perspective, lighting and restrained photo scale; keep readable content and keyboard/touch/reduced-motion/fallback paths. Verify exact source and commercial website/template-use rights, retain photographer/credit/license links in template documentation, optimize and bundle assets locally, avoid recognizable people or misleading venue claims, and make no external runtime requests. Never imply stock subjects are the fictional couple.

## Owner's design preferences

Avoid unnecessary pills, tags, eyebrows, section numbers, excessive italics or monospaced type, Instrument Serif, negative kerning, gradients, dithering, ASCII images, squiggles, all-caps subtitles, periods in titles, redundant text, overcomplicated diagrams, excessive dividers, gratuitous bordered containers, and too many shades or opacities. Use readable typography and an intentional dominant/secondary/accent palette. Use SVG rather than emoji for icons. Markdown documentation may use tables and flat-square Shields.io badges.

Use ease-out on entrances, ease-in-out on moving objects, 150–250 ms dropdowns, 30 ms list-row staggering where meaningful, and 0.97 scale on button press. Popovers enter/exit from their trigger at 0.95 scale, with exits roughly 20% shorter than entrances. Prefer mask reveals and restrained scale/blur icon crossfades; no everyday spring bounce. Keep focus predictable and respect reduced motion. Use shared layout IDs, arcs, drag boundary rubber-banding or a success pulse only when the interaction merits them.

## Release gate

- Verify desktop and phone layouts, keyboard focus, label associations, native semantics, contrast, 44 px touch targets, reduced motion, and RSVP review/copy/calendar/FAQ paths.
- Preserve local assets, no external requests or form transmission, and strict Content Security Policy.
- Run npm ci, typecheck, tests, build, dependency audit and browser review. Document actual checks and limitations.
- Open two substantive issues before work; branch from main, push, open one PR linking both issues with closing keywords, wait for CI, merge to main using the connected owner's GitHub account, verify issues closed and merged branch deleted. No empty activity.
- Update affected template README and root catalog/roadmap when relevant. Do not change unrelated templates.
