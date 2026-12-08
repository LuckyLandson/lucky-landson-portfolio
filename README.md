# Lucky Landson — Portfolio

A static HTML, CSS, and JavaScript portfolio. No installation or build step required.

## Preview

Open `index.html` directly, use VS Code Live Server, or run:

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Then visit http://127.0.0.1:4173.

## Editing

- `index.html`: introduction, summary, strengths, experience, skill groups, education, contact.
- `style.css`: page colors, typography, layouts, animation, responsive breakpoints.
- `hero.css`: cinematic navy opening with centered portrait and lime typography.
- `script.js`: project details, screenshots, documentation links, mobile menu, motion control.
- `assets/photos/`: optimized copies of the supplied photographs.
- `assets/projects/`: project screenshots and selected pages from the supplied papers.
- `assets/documents/`: CV, project article, and thesis draft.

All website assets are local. Project processing backends are separate applications. The project dialogs document them; this portfolio does not upload or process visitor documents.

## GitHub Pages

Upload `index.html`, `style.css`, `hero.css`, `script.js`, and the full `assets` folder to the existing portfolio repository. Keep the directory structure and letter case unchanged. GitHub Pages can serve these files directly. No backend or package installation is needed.

The root Python files and `app.js` predate this redesign and are not loaded by the portfolio. They are preserved in place.

## Content sources

Professional information follows the supplied 2026 CV. Project descriptions follow the Digital Information Board article, thesis draft, and local MesinStrip project documentation. The 2026 project-based Software Developer experience at Kantor Notaris & PPAT Lolitawati, SH, M.Kn and updated MesinStrip capabilities follow the owner’s additional description. Thesis F1-score is reported as documented, with its evaluation threshold. Foundational TypeScript and Node.js knowledge is labelled accordingly.

## Approved palette

- Midnight Navy: `#102C40`
- Cloud White: `#F7FAFC`
- Electric Lime: `#DBFF00`

## Section order

Hero → Profile → Strengths → Education & thesis → Skills → Selected work → Experience → Contact.

The design returns to the agreed midnight-navy, cloud-white and electric-lime version, with the original black-jacket photograph. Education & thesis and Skills follow Strengths; Selected Work appears before Experience. The portfolio-website project remains removed. The hero uses original photo RGB pixels; a deterministic background mask is applied without AI face/body generation, retouching, or color changes.
