/** @type {import('tailwindcss').Config} */
export default {
	content: ["./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}"],
	theme: {
		extend: {
			colors: {
				beige: "#E6DBC6",
				bluegray: "#5A6F79",
				brown: "#B57D43",
				darkgreen: "#847F47",
				darkergreen: "#908660",
				earthpink: "#DAA38B",
				uviolet: "#545775",
			},
		},
	},
	plugins: [],
};
