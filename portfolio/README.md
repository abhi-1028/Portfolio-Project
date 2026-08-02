# Abhilash — Portfolio Website

A premium, fully responsive personal portfolio built with React + Vite, Framer Motion, and React Icons. Light theme by default with a persistent dark mode toggle.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Replacing placeholder content

Everything text-based lives in **one file**: `src/data/portfolioData.js`. Edit names, links, project descriptions, skills, experience, education, and certifications there — no need to touch component files.

### Images & files to swap in `public/`

Placeholder assets were generated so the site runs out of the box. Replace these with your real files (keep the same filenames, or update the paths in `portfolioData.js` if you rename them):

| Path | What to add |
|---|---|
| `public/profile/profile.jpg` | Your profile photo (light theme) |
| `public/profile/profile-dark.png` | Your profile photo (dark theme, optional — currently reuses the light one) |
| `public/projects/1Project1.jpg` … `1Project6.jpg` | Screenshots for each of your 6 projects |
| `public/certificates/certificate1.pdf` … `certificate6.pdf` | Your real certificate PDFs |
| `public/resume/Resume.pdf` | Your resume once it's ready |
| `public/favicon.ico` | Optional — replace with your own icon |

### Things still marked with placeholder values

- **Certifications** (`certifications` array in `portfolioData.js`): names/orgs/years are generic placeholders — swap in your real certifications.
- **Project demo & GitHub links**: currently `#` — update `demoLink` and `githubLink` per project once you have them.
- **Contact form**: validates client-side but isn't wired to a backend yet. Hook it up to an email service (e.g. Formspree, EmailJS) or your own API inside `src/components/Contact/Contact.jsx` (`handleSubmit`).

## Tech stack

- React 18 + Vite
- Framer Motion (animations)
- React Icons
- Plain CSS with CSS variables for theming (no Tailwind)

## Design notes

- **Dark theme is now the default** (switched from light); the choice persists via `localStorage`, and an inline script in `index.html` sets the theme before first paint to avoid a flash of the wrong theme.
- Typography pairs **Manrope** (headings/display) with **Inter** (body) — a premium SaaS-style combination.
- Layered mesh-gradient backgrounds (indigo/violet/cyan) in both themes, with each major section getting a subtly different glow accent for depth.
- The Hero no longer shows a profile photo — it's replaced with an animated glassmorphism "code panel" with floating tech-stack icons. The About section photo is untouched.
- Skills are shown as individual technology cards (icon, name, %, animated bar) grouped by category, sorted alphabetically.
- Theme toggle is a custom morphing glass icon button (sun ↔ moon), not a slider.
- Mobile nav: closes on outside click, link click, or **Esc**, and locks background scroll while open.

### One thing to double-check after `npm install`

The Skills section imports a couple of technology icons — `SiSpringboot` and `SiVisualstudiocode` from `react-icons/si` — that I couldn't verify against the live package registry in this offline environment (no network access here). They should be correct, but if `npm run dev` throws an import error naming either of them, look up the exact export name at [react-icons.github.io/react-icons](https://react-icons.github.io/react-icons) and swap it in `src/components/Skills/Skills.jsx`.

