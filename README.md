# Golden Dreams

A dark, Roblox-inspired landing page for the Golden Dreams community.

## Run locally

This is a static website with no build step or package dependencies.

```bash
python -m http.server 8000
```

Open http://localhost:8000.

## Structure

- `index.html` — page structure, SEO metadata, and community destinations
- `styles.css` — charcoal-and-bronze design system and 3D-inspired visual styling
- `responsive.css` — adaptive phone, tablet, laptop, 2K, and 4K layouts with dedicated landscape handling
- `app.js` — accessible mobile navigation, reveal-on-scroll, and current year
- `assets/golden-dreams-mark.svg` — original Golden Dreams monogram
- `assets/dream-world.svg` — custom illustrated 3D-style Roblox-inspired floating world
- `scripts/check-site.mjs` — dependency-free checks for links, assets, metadata, accessibility basics, and required responsive breakpoints

## Community links

- Roblox: https://www.roblox.com/communities/747959202
- Discord: https://discord.gg/ZmtA6eB6h

TikTok, Instagram, and YouTube are shown as Coming Soon placeholders. No placeholder social URLs or handles are invented.

## Brand direction

The identity keeps the supplied GD mark while moving to a low-glare dark palette: graphite, muted bronze, and aged gold. Block-world geometry, an isometric environment illustration, fine interface lines, and restrained motion give the website a more Roblox-native creator-community character without relying on generic neon effects or emoji decoration.

## Deploy

Deploy the project as a static site to GitHub Pages, Vercel, Netlify, or another static host. No build command is required.
