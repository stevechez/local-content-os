import type { ReactNode } from 'react';
import Link from 'next/link';
import {
	ArrowRight,
	CheckCircle2,
	MapPin,
	MessageSquareText,
	Sparkles,
	Wrench,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function HeroSection() {
	return (
		<section className="relative overflow-hidden border-b border-white/10 ember-grid">
			<div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,hsl(var(--muted)),transparent_35%),radial-gradient(circle_at_bottom_right,hsl(var(--muted)),transparent_30%)]" />

			<div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:py-20">
				<div>
					<Badge
						variant="secondary"
						className="mb-6 rounded-full px-4 py-1.5 text-sm"
					>
						Real job → ready-to-post content
					</Badge>

					<h1 className="max-w-3xl text-5xl font-bold tracking-tight text-foreground md:text-7xl">
						Turn one local job{' '}
						<span className="ember-gradient-text">into a week of content.</span>
					</h1>

					<p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground md:text-xl">
						Paste a real job note. LocalProof turns it into simple, useful
						content your business can post today.
					</p>

					<div className="mt-6 space-y-3 text-sm text-muted-foreground">
						<HeroCheck text="No blank page." />
						<HeroCheck text="No fake marketing voice." />
						<HeroCheck text="Just real work turned into trust." />
					</div>

					<div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
						<Button
							asChild
							size="lg"
							className="h-14 w-full rounded-2xl px-8 text-base font-semibold sm:w-auto"
						>
							<Link href="#localproof-example">
								See the Example
								<ArrowRight className="ml-2 size-4" />
							</Link>
						</Button>

						<Button
							asChild
							size="lg"
							variant="outline"
							className="h-14 w-full rounded-2xl px-8 text-base font-semibold sm:w-auto"
						>
							<Link href="/signup">Create Your First Pack</Link>
						</Button>
					</div>

					<p className="mt-5 text-sm text-muted-foreground">
						Start with the sample job, or bring your own real job note.
					</p>
				</div>

				<HeroDemoCard />
			</div>
		</section>
	);
}

function HeroCheck({ text }: { text: string }) {
	return (
		<div className="flex items-center gap-3">
			<div className="flex size-6 items-center justify-center rounded-full bg-[#5B74FF]/15 text-[#8FB9FF]">
				<CheckCircle2 className="size-4" />
			</div>
			<span>{text}</span>
		</div>
	);
}

function HeroDemoCard() {
	return (
		<Card
			id="localproof-example"
			className="overflow-hidden border-white/10 bg-white/[0.04] shadow-2xl backdrop-blur"
		>
			<CardHeader className="border-b border-white/10 bg-white/[0.03]">
				<div className="flex items-center justify-between gap-3">
					<CardTitle className="flex items-center gap-2 text-base">
						<Sparkles className="size-5 text-[#5FB6FF]" />
						See LocalProof in action
					</CardTitle>

					<Badge variant="outline">Example</Badge>
				</div>
			</CardHeader>

			<CardContent className="space-y-5 p-5">
				<div className="rounded-2xl border border-white/10 bg-background/70 p-4">
					<div className="mb-3 flex items-center gap-2 text-sm font-semibold">
						<Wrench className="size-4 text-[#5FB6FF]" />
						The real job note
					</div>

					<p className="text-sm leading-6 text-muted-foreground">
						Coastline Garage Doors replaced a broken garage door spring in
						Aptos, CA. The door was stuck halfway open. The homeowner was
						worried about security. Same-day repair. Door moving safely again
						before evening.
					</p>
				</div>

				<div className="grid gap-3 sm:grid-cols-2">
					<MiniOutputCard
						icon={<MapPin className="size-4 text-[#5FB6FF]" />}
						title="Google Business Update"
						text="Same-day garage door spring replacement completed in Aptos, CA. The homeowner’s door was stuck halfway open, and we restored safe operation the same day."
					/>

					<MiniOutputCard
						icon={<MessageSquareText className="size-4 text-[#5FB6FF]" />}
						title="Facebook Post"
						text="A garage door stuck halfway open is more than frustrating. It can become a security issue fast. Today we helped an Aptos homeowner get their door moving safely again."
					/>
				</div>

				<div className="rounded-2xl border border-[#5B74FF]/25 bg-[#5B74FF]/10 p-4">
					<div className="mb-3 flex items-center gap-2 text-sm font-semibold">
						<CheckCircle2 className="size-4 text-[#8FB9FF]" />
						Also created from the same job
					</div>

					<div className="grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
						<span>Short video script</span>
						<span>Follow-up email</span>
						<span>Homeowner tip</span>
						<span>Instagram caption</span>
						<span>Headline options</span>
						<span>Local hashtags</span>
					</div>
				</div>

				<div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-background/70 p-4 sm:flex-row sm:items-center sm:justify-between">
					<div>
						<p className="text-sm font-semibold">The point is simple.</p>
						<p className="mt-1 text-sm text-muted-foreground">
							One real job becomes content people can actually use.
						</p>
					</div>

					<Button asChild size="sm">
						<Link href="/signup">Try This Flow</Link>
					</Button>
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
	icon: ReactNode;
	title: string;
	text: string;
}) {
	return (
		<div className="rounded-2xl border border-white/10 bg-background/70 p-4">
			<div className="mb-2 flex items-center gap-2 text-sm font-semibold">
				{icon}
				{title}
			</div>

			<p className="text-sm leading-6 text-muted-foreground">{text}</p>
		</div>
	);
}
