import { JobContentGenerator } from '@/components/generate/job-content-generator';
import { SiteFooter } from '@/components/marketing/site-footer';
import { SiteHeader } from '@/components/marketing/site-header';
import { Badge } from '@/components/ui/badge';

export default function GeneratePage() {
	return (
		<main className="min-h-screen bg-background text-foreground">
			<SiteHeader />

			<section className="border-b border-white/10 bg-white/[0.02] px-6 py-16">
				<div className="mx-auto max-w-5xl text-center">
					<Badge variant="secondary" className="mb-5 rounded-full px-4 py-1.5">
						Job-to-Content Pack
					</Badge>

					<h1 className="text-5xl font-bold tracking-tight md:text-6xl">
						Turn one real job into a full content pack.
					</h1>

					<p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">
						Describe what happened on a real job. LocalProof turns it into
						ready-to-copy posts, scripts, FAQs, headlines, hashtags, and a
						weekly posting plan.
					</p>
				</div>
			</section>

			<section className="px-6 py-12">
				<JobContentGenerator />
			</section>

			<SiteFooter />
		</main>
	);
}
