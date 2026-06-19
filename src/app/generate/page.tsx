import { Sparkles } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function GeneratePage() {
	return (
		<main className="min-h-screen bg-background px-6 py-8">
			<div className="mx-auto max-w-4xl">
				<div className="mb-8">
					<h1 className="text-3xl font-bold tracking-tight">
						Generate Content
					</h1>
					<p className="mt-2 text-muted-foreground">
						Paste a job note, customer review, FAQ, or service idea.
					</p>
				</div>

				<Card>
					<CardHeader>
						<CardTitle>Content Source</CardTitle>
					</CardHeader>

					<CardContent className="space-y-6">
						<div className="space-y-2">
							<Label htmlFor="source">What should we turn into content?</Label>
							<Textarea
								id="source"
								placeholder="Example: We replaced a broken garage door spring for a homeowner in Aptos. Same-day service. The door was stuck halfway open..."
								className="min-h-40"
							/>
						</div>

						<Button>
							<Sparkles className="mr-2 size-4" />
							Generate Posts
						</Button>
					</CardContent>
				</Card>
			</div>
		</main>
	);
}
