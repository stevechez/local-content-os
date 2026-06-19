import { CalendarDays, FileText, Sparkles } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function DashboardPage() {
	return (
		<main className="min-h-screen bg-background px-6 py-8">
			<div className="mx-auto max-w-6xl">
				<div className="mb-8 flex items-center justify-between">
					<div>
						<h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
						<p className="mt-2 text-muted-foreground">
							Create, save, and organize local business content.
						</p>
					</div>

					<Button>
						<Sparkles className="mr-2 size-4" />
						Generate Content
					</Button>
				</div>

				<div className="grid gap-6 md:grid-cols-3">
					<DashboardCard
						title="Generated Posts"
						value="0"
						icon={<FileText className="size-5" />}
					/>

					<DashboardCard
						title="Scheduled Ideas"
						value="0"
						icon={<CalendarDays className="size-5" />}
					/>

					<DashboardCard
						title="AI Credits Used"
						value="0"
						icon={<Sparkles className="size-5" />}
					/>
				</div>
			</div>
		</main>
	);
}

function DashboardCard({
	title,
	value,
	icon,
}: {
	title: string;
	value: string;
	icon: React.ReactNode;
}) {
	return (
		<Card>
			<CardHeader className="flex flex-row items-center justify-between">
				<CardTitle className="text-sm font-medium">{title}</CardTitle>
				<div className="text-muted-foreground">{icon}</div>
			</CardHeader>
			<CardContent>
				<div className="text-3xl font-bold">{value}</div>
			</CardContent>
		</Card>
	);
}
