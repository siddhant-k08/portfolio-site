# Portfolio

Static Astro site for Siddhant Kulkarni. One home page and a case study page per flagship project.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```

- Content lives in `src/data/site.ts`: flagships (with their Real / Testnet / Not lists), receipt numbers, merged PRs and the smaller tiles.
- Styles are in `src/styles/global.css`, tokens at the top. Light and dark follow the system theme.
- Minie sprites are in `public/minie/`. They stop moving under `prefers-reduced-motion`.
- Deploys to Vercel as a static site with no config.

Before launch: set the real domain in `astro.config.mjs` and `src/data/site.ts`, and confirm the contact links.
