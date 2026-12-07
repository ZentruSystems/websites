import Section from "@/app/Section";
import style from "./dot-rec.module.css";

import ThemedImage from "@/app/ThemedImage";
import { defaultHtml } from "@/lib/localization";
import DarkProjectViewImageNeutral from "@/public/img/rec/ProjectView - neutral - iPhone - dark.svg";
import ProjectViewImageNeutral from "@/public/img/rec/ProjectView - neutral - iPhone.svg";
import DarkProjectViewImageRecordingAudio from "@/public/img/rec/ProjectView - recording audio - iPhone - dark.svg";
import ProjectViewImageRecordingAudio from "@/public/img/rec/ProjectView - recording audio - iPhone.svg";
import VerticalDivider from "common/components/verticalDivider/VerticalDivider";
import { getTranslations } from "next-intl/server";
import Link from "next/link";
import { ReactNode } from "react";

/** The one accented phrase in the head, set as the about page sets its "love" */
const accent = {
	accent: (chunks: ReactNode) => <span className="bold mutedPrimaryAccent" style={{ letterSpacing: "0%" }}>{chunks}</span>,
};

export default async function RecPage() {
	const tRec = await getTranslations("Products.rec");

	return <>
		{/* The about page's head: statements on the left, the product on the right of the divider */}
		<section className="Head bg-l5 hGrid">
			<div className={`vCenter vBigPad ph-vPad s1 e7 ph-e5 vFill ${style.statements}`}>
				<h2 className="light noMargin" style={{ letterSpacing: "-2.5%" }}>{tRec("headsection.whatItIs")}</h2>
				<h2 className="light noMargin" style={{ letterSpacing: "-2.5%" }}>{tRec.rich("headsection.reason", accent)}</h2>
			</div>
			<div className="s8 e13 flex ph-s1 ph-e5 ph-flex-vert">
				<VerticalDivider className="vAltPad rGap lGap" />
				<div className="vCenter vPad ph-tUnitPad vFill hFill il-grid layoutHCenter">
					{/* Both states stacked: the pointer starts the recording, as a tap on record would */}
					<div className={style.phone}>
						<ThemedImage
							fill
							sizes="220px"
							loading="eager"
							lightSrc={ProjectViewImageNeutral}
							darkSrc={DarkProjectViewImageNeutral}
							alt="project view of rec"
						/>
						<ThemedImage
							className={style.recording}
							fill
							sizes="220px"
							loading="eager"
							lightSrc={ProjectViewImageRecordingAudio}
							darkSrc={DarkProjectViewImageRecordingAudio}
							alt=""
							aria-hidden
						/>
					</div>
					<h1 className="light noMargin tUnitPad hCenter">.rec</h1>
					<Link className="vCenter hCenter buttonSecondary hover tMarg" href={"./.rec/early-access"}>
						Early Access
					</Link>
				</div>
			</div>
		</section>
		<Section title={tRec("section2.title")}
			className="bg-l5 paragraphSpaceLarger"
		>
			{tRec.rich("section2.content", defaultHtml)}
		</Section>
		<Section title={tRec("section3.title")}
			className="bg-l6 paragraphSpaceLarger"
			isStringAsChild={false}
		>
			{tRec.rich("section3.content", defaultHtml)}
		</Section>
	</>
}

export async function RecSection() {
	const tRec = await getTranslations("Products.rec");

	return <Section
		asideContainerStyle={{ placeContent: "center" }}
		title=".rec"
		aside={<>
			<ThemedImage
				loading="eager"
				className="ph-NoFloat RightFloat From15vw To0 hUnitPad"
				style={{ marginBlock: 10, height: "500px" }}
				lightSrc={ProjectViewImageNeutral}
				darkSrc={DarkProjectViewImageNeutral}
				alt="no friction recording" />
		</>}
		link="products/.rec"
	>
		{tRec.rich("sectionSummary", defaultHtml)}
	</Section>;
}