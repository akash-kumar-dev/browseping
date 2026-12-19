# BrowsePing website

The site at browseping.com. Built with Next.js, React, Tailwind CSS and [Lucide](https://lucide.dev) icons.

```bash
pnpm dev:web    # from the repository root, http://localhost:3000
pnpm --filter @browseping/web build
```

## Structure

```
src/
  app/          pages: home, privacy, terms, 404, Open Graph image, sitemap
  components/   page sections and the product replicas (popup, dashboard)
  lib/          the sample day behind the demos, store links
public/
  sites/        favicons for the sites in the sample day, named <site>.png
  browsers/     browser logos, from the @browser-logos npm packages
```

The site has a light and a dark theme. It follows the system setting until the visitor picks one with the toggle, which is saved in `localStorage`.

The product pictures on the home page are live React replicas fed by a made-up sample day (`src/lib/day.ts`), not screenshots, so they stay sharp and follow the extension's colours. A site added to the sample day needs its favicon in `public/sites/`.
