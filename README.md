# Golden Dreams

A playful, kid-friendly Roblox community homepage for Golden Dreams.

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
- `playful.css` — rounded game-hub styling, colourful responsive cards, playful motion, and kid-friendly layout refinements
- `app.js` — accessible mobile navigation, reveal-on-scroll, and current year
- `assets/golden-dreams-mark.svg` — original Golden Dreams monogram
- `assets/dream-world.svg` — original geometric floating world artwork
- `assets/hero-playworld.svg` — cheerful avatar-filled floating island scene
- `assets/golden-dreams-hero-desktop.webp` — generated cinematic desktop background
- `assets/golden-dreams-hero-tablet.webp` — tablet crop of the Golden Dreams world
- `assets/golden-dreams-hero-phone.webp` — portrait mobile background
- `assets/world-obby-preview.svg` — obstacle-course concept art
- `assets/world-pets-preview.svg` — collectible-pets concept art
- `assets/world-tycoon-preview.svg` — fantasy tycoon concept art
- `scripts/check-site.mjs` — dependency-free checks for links, assets, metadata, accessibility basics, and required responsive breakpoints

## Community links

- Roblox: https://www.roblox.com/communities/747959202
- Discord: https://discord.gg/ZmtA6eB6h

TikTok, Instagram, and YouTube are shown as Coming Soon placeholders. No placeholder social URLs or handles are invented.

## Brand direction

The identity keeps the supplied GD monogram, with a comfortable deep indigo base and brighter gold, lilac, aqua, pink, and mint accents. Rounded cards, original block-avatar illustrations, floating worlds, chunky buttons, and playful motion create a game-hub feel without making the whole page glaringly bright. World cards are clearly marked as concept previews and are not represented as published Roblox experiences.

## Deploy

Deploy the project as a static site to GitHub Pages, Vercel, Netlify, or another static host. No build command is required.
