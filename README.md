# Portfolio site

Blake Morgan's portfolio, a static site built with [Astro](https://astro.build/)
and [Tailwind CSS](https://tailwindcss.com/), deployed to
[Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/)
via Static Assets.

Two parts use JavaScript. The live API demo, short on the home page and full on the
cross section extractor's page (`src/components/SectionDemo.astro`), calls
`sections.backseatgeologist.com` from the browser. The timeline
(`src/components/Timeline.astro`) moves its "now" line to the visitor's date.

Project data lives in `src/data/projects.ts`,
images are optimized at build time by `astro:assets`, icons are inlined SVGs
(`src/components/Icon.astro`), and the entrance fade-ins are pure CSS.

## Develop

```bash
npm install
npm run dev          # astro dev server at http://localhost:4321
```

## Build & preview

```bash
npm run build        # outputs static site to ./dist
npm run preview      # serve ./dist locally via wrangler (Workers runtime)
```

## Deploy (Cloudflare Workers)

The Worker `portfolio` serves the built `dist/` directory as Static Assets.
There is no Worker script. Configuration lives in `wrangler.jsonc`, and the
site is live at https://www.blakemorgan.rocks.

**Pushing to `main` deploys the site.** Cloudflare Workers Builds is connected
to this repo in the Cloudflare dashboard. It builds and deploys each push to
`main`, and the result shows up as a "Workers Builds: portfolio" check on the
commit in GitHub. The build settings and the custom domain are set in the
dashboard, not in this repo.

To deploy from your machine without pushing:

```bash
npm run deploy       # runs `astro build` then `wrangler deploy`
```

Run `npx wrangler login` once first. Keep `name` in `wrangler.jsonc` set to
`portfolio`, or `wrangler deploy` creates a new Worker instead of updating
the live one.

## Editing content

Add or change projects in `src/data/projects.ts`. Drop screenshots/hero images in
`src/assets/` and import them in that file so Astro can optimize them. Sidebar
key SVGs and the favicon live in `public/` (referenced by absolute path).
