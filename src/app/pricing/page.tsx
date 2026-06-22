import { Check } from 'lucide-react';
import { SiteHeader } from '@/components/marketing/site-header';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const plans = [
	{
		name: 'Starter',
		price: '$29/mo',
		description: 'For one local business getting consistent.',
		features: [
			'100 generated posts/month',
			'Brand voice',
			'Saved posts',
			'Copy/export content',
		],
	},
	{
		name: 'Pro',
		price: '$79/mo',
		description: 'For businesses that want a real weekly content system.',
		features: [
			'500 generated posts/month',
			'30-day content calendar',
			'Review-to-post generator',
			'Photo content prompts',
		],
	},
	{
		name: 'Agency',
		price: '$199/mo',
		description: 'For managing content for multiple local clients.',
		features: [
			'Multiple businesses',
			'Client workspaces',
			'Reusable templates',
			'Priority generation',
		],
	},
];

export default function PricingPage() {
	return (
		<>
			<SiteHeader />
			<main className="min-h-screen bg-background px-6 py-20">
				<div className="mx-auto max-w-6xl">
					<div className="mx-auto mb-12 max-w-2xl text-center">
						<h1 className="text-4xl font-bold tracking-tight">
							Simple pricing for consistent local content.
						</h1>
						<p className="mt-4 text-muted-foreground">
							Start small. Build a repeatable weekly content engine.
						</p>
					</div>

					<div className="grid gap-6 md:grid-cols-3">
						{plans.map(plan => (
							<Card key={plan.name}>
								<CardHeader>
									<CardTitle>{plan.name}</CardTitle>
									<div className="text-3xl font-bold">{plan.price}</div>
									<p className="text-sm text-muted-foreground">
										{plan.description}
									</p>
								</CardHeader>

								<CardContent>
									<ul className="space-y-3">
										{plan.features.map(feature => (
											<li
												key={feature}
												className="flex items-center gap-2 text-sm"
											>
												<Check className="size-4" />
												{feature}
											</li>
										))}
									</ul>

									<Button className="mt-6 w-full">Choose {plan.name}</Button>
								</CardContent>
							</Card>
						))}
					</div>
				</div>
			</main>
		</>
	);
}
