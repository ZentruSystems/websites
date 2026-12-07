"use client";

import Section from "@/app/Section";
import style from "./dialApp.module.css";

import ThemedImage from "@/app/ThemedImage";
import { defaultHtml } from "@/lib/localization";
import DialAppRadialMenuDark from "@/public/img/DialApp/Dial-Dark-currentWindow.not.svg";
import DialAppRadialMenuDarkSelected from "@/public/img/DialApp/Dial-Dark-selected.not.svg";
import DialAppRadialMenuLight from "@/public/img/DialApp/Dial-Light-currentWindow.not.svg";
import DialAppRadialMenuLightSelected from "@/public/img/DialApp/Dial-Light-selected.not.svg";
import VerticalDivider from "common/components/verticalDivider/VerticalDivider";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { ReactNode } from "react";

/** The one accented phrase in the head, set as the about page sets its "love" */
const accent = {
	accent: (chunks: ReactNode) => <span className="bold mutedPrimaryAccent" style={{ letterSpacing: "0%" }}>{chunks}</span>,
};

export default function DialAppPage() {
	const tDialApp = useTranslations("Products.DialApp");

	return <>
		{/* The about page's head: statements on the left, the product on the right of the divider */}
		<section className="Head bg-l5 hGrid">
			<div className={`vCenter vBigPad ph-vPad s1 e7 ph-e5 vFill ${style.statements}`}>
				<h2 className="light noMargin" style={{ letterSpacing: "-2.5%" }}>{tDialApp("headsection.whatItIs")}</h2>
				<h2 className="light noMargin" style={{ letterSpacing: "-2.5%" }}>{tDialApp.rich("headsection.reason", accent)}</h2>
			</div>
			<div className="s8 e13 flex ph-s1 ph-e5 ph-flex-vert">
				<VerticalDivider className="vAltPad rGap lGap" />
				<div className="vCenter vPad ph-tUnitPad vFill hFill il-grid layoutHCenter">
					{/* Both states stacked: the pointer brings up the selected one, as the menu itself would */}
					<div className={style.dial}>
						<ThemedImage
							className={`${style.dialState} ${style.dialRest}`}
							fill
							sizes="440px"
							loading="eager"
							lightSrc={DialAppRadialMenuLight}
							darkSrc={DialAppRadialMenuDark}
							alt="no friction window switching on macOS"
						/>
						<ThemedImage
							className={`${style.dialState} ${style.dialSelected}`}
							fill
							sizes="440px"
							loading="eager"
							lightSrc={DialAppRadialMenuLightSelected}
							darkSrc={DialAppRadialMenuDarkSelected}
							alt=""
							aria-hidden
						/>
						<div className={style.dialCenter}>
							<h1 className="light noMargin">DialApp</h1>
						</div>
					</div>
					<Link className="vCenter hCenter buttonSecondary hover tMarg" href={"./DialApp/early-access"}>
						Early Access
					</Link>
				</div>
			</div>
		</section>
		<Section title={tDialApp("section2.title")}
			className="bg-l5 paragraphSpaceLarger"
		>
			{tDialApp.rich("section2.content", defaultHtml)}
		</Section>
		<Section title={tDialApp("section3.title")}
			className="bg-l6 paragraphSpaceLarger"
			isStringAsChild={false}
		>
			{tDialApp.rich("section3.content", defaultHtml)}
		</Section>
	</>
}

export function DialAppSection() {
	const tDialApp = useTranslations("Products.DialApp");

	return <Section
		noPadAside
		asideContainerStyle={{ placeContent: "center" }}
		title="DialApp"
		aside={<>
			<ThemedImage
				loading="eager"
				className="ph-NoFloat RightFloat From15vw To0"
				style={{ marginBlock: 10, height: "400px", width: "400px", aspectRatio: 1 }}
				lightSrc={DialAppRadialMenuLightSelected}
				darkSrc={DialAppRadialMenuDarkSelected}
				alt="no friction window switching on macOS"
			/>
		</>}
		link="products/DialApp"
	>
		{tDialApp.rich("sectionSummary", defaultHtml)}
	</Section>;
}