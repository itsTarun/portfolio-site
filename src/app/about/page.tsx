import { Download, FileText, GraduationCap, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/animation/scroll-reveal";
import { BreadcrumbSchema } from "@/components/seo/breadcrumb-schema";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { toBreadcrumbItems } from "@/lib/project-breadcrumbs";
import { RESUME_DOWNLOAD_LINK_PROPS } from "@/lib/site-config";
import { education, experience, PROFILE, skills } from "../resume/resume-data";

export default function AboutPage() {
	const breadcrumbs = [
		{ name: "Home", url: "/" },
		{ name: "About", url: "/about" },
	];

	return (
		<>
			<BreadcrumbSchema breadcrumbs={breadcrumbs} />
			<div className="min-h-screen">
				<div className="container max-w-6xl mx-auto px-4 py-16 md:py-20 lg:py-24 sm:px-6 lg:px-8">
					<div className="mx-auto max-w-4xl">
						<Breadcrumb items={toBreadcrumbItems(breadcrumbs)} />
						<div className="animate-rise mb-12 grid gap-8 md:grid-cols-[1fr_300px] md:items-start">
							<div>
								<h1 className="section-title">
									Building mobile & full-stack products with clarity.
								</h1>
								<p className="section-subtitle mt-4 max-w-2xl">
									Mobile-first engineer from Delhi. Native iOS since 2018, then
									Flutter, with web and backend work alongside.
								</p>
								<div className="mt-8 flex flex-wrap items-center gap-3">
									<Button asChild>
										<Link href="/resume">
											<FileText className="h-4 w-4" />
											View Resume
										</Link>
									</Button>
									<Button asChild variant="outline">
										<a {...RESUME_DOWNLOAD_LINK_PROPS}>
											<Download className="h-4 w-4" />
											Download PDF
										</a>
									</Button>
								</div>
							</div>
							{/* Fixed 300px column from md up, full width below. */}
							<div className="neo-panel overflow-hidden rounded-2xl p-2">
								<Image
									src="/images/headshot.webp"
									alt="Tarun"
									width={600}
									height={600}
									priority
									sizes="(min-width: 768px) 300px, 100vw"
									className="w-full h-auto object-cover"
								/>
							</div>
						</div>

						<div
							className="animate-rise mb-12 neo-panel p-8"
							style={{ animationDelay: "120ms" }}
						>
							<p className="mb-4 text-lg leading-relaxed">
								I&apos;m Tarun. I started in native iOS in 2018 and moved to
								Flutter in 2022. Most recently I was founding engineer at
								Charge23 Labs, where I built the Chargespot app and its website,
								and worked on the Django backend in 2026. I joined DriveX
								Mobility in December 2026.
							</p>
							<p className="text-lg leading-relaxed text-muted-foreground">
								I love the R&amp;D phase, clear architecture, and hands-on QA. I
								partner closely with PM, QA, and UX to improve user experience,
								keep releases stable, and maintain parity across platforms.
							</p>
						</div>

						<ScrollReveal className="mb-12 grid gap-6 md:grid-cols-2">
							<div className="neo-panel p-6">
								<h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
									Now
								</h2>
								<p className="mt-3 leading-relaxed">{PROFILE.now}</p>
							</div>
							<div className="neo-panel p-6">
								<h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
									Outside work
								</h2>
								<p className="mt-3 leading-relaxed">{PROFILE.outsideWork}</p>
								<p className="mt-2 text-sm text-muted-foreground leading-relaxed">
									Languages: {PROFILE.languages}
								</p>
							</div>
						</ScrollReveal>

						<ScrollReveal className="mb-12">
							<h2 className="mb-6 text-2xl font-semibold">
								Skills & Expertise
							</h2>
							<div className="grid gap-8 md:grid-cols-3">
								{skills.map((skillGroup) => (
									<div key={skillGroup.category}>
										<h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
											{skillGroup.category}
										</h3>
										<div className="flex flex-wrap gap-2">
											{skillGroup.items.map((skill) => (
												<Badge key={skill} variant="secondary">
													{skill}
												</Badge>
											))}
										</div>
									</div>
								))}
							</div>
						</ScrollReveal>

						<ScrollReveal className="mb-12">
							<h2 className="mb-6 text-2xl font-semibold">Experience</h2>
							<div className="space-y-6">
								{experience.map((exp, idx) => (
									<ScrollReveal
										key={exp.id}
										delay={idx * 60}
										className="neo-panel p-6"
									>
										<div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
											<div>
												<h3 className="text-xl font-semibold">{exp.title}</h3>
												<p className="text-muted-foreground">{exp.company}</p>
											</div>
											<div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
												<span>{exp.period}</span>
												<span className="flex items-center gap-1">
													<MapPin className="h-4 w-4" />
													{exp.location}
												</span>
											</div>
										</div>
										<ul className="mb-4 list-inside list-disc space-y-2 text-muted-foreground">
											{exp.description.map((item) => (
												<li key={`${exp.id}-${item}`}>{item}</li>
											))}
										</ul>
										{exp.technologies.length > 0 ? (
											<div className="flex flex-wrap gap-2">
												{" "}
												{exp.technologies.map((tech) => (
													<Badge key={tech} variant="outline">
														{" "}
														{tech}{" "}
													</Badge>
												))}{" "}
											</div>
										) : null}
									</ScrollReveal>
								))}
							</div>
						</ScrollReveal>

						<ScrollReveal className="mb-12">
							<h2 className="mb-6 text-2xl font-semibold">Education</h2>
							<div className="space-y-4">
								{education.map((edu) => (
									<div key={edu.id} className="neo-panel p-6">
										<div className="flex items-start gap-3">
											<div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border/60 bg-muted/30">
												<GraduationCap className="h-5 w-5 text-foreground" />
											</div>
											<div className="flex-1">
												<h3 className="mb-1 text-xl font-semibold">
													{edu.degree}
												</h3>
												<p className="mb-2 text-muted-foreground">
													{edu.school}
												</p>
												<p className="text-sm text-muted-foreground">
													{edu.period}
												</p>
											</div>
										</div>
									</div>
								))}
							</div>
						</ScrollReveal>

						<ScrollReveal className="neo-panel p-8 text-center">
							<h2 className="mb-4 text-2xl font-semibold">Say hello</h2>
							<p className="mb-6 text-muted-foreground">{PROFILE.contact}</p>
							<Button asChild>
								<Link href="/contact">Get in touch</Link>
							</Button>
						</ScrollReveal>
					</div>
				</div>
			</div>
		</>
	);
}
