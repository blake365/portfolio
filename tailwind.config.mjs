/** @type {import('tailwindcss').Config} */
export default {
	content: ["./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}"],
	theme: {
		extend: {
			colors: {
				paper: "#F1EADB",
				beige: "#E6DBC6",
				ink: "#1F1D1A",
				pencil: "#6B6356",
				rule: "#2A2723",
				rust: "#9A4A1F",
				moss: "#2F5D4A",
				bluegray: "#5A6F79",
			},
			fontFamily: {
				serif: ['"Source Serif 4"', "Georgia", "serif"],
				sans: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
				mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
			},
		},
	},
	plugins: [],
};
