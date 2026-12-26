import { Downloads } from "../downloads";

/**
 * The installer this page offers, in `public/download/`. The file is added by hand – until it is
 * there, the button leads to a 404, so add it before the link goes out.
 *
 * Only macOS, and only ever: the app repairs Photos libraries, which exist on macOS alone.
 */
export const photosRelinker = {
	name: "Photos Relinker",
	path: "/products/photos-relinker",

	/** `scripts/make-app.sh` in the app's repo builds the `.app`; packed into a disk image for download */
	downloads: { macos: "/download/PhotosRelinker.dmg" } satisfies Downloads,

	/**
	 * A screenshot of the app, from `public/img/photos-relinker/` – drawn beside the steps when set.
	 * TODO: none exists yet. The app is macOS only, so it can't be taken in this repo's sandbox.
	 */
	screenshot: null as { src: string, width: number, height: number } | null,
} as const;
