"use client";

import { getImageProps, ImageProps } from "next/image";
import { MouseEventHandler } from "react";

type AdditionalProps = {
	/** Path or imported image */
	lightSrc: String | any;
	/** Path or imported image */
	darkSrc: String | any;
	onMouseEnter?: MouseEventHandler<HTMLImageElement> | undefined;
	onMouseLeave?: MouseEventHandler<HTMLImageElement> | undefined;
}
type ThemedImagePropsType = AdditionalProps & Omit<ImageProps, "src">;

/** A path as one `srcset` candidate: unencoded, a space would end the URL and a comma the candidate */
const asCandidate = (url: string) => url.replace(/ /g, "%20").replace(/,/g, "%2C");

/**
 * The browser picks the version, by the same `prefers-color-scheme` the theme's tokens follow.
 *
 * Not chosen in script: the server can't know the scheme, so a choice made on the client differs
 * from the server's HTML, and React keeps the server's attributes – which left the light image in
 * dark mode on every page after the first. `display: contents` keeps the wrapper out of the layout.
 */
export default function ThemedImage({ lightSrc, darkSrc, ...rest }: ThemedImagePropsType) {
	const { props: light } = getImageProps({ ...rest, src: lightSrc });
	const { props: dark } = getImageProps({ ...rest, src: darkSrc });

	return <picture style={{ display: "contents" }}>
		<source media="(prefers-color-scheme: dark)" srcSet={dark.srcSet ?? asCandidate(dark.src)} sizes={dark.sizes} />
		{/* eslint-disable-next-line jsx-a11y/alt-text -- `alt` is in the props from getImageProps */}
		<img {...light} />
	</picture>;
}
