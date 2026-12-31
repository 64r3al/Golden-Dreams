# Golden Dreams

A premium, responsive landing page for the Golden Dreams Roblox community.

## Run locally

This is a dependency-free static website. Open `index.html` directly, or serve the project folder with any static file server.

For example, with Python:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## Structure

- `index.html` — page structure, metadata, and content
- `styles.css` — visual system, responsive layout, and motion
- `app.js` — mobile navigation, reveal-on-scroll, and current year
- `assets/golden-dreams-mark.svg` — supplied Golden Dreams logo, preserved inside an SVG wrapper

## Brand direction

The visual identity is built around the supplied gold monogram: warm ivory, champagne gold, deep charcoal, editorial serif typography, generous spacing, fine borders, and restrained motion.

The page links to the official Roblox community (ID: 747959202). Experience cards and member statistics are intentionally not fabricated; replace the vision pillars or add real experience links as the studio publishes them.

## Deploy

The site is static and can be deployed directly to GitHub Pages, Vercel, Netlify, or any static host. No build command or package installation is required. Run `node scripts/check-site.mjs` to verify local assets, in-page links, metadata, and accessibility-oriented implementation checks.
