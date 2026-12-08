# Blackwell Studio site

Editorial preview of the Blackwell Studio homepage. It is a design preview, not a live site. The page sends `noindex, nofollow` until publication is approved.

The older static reference stays in `../preview/index.html`. Do not replace it.

## Run

From this directory:

```bash
npm ci
npm run dev
```

`npm run dev` starts Vite. The app is served at the local URL Vite prints.

## Build and preview

```bash
npm ci
npm run build
npm run preview
```

`npm run build` typechecks and writes `dist/`. `npm run preview` serves that build. Neither command deploys anything.

## Preview build and launch build

The default build keeps the “Design preview” banner, the draft notices, HTML and Pages header `noindex, nofollow`, and `robots.txt` with `Disallow: /`. It omits the sitemap.

```bash
npm run build
npm run preview
```

The public build requires explicit release settings and approved legal content. It writes `index, follow`, allows crawling, adds `sitemap.xml` for `/`, `/privacy` and `/terms`, and uses absolute canonical and social-image URLs on `https://blackwellstudio.nl`.

```bash
VITE_PUBLIC_LAUNCH=true VITE_SITE_URL=https://blackwellstudio.nl VITE_LEGAL_DRAFT=false npm run build
```

The build blocks a public release with the draft flag or draft legal content still present. Cloudflare Pages is the proposed static host. Leave `VITE_BASE` unset and follow [the launch runbook](../docs/LAUNCH.md) when publication and DNS changes are authorized.

## Work section

`src/content/work.ts` exports `SHOW_WORK`. It is `true` for this preview. Set it to `false` to remove the section and its navigation links.

The portfolio shows ads for fictional brands with responsive AVIF and WebP artwork in `public/work/`. `src/content/work.ts` holds the ad copy and image definitions. `src/components/WorkComposition.tsx` and `src/components/work-art-direction.css` own the ad layouts. `scripts/build-assets.mjs` regenerates images, favicon PNGs and `public/og.png` from the handoff assets.

## Review screenshots

With the local preview running, use `node scripts/capture-review.cjs <output-folder>` to export 2× desktop and mobile PNGs. The script uses Microsoft Edge and an existing Playwright installation. If Playwright is installed outside the project, point `BLACKWELL_PLAYWRIGHT` to its module directory. The script waits for the gallery artwork to decode, pauses the track at its starting point, and crops section images from the full-page render.

## Hero

The hero is an original WebGL point field (about 1,200 points on desktop, 700 on tablet, device pixel ratio capped at 1.5). It pauses off screen and when the tab is hidden. Phones, `prefers-reduced-motion`, save-data, and low-power devices get a static Canvas 2D poster. If WebGL cannot start, the poster is used. If Canvas also fails, a static SVG is shown. The headline and buttons render without waiting for the canvas.

## Fonts

Self-hosted. Cormorant Garamond and Inter come from Fontsource. IBM Plex Mono 400 and 500 are the official complete (unsubsetted) WOFF2 files, because “Plex” is a Reserved Font Name. Licences are in `src/fonts/licenses/` and `public/licenses/`. See `THIRD_PARTY_NOTICES.md` in the repository root.

## Brand

The wordmark is Direction A, outlined, from the supplied SVG. The React wordmark uses `currentColor`. The header uses the wordmark on desktop and phones and the B monogram at tablet widths. The production build prerenders the homepage, legal routes and a static 404. React hydrates that markup in the browser. The prerendered content and direct sales email link remain available with JavaScript off. MIT copyright and permission notices ship in `dist/licenses/THIRD-PARTY-NOTICES.txt`.
