import { Downloads } from "../downloads";

/**
 * The installers this page offers, in `public/download/`. The files are added by hand – until
 * one is there, its button leads to a 404, so add them before the link goes out.
 *
 * Only macOS: Tape Player reads the now-playing state through macOS's MediaRemote and measures
 * the audio with a Core Audio process tap, so a Windows build is a port, not a build setting.
 * When one exists, a `windows` entry is all it takes to get its button.
 */
export const tapePlayer = {
	name: "Tape Player",
	path: "/products/tape-player",

	downloads: {
		player: { macos: "/download/TapePlayer.dmg" } satisfies Downloads,
		/** TODO: confirm the file and its format – the FX's source is not in reach of this repo */
		fx: { macos: "/download/TapePlayerFX.dmg" } satisfies Downloads,
	},
} as const;
