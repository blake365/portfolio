import type { ImageMetadata } from "astro";

import depoArc from "../assets/depositional/01_arc.png";
import depoGold from "../assets/depositional/12_gold.png";
import depoPlaces from "../assets/depositional/08_places.png";
import depoCabinet from "../assets/depositional/09_cabinet.png";
import depoCollision from "../assets/depositional/10_collision.png";
import depoGlacialLake from "../assets/depositional/11_glacial_lake.png";
import depoJournal from "../assets/depositional/05_journal.png";
import depoPostcard from "../assets/depositional/07_postcard.png";
import bsgMap from "../assets/backseat/main-map.png";
import bsgRoute from "../assets/backseat/v2-saved-route.jpg";
import bsgMapsHere from "../assets/backseat/v2-2-maps-here.jpg";
import bsgPaleo from "../assets/backseat/v2-paleogeography.jpg";
import fishCreekPrinted from "../assets/xsection/fish-creek-C-printed.png";
import fishCreekExtracted from "../assets/xsection/fish-creek-C-extracted.png";
import moccasinPrinted from "../assets/xsection/moccasin-A-printed.png";
import moccasinExtracted from "../assets/xsection/moccasin-A-extracted.png";

/**
 * A link with no href renders as a highlighted "fill in" placeholder, so
 * missing links stay visible until they're added.
 */
export type Link = { label: string; href?: string };

export type Kind = "game" | "app" | "data" | "map" | "patch" | "tool";

/** Lithology pattern (an SVG in /public) and label for each kind. */
export const lithology: Record<Kind, { pattern: string; label: string }> = {
	game: { pattern: "627-K.svg", label: "Game" },
	app: { pattern: "317-K.svg", label: "Mobile app" },
	data: { pattern: "230-K.svg", label: "Open data" },
	map: { pattern: "306-K.svg", label: "Map tool" },
	patch: { pattern: "427-K.svg", label: "Patches" },
	tool: { pattern: "303-K.svg", label: "MCP server" },
};

export type Status = "Active" | "Maintained" | "Dormant";

/**
 * Map-unit identity and dated span. `from`/`to` are YYYY-MM; leave `to` off
 * for ongoing work. Spans run from the first commit, even if it was in an
 * older or private repo, to the last push.
 */
type Unit = {
	symbol: string;
	color: string;
	from: string;
	to?: string;
};

export const yearOf = (u: { from: string }) => u.from.slice(0, 4);

/**
 * A flagship project: a large card on the home page plus its own page.
 * Products (the game and the app) list `features`; open-source projects list
 * `internals` and `stack` instead.
 */
export type Flagship = Unit & {
	slug: string;
	title: string;
	tagline: string;
	kind: Kind;
	status: Status;
	/** Two or three sentences for the home page. */
	summary: string;
	/** Full write-up for the project page; one string per paragraph. */
	body: string[];
	/** What you can do with it. Shown for products. */
	features?: string[];
	/** How it works under the hood. Shown for open-source projects. */
	internals?: string[];
	facts: { label: string; value: string }[];
	platforms: string[];
	/** Heading for `platforms` in the facts list. Defaults to "Runs on". */
	platformsLabel?: string;
	stack?: string[];
	links: Link[];
	screenshots: { src: ImageMetadata; alt: string; caption?: string }[];
	/** How many screenshots the home page shows. Defaults to 4. */
	homeShots?: number;
	/**
	 * "wide" for landscape game shots, "phone" for portrait app shots,
	 * "section" for before/after pairs of long, short cross sections.
	 */
	shotShape: "wide" | "phone" | "section";
	/** Shows the cross sections API demo: a short one on the home page, the full one on the project page. */
	demo?: boolean;
};

/** A smaller open-source project: one entry in the tools card. */
export type Tool = Unit & {
	title: string;
	kind: Kind;
	oneLiner: string;
	stack: string[];
	/** The first link is the title's; the rest are listed after the stack. */
	links: Link[];
};

export const flagships: Flagship[] = [
	{
		slug: "depositional",
		title: "Depositional",
		tagline: "A geology puzzle game. Build a basin one age at a time.",
		kind: "game",
		symbol: "Dp",
		color: "#E9B872",
		from: "2026-06",
		status: "Active",
		summary:
			"Recreate famous geological places across the Earth. Each turn you play a card, like Sea Rises, Dry Spell or Volcano Erupts, and watch the basin fill with a new layer. Tap any layer to read what rock it is, when it formed and why.",
		body: [
			"Depositional is a geology puzzle game. You shape a basin over deep time, one age at a time. Each turn you're dealt three Age Cards: the sea rises, a dry spell sets in, or a volcano erupts. A short time-lapse plays out across the basin. Rivers drop gravel near the mountains, sand at the shore and mud in deep water, shells pile up in warm shallows, and a drying lagoon crusts over with salt.",
			"Nothing is scripted. The simulation follows the same rules geologists use to make sense of real rocks, so the same card can do different things depending on what's already there. Tap any layer to learn what rock it is, when it formed and why. The simulation can build over 70 different rocks.",
			"There are sixteen levels inspired by real places: the Grand Canyon, the Burgess Shale, the India-Asia collision, Nevada's gold country, the last days of the dinosaurs and more. Each has its own bedrock, climate, deck of cards and ten challenges. Finish them and their cards join a sandbox where you can play for up to a hundred ages.",
		],
		features: [
			"Play one of three Age Cards each turn and watch a new layer settle",
			"Sixteen levels, each with its own deck and ten challenges",
			"Tap any layer to read how it formed; collect specimens in a cabinet",
			"A sandbox with every card you've unlocked, for up to a hundred ages",
		],
		facts: [
			{ label: "Levels", value: "16" },
			{ label: "To start", value: "Free" },
			{ label: "Full game", value: "$4.99" },
		],
		platforms: ["iPhone", "iPad", "Mac", "Windows"],
		links: [
			{ label: "playdepositional.com", href: "https://playdepositional.com" },
			{ label: "App Store", href: "https://apps.apple.com/app/id6818652659" },
			{
				label: "Steam",
				href: "https://store.steampowered.com/app/5775100/Depositional_A_geology_puzzle_sim/",
			},
			{ label: "Windows demo", href: "https://playdepositional.com/#download" },
		],
		screenshots: [
			{ src: depoArc, alt: "Island Arc: a volcano rising over a deep trench, with three Age Cards in hand" },
			{ src: depoGold, alt: "Gold Country: faulted, folded layers under a range of mountains" },
			{ src: depoPlaces, alt: "Choosing a place: Canyon Country, Glacial Lake, A Chalky Sea and more" },
			{ src: depoCabinet, alt: "The Cabinet, a shelf of collected rock specimens" },
			{ src: depoCollision, alt: "The Collision: two plates crumpling layers into mountains" },
			{ src: depoGlacialLake, alt: "Glacial Lake, with a rare Supervolcano card beside the hand" },
			{ src: depoJournal, alt: "The field journal, open on limestone" },
			{ src: depoPostcard, alt: "A postcard of a finished section in Canyon Country" },
		],
		shotShape: "wide",
	},
	{
		slug: "backseat-geologist",
		title: "Backseat Geologist",
		tagline: "A geologist in your passenger seat.",
		kind: "app",
		symbol: "Bg",
		color: "#A9CF7E",
		from: "2025-04",
		status: "Active",
		summary:
			"As you travel, Backseat Geologist tells you what rock you're crossing, how it got there, how old it is, and more. It's hands free, works offline on saved routes, and covers pretty much anywhere.",
		body: [
			"As you travel, Backseat Geologist tells you what rock you're crossing, how it got there, how old it is, and more. The descriptions play as audio, so you can listen without looking at the screen. There's also a home-screen widget and playback in the background.",
			"Press the big play button to start explore mode, no preparation needed. It narrates new rocks as you cross them so you can take in the roadside scenery. Perfect for a road trip!",
			"Plan a drive before you leave: pick a ready-made route from experienced geologists, or build your own drive or hike, and save it with its descriptions and audio for when there's no signal. At an overlook, point your phone at the view and it explains the geology you're looking at.",
			"Tap anywhere on the geologic map to see the rock's description, where that spot sat on the globe when the rock formed, fossils found nearby, faults and the published map it all came from. Choose Kids, General or Enthusiast for how much detail you want, in any of seven languages. It's free to download, with paid plans for a higher quality voice and longer routes.",
		],
		features: [
			"Narrates the rock you're crossing as you drive, hands free",
			"Curated routes from geologists, or build your own and save it offline",
			"Overlook Mode: point your phone at the view and hear the geology",
			"Kids, General or Enthusiast detail, in seven languages",
		],
		facts: [
			{ label: "App Store", value: "4.7 ★" },
			{ label: "Downloads", value: "20,000+" },
			{ label: "Languages", value: "7" },
		],
		platforms: ["iPhone", "iPad", "Android"],
		links: [
			{ label: "backseatgeologist.com", href: "https://backseatgeologist.com" },
			{ label: "App Store", href: "https://apps.apple.com/app/backseat-geologist/id6746209605" },
			{
				label: "Google Play",
				href: "https://play.google.com/store/apps/details?id=com.blake.backseatgeologist",
			},
			{ label: "Blog", href: "https://backseatgeologist.com/blog" },
		],
		screenshots: [
			{ src: bsgMap, alt: "The geologic map over San Francisco, with the play button to start narration" },
			{ src: bsgRoute, alt: "Playing a saved route along the Jurassic Coast, narrating the Lias Group" },
			{ src: bsgMapsHere, alt: "The Kaibab Formation, with every published map that covers the spot" },
			{ src: bsgPaleo, alt: "Paleogeography: where the spot sat on the globe when the rock formed" },
		],
		shotShape: "phone",
	},
	{
		slug: "xsection-extractor",
		title: "Cross Section Extractor",
		tagline: "Reads the cross sections drawn on geologic maps and turns them into open data.",
		kind: "data",
		symbol: "Xs",
		color: "#D7A3B6",
		from: "2026-12",
		status: "Active",
		summary:
			"More than nine thousand US geologic maps have cross sections drawn in the margin, and they only exist as pictures in PDFs. This reads them: where each section's line exists on the ground, its scale, and every rock unit as a polygon with the map's symbol, name and age. Each section is checked against USGS elevation data before it ships. I'm building it to feed Backseat Geologist, and there's now an open API, in alpha, that tells you what a section draws beneath any point near it.",
		body: [
			"Geologic maps are published with cross sections drawn in the margin: a slice through the ground along a line on the map, showing which rock unit lies where at depth. More than nine thousand maps of the United States have them, and as far as I could find, nobody served them as data. They existed only as drawings on PDFs.",
			"The extractor reads those drawings. For each section, it works out where the line runs on the ground, the vertical scale and where sea level is. Then it traces the faults, the contacts and every rock unit, and labels each unit with the map's own symbol, name, age and description. Everything is stored by distance along the line and elevation, so you can measure from it.",
			"It also checks its own work, in two ways. First, is the section in the right place? Its ground surface has to match the USGS 3DEP elevation model along its line, or it isn't released. Second, are the geologic units named? At least three quarters of the section has to be filled with units matched by name to the map's legend, and their colors have to agree. A section that does well on both is marked pass. The rest are marked for review. The output is open data in GeoPackage, GeoJSON, JSON and PNG, aligned with the USGS Geologic Map Schema (GeMS). The repo publishes its failure rates alongside its results.",
			"The data also has an open API, now in alpha. Give it a point in the US and it returns the sections nearby, how far away each one is, and the rock each one draws underground, with names, ages, depths and any faults crossed. Every answer carries the section's grades and the credit for its source map. The demo on this page calls it as you move.",
		],
		internals: [
			"Finds the section on a map plate and reads its line, vertical scale and sea level",
			"Names units from vector fills, OCR on scans, or a vision model for century-old folios",
			"Checks each section's ground surface against the USGS 3DEP elevation model",
			"Writes GeMS-aligned GeoPackage and JSON; a review tool keeps human corrections",
			"Serves each release through a read-only API on Cloudflare Workers, with D1 for lookups and R2 for files",
		],
		facts: [
			{ label: "Sections (so far)", value: "1,700+" },
			{ label: "USGS maps", value: "580" },
			{ label: "Maps with sections", value: "9,454" },
		],
		platforms: ["GeoPackage", "GeoJSON", "JSON", "PNG"],
		platformsLabel: "Formats",
		stack: ["Python", "OpenCV", "PyMuPDF", "Shapely", "pyproj", "SciPy", "USGS 3DEP", "TypeScript", "Cloudflare Workers"],
		links: [
			{ label: "API docs (alpha)", href: "https://sections.backseatgeologist.com/docs" },
			{ label: "Section map", href: "https://sections.backseatgeologist.com/map" },
			{ label: "GitHub", href: "https://github.com/blake365/xsection-extractor" },
			{ label: "Data releases", href: "https://github.com/blake365/xsection-extractor/releases" },
			{ label: "Format spec", href: "https://github.com/blake365/xsection-extractor/blob/main/SPEC.md" },
		],
		screenshots: [
			{
				src: fishCreekPrinted,
				alt: "Cross section C–C′ of the Fish Creek Reservoir quadrangle, Idaho, as printed on the USGS map",
				caption: "Fish Creek Reservoir C–C′, Idaho · as printed (USGS SIM-3191)",
			},
			{
				src: fishCreekExtracted,
				alt: "The same section drawn from the extracted data, with unit labels, faults and the 3DEP ground surface",
				caption: "As extracted: 15 units, 13 faults, 20 m RMSE against 3DEP over 12 km",
			},
			{
				src: moccasinPrinted,
				alt: "Cross section A–A′ of the Moccasin Mountains, Montana, as printed on a scanned 1982 USGS map",
				caption: "Moccasin Mountains A–A′, Montana · as printed, a 1982 scan (USGS I-1362)",
			},
			{
				src: moccasinExtracted,
				alt: "The Moccasin Mountains section drawn from the extracted data",
				caption: "As extracted: units read by OCR, 12 m RMSE against 3DEP over 10 km",
			},
		],
		shotShape: "section",
		demo: true,
	},
];

/** Smaller open-source projects. */
export const tools: Tool[] = [
	{
		title: "Geology Tile Renderer",
		kind: "map",
		symbol: "Gt",
		color: "#8FC7B5",
		from: "2026-12",
		oneLiner:
			"Draws Macrostrat's geologic map data as styled map tiles. Where a detailed map ends, it fills in with coarser geology, so the map carries on past the edge. It came out of the tile pipeline behind Backseat Geologist.",
		stack: ["Node.js", "Canvas", "sharp", "Docker"],
		links: [
			{ label: "GitHub", href: "https://github.com/blake365/geology-tile-renderer" },
			{
				label: "My Macrostrat API pull request",
				href: "https://github.com/UW-Macrostrat/macrostrat-api/pull/286",
			},
		],
	},
	{
		title: "InSAR on Apple Silicon",
		kind: "patch",
		symbol: "Is",
		color: "#E0B184",
		from: "2026-04", // from dated notes; first committed in December
		to: "2026-12",
		oneLiner:
			"Patches that speed up three tools for measuring ground movement from satellite radar: ISCE2, MintPy and SARvey. On MintPy's example dataset, the slowest step went from 160 seconds to 3 on an M5 Pro.",
		stack: ["Python", "Numba", "Metal", "C", "Fortran"],
		links: [{ label: "GitHub", href: "https://github.com/blake365/insar-apple-silicon" }],
	},
	{
		title: "Macrostrat MCP",
		kind: "tool",
		symbol: "Mm",
		color: "#9DB8D9",
		from: "2024-12",
		to: "2026-08",
		oneLiner: "The geology of any location, answered from Macrostrat.",
		stack: ["TypeScript"],
		links: [{ label: "GitHub", href: "https://github.com/blake365/macrostrat-mcp" }],
	},
	{
		title: "USGS Earthquakes MCP",
		kind: "tool",
		symbol: "Mq",
		color: "#C9A6D6",
		from: "2024-12",
		to: "2026-08",
		oneLiner: "Fresh earthquake data from the USGS API.",
		stack: ["TypeScript"],
		links: [{ label: "GitHub", href: "https://github.com/blake365/usgs-quakes-mcp" }],
	},
	{
		title: "Smithsonian Volcanoes MCP",
		kind: "tool",
		symbol: "Mv",
		color: "#E39A86",
		from: "2025-08",
		to: "2026-08",
		oneLiner: "Volcanoes and eruptions from the Global Volcanism Program.",
		stack: ["TypeScript"],
		links: [{ label: "GitHub", href: "https://github.com/blake365/volcanoes-mcp" }],
	},
	{
		title: "Options Chain MCP",
		kind: "tool",
		symbol: "Mo",
		color: "#E3D07F",
		from: "2025-03",
		to: "2026-08",
		oneLiner: "The odd one out: stock option chains and prices. Read-only, so it can't place trades.",
		stack: ["TypeScript", "Cloudflare Workers"],
		links: [
			{ label: "GitHub", href: "https://github.com/blake365/options-chain" },
			{ label: "npm", href: "https://www.npmjs.com/package/options-chain-mcp" },
		],
	},
];
