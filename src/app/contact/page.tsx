import { Download, FileText } from "lucide-react";
import Link from "next/link";
import { RESUME_DOWNLOAD_LINK_PROPS } from "@/lib/site-config";
import { PROFILE } from "../resume/resume-data";
import { ContactForm } from "./contact-form";

const topics = [
	"Flutter and iOS engineering",
	"Web work with Next.js and React",
	"App architecture and release quality",
	"AI tools in day-to-day engineering",
	"Basketball, or a coffee chat",
];

const resumeLinkClass =
	"inline-flex items-center gap-2 text-sm text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground";

export default function ContactPage() {
	return (
		<div className="min-h-screen">
			<div className="container max-w-6xl mx-auto px-4 py-16 md:py-20 lg:py-24 sm:px-6 lg:px-8">
				<div className="grid gap-16 lg:grid-cols-5 lg:gap-24">
					{/* Left: context */}
					<div className="animate-rise lg:col-span-2">
						<h1 className="section-title">Let&apos;s talk.</h1>
						<p className="section-subtitle mt-4">{PROFILE.contact}</p>

						<section className="mt-10">
							<h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
								Good things to write about
							</h2>
							<ul className="mt-4 space-y-2.5">
								{topics.map((item) => (
									<li
										key={item}
										className="flex items-center gap-2.5 text-sm text-foreground"
									>
										<span className="h-px w-4 flex-shrink-0 bg-border" />
										{item}
									</li>
								))}
							</ul>
						</section>

						<section className="mt-10">
							<h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
								Resume
							</h2>
							<div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
								<Link href="/resume" className={resumeLinkClass}>
									<FileText className="h-4 w-4" />
									Read the full resume
								</Link>
								<a {...RESUME_DOWNLOAD_LINK_PROPS} className={resumeLinkClass}>
									<Download className="h-4 w-4" />
									Download PDF
								</a>
							</div>
						</section>

						<p className="mt-10 text-xs text-muted-foreground">
							I read every message and reply by email.
						</p>
					</div>

					{/* Right: form */}
					<div
						className="animate-rise lg:col-span-3"
						style={{ animationDelay: "150ms" }}
					>
						<ContactForm />
					</div>
				</div>
			</div>
		</div>
	);
}
