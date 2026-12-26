import { getTranslations } from "next-intl/server";
import Link from "next/link";
import { photosRelinker } from "../products/photos-relinker/config";
import { tapePlayer } from "../products/tape-player/config";
import style from "./services.module.css";

export default async function Page() {
	const tFields = await getTranslations("Fields");
	const tProducts = await getTranslations("Products");

	return <>
		<section className="vFillView hGrid3 ph-hGrid1">
			<div className="vPad il-grid" style={{ gridAutoRows: "1fr 1fr 1fr" }}>
				<div />
				<Link href="/project-management" className="vCenter hCenter"><h1 className={`light ${style.tileTitle}`}>{tFields("projectBootstrap.name")}</h1></Link>
				<div className="hCenter vBottom">
					<p className={style.tileText}>{tFields("projectBootstrap.subline")}</p>
				</div>
			</div>
			<div className="vPad il-grid bg-l5" style={{ gridAutoRows: "1fr 1fr 1fr" }}>
				<div />
				<Link href="/digital-experiences" className="vCenter hCenter"><h1 className={`light ${style.tileTitle}`}>{tFields("digitalExperiences.name")}</h1></Link>
				<div className="hCenter vBottom">
					<p className={style.tileText}>{tFields("digitalExperiences.subline")}</p>
				</div>
			</div>
			<div className="vPad il-grid" style={{ gridAutoRows: "1fr 1fr 1fr" }}>
				<div />
				<Link href="/development-integrated-design" className="vCenter hCenter"><h1 className={`light ${style.tileTitle}`}>{tFields("designAgencies.name")}</h1></Link>
				<div className="hCenter vBottom">
					<p className={style.tileText}>{tFields("designAgencies.subline")}</p>
				</div>
			</div>
			{/* <div className="vCenter vPad vFill hFill il-grid ph-tUnitPad bg-l5" style={{ gridAutoRows: "1fr 1fr 1fr" }}>
				<div />
				<Link href="https://evar.space" className="il-grid vUnitPad vCenter hCenter layoutHCenter">
					<img className="invertIfLightTheme" style={{ height: 50, }} src="/img/EvarTextLogo.svg" alt="Evar – Games" />
				</Link>
				<h4 className="hCenter vBottom">{tFields("evar.subline")}</h4>
			</div> */}
		</section>
		{/* The apps, in a row of their own: five tiles in one row would leave each too narrow for its name.
			The tint carries on from the row above, so tinted and plain tiles still alternate */}
		<section className={`hGrid2 ph-hGrid1 ${style.appRow}`}>
			<div className="vPad il-grid bg-l5" style={{ gridAutoRows: "1fr 1fr 1fr" }}>
				<div />
				<Link href={tapePlayer.path} className="vCenter hCenter"><h1 className={`light ${style.tileTitle}`}>{tapePlayer.name}</h1></Link>
				<div className="hCenter vBottom">
					<p className={style.tileText}>{tProducts("tapePlayer.hero.headline")}</p>
				</div>
			</div>
			<div className="vPad il-grid" style={{ gridAutoRows: "1fr 1fr 1fr" }}>
				<div />
				<Link href={photosRelinker.path} className="vCenter hCenter"><h1 className={`light ${style.tileTitle}`}>{photosRelinker.name}</h1></Link>
				<div className="hCenter vBottom">
					<p className={style.tileText}>{tProducts("photosRelinker.hero.headline")}</p>
				</div>
			</div>
		</section>
	</>

}