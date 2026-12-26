# JanBroz – Artist Profile Website

A fast, accessible React portfolio for **JanBroz**, twin dancers from Hunza blending tradition and modernity through dance. Built with Vite.

## Features
- **Hero** with tagline, calls to action and social links.
- **Performance Highlights** – a responsive grid of six events, each linking to the full video or feature article.
- **Our Story** – the brothers' journey from Hunza to international stages.
- **Collaborate & Footer** – ways to work with JanBroz and follow along.
- **Mobile navigation** drawer and active-section nav highlighting.
- **Performance-minded** – lightweight poster thumbnails, lazy-loaded images, no video downloads, CSS-only animations, and `prefers-reduced-motion` support.

## Getting Started

```sh
npm install
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build into dist/
npm run preview  # preview the production build
npm run lint     # run ESLint
```

## Project Structure

| File | Purpose |
| --- | --- |
| `src/data.js` | Single source of truth: site copy, social links, highlights and story text. |
| `src/App.jsx` | Page shell – composes sections and drives scroll-reveal + active nav state. |
| `src/Navbar.jsx` | Fixed navbar with active-section highlight and mobile drawer. |
| `src/Home.jsx` | Hero section. |
| `src/Highlights.jsx` | Performance highlights grid. |
| `src/Story.jsx` | Our Story section. |
| `src/Collaborate.jsx` | Collaboration / follow call to action. |
| `src/Footer.jsx` | Site footer. |
| `src/SocialLinks.jsx` | Shared social icon links. |
| `src/index.css` | Design tokens, base styles and shared utilities. |

Each component has a matching `.css` file for section-specific styling.

## Customising Content

- **Highlights:** edit the `HIGHLIGHTS` array in `src/data.js` (event, date, description, `poster`, link `url`, `cta`). Add new thumbnails to `public/posters/`.
- **Social links:** edit `SOCIALS` in `src/data.js`.
- **Story text:** edit `STORY_PARAGRAPHS` in `src/data.js`.
- **Colours / typography:** edit the CSS custom properties at the top of `src/index.css`.

## Assets

All images live in `public/` and are served from the site root:
- `public/posters/*.jpg` – highlight card thumbnails (also used as the hero backdrop).
- `public/story-bg.jpg` – Our Story background (lazy-loaded).
- `public/favicon.svg` – site icon.

## Deployment

Published to GitHub Pages from the `gh-pages` branch:

- **Live URL:** https://saber7jan.github.io/JanBroz/
- **Base path:** `vite.config.js` sets `base: '/JanBroz/'` so assets resolve under the project-site subpath.

Every push to `main` runs the **Deploy to GitHub Pages** workflow (`.github/workflows/deploy.yml`), which builds `dist/` and publishes it to the `gh-pages` branch.

### Manual deploy

If Actions is unavailable (for example, a GitHub billing lock), publish straight from your machine:

```sh
npm run deploy
```

This builds `dist/` and force-pushes it to the `gh-pages` branch that Pages serves.

---

Generated with [Vite](https://vitejs.dev/) and customised for the JanBroz artist profile.
