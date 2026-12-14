import {
	education,
	experience,
	PROFILE,
	skills,
} from "@/app/resume/resume-data";
import { PROJECTS } from "@/config/projects";
import {
	CONTACT_EMAIL,
	RESUME_URL,
	SITE_URL,
	SOCIAL_LINKS,
} from "@/lib/site-config";

const BASE_URL = SITE_URL;

function getProjectLines(): string[] {
	return Object.values(PROJECTS)
		.sort((a, b) => {
			if (a.featured !== b.featured) {
				return a.featured ? -1 : 1;
			}

			return a.name.localeCompare(b.name);
		})
		.map((project) => {
			// The case study is the primary link — pointing straight at the product
			// site left an LLM with no way to discover these pages exist. The live
			// product URL rides along as secondary context.
			const storeLinks = [
				project.appStoreUrl ? `App Store: ${project.appStoreUrl}` : null,
				project.playStoreUrl ? `Google Play: ${project.playStoreUrl}` : null,
			]
				.filter(Boolean)
				.join(", ");

			return `- [${project.name}](${BASE_URL}/projects/${project.slug}): ${project.tagline} (live product: ${project.url})${storeLinks ? ` (${storeLinks})` : ""}`;
		});
}

export function buildLlmsTxt(): string {
	return [
		"# Tarun: Mobile & Full-Stack Engineer",
		"",
		"> Mobile & Full-Stack Engineer focused on mobile and web platforms, clean architecture, and stable releases.",
		"",
		"## About",
		"Mobile-first engineer from Delhi, India. Building mobile apps since 2018 in native iOS and Flutter, with web and backend work alongside.",
		`Now: ${PROFILE.now}`,
		`Outside work: ${PROFILE.outsideWork}`,
		`Languages: ${PROFILE.languages}`,
		"",
		"## Projects",
		...getProjectLines(),
		"",
		"## Skills",
		...skills.map((group) => `- ${group.category}: ${group.items.join(", ")}`),
		"",
		"## Experience",
		...experience.map(
			(job) => `- ${job.title}, ${job.company} (${job.period})`,
		),
		"",
		"## Education",
		...education.map(
			(item) => `- ${item.degree}, ${item.school} (${item.period})`,
		),
		"",
		"## Links",
		`- About: ${BASE_URL}/about`,
		`- Projects: ${BASE_URL}/projects`,
		`- Contact: ${BASE_URL}/contact`,
		// The HTML route is listed first on purpose: a crawler can read it without
		// parsing a PDF. The file itself stays listed for anything that wants it.
		`- Resume: ${BASE_URL}/resume`,
		`- Resume (PDF): ${BASE_URL}${RESUME_URL}`,
		`- GitHub: ${SOCIAL_LINKS.github}`,
		`- LinkedIn: ${SOCIAL_LINKS.linkedin}`,
		`- X: ${SOCIAL_LINKS.twitter}`,
		`- Email: mailto:${CONTACT_EMAIL}`,
		"",
	].join("\n");
}
