"use client";

import { track } from "@vercel/analytics";
import { ReactNode } from "react";
import { Platform } from "./downloads";

/**
 * A link to an installer in `public/download/`, counted when clicked.
 *
 * Counted with Vercel Web Analytics alone: it runs without consent, so it sees every download.
 * Google Analytics only runs for visitors who accepted cookies, and would undercount.
 */
export default function DownloadLink({ product, platform, href, className, children }: {
	/** Reported with the event, so downloads can be told apart per product */
	product: string,
	platform: Platform,
	href: string,
	className?: string,
	children: ReactNode,
}) {
	return <a
		className={className}
		href={href}
		download
		onClick={() => track("download_click", { product, platform })}
	>
		{children}
	</a>;
}
