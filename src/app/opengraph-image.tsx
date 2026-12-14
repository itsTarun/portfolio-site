import { createPageOgImage } from "@/lib/page-og-image";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
	return createPageOgImage({
		eyebrow: "Mobile & Full-Stack Engineer",
		title: "Tarun",
		subtitle:
			"Building mobile apps since 2018 in native iOS and Flutter, with web and backend work alongside.",
		badge: "Now at DriveX Mobility",
		footerText: "iOS  ·  Flutter  ·  Next.js  ·  TypeScript",
		footerRightText: "Based in India (IST)",
		titleFontSize: 88,
		subtitleFontSize: 27,
		visualVariant: "hybrid",
		panelTitle: "Chargespot EV",
		panelRows: [
			{ label: "Chargespot", value: "App Store · Play", live: true },
			{ label: "Domain Collective", value: "Next.js · Redis" },
		],
		floatingMetrics: [
			{ value: "8+", label: "Years Building" },
			{ value: "6", label: "Product Teams" },
		],
	});
}
