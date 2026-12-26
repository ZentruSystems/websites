import Section from "@/app/Section";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import DownloadButtons from "../DownloadButtons";
import style from "../downloadPage.module.css";
import { photosRelinker } from "./config";
import { stepKeys } from "./content";

export async function generateMetadata(): Promise<Metadata> {
	const t = await getTranslations("Products.photosRelinker.meta");

	return {
		title: t("title"),
		description: t("description"),
		// Linked from the products overview, but kept out of search, the sitemap and llms.txt
		robots: { index: false, follow: false },
	};
}

/** Short on purpose: what goes wrong, what the app does about it, and the three steps it takes. */
export default async function PhotosRelinkerPage() {
	const t = await getTranslations("Products.photosRelinker");
	const { screenshot } = photosRelinker;

	return <>
		<section className={`vhGrid vPad ${style.hero}`}>
			<div className="s1 e8 ph-s1 ph-e5">
				<p className={style.eyebrow}>{photosRelinker.name}</p>
				<h1 className={`light ${style.headline}`}>{t("hero.headline")}</h1>
				<p className={`${style.sub} bMarg`}>{t("hero.sub")}</p>
				<DownloadButtons
					product="photos-relinker"
					downloads={photosRelinker.downloads}
					label={platform => t("download", { platform })}
					note={t("requirements")}
				/>
			</div>
		</section>

		<section className={`vhGrid vPad bg-l5 ${style.hero}`}>
			{/* Without a screenshot the steps take the full width rather than leave a hole beside them */}
			<ol className={`s1 ${screenshot ? "e7" : "e12"} ph-s1 ph-e5 ${style.steps} ${style.cards}`}>
				{stepKeys.map(key => <li key={key} className={style.card}>
					<h2 className={style.cardTitle}>{t(`steps.${key}.title`)}</h2>
					<p>{t(`steps.${key}.text`)}</p>
				</li>)}
			</ol>
			{screenshot && <Image
				className={`s8 e13 ph-s1 ph-e5 ${style.heroImage}`}
				src={screenshot.src}
				width={screenshot.width}
				height={screenshot.height}
				alt={t("screenshot")}
				sizes="(max-width: 730px) 90vw, 440px"
			/>}
		</section>
	</>;
}

/**
 * The card on the products overview, after Tape Player's. Text only until `photosRelinker.screenshot`
 * is set – then the screenshot fills the sliding aside, like the deck on Tape Player's card.
 */
export async function PhotosRelinkerSection() {
	const t = await getTranslations("Products.photosRelinker");
	const screenshot = photosRelinker.screenshot;

	return <Section
		className="paragraphSpaceLarger"
		asideContainerStyle={{ placeContent: "center" }}
		title={photosRelinker.name}
		aside={screenshot && <Image
			className="ph-NoFloat RightFloat From15vw To0"
			style={{ marginBlock: 10, height: "400px", width: "auto" }}
			src={screenshot}
			sizes="500px"
			alt={t("screenshot")}
		/>}
		// Relative, like the other cards: an absolute path would drop the visitor's locale
		link="products/photos-relinker"
		isStringAsChild={false}
	>
		<p>{t("hero.headline")}</p>
		<p>{t("hero.sub")}</p>
	</Section>;
}
