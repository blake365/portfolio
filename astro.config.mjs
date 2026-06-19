// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
// Fully static site (output: 'static' is the default) served from /dist via
// Cloudflare Workers Static Assets — no SSR adapter required.
export default defineConfig({
	integrations: [tailwind()],
});
