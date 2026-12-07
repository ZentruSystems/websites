/**
 * Every value on this page that is a commercial decision rather than a fact about the app.
 *
 * The entries marked TODO are placeholders – the page renders and links correctly with them,
 * but they must be replaced before the page goes public.
 */
export const speedSwitch = {
	name: "SpeedSwitch",
	/** TODO: confirm – the app's bundle ID (systems.zentru.speedswitch) suggests this one */
	siteUrl: "https://zentru.systems",
	path: "/products/speedswitch",
	// The page title is translated: messages/{en,de}.ts, Products.speedswitch.meta.title

	/** TODO: verify against the shipped build */
	minMacOs: "macOS 12",
	/** TODO: verify against the shipped build */
	minWindows: "Windows 10",

	/** The real binaries, in `public/download/` */
	downloads: {
		macos: "/download/SpeedSwitch.dmg",
		windows: "/download/SpeedSwitch.exe",
	},

	/** TODO: replace with a SpeedSwitch specific OG image – this is the site wide one */
	ogImage: "/opengraph-image.png",

	supportEmail: "service@zentru.systems",
} as const;

export type Platform = "macos" | "windows";

export const platformLabels: Record<Platform, string> = {
	macos: "macOS",
	windows: "Windows",
};
