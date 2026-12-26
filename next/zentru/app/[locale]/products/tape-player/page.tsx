import Section from "@/app/Section";
import { defaultHtml } from "@/lib/localization";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import DownloadButtons from "../DownloadButtons";
import style from "../downloadPage.module.css";
import { tapePlayer } from "./config";
import { featureKeys } from "./content";

// The same files Digital Experiences shows, so there is one copy of each to keep current
import fxPlatinumImage from "@/public/img/digital-experiences/tape-player-fx-platinum.webp";
import fxImage from "@/public/img/digital-experiences/tape-player-fx.webp";
import playerImage from "@/public/img/digital-experiences/tape-player.webp";

export async function generateMetadata(): Promise<Metadata> {
	const t = await getTranslations("Products.tapePlayer.meta");

	return {
		title: t("title"),
		description: t("description"),
		// Linked from /services and the products overview, but kept out of search, the sitemap and llms.txt
		robots: { index: false, follow: false },
	};
}

export default async function TapePlayerPage() {
	const t = await getTranslations("Products.tapePlayer");
	const label = (platform: string) => t("download", { platform });

	return <>
		<section className={`vhGrid vPad ${style.hero}`}>
			<div className="s1 e7 ph-s1 ph-e5 vCenter">
				<p className={style.eyebrow}>{tapePlayer.name}</p>
				<h1 className={`light ${style.headline}`}>{t("hero.headline")}</h1>
				<p className={`${style.sub} bMarg`}>{t("hero.sub")}</p>
				<DownloadButtons
					product="tape-player"
					downloads={tapePlayer.downloads.player}
					label={label}
					note={t("requirements")}
				/>
			</div>
			<Image
				className={`s8 e13 ph-s1 ph-e5 ${style.heroImage}`}
				src={playerImage}
				alt={t("hero.image")}
				sizes="(max-width: 730px) 90vw, 440px"
				loading="eager"
			/>
		</section>

		<section className="vhGrid vPad bg-l5">
			<div className={`s1 e12 ph-s1 ph-e5 ${style.cards}`}>
				{featureKeys.map(key => <div key={key} className={style.card}>
					<h2 className={style.cardTitle}>{t(`features.${key}.title`)}</h2>
					<p>{t(`features.${key}.text`)}</p>
				</div>)}
			</div>
			<p className="s1 e12 ph-s1 ph-e5 tMarg fg-l2">{t("layout")}</p>
		</section>

		<section className="vhGrid vPad">
			<div className="s1 e8 ph-s1 ph-e5 bMarg">
				<h2>{t("fx.title")}</h2>
				<div className={`${style.sub} paragraphSpaceLarger bMarg`}>{t.rich("fx.text", defaultHtml)}</div>
				<DownloadButtons product="tape-player-fx" downloads={tapePlayer.downloads.fx} label={label} />
			</div>
			<div className={`s1 e12 ph-s1 ph-e5 ${style.pair}`}>
				<Image src={fxImage} alt={t("fx.images.dark")} sizes="(max-width: 730px) 90vw, 45vw" />
				<Image src={fxPlatinumImage} alt={t("fx.images.platinum")} sizes="(max-width: 730px) 90vw, 45vw" />
			</div>
		</section>
	</>;
}

/** The card on the products overview – built like RecSection and SpeedSwitchSection. */
export async function TapePlayerSection() {
	const t = await getTranslations("Products.tapePlayer");

	return <Section
		className="paragraphSpaceLarger"
		asideContainerStyle={{ placeContent: "center" }}
		title={tapePlayer.name}
		aside={<Image
			loading="eager"
			className="ph-NoFloat RightFloat From15vw To0"
			style={{ marginBlock: 10, height: "400px", width: "auto" }}
			src={playerImage}
			sizes="330px"
			alt={t("hero.image")}
		/>}
		// Relative, like the other cards: an absolute path would drop the visitor's locale
		link="products/tape-player"
		isStringAsChild={false}
	>
		<p>{t("hero.headline")}</p>
		<p>{t("hero.sub")}</p>
	</Section>;
}
