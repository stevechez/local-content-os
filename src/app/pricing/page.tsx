import Link from 'next/link';
import { Check } from 'lucide-react';

import { SiteHeader } from '@/components/marketing/site-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type Plan = {
	name: string;
	price: string;
	priceNote?: string;
	description: string;
	cta: string;
	featured?: boolean;
	buttonVariant?: 'default' | 'outline';
	features: string[];
};

const plans: Plan[] = [
	{
		name: 'Free Early Access',
		price: '$0',
		priceNote: 'while in beta',
		description:
			'For testing the workflow and creating your first local content packs.',
		cta: 'Start Free',
		features: [
			'Create sample content packs',
			'Generate from jobs, reviews, FAQs, and service notes',
			'Try LocalProof Score',
			'Save and review your early content packs',
		],
	},
	{
		name: 'Founder',
		price: '$19/mo',
		priceNote: 'planned founder price',
		description:
			'For one local business that wants a simple weekly content system.',
		cta: 'Join Founder Access',
		featured: true,
		features: [
			'Turn real work into weekly content',
			'Save, remix, and repurpose content packs',
			'Use Context Vault and Content Skills',
			'Build a reusable local proof library',
		],
	},
	{
		name: 'Agency',
		price: 'Waitlist',
		description:
			'For freelancers and agencies creating local content for clients.',
		cta: 'Join Agency Waitlist',
		buttonVariant: 'outline',
		features: [
			'Client-ready content packs',
			'Reusable local content workflows',
			'Repurpose old packs into new angles',
			'Faster production for local client content',
		],
	},
];

export default function PricingPage() {
	return (
		<>
			<SiteHeader />

			<main className="min-h-screen bg-background px-6 py-20">
				<div className="mx-auto max-w-6xl">
					<div className="mx-auto mb-12 max-w-3xl text-center">
						<p className="mx-auto mb-4 inline-flex rounded-full border border-[#5B74FF]/30 bg-[#5B74FF]/10 px-4 py-2 text-sm font-medium text-[#C7D2FE]">
							Early access pricing
						</p>

						<h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
							Start turning real local work into trust-building content.
						</h1>

						<p className="mt-4 text-lg leading-8 text-muted-foreground">
							LocalProof is in early access. Create a free account, test the
							workflow, and help shape the content system before public billing
							opens.
						</p>
					</div>

					<div className="grid gap-6 md:grid-cols-3">
						{plans.map(plan => (
							<Card
								key={plan.name}
								className={
									plan.featured
										? 'relative overflow-hidden border-[#5B74FF]/70 bg-white/[0.05] shadow-[0_0_40px_rgba(91,116,255,0.18)]'
										: 'bg-white/[0.03]'
								}
							>
								<CardHeader>
									<div className="flex items-center justify-between gap-3">
										<CardTitle>{plan.name}</CardTitle>

										{plan.featured ? (
											<span className="rounded-full bg-[#5B74FF]/15 px-3 py-1 text-xs font-semibold text-[#9EB5FF]">
												Best starting point
											</span>
										) : null}
									</div>

									<div>
										<div className="text-3xl font-bold">{plan.price}</div>

										{plan.priceNote ? (
											<p className="mt-1 text-xs text-muted-foreground">
												{plan.priceNote}
											</p>
										) : null}
									</div>

									<p className="text-sm leading-6 text-muted-foreground">
										{plan.description}
									</p>
								</CardHeader>

								<CardContent>
									<ul className="space-y-3">
										{plan.features.map(feature => (
											<li
												key={feature}
												className="flex items-start gap-2 text-sm leading-6"
											>
												<Check className="mt-1 size-4 shrink-0 text-[#5FB6FF]" />
												<span>{feature}</span>
											</li>
										))}
									</ul>

									<Button
										asChild
										className="mt-6 w-full"
										variant={plan.buttonVariant ?? 'default'}
									>
										<Link href="/signup">{plan.cta}</Link>
									</Button>
								</CardContent>
							</Card>
						))}
					</div>

					<div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-center">
						<p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#5FB6FF]">
							What happens after signup?
						</p>

						<p className="mt-3 text-sm leading-6 text-muted-foreground">
							Create your account, confirm your email, complete a quick setup,
							then land inside your LocalProof dashboard where you can generate
							your first content pack.
						</p>

						<p className="mt-4 text-xs leading-5 text-muted-foreground">
							Billing is not live yet. Early users can test the workflow now,
							and founder pricing will be offered before public launch.
						</p>
					</div>
				</div>
			</main>
		</>
	);
}
