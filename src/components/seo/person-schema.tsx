import { education, experience } from "@/app/resume/resume-data";
import { SITE_URL, SOCIAL_PROFILE_URLS } from "@/lib/site-config";
import { JsonLdScript } from "./json-ld-script";

export function PersonSchema() {
	const schema = {
		"@context": "https://schema.org",
		"@type": "Person",
		"@id": `${SITE_URL}/#person`,
		name: "Tarun",
		url: SITE_URL,
		image: `${SITE_URL}/images/headshot.webp`,
		jobTitle: experience[0].title,
		description:
			"Mobile & Full-Stack Engineer focused on iOS, Flutter, and web applications, stability, and release quality.",
		sameAs: SOCIAL_PROFILE_URLS,
		worksFor: {
			"@type": "Organization",
			name: "DriveX Mobility Pvt. Ltd.",
			url: experience[0].companyUrl,
		},
		alumniOf: {
			"@type": "CollegeOrUniversity",
			name: education[0].school,
		},
		knowsAbout: [
			"Mobile App Development",
			"Full-Stack Development",
			"iOS Development",

			"Flutter",
			"Dart",
			"Swift",
			"Next.js",
			"React",
			"TypeScript",
			"Node.js",
			"UIKit",
			"SwiftUI",
			"WidgetKit",
			"VIPER",
			"Clean Architecture",
			"REST APIs",
			"PostgreSQL",
			"Django",
			"Sentry",
		],
	};

	return <JsonLdScript schema={schema} />;
}
