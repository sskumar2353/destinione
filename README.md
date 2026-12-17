# Destinione — Destiny Communications

Editorial, technology, and merchandise web application built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Three.js**.

## Modular Architecture

```text
src/
├── pages/
│   ├── HomePage.jsx          # Main Destinione showcase & interactive ecosystem
│   └── MerchPage.jsx         # Standalone Destiny Merch storefront (opens in new tab)
├── components/
│   ├── studio/               # Independent AI Studio tool tabs
│   ├── modal/                # Independent 4-step Start a Project modal steps
│   ├── merch/
│   │   ├── previews/         # Independent product SVG mockups (T-shirt, Calendar, Gift Pack, etc.)
│   │   └── checkout/         # Independent Bag, Address, Payment & Confirmation steps
│   ├── HeroGlobe.jsx         # Interactive Three.js Earth globe with country borders
│   └── ...                   # Navbar, HeroSection, DivisionsExplorer, WhyChooseSection, MissionSection, Footer
└── data/
    ├── siteData.js           # Brand meta, navigation, workflow & Why Destinione copy
    ├── divisionsData.js      # All 6 Destiny Communications divisions
    ├── aiStudioData.js       # AI Studio presets & translation samples
    └── merchData.js          # Merchandise catalog, color swatches & pricing
```

## Local Development

```bash
npm install
npm run dev      # Starts dev server (Home at / and Merch at /merch.html)
npm run lint     # Runs oxlint across src/
npm run build    # Builds multi-page bundle into dist/
```

## Deploying to Vercel via Git

1. Push the `destinione` project folder to your Git repository (GitHub / GitLab / Bitbucket).
2. In the **Vercel Dashboard**, click **Add New → Project** and import your repository.
3. If your repository root is the parent folder, set **Root Directory** to `destinione`; otherwise leave it at `.`.
4. Vercel reads `vercel.json` automatically (`vite` framework, `npm run build`, `dist` output, and `/merch` → `/merch.html` rewrites).
5. Click **Deploy**. Every subsequent `git push` automatically deploys previews and production updates.
