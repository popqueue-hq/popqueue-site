# popqueue.in

The public "coming soon" page for PopQueue (the brand is written once in `src/lib/brand.ts`), built with Vite, React, Tailwind and shadcn/ui.

| Task | Command |
|---|---|
| Install | `npm ci` (Node 24, see `.nvmrc`) |
| Run locally | `npm run dev` |
| Build | `npm run build` |
| Check colour contrast (WCAG AA) | `npm run check:contrast` |

The header logo is the approved PopQueue wordmark in `src/assets/brand/`, used as drawn. The favicons, install icons and the social preview image (`public/og-image.png`, 1200 × 630) use the same logo art; never redraw it or set the name in a font. Product images on the page are real app captures listed in `src/lib/product-shots.ts`, each as AVIF and WebP with a PNG fallback.

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`). `public/CNAME` serves it on `popqueue.in`, and the build reads that domain into the page's links (`SITE_URL`; unset, it uses the default in `src/lib/brand.ts`).

Only public content belongs in this repository. Product code and plans live in private repositories.
