# Portfolio site

Blake Morgan's portfolio — a single static page built with [Astro](https://astro.build/)
and [Tailwind CSS](https://tailwindcss.com/), deployed to
[Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/)
via Static Assets.

The site ships **zero JavaScript**: project data lives in `src/data/projects.ts`,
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

The Worker serves the built `dist/` directory as Static Assets — there is no
Worker script. Configuration lives in `wrangler.jsonc`.

```bash
npm run deploy       # runs `astro build` then `wrangler deploy`
```

First-time setup: run `npx wrangler login` to authenticate, then `npm run deploy`.

## Editing content

Add or change projects in `src/data/projects.ts`. Drop screenshots/hero images in
`src/assets/` and import them in that file so Astro can optimize them. Sidebar
key SVGs and the favicon live in `public/` (referenced by absolute path).
