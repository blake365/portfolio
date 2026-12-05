import type { ImageMetadata } from "astro";

import slice1 from "../assets/slice1.png";
import slice2 from "../assets/slice2.png";
import slice3 from "../assets/slice3.png";
import slice4 from "../assets/slice4.png";
import cfb1 from "../assets/cfb1.webp";
import cfb2 from "../assets/cfb2.webp";
import cfb3 from "../assets/cfb3.webp";
import cfb4 from "../assets/cfb4.webp";
import promiHome from "../assets/promi-home.webp";
import promiExplore from "../assets/promi-explore.webp";
import promiDark from "../assets/promi-dark.webp";
import usgsQuakesHome from "../assets/usgs-quakes-home.webp";
import usgsQuakesPage from "../assets/usgs-quakes-page.webp";
import usgsQuakesDark from "../assets/usgs-quakes-dark.webp";
import atlparksHome from "../assets/atlparks-home.webp";
import atlparksSearch from "../assets/atlparks-search.webp";
import atlparksPage from "../assets/atlparks-page.webp";
import depositionalCanyon from "../assets/depositional-canyon.webp";
import depositionalCollision from "../assets/depositional-collision.webp";
import depositionalInspect from "../assets/depositional-inspect.webp";
import depositionalPostcard from "../assets/depositional-postcard.webp";

export type Project = {
	title: string;
	description: string;
	type: string;
	stack: string[];
	live?: string;
	github: string[];
	/** Filename of the sidebar SVG in /public used as a background image. */
	sidebar: string;
	screenshots: ImageMetadata[];
};

export const projects: Project[] = [
	{
		title: "Depositional",
		description:
			"Depositional is a geology puzzle game for iPhone, iPad, Mac and Windows. You build a cross-section of a basin one age at a time. Each turn you play one of three cards, like Sea Rises, Dry Spell or Volcano Erupts, and a short time-lapse shows grains settling and sorting into a new layer. The sixteen levels are based on real places, including the Grand Canyon, the Burgess Shale, the India-Asia collision and Nevada's Carlin gold deposits. Each place has its own starting landscape, deck of cards and ten optional goals. Tap any layer to read how it formed. /n I built the game in Godot with GDScript. The sedimentation model handles grain sorting, side-by-side environments, reefs, salt, erosion, faults, volcanoes and metamorphism under burial or next to magma. The App Store version is free with one in-app purchase for the full game, handled through a StoreKit 2 plugin. The landing page is an Astro site on Cloudflare Workers. Windows players can download a free demo or buy the full game through Stripe Checkout, and a Worker serves the downloads from R2 and counts them in D1.",
		type: "Game",
		stack: [
			"Godot",
			"GDScript",
			"StoreKit 2",
			"Astro",
			"Cloudflare Workers",
			"Cloudflare D1",
			"Cloudflare R2",
			"Stripe",
		],
		live: "https://playdepositional.com",
		github: [],
		sidebar: "627-K.svg",
		screenshots: [
			depositionalCanyon,
			depositionalCollision,
			depositionalInspect,
			depositionalPostcard,
		],
	},
	{
		title: "Smithsonian Volcanoes MCP Server",
		description:
			"An MCP server for the Smithsonian Global Volcanism Program. Add the server to a client like Claude and you can ask it natural language questions about volcanoes and data will be fetched from the Smithsonian Global Volcanism Program to provide volcano data as context to the model.",
		type: "MCP Server",
		stack: ["Typescript", "MCP", "Claude"],
		github: ["https://github.com/blake365/volcanoes-mcp"],
		sidebar: "303-K.svg",
		screenshots: [],
	},
	{
		title: "Backseat Geologist",
		description:
			"Backseat Geologist is an app for iOS and Android that shows geologic maps and provides real time updates on the bedrock at the user's location as they travel. The app uses Macrostrat API data and built in iOS mapping and location services to provide a seamless native experience. Geology descriptions are created by processing the geologic data from Macrostrat and converting it in to a description or narrative with an LLM. Text to speech services are used to create audio from the generated descriptions. The app is built with Swift and SwiftUI on iOS and Kotlin on Android. A node server hosted on cloudflare workers is used to handle the LLM, TTS, and various analytics. Additional features include offline routes, custom route creation, downloadable routes, multiple audience settings, and more.",
		type: "Swift",
		stack: [
			"Swift",
			"SwiftUI",
			"Core Location",
			"Core Data",
			"Swift Concurrency",
			"Kotlin",
			"Node.js",
			"Hono",
			"Cloudflare Workers",
			"Cloudflare D1",
			"Cloudflare Pages",
			"Azure Text to Speech",
			"Google Text to Speech",
			"Google Maps API",
			"MeloTTS",
		],
		live: "https://backseatgeologist.com",
		github: [],
		sidebar: "317-K.svg",
		screenshots: [slice1, slice2, slice3, slice4],
	},
	{
		title: "Macrostrat MCP Server",
		description:
			"An MCP server for the Macrostrat geology API. Add the server to a client like Claude and you can ask it natural language questions about the geology of a location and data will be fetched from the Macrostrat API to provide geological data as context to the model.",
		type: "MCP Server",
		stack: ["Typescript", "MCP", "Claude"],
		github: ["https://github.com/blake365/macrostrat-mcp"],
		sidebar: "303-K.svg",
		screenshots: [],
	},
	{
		title: "USGS Earthquakes MCP Server",
		description:
			"An MCP server for the USGS Earthquakes API. Add the server to a client like Claude and you can ask it natural language questions about earthquakes and fresh data will be fetched from the USGS API to provide context to the model.",
		type: "MCP Server",
		stack: ["Typescript", "MCP", "Claude"],
		github: ["https://github.com/blake365/usgs-quakes-mcp"],
		sidebar: "303-K.svg",
		screenshots: [],
	},
	{
		title: "CFB Sickos",
		description:
			"A site to see which college football games are most interesting to watch each week. Data is periodically fetched from the cfb data API. Visitors can select from a series of emojis to impact the interest score of each game. During games, a live updating scoreboard is shown. Users can select favorite teams and see a selection of team stats. Games can viewed by team or conference and sorted by interest score or date. A card and table view are available for the game data. /n The site is mostly client side rendered to keep data as up to date as possible. The Bun server handles data fetching with the cfb data API and stores the data in a postgres database to limit direct calls to the external API. User reaction data is stored in the database and measures are taken to rate limit interactions.",
		type: "Full Stack",
		stack: [
			"Typescript",
			"Next.js",
			"Tailwind CSS",
			"Shadcn",
			"React Query",
			"Bun",
			"Hono",
			"Postgres",
			"Drizzle ORM",
		],
		github: [
			"https://github.com/blake365/cfb",
			"https://github.com/blake365/cfb-server",
		],
		sidebar: "306-K.svg",
		screenshots: [cfb1, cfb2, cfb3, cfb4],
	},
	{
		title: "NeoPromisance",
		description:
			"A remake of a classic multiplayer turn based game translated from PHP to full stack javascript. While the game mechanic formulas are taken from the original PHP code, many systems were written from scratch or heavily modified. The game revolves around players building empires, managing resources, interacting with one another, and competing to achieve the highest net worth among all participants. /n The front end is built with React and Vite for the single page application experience. User and empire data is managed with Redux Toolkit. The back end is a Typescript Node.js Express server with a Postgres database. TypeORM is used to communicate with the database. The project is split into two repos, one for the front end and one for the back end.",
		type: "Full Stack",
		stack: [
			"React",
			"Vite",
			"Mantine UI",
			"Redux Toolkit",
			"Typescript",
			"Node",
			"Express",
			"Postgres",
			"TypeORM",
		],
		github: [
			"https://github.com/blake365/promisance_front",
			"https://github.com/blake365/typescript_promisance",
		],
		sidebar: "306-K.svg",
		screenshots: [promiHome, promiExplore, promiDark],
	},
	{
		title: "USGS Quakes",
		description:
			"This site is built with Next.js and Tailwind CSS to display data from the USGS Earthquakes API. The site showcases a featured earthquake, displays the ten most recent earthquakes above a certain magnitude, and offers a search filter for exploring the entire earthquake catalog. SWR is used to check for new recent earthquakes without reloading the site. Each quake has a details page that shows either a shakemap or the location as well as recent nearby quakes. The event descriptions include human impact and a tectonic summary based on available data, providing users with comprehensive earthquake insights.",
		type: "Front End",
		stack: ["Next.js", "Server Side Rendering", "Tailwind CSS"],
		live: "http://usgs-quakes.netlify.app",
		github: ["https://github.com/blake365/usgs_quakes"],
		sidebar: "427-K.svg",
		screenshots: [usgsQuakesHome, usgsQuakesPage, usgsQuakesDark],
	},
	{
		title: "Atlanta Parks",
		description:
			"A site built with Next.js, Supabase, and Mantine UI components. The site utilizes static site generation, loading data from the Supabase database during the build process. It includes an admin page feature enabling park management, including adding, editing, and deleting parks. The site has a search page that allows filtering from many different criteria, full text search of the park descriptions, and a location search to find parks near the user. I compiled the data to create a valuable resource for Atlanta residents, enhancing their access to park information. Users can also submit information about parks to add or correct any details.",
		type: "Serverless",
		stack: [
			"Next.js",
			"Static Site Generation",
			"Supabase",
			"Postgres",
			"Mantine UI",
		],
		live: "http://atlparks.vercel.app",
		github: ["https://github.com/blake365/atlparks"],
		sidebar: "230-K.svg",
		screenshots: [atlparksHome, atlparksSearch, atlparksPage],
	},
];
