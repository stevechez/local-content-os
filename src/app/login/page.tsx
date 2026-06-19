import { AuthCard } from '@/components/auth/auth-card';
import { SiteFooter } from '@/components/marketing/site-footer';
import { SiteHeader } from '@/components/marketing/site-header';

export default function LoginPage() {
	return (
		<main className="min-h-screen bg-background text-foreground">
			<SiteHeader />

			<section className="border-b border-white/10 bg-white/[0.02] px-6 py-16">
				<div className="mx-auto max-w-5xl text-center">
					<h1 className="text-5xl font-bold tracking-tight md:text-6xl">
						Welcome back to LocalProof.
					</h1>

					<p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">
						Open your dashboard, continue generating content packs, review your
						saved posts, and plan your week.
					</p>
				</div>
			</section>

			<section className="px-6 py-12">
				<AuthCard mode="login" />
			</section>

			<SiteFooter />
		</main>
	);
}
