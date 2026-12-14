// One source for the résumé facts. /resume renders them as the crawlable HTML
// artifact, /about renders the same arrays, the home timeline shows the newest
// entries and llms.txt lists the skills, so none of them can drift.

import { PROJECTS } from "@/config/projects";

// Keep this in step with public/resume.pdf. TODO(tarun): the PDF also carries
// your phone number. It is deliberately NOT here — a number in crawlable HTML
// gets scraped in a way a PDF does not. Say the word if you want it on the page.

export const RESUME_HEADLINE =
	"Mobile & Full-Stack Engineer | Flutter, iOS, Next.js, Django";

export const RESUME_SUMMARY =
	"Mobile-first engineer building production apps since 2018 in native iOS and Flutter, with full-stack work across web and backend. Now at DriveX Mobility. Before that, founding engineer at Charge23 Labs: owned the Chargespot EV trip planner app (live on the App Store and Google Play in India), built the chargespot.app website in Next.js and TypeScript, and shipped Django and PostgreSQL API work in 2026. Builds daily with Claude Code, and gates every change with tests and code review.";

export const skills = [
	{
		category: "Mobile",
		items: [
			"Flutter",
			"Dart",
			"Swift",
			"SwiftUI",
			"UIKit",
			"WidgetKit",
			"Live Activities",
			"MethodChannel",
			"Objective-C",
			"Isar",
		],
	},
	{
		category: "Frontend & Web",
		items: [
			"TypeScript",
			"JavaScript",
			"React",
			"Next.js",
			"HTML",
			"CSS",
			"Tailwind CSS",
			"SEO",
			"Vercel",
		],
	},
	{
		category: "Backend & Data",
		items: [
			"Python",
			"Django",
			"Django REST Framework",
			"PostgreSQL",
			"PostGIS",
			"Node.js",
			"Convex",
			"REST APIs",
			"OAuth",
			"Push Notifications (OneSignal, FCM)",
		],
	},
	{
		category: "AI-Native Development",
		items: [
			"Claude Code",
			"Codex",
			"MCP servers",
			"Custom agent skills",
			"Test-gated AI code review",
		],
	},
	{
		category: "Quality & Delivery",
		items: [
			"Unit, widget & integration testing",
			"Vitest",
			"Git",
			"CI/CD (GitHub Actions, Codemagic)",
			"Shorebird OTA updates",
			"Sentry",
			"PostHog",
			"App Store Connect",
			"Google Play Console",
		],
	},
	{
		category: "Architecture",
		items: [
			"MVVM",
			"Clean Architecture",
			"VIPER",
			"Coordinator pattern",
			"Server-driven UI",
			"Monorepos",
		],
	},
];

export interface Experience {
	id: number;
	title: string;
	company: string;
	companyUrl?: string;
	location: string;
	period: string;
	/** One line for the home timeline, which shows the newest entries. */
	summary?: string;
	description: string[];
	technologies: string[];
}

export const experience: Experience[] = [
	{
		id: 1,
		title: "Deputy Manager, Platform Engineer",
		company: "DriveX Mobility (Onro Rentals)",
		companyUrl: "https://www.drivex.in/",
		location: "Bangalore, India",
		period: "December 2026 - Present",
		summary:
			"Technology team at Onro Rentals, a two-wheeler rental venture backed by TVS Motor.",
		description: [
			"Joined the Technology team at Onro Rentals, a two-wheeler rental venture backed by TVS Motor.",
		],
		technologies: [],
	},
	{
		id: 2,
		title: "Founding Engineer",
		company: "Charge23 Labs (Chargespot)",
		companyUrl: PROJECTS.chargespot.url,
		location: "Delhi, India",
		period: "August 2023 - December 2026",
		summary:
			"Owned the Chargespot EV trip planner in Flutter, live on the App Store and Google Play, and built its website in Next.js. Added Django backend work in 2026.",
		description: [
			"Owned the Chargespot EV trip planner end to end in Flutter: one codebase, live on the App Store and Google Play, covering trip planning with charging stops, station maps, turn-by-turn navigation and charging history.",
			"Built charging Live Activities, Dynamic Island UI and a WidgetKit widget in Swift, bridged into Flutter over MethodChannel.",
			"Shipped backend work in Django, DRF and PostgreSQL/PostGIS in 2026: station check-in moderation with reporting and author blocking, marketing-push consent, and race-condition guards for home-charging sessions.",
			"Owned chargespot.app in Next.js and TypeScript, including an EV directory with model guides and comparisons built on a typed vehicle catalogue.",
			"Designed server-driven UI over REST APIs, so charging status, station data and session history can change without an app release. Added OneSignal push, PostHog analytics and Sentry.",
			"Ran quality and release: 570 Flutter test files gated in CI, Codemagic pipelines to TestFlight and Google Play, Shorebird over-the-air patches, and English and Hindi localization.",
			"Co-built the Swift core and Flutter bridge of a Bluetooth OBD SDK that reads live vehicle data, field-tested on a real car.",
			"Built daily with Claude Code, wrote custom agent skills for release readiness, Sentry triage and QA, and merged AI-written code only after tests and diff review.",
		],
		technologies: [
			"Flutter",
			"Dart",
			"Swift",
			"WidgetKit",
			"Live Activities",
			"Next.js",
			"TypeScript",
			"Django",
			"PostgreSQL",
		],
	},
	{
		id: 3,
		title: "Software Engineer, Flutter",
		company: "Droidsize Technologies",
		companyUrl: "https://www.droidsize.com/",
		location: "Delhi, India",
		period: "October 2022 - July 2023",
		summary:
			"Built reusable Flutter components for backend-driven layouts and shipped production screens.",
		description: [
			"Built reusable Flutter components that let the backend drive UI layouts dynamically (server-driven UI).",
			"Shipped production screens wired to backend-driven content, working with Firebase, GitLab, Jira and Linear.",
		],
		technologies: ["Flutter", "Dart", "Firebase", "GitLab", "Jira", "Linear"],
	},
	{
		id: 4,
		title: "iOS Developer",
		company: "EyeMyEye",
		location: "Gurugram, India",
		period: "October 2021 - October 2022",
		summary:
			"Built the EyeMyEye iOS app from scratch on a VIPER architecture and kept it 99% crash-free.",
		description: [
			"Built the EyeMyEye iOS app from scratch on a VIPER architecture.",
			"Shipped regular App Store releases and kept the app 99% crash-free.",
			"Worked with PM, QA and UX, and kept feature parity with the Android team.",
		],
		technologies: ["Swift", "iOS", "VIPER", "UIKit", "REST APIs", "App Store"],
	},
	{
		id: 5,
		title: "iOS Developer",
		company: "DailyObjects",
		location: "New Delhi, India",
		period: "October 2019 - August 2021",
		description: [
			"Redeveloped the DailyObjects iOS shopping app, now rated 4.7 stars on the App Store.",
			"Built API-driven personalized content, FCM rich push notifications, and light and dark mode across the app.",
			"Raised unit and UI test coverage to 40%+.",
			"Joined as an iOS intern in July 2019, and continued as a freelance iOS developer until December 2021.",
		],
		technologies: [
			"Swift",
			"iOS",
			"UIKit",
			"Coordinator Pattern",
			"REST APIs",
			"FCM",
			"Unit Testing",
		],
	},
	{
		id: 6,
		title: "iOS Developer",
		company: "StartxLabs Technologies",
		location: "New Delhi, India",
		period: "May 2018 - May 2019",
		description: [
			"Built reusable components other developers dropped into their screens, plus app rating and share features.",
			"Mentored junior developers and handed a project over to a new lead.",
		],
		technologies: ["Swift", "iOS", "UIKit", "REST APIs"],
	},
];

export interface PublishedApp {
	name: string;
	role: string;
	url?: string;
	appStore?: string;
	playStore?: string;
	note?: string;
}

export const publishedApps: PublishedApp[] = [
	{
		name: "Chargespot",
		role: "Flutter, iOS & Android",
		url: PROJECTS.chargespot.url,
		appStore: PROJECTS.chargespot.appStoreUrl,
		playStore: PROJECTS.chargespot.playStoreUrl,
		note: "EV trip planner and charging app for India, with charging stops, station maps, turn-by-turn navigation and Live Activities.",
	},
	{
		name: "Repo Press",
		role: "Full-Stack Web (Next.js, TypeScript, Convex)",
		url: "https://repo-press.vercel.app/",
		note: "Open-source, Git-native CMS with a visual MDX editor and a draft-to-publish workflow that commits to GitHub.",
	},
	{
		name: "Domain Collective",
		role: "Full-Stack Web (Next.js, PostgreSQL, BullMQ, Redis)",
		url: "https://collective.domains/",
		note: "Multi-registrar domain portfolio management with automated background sync and bulk operations.",
	},
	{
		name: "OpenTribe",
		role: "Web3 Full-Stack (Next.js, TypeScript, Polkadot)",
		url: "https://opentribe.io/",
		note: "Talent marketplace connecting developers and organizations in the Polkadot ecosystem.",
	},
	{
		name: "DailyObjects",
		role: "iOS (Swift, UIKit)",
		appStore: "https://apps.apple.com/in/app/dailyobjects/id1141900369",
		playStore: "https://play.google.com/store/apps/details?id=com.dailyobjects",
		note: "Shopping app rated 4.7 stars on the App Store, with personalized content and rich push notifications.",
	},
];

export const education = [
	{
		id: 1,
		degree: "Bachelor of Arts (Honours) in English",
		school: "University of Delhi",
		period: "2013 - 2016",
	},
	{
		id: 2,
		degree: "Class XII (Senior Secondary, CBSE)",
		school: "Ramjas Senior Secondary School No. 2, Anand Parbat, New Delhi",
		period: "2013",
	},
	{
		id: 3,
		degree: "Class X (Secondary, CBSE)",
		school: "Ramjas Senior Secondary School No. 2, Anand Parbat, New Delhi",
		period: "2010",
	},
];

// Short personal lines that /about, /resume, /contact and llms.txt share.
export const PROFILE = {
	now: "Deputy Manager, Platform Engineer at DriveX Mobility (Onro Rentals), since December 2026.",
	outsideWork: "Basketball, coffee chats, and trying out new AI tools.",
	languages: "Hindi (native) and English.",
	contact:
		"Questions about my work, mobile apps, or a project on this site are all welcome.",
} as const;
