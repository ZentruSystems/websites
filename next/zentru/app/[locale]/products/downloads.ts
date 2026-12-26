/*
	Not in DownloadLink.tsx: that is a client module, and a server component importing a plain
	value from one gets a reference to it, not the value – the labels came out empty.
*/

export type Platform = "macos" | "windows";

export const platformLabels: Record<Platform, string> = {
	macos: "macOS",
	windows: "Windows",
};

/** Installers per platform. A platform without a build is left out, and gets no button. */
export type Downloads = Partial<Record<Platform, string>>;
