import DownloadLink from "./DownloadLink";
import { Downloads, Platform, platformLabels } from "./downloads";
import style from "./downloadPage.module.css";

/**
 * One button per platform that has a build, the first one leading. A product without a Windows
 * build simply has no `windows` entry, and so no button that would lead to a missing file.
 */
export default function DownloadButtons({ product, downloads, label, note }: {
	/** Reported with the download event */
	product: string,
	downloads: Downloads,
	/** The button text, given the platform's name */
	label: (platform: string) => string,
	note?: string,
}) {
	const builds = Object.entries(downloads) as [Platform, string][];

	return <div>
		<div className={style.ctaRow}>
			{builds.map(([platform, href], index) => <DownloadLink
				key={platform}
				product={product}
				platform={platform}
				href={href}
				className={`${index == 0 ? "buttonPrimary" : "buttonSecondary"} hover`}
			>
				{label(platformLabels[platform])}
			</DownloadLink>)}
		</div>
		{note && <p className={`${style.note} tMarg`}>{note}</p>}
	</div>;
}
