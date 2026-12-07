type AdditionalProps = {
	lightSrc: string;
	darkSrc: string;
}

export type ThemedImgPropsType = AdditionalProps & Exclude<React.ImgHTMLAttributes<HTMLImageElement>, { src: string }>;

/** A path as one `srcset` candidate: unencoded, a space would end the URL and a comma the candidate */
const asCandidate = (url: string) => url.replace(/ /g, "%20").replace(/,/g, "%2C");

/**
 * The browser picks the version, by the same `prefers-color-scheme` the theme's tokens follow.
 *
 * Not chosen in script: the server can't know the scheme, so a choice made on the client differs
 * from the server's HTML, and React keeps the server's attributes – which left the dark logo on a
 * dark page on every page after the first. `display: contents` keeps the wrapper out of the layout.
 */
export default function ThemedImg({ lightSrc, darkSrc, ...imgProps }: ThemedImgPropsType) {
	// No dark version, no source: evar's layout passes its paths as `lightsrc`/`darksrc`, which arrive here as nothing
	return <picture style={{ display: "contents" }}>
		{darkSrc && <source media="(prefers-color-scheme: dark)" srcSet={asCandidate(darkSrc)} />}
		<img src={lightSrc} {...imgProps} />
	</picture>;
}
