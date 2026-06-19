'use client';

import Link from 'next/link';
import { useMemo, useSyncExternalStore } from 'react';
import {
	ArrowRight,
	Building2,
	CalendarDays,
	CheckCircle2,
	FileText,
	Plus,
	Sparkles,
} from 'lucide-react';
import type { ReactNode } from 'react';

import type { BusinessProfile, SavedContentPack } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const BUSINESS_PROFILE_STORAGE_KEY = 'localproof-business-profile';
const SAVED_PACKS_STORAGE_KEY = 'localproof-saved-content-packs';

const emptyProfile: BusinessProfile = {
	businessName: '',
	industry: '',
	serviceArea: '',
	mainServices: '',
	targetCustomer: '',
	brandTone: '',
	preferredCta: '',
	website: '',
	wordsToAvoid: '',
};

function subscribeToStorage(callback: () => void) {
	if (typeof window === 'undefined') {
		return () => {};
	}

	window.addEventListener('storage', callback);

	return () => {
		window.removeEventListener('storage', callback);
	};
}

function getBusinessProfileSnapshot() {
	if (typeof window === 'undefined') {
		return null;
	}

	return window.localStorage.getItem(BUSINESS_PROFILE_STORAGE_KEY);
}

function getSavedPacksSnapshot() {
	if (typeof window === 'undefined') {
		return null;
	}

	return window.localStorage.getItem(SAVED_PACKS_STORAGE_KEY);
}

function getServerSnapshot() {
	return null;
}

function parseBusinessProfile(snapshot: string | null): BusinessProfile {
	if (!snapshot) {
		return emptyProfile;
	}

	try {
		const parsedProfile = JSON.parse(snapshot) as Partial<BusinessProfile>;

		return {
			...emptyProfile,
			...parsedProfile,
		};
	} catch {
		return emptyProfile;
	}
}

function parseSavedPacks(snapshot: string | null): SavedContentPack[] {
	if (!snapshot) {
		return [];
	}

	try {
		const parsed = JSON.parse(snapshot);

		if (!Array.isArray(parsed)) {
			return [];
		}

		return parsed as SavedContentPack[];
	} catch {
		return [];
	}
}

export function DashboardOverview() {
	const profileSnapshot = useSyncExternalStore(
		subscribeToStorage,
		getBusinessProfileSnapshot,
		getServerSnapshot,
	);

	const savedPacksSnapshot = useSyncExternalStore(
		subscribeToStorage,
		getSavedPacksSnapshot,
		getServerSnapshot,
	);

	const profile = useMemo(
		() => parseBusinessProfile(profileSnapshot),
		[profileSnapshot],
	);

	const savedPacks = useMemo(
		() => parseSavedPacks(savedPacksSnapshot),
		[savedPacksSnapshot],
	);

	const hasBusinessProfile = Boolean(
		profile.businessName ||
		profile.industry ||
		profile.serviceArea ||
		profile.mainServices,
	);

	const calendarItemCount = savedPacks.reduce((total, savedPack) => {
		return total + savedPack.pack.weeklyPlan.length;
	}, 0);

	const latestPacks = savedPacks.slice(0, 3);

	return (
		<div className="mx-auto max-w-7xl space-y-8">
			<div className="grid gap-5 md:grid-cols-3">
				<StatCard
					title="Business Profile"
					value={hasBusinessProfile ? 'Loaded' : 'Missing'}
					description={
						hasBusinessProfile
							? profile.businessName || 'Profile ready'
							: 'Create your profile first'
					}
					icon={<Building2 className="size-5" />}
				/>

				<StatCard
					title="Saved Packs"
					value={String(savedPacks.length)}
					description="Reusable content packs"
					icon={<FileText className="size-5" />}
				/>

				<StatCard
					title="Calendar Items"
					value={String(calendarItemCount)}
					description="Planned weekly post ideas"
					icon={<CalendarDays className="size-5" />}
				/>
			</div>

			<div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
				<Card className="border-white/10 bg-white/[0.04] shadow-sm backdrop-blur">
					<CardHeader>
						<CardTitle>Next best action</CardTitle>
						<p className="text-sm leading-6 text-muted-foreground">
							LocalProof works best when you keep turning real jobs into saved
							content packs.
						</p>
					</CardHeader>

					<CardContent className="space-y-4">
						{hasBusinessProfile ? (
							<ActionCard
								title="Generate your next content pack"
								description="Use a recent job, review, FAQ, or project note and turn it into copy-ready local content."
								href="/generate"
								buttonText="Generate Content"
								icon={<Sparkles className="size-5" />}
							/>
						) : (
							<ActionCard
								title="Create your business profile"
								description="Teach LocalProof your business name, services, service area, tone, and preferred CTA."
								href="/onboarding"
								buttonText="Create Profile"
								icon={<Building2 className="size-5" />}
							/>
						)}

						<div className="grid gap-4 sm:grid-cols-2">
							<QuickLink
								title="Saved Posts"
								description="Review and copy saved content."
								href="/posts"
							/>

							<QuickLink
								title="Calendar"
								description="See your weekly posting board."
								href="/calendar"
							/>

							<QuickLink
								title="Business Profile"
								description="Update your business memory."
								href="/onboarding"
							/>

							<QuickLink
								title="Examples"
								description="View sample content packs."
								href="/examples"
							/>
						</div>
					</CardContent>
				</Card>

				<Card className="border-white/10 bg-white/[0.04] shadow-sm backdrop-blur">
					<CardHeader>
						<div className="flex items-start justify-between gap-4">
							<div>
								<CardTitle>Recent content packs</CardTitle>
								<p className="mt-2 text-sm leading-6 text-muted-foreground">
									Your latest saved work appears here.
								</p>
							</div>

							<Button variant="outline" size="sm" asChild>
								<Link href="/posts">View All</Link>
							</Button>
						</div>
					</CardHeader>

					<CardContent>
						{latestPacks.length === 0 ? (
							<div className="rounded-2xl border border-dashed p-8 text-center">
								<div className="mx-auto mb-5 flex size-12 items-center justify-center rounded-2xl bg-muted">
									<FileText className="size-5" />
								</div>

								<h3 className="text-xl font-bold">No saved packs yet.</h3>

								<p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted-foreground">
									Generate a content pack and save it. It will show up here and
									in your posts library.
								</p>

								<Button className="mt-6" asChild>
									<Link href="/generate">
										<Plus className="mr-2 size-4" />
										Generate First Pack
									</Link>
								</Button>
							</div>
						) : (
							<div className="space-y-4">
								{latestPacks.map(pack => (
									<Link
										key={pack.id}
										href="/posts"
										className="block rounded-2xl border p-4 transition hover:bg-muted/40"
									>
										<div className="mb-3 flex flex-wrap gap-2">
											<Badge variant="secondary">{pack.industry}</Badge>
											<Badge variant="outline">{pack.jobLocation}</Badge>
										</div>

										<p className="font-semibold">{pack.title}</p>

										<p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
											{pack.pack.summary}
										</p>

										<div className="mt-4 flex items-center gap-2 text-sm font-medium">
											Open saved pack
											<ArrowRight className="size-4" />
										</div>
									</Link>
								))}
							</div>
						)}
					</CardContent>
				</Card>
			</div>

			<Card className="border-white/10 bg-white/[0.04] shadow-sm backdrop-blur">
				<CardHeader>
					<CardTitle>LocalProof workflow</CardTitle>
					<p className="text-sm leading-6 text-muted-foreground">
						This is the operating system we are building.
					</p>
				</CardHeader>

				<CardContent>
					<div className="grid gap-4 md:grid-cols-4">
						<WorkflowStep
							number="01"
							title="Profile"
							description="Save business context once."
							complete={hasBusinessProfile}
						/>

						<WorkflowStep
							number="02"
							title="Generate"
							description="Turn real work into a content pack."
							complete={savedPacks.length > 0}
						/>

						<WorkflowStep
							number="03"
							title="Save"
							description="Build a reusable proof library."
							complete={savedPacks.length > 0}
						/>

						<WorkflowStep
							number="04"
							title="Plan"
							description="Use saved packs as your weekly calendar."
							complete={calendarItemCount > 0}
						/>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}

function StatCard({
	title,
	value,
	description,
	icon,
}: {
	title: string;
	value: string;
	description: string;
	icon: ReactNode;
}) {
	return (
		<Card className="border-white/10 bg-white/[0.04] shadow-sm backdrop-blur">
			<CardHeader className="flex flex-row items-center justify-between space-y-0">
				<CardTitle className="text-sm font-medium">{title}</CardTitle>
				<div className="text-muted-foreground">{icon}</div>
			</CardHeader>

			<CardContent>
				<div className="text-3xl font-bold">{value}</div>
				<p className="mt-2 text-sm text-muted-foreground">{description}</p>
			</CardContent>
		</Card>
	);
}

function ActionCard({
	title,
	description,
	href,
	buttonText,
	icon,
}: {
	title: string;
	description: string;
	href: string;
	buttonText: string;
	icon: ReactNode;
}) {
	return (
		<div className="rounded-2xl border bg-muted/30 p-5">
			<div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-background">
				{icon}
			</div>

			<h3 className="text-xl font-bold">{title}</h3>

			<p className="mt-2 text-sm leading-7 text-muted-foreground">
				{description}
			</p>

			<Button className="mt-5" asChild>
				<Link href={href}>
					{buttonText}
					<ArrowRight className="ml-2 size-4" />
				</Link>
			</Button>
		</div>
	);
}

function QuickLink({
	title,
	description,
	href,
}: {
	title: string;
	description: string;
	href: string;
}) {
	return (
		<Link
			href={href}
			className="rounded-2xl border p-4 transition hover:bg-muted/40"
		>
			<p className="font-semibold">{title}</p>
			<p className="mt-1 text-sm leading-6 text-muted-foreground">
				{description}
			</p>
		</Link>
	);
}

function WorkflowStep({
	number,
	title,
	description,
	complete,
}: {
	number: string;
	title: string;
	description: string;
	complete: boolean;
}) {
	return (
		<div className="rounded-2xl border p-5">
			<div className="mb-5 flex items-center justify-between">
				<span className="text-4xl font-bold text-muted">{number}</span>

				{complete ? (
					<CheckCircle2 className="size-5" />
				) : (
					<div className="size-5 rounded-full border" />
				)}
			</div>

			<h3 className="font-bold">{title}</h3>

			<p className="mt-2 text-sm leading-6 text-muted-foreground">
				{description}
			</p>
		</div>
	);
}
