import {
	ArrowRight,
	CheckCircle2,
	MapPin,
	MessageSquareText,
	Sparkles,
	Wrench,
} from 'lucide-react';

import Link from 'next/link';
import { brand, proofStats } from '@/lib/constants';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function HeroSection() {
	return (
		<section className="relative overflow-hidden border-b border-white/10 ember-grid">
			<div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,hsl(var(--muted)),transparent_35%),radial-gradient(circle_at_bottom_right,hsl(var(--muted)),transparent_30%)]" />

			<div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr]">
				<div>
					<Badge variant="secondary" className="mb-6 rounded-full px-4 py-1.5">
						{brand.tagline}
					</Badge>

					<h1 className="max-w-4xl text-5xl font-bold tracking-tight text-foreground md:text-7xl">
						Turn real work into{' '}
						<span className="ember-gradient-text">
							content that wins trust.
						</span>
					</h1>

					<p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">
						LocalProof turns job photos, customer reviews, FAQs, and service
						notes into ready-to-post local content for Google, Facebook,
						Instagram, LinkedIn, email, and short video.
					</p>

					<div className="mt-8 flex flex-col gap-3 sm:flex-row">
						<Button
							size="lg"
							className="group bg-[linear-gradient(135deg,#081225_0%,#102347_28%,#2148A6_62%,#1A2F73_100%)] text-white shadow-[0_0_28px_rgba(91,116,255,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[linear-gradient(135deg,#0B1730_0%,#18376F_30%,#2D5BD0_65%,#203C8C_100%)] hover:shadow-[0_0_40px_rgba(95,182,255,0.32)]"
							asChild
						>
							<Link href="/onboarding">
								Create My First Content Pack
								<ArrowRight className="ml-2 size-4 transition-transform duration-300 group-hover:translate-x-1" />
							</Link>
						</Button>
						<Button size="lg" variant="outline" className="h-12 px-6" asChild>
							<Link href="/examples">See Example Output</Link>
						</Button>{' '}
					</div>

					<div className="mt-10 grid gap-4 sm:grid-cols-3">
						{proofStats.map(stat => (
							<div key={stat.label}>
								<div className="text-2xl font-bold">{stat.value}</div>
								<div className="mt-1 text-sm text-muted-foreground">
									{stat.label}
								</div>
							</div>
						))}
					</div>
				</div>

				<HeroDemoCard />
			</div>
		</section>
	);
}

function HeroDemoCard() {
	return (
		<Card className="overflow-hidden shadow-xl">
			<CardHeader className="border-b bg-muted/40">
				<div className="flex items-center justify-between">
					<CardTitle className="flex items-center gap-2 text-base">
						<Sparkles className="size-5" />
						Job-to-Content Pack
					</CardTitle>
					<Badge variant="outline">Live Preview</Badge>
				</div>
			</CardHeader>

			<CardContent className="space-y-5 p-5">
				<div className="rounded-xl border bg-background p-4">
					<div className="mb-3 flex items-center gap-2 text-sm font-semibold">
						<Wrench className="size-4" />
						Source note
					</div>
					<p className="text-sm leading-6 text-muted-foreground">
						Broken garage door spring replacement in Aptos. Door was stuck
						halfway open before work. Same-day repair, balanced the door, tested
						the opener, and got it moving smoothly again.
					</p>
				</div>

				<div className="grid gap-3 sm:grid-cols-2">
					<MiniOutputCard
						icon={<MapPin className="size-4" />}
						title="Google Post"
						text="Same-day garage door spring replacement completed in Aptos. The door was stuck halfway open, and we had it balanced and moving smoothly again before the day was over."
					/>

					<MiniOutputCard
						icon={<MessageSquareText className="size-4" />}
						title="Facebook Post"
						text="A stuck garage door can throw off the whole morning. This Aptos homeowner called, we replaced the broken spring, tested the opener, and got the door back on track."
					/>
				</div>

				<div className="rounded-xl border bg-muted/30 p-4">
					<div className="mb-3 flex items-center gap-2 text-sm font-semibold">
						<CheckCircle2 className="size-4" />
						Also generated
					</div>

					<div className="grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
						<span>Instagram caption</span>
						<span>Short Reel script</span>
						<span>FAQ answer</span>
						<span>Email blurb</span>
						<span>3 headline options</span>
						<span>Local hashtags</span>
					</div>
				</div>
			</CardContent>
		</Card>
	);
}

function MiniOutputCard({
	icon,
	title,
	text,
}: {
	icon: React.ReactNode;
	title: string;
	text: string;
}) {
	return (
		<div className="rounded-xl border bg-background p-4">
			<div className="mb-2 flex items-center gap-2 text-sm font-semibold">
				{icon}
				{title}
			</div>
			<p className="text-sm leading-6 text-muted-foreground">{text}</p>
		</div>
	);
}
