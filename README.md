# Wedding Invitations

![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Responsive-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-22%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Templates](https://img.shields.io/badge/Templates-1%20of%2025-405843?style=flat-square)

Wedding Invitations is a collection of 25 individually designed, responsive wedding invitation websites. Each invitation tells its own visual story through distinctive typography, colour, layout, illustration and interactions. The collection is intended to help couples explore styles and choose an invitation for their celebration.

## Features

- A responsive collection of completed invitation designs, with independent pages for each template.
- Wedding story, ceremony and reception itinerary, guest information, venue guidance, FAQs and interactive RSVP review.
- Calendar export and copyable RSVP responses without external requests or accounts.
- Keyboard-friendly controls, semantic layouts, reduced-motion support, local imagery and responsive styles.
- No backend, third-party scripts, analytics, storage or automatic sending of RSVP details. Guests choose where to share their prepared response.

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html` | Collection landing page |
| `assets/` | Collection visual styles and assets |
| `shared/` | Accessible shared styles and RSVP logic |
| `template-1/` | The Garden Letter, including distinct markup, styles, script and artwork |
| `template-2/` – `template-25/` | Reserved directories for the remaining designs |
| `templates.json` | Completed-template inventory and progress |
| `scripts/` | Local preview server and static production build |
| `tests/` | Validation of the RSVP formatter and template catalog |
| `docs/` | Design and delivery roadmap |

## Technology stack

- HTML5 semantic markup and CSS3 with template-specific design tokens, media queries and purposeful motion.
- JavaScript ES modules for isolated enhancement, RSVP formatting and calendar export.
- Node.js 22+ built-in HTTP server, filesystem build and native test runner. No dependency installation or runtime package service is required.
- Local SVG artwork and system fonts, with no external resource requests.

## Run locally

Prerequisite: Node.js 22 or newer.

```bash
git clone https://github.com/thulanesigasa/Wedding-Invitations.git
cd Wedding-Invitations
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the collection or [Template 01](http://localhost:3000/template-1/) directly. Set `PORT` to use another port.

To validate and prepare static production output:

```bash
npm test
npm run build
npm run preview
```

The production directory is `dist/`; only completed templates are built. A production host should serve the same Content Security Policy and response headers as the local preview server. No hosting configuration or external deployment is required.

## Collection progress

| Template | Name | Style | Status |
| --- | --- | --- | --- |
| 01 | The Garden Letter | Botanical editorial, warm ivory and olive | Complete |
| 02–25 | Reserved | Independently designed | Planned |

See [the design roadmap](docs/DESIGN_ROADMAP.md) for the 25 distinct design directions. Invitation details are fictional and can be replaced for a real celebration.
