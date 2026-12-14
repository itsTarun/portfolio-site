import { createPageOgImage } from "@/lib/page-og-image";
import { CONTACT_EMAIL } from "@/lib/site-config";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
	return createPageOgImage({
		eyebrow: "Contact",
		title: "Get In Touch",
		subtitle:
			"Questions about my work, mobile apps, or a project on this site are all welcome.",
		badge: "Say Hello",
		pathLabel: "/contact",
		accentText: CONTACT_EMAIL,
		accentColor: "#38bdf8",
		footerRightText: "Form or email",
		titleFontSize: 74,
		visualVariant: "web",
		panelTitle: "Good Topics",
		panelRows: [
			{ label: "Mobile", value: "Flutter · iOS" },
			{ label: "Web", value: "Next.js" },
			{ label: "AI tools", value: "Claude Code" },
		],
	});
}
