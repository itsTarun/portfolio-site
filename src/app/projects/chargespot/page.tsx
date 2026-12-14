import { ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { NextProjectNav } from "@/components/projects/next-project-nav";
import { NumberedFeatureList } from "@/components/projects/numbered-feature-list";
import { BreadcrumbSchema } from "@/components/seo/breadcrumb-schema";
import { CreativeWorkSchema } from "@/components/seo/creative-work-schema";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { PROJECTS } from "@/config/projects";
import {
	buildProjectBreadcrumbs,
	toBreadcrumbItems,
} from "@/lib/project-breadcrumbs";
import { createProjectMetadata } from "@/lib/project-metadata";
import { SITE_URL } from "@/lib/site-config";

const technologies = [
	"Flutter",
	"Dart",
	"iOS ActivityKit",
	"Google Maps Flutter",
	"Google Navigation SDK",
	"Geolocator",
	"OCPP / WebSockets",
	"Razorpay",
	"Firebase Auth + FCM",
	"Isar DB",
	"Django",
	"PostgreSQL",
	"Provider",
];

const keyFeatures = [
	"iOS Live Activities with Dynamic Island support",
	"Trip planning that adds charging stops for your car",
	"Offline-first architecture with Isar DB",
];

const projectData = PROJECTS.chargespot;

// The root layout appends " | Tarun" to every title, so the page title
// stops short of the name rather than carrying a second suffix of its own.
export const metadata: Metadata = createProjectMetadata({
	title: "Chargespot - Flutter EV Charging Platform",
	description:
		"EV charging station finder for India, built in Flutter. Real-time discovery, trip planning, iOS Live Activities, and multi-wallet in-app payments.",
	path: "/projects/chargespot",
	ogTitle: "Chargespot - EV Charging Platform",
	ogDescription:
		"EV trip planner and charging app for India, live on the App Store and Google Play.",
});

export default function ChargespotPage() {
	const breadcrumbs = buildProjectBreadcrumbs("Chargespot", "chargespot");

	return (
		<>
			<CreativeWorkSchema
				name={projectData.name}
				description={projectData.tagline}
				url={`${SITE_URL}/projects/chargespot`}
				image={`${SITE_URL}${projectData.imageUrl}`}
				technologies={technologies}
				category={projectData.category}
				sameAs={[projectData.url]}
			/>
			<BreadcrumbSchema breadcrumbs={breadcrumbs} />
			<div className="min-h-screen">
				<div className="container mx-auto px-4 py-20 sm:px-6 lg:px-8">
					<div className="mx-auto max-w-5xl">
						<Breadcrumb items={toBreadcrumbItems(breadcrumbs)} />
						<div className="mb-12 neo-panel p-8">
							<h1 className="mb-4 text-4xl font-semibold tracking-tight sm:text-5xl">
								<a
									href={projectData.url}
									target="_blank"
									rel="noopener noreferrer"
									className="hover:underline"
								>
									{projectData.name}
								</a>
							</h1>
							<p className="mb-6 text-xl text-muted-foreground">
								{projectData.tagline}
							</p>
							{projectData.builtBy && (
								<p className="mb-6 text-sm text-muted-foreground">
									Built by <strong>{projectData.builtBy}</strong>
								</p>
							)}
							<div className="flex flex-wrap gap-2">
								<Badge>Flagship Project</Badge>
								<Badge variant="outline">Mobile App</Badge>
							</div>
							{(projectData.url ||
								projectData.appStoreUrl ||
								projectData.playStoreUrl) && (
								<div className="mt-6 flex flex-wrap gap-3">
									{projectData.url && (
										<Button asChild>
											<a
												href={projectData.url}
												target="_blank"
												rel="noopener noreferrer"
												className="gap-2"
											>
												<ExternalLink className="h-4 w-4" />
												View Live
											</a>
										</Button>
									)}
									{projectData.appStoreUrl && (
										<Button asChild variant="outline">
											<a
												href={projectData.appStoreUrl}
												target="_blank"
												rel="noopener noreferrer"
												className="gap-2"
											>
												<ExternalLink className="h-4 w-4" />
												App Store
											</a>
										</Button>
									)}
									{projectData.playStoreUrl && (
										<Button asChild variant="outline">
											<a
												href={projectData.playStoreUrl}
												target="_blank"
												rel="noopener noreferrer"
												className="gap-2"
											>
												<ExternalLink className="h-4 w-4" />
												Google Play
											</a>
										</Button>
									)}
								</div>
							)}
						</div>

						<div className="mb-12 neo-panel overflow-hidden rounded-2xl p-2">
							<Image
								src={projectData.imageUrl}
								alt="Chargespot marketing site hero reading 'Anywhere is in range.', showing a map of Delhi, mobile EV charging app screen, vehicle card, and live charger status"
								className="h-auto w-full rounded-xl"
								width={2016}
								height={1005}
								sizes="(min-width: 1280px) 1008px, (min-width: 1024px) 944px, (min-width: 768px) 704px, (min-width: 640px) 576px, calc(100vw - 48px)"
								priority
							/>
						</div>

						<div className="mb-12 neo-panel p-6">
							<h2 className="mb-4 text-2xl font-semibold">Why Chargespot?</h2>
							<p className="text-muted-foreground mb-6 leading-relaxed">
								Chargespot serves as a unified solution for EV owners and
								drivers, addressing the fragmented charging infrastructure
								across India.
							</p>
							<div className="grid gap-6 border-t border-border/50 pt-6 md:grid-cols-2">
								<div>
									<h3 className="mb-1 text-sm font-semibold">
										Real-time Station Discovery
									</h3>
									<p className="text-sm text-muted-foreground leading-relaxed">
										Find charging stations near you with live availability
										updates and turn-by-turn navigation.
									</p>
								</div>
								<div>
									<h3 className="mb-1 text-sm font-semibold">Trip Planning</h3>
									<p className="text-sm text-muted-foreground leading-relaxed">
										Plans charging stops along the route, with battery level at
										each stop for your exact car.
									</p>
								</div>
							</div>
						</div>

						<div className="mb-12 neo-panel p-8">
							<h2 className="mb-6 text-2xl font-semibold">Technologies Used</h2>
							<div className="mb-4">
								<p className="text-muted-foreground">
									Built with Flutter for cross-platform mobile development, with
									Google Maps for navigation, Django and PostgreSQL on the
									backend, and Razorpay for payments.
								</p>
							</div>
							<div className="flex flex-wrap gap-2">
								{technologies.map((tech) => (
									<Badge
										key={tech}
										variant="secondary"
										className="text-sm font-medium"
									>
										{tech}
									</Badge>
								))}
							</div>
						</div>

						<div className="mb-12 neo-panel p-6">
							<h2 className="mb-6 text-2xl font-semibold">Key Features</h2>
							<NumberedFeatureList features={keyFeatures} />
						</div>

						<div className="mb-12 neo-panel p-8">
							<h2 className="mb-4 text-2xl font-semibold">Results</h2>
							<p className="text-muted-foreground leading-relaxed">
								Live on the{" "}
								{projectData.appStoreUrl ? (
									<a
										href={projectData.appStoreUrl}
										target="_blank"
										rel="noopener noreferrer"
										className="link-underline text-foreground"
									>
										App Store
									</a>
								) : (
									"App Store"
								)}{" "}
								and{" "}
								{projectData.playStoreUrl ? (
									<a
										href={projectData.playStoreUrl}
										target="_blank"
										rel="noopener noreferrer"
										className="link-underline text-foreground"
									>
										Google Play
									</a>
								) : (
									"Google Play"
								)}{" "}
								in India. I worked on it as founding engineer at Charge23 Labs
								from August 2023 to December 2026. The app had 570 Flutter test
								files gated in CI.
							</p>
						</div>

						<NextProjectNav
							nextProject={{ title: "OpenTribe", slug: "opentribe" }}
						/>
					</div>
				</div>
			</div>
		</>
	);
}
