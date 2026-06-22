import Link from 'next/link';
import {
	ArrowRight,
	CheckCircle2,
	Mail,
	MapPin,
	MessageSquareText,
	Video,
	Wrench,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const outputs = [
	{
		icon: MapPin,
		title: 'Google Business update',
		text: 'Same-day garage door spring replacement completed in Aptos, CA. The homeowner’s door was stuck halfway open, and we restored safe operation the same day.',
	},
	{
		icon: MessageSquareText,
		title: 'Facebook post',
		text: 'A garage door stuck halfway open is more than frustrating. It can become a security issue fast. Today we helped an Aptos homeowner get their door moving safely again.',
	},
	{
		icon: Video,
		title: 'Short video script',
		text: '“Is your garage door stuck halfway open? Don’t force it. A broken spring can make the door unsafe to move by hand...”',
	},
	{
		icon: Mail,
		title: 'Follow-up email',
		text: 'Hi Sarah, glad we could get your garage door working safely again today. If you notice any unusual noise or trouble closing, just reply here.',
	},
];

const steps = [
	'Paste one real job note, review, FAQ, or customer story.',
	'LocalProof turns it into usable local content.',
	'Save, remix, or repurpose the pack later.',
];

export function ProblemSection() {
	return (
		<section className="border-b border-white/10 bg-muted/20 px-6 py-24">
			<div className="mx-auto max-w-7xl">
				<div className="mx-auto max-w-3xl text-center">
					<p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
						See it in action
					</p>

					<h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
						One real job becomes content you can actually post.
					</h2>

					<p className="mt-5 text-lg leading-8 text-muted-foreground">
						No big content strategy. No blank page. Start with the work your
						business already did.
					</p>
				</div>

				<div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
					<Card className="border-white/10 bg-background/80">
						<CardContent className="p-6">
							<div className="mb-4 flex items-center gap-2 text-sm font-semibold">
								<Wrench className="size-4 text-[#5FB6FF]" />
								The job note
							</div>

							<div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
								<p className="text-sm leading-7 text-muted-foreground">
									Coastline Garage Doors replaced a broken garage door spring in
									Aptos, CA. The door was stuck halfway open. The homeowner was
									worried about security. Same-day repair. Door moving safely
									again before evening.
								</p>
							</div>

							<div className="mt-6 space-y-3">
								{steps.map(step => (
									<div key={step} className="flex gap-3">
										<div className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#5B74FF]/15 text-[#8FB9FF]">
											<CheckCircle2 className="size-4" />
										</div>
										<p className="text-sm leading-6 text-muted-foreground">
											{step}
										</p>
									</div>
								))}
							</div>

							<Button asChild className="mt-8 w-full sm:w-auto">
								<Link href="/signup">
									Try it with your own job
									<ArrowRight className="ml-2 size-4" />
								</Link>
							</Button>
						</CardContent>
					</Card>

					<div className="grid gap-4 sm:grid-cols-2">
						{outputs.map(output => {
							const Icon = output.icon;

							return (
								<Card
									key={output.title}
									className="border-white/10 bg-background/80"
								>
									<CardContent className="p-5">
										<div className="mb-3 flex items-center gap-2 text-sm font-semibold">
											<Icon className="size-4 text-[#5FB6FF]" />
											{output.title}
										</div>

										<p className="text-sm leading-6 text-muted-foreground">
											{output.text}
										</p>
									</CardContent>
								</Card>
							);
						})}
					</div>
				</div>

				<div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-[#5B74FF]/25 bg-[#5B74FF]/10 p-6 text-center">
					<p className="text-sm font-semibold text-foreground">
						The point is simple:
					</p>

					<p className="mt-2 text-sm leading-6 text-muted-foreground">
						Your best content is already inside completed jobs, customer
						questions, reviews, and service notes. LocalProof helps you turn
						that proof into content without starting from scratch.
					</p>
				</div>
			</div>
		</section>
	);
}
