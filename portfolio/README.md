# Abhilash — Portfolio Website
A Premium, fully responsive Personal Portfolio built with React + Vite, Framer Motion, and React Icons. Light theme by default with a persistent dark mode toggle.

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
## ✨ Features
- Premium Responsive UI
- Dark / Light Theme
- Smooth Framer Motion Animations
- Skills Showcase
- Project Gallery
- Education & Certifications
- Contact Section
- Mobile Friendly
- Fast Performance

## Tech stack
- React 18 + Vite
- Framer Motion (animations)
- React Icons
- Plain CSS with CSS variables for theming (no Tailwind)

## Design notes
- **Dark theme is the default theme** ; the choice persists via `localStorage`, and an inline script in `index.html` sets the theme before first paint to avoid a flash of the wrong theme.
- Typography pairs **Manrope** (headings/display) with **Inter** (body) — a premium SaaS-style combination.
- Layered mesh-gradient backgrounds (indigo/violet/cyan) in both themes, with each major section getting a subtly different glow accent for depth.
- The Hero no longer shows a profile photo — it's replaced with an animated glassmorphism "code panel" with floating tech-stack icons.
- Skills are shown as individual technology cards (icon, name, %, animated bar) grouped by category, sorted alphabetically.
- Theme toggle is a custom morphing glass icon button (sun ↔ moon).
- Mobile nav: closes on outside click, link click, or **Esc**, and locks background scroll while open.

## 🌐 Live Demo
**Website:** https://abhi-portfolio2812.netlify.app/

## 👨‍💻 Author
**Abhilash**
- GitHub: https://github.com/abhi-1028
- LinkedIn: https://www.linkedin.com/in/mr-abhilash-b2b831394
- Portfolio: https://abhi-portfolio2812.netlify.app/
