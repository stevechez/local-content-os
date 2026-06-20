'use client';

import Link from 'next/link';
import { useMemo, useSyncExternalStore, type ReactNode } from 'react';
import {
	ArrowRight,
	CheckCircle2,
	Circle,
	FileText,
	FolderOpen,
	Layers3,
	RotateCcw,
	Sparkles,
} from 'lucide-react';

import {
	CONTEXT_VAULT_STORAGE_KEY,
	contextTypeLabels,
} from '@/lib/context-vault-storage';
import type {
	BusinessProfile,
	ContentPackStatus,
	ContextItem,
	SavedContentPack,
} from '@/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const BUSINESS_PROFILE_STORAGE_KEY = 'localproof-business-profile';
const SAVED_CONTENT_PACKS_STORAGE_KEY = 'localproof-saved-content-packs';

const statusLabels: Record<ContentPackStatus, string> = {
	draft: 'Draft',
	ready: 'Ready',
	scheduled: 'Scheduled',
	published: 'Published',
	archived: 'Archived',
};

const statusOptions: ContentPackStatus[] = [
	'draft',
	'ready',
	'scheduled',
	'published',
	'archived',
];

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

function getPackStatus(pack: SavedContentPack): ContentPackStatus {
	return pack.status ?? 'draft';
}

function subscribeToLocalProofStorage(callback: () => void) {
	if (typeof window === 'undefined') {
		return () => {};
	}

	window.addEventListener('storage', callback);
	window.addEventListener('localproof-business-profile-updated', callback);
	window.addEventListener('localproof-context-vault-updated', callback);
	window.addEventListener('localproof-saved-content-packs-updated', callback);

	return () => {
		window.removeEventListener('storage', callback);
		window.removeEventListener('localproof-business-profile-updated', callback);
		window.removeEventListener('localproof-context-vault-updated', callback);
		window.removeEventListener(
			'localproof-saved-content-packs-updated',
			callback,
		);
	};
}

function getStorageSnapshot() {
	if (typeof window === 'undefined') {
		return JSON.stringify({
			profile: null,
			context: null,
			packs: null,
		});
	}

	return JSON.stringify({
		profile: window.localStorage.getItem(BUSINESS_PROFILE_STORAGE_KEY),
		context: window.localStorage.getItem(CONTEXT_VAULT_STORAGE_KEY),
		packs: window.localStorage.getItem(SAVED_CONTENT_PACKS_STORAGE_KEY),
	});
}

function getStorageServerSnapshot() {
	return JSON.stringify({
		profile: null,
		context: null,
		packs: null,
	});
}

function parseSnapshot(snapshot: string) {
	try {
		return JSON.parse(snapshot) as {
			profile: string | null;
			context: string | null;
			packs: string | null;
		};
	} catch {
		return {
			profile: null,
			context: null,
			packs: null,
		};
	}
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

function parseContextItems(snapshot: string | null): ContextItem[] {
	if (!snapshot) {
		return [];
	}

	try {
		const parsedItems = JSON.parse(snapshot);

		if (!Array.isArray(parsedItems)) {
			return [];
		}

		return parsedItems as ContextItem[];
	} catch {
		return [];
	}
}

function parseSavedPacks(snapshot: string | null): SavedContentPack[] {
	if (!snapshot) {
		return [];
	}

	try {
		const parsedPacks = JSON.parse(snapshot);

		if (!Array.isArray(parsedPacks)) {
			return [];
		}

		return (parsedPacks as SavedContentPack[]).map(pack => ({
			...pack,
			status: pack.status ?? 'draft',
		}));
	} catch {
		return [];
	}
}

function hasBusinessProfile(profile: BusinessProfile) {
	return Boolean(
		profile.businessName ||
			profile.industry ||
			profile.serviceArea ||
			profile.mainServices,
	);
}

function getPackTitle(pack: SavedContentPack) {
	return (
		pack.title ||
		pack.input?.jobTitle ||
		pack.pack?.headlines?.[0] ||
		'Untitled Pack'
	);
}

function getPackLocation(pack: SavedContentPack) {
	return (
		pack.jobLocation ||
		pack.input?.jobLocation ||
		pack.serviceArea ||
		'Local area'
	);
}

function getPackIndustry(pack: SavedContentPack) {
	return pack.industry || pack.profile?.industry || 'Local service';
}

function getPackSummary(pack: SavedContentPack) {
	return pack.pack?.summary || 'No summary saved for this pack yet.';
}

function hasCarouselAsset(pack: SavedContentPack) {
	return Boolean(
		pack.pack?.assets?.some(asset =>
			asset.title.toLowerCase().includes('carousel'),
		),
	);
}

export function DashboardOverview() {
	const storageSnapshot = useSyncExternalStore(
		subscribeToLocalProofStorage,
		getStorageSnapshot,
		getStorageServerSnapshot,
	);

	const { profile, contextItems, savedPacks } = useMemo(() => {
		const parsedSnapshot = parseSnapshot(storageSnapshot);

		return {
			profile: parseBusinessProfile(parsedSnapshot.profile),
			contextItems: parseContextItems(parsedSnapshot.context),
			savedPacks: parseSavedPacks(parsedSnapshot.packs),
		};
	}, [storageSnapshot]);

	const activeContextItems = contextItems.filter(item => item.enabled);
	const disabledContextItems = contextItems.filter(item => !item.enabled);
	const recentPacks = savedPacks.slice(0, 3);
	const remixedPacks = savedPacks.filter(hasCarouselAsset);

	const statusCounts = useMemo(() => {
		return savedPacks.reduce(
			(counts, pack) => {
				const status = getPackStatus(pack);

				return {
					...counts,
					[status]: counts[status] + 1,
				};
			},
			{
				draft: 0,
				ready: 0,
				scheduled: 0,
				published: 0,
				archived: 0,
			} satisfies Record<ContentPackStatus, number>,
		);
	}, [savedPacks]);

	const profileReady = hasBusinessProfile(profile);
	const contextReady = activeContextItems.length > 0;
	const packReady = savedPacks.length > 0;
	const remixReady = remixedPacks.length > 0;
	const readyToPublishCount = statusCounts.ready + statusCounts.scheduled;

	return (
		<div className="mx-auto max-w-7xl space-y-8">
			<div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
				<DashboardStatCard
					title="Business Profile"
					value={profileReady ? 'Ready' : 'Missing'}
					description={
						profileReady
							? profile.businessName || 'Profile loaded'
							: 'Create your business memory first.'
					}
					href="/onboarding"
					icon={<Sparkles className="size-5" />}
					status={profileReady ? 'complete' : 'missing'}
				/>

				<DashboardStatCard
					title="Active Context"
					value={String(activeContextItems.length)}
					description={`${disabledContextItems.length} disabled item${
						disabledContextItems.length === 1 ? '' : 's'
					}`}
					href="/context"
					icon={<Layers3 className="size-5" />}
					status={contextReady ? 'complete' : 'missing'}
				/>

				<DashboardStatCard
					title="Saved Packs"
					value={String(savedPacks.length)}
					description={
						savedPacks.length > 0
							? 'Content library is building.'
							: 'Generate and save your first pack.'
					}
					href="/posts"
					icon={<FolderOpen className="size-5" />}
					status={packReady ? 'complete' : 'missing'}
				/>

				<DashboardStatCard
					title="Ready to Publish"
					value={String(readyToPublishCount)}
					description={
						readyToPublishCount > 0
							? 'Packs are moving through the workflow.'
							: 'Move a saved pack to Ready or Scheduled.'
					}
					href="/posts"
					icon={<RotateCcw className="size-5" />}
					status={readyToPublishCount > 0 ? 'complete' : 'missing'}
				/>
			</div>

			<div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
				<WorkflowProgress
					profileReady={profileReady}
					contextReady={contextReady}
					packReady={packReady}
					remixReady={remixReady}
				/>

				<StatusWorkflowSummary statusCounts={statusCounts} />
			</div>

			<RecentSavedPacks savedPacks={recentPacks} />

			<div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
				<ContextVaultPreview activeContextItems={activeContextItems} />

				<NextBestAction
					profileReady={profileReady}
					contextReady={contextReady}
					packReady={packReady}
					remixReady={remixReady}
				/>
			</div>
		</div>
	);
}

function DashboardStatCard({
	title,
	value,
	description,
	href,
	icon,
	status,
}: {
	title: string;
	value: string;
	description: string;
	href: string;
	icon: ReactNode;
	status: 'complete' | 'missing';
}) {
	return (
		<Card className="overflow-hidden border-white/10 bg-white/[0.04] shadow-sm backdrop-blur">
			<CardHeader className="border-b border-white/10 bg-white/[0.03] p-5">
				<div className="flex items-start justify-between gap-4">
					<div className="flex size-11 items-center justify-center rounded-2xl bg-white/[0.04]">
						{icon}
					</div>

					<Badge variant={status === 'complete' ? 'default' : 'secondary'}>
						{status === 'complete' ? 'Live' : 'Next'}
					</Badge>
				</div>
			</CardHeader>

			<CardContent className="p-5">
				<p className="text-sm text-muted-foreground">{title}</p>
				<p className="mt-2 text-3xl font-bold">{value}</p>
				<p className="mt-2 min-h-10 text-sm leading-6 text-muted-foreground">
					{description}
				</p>

				<Button variant="outline" className="mt-5 w-full" asChild>
					<Link href={href}>
						Open
						<ArrowRight className="ml-2 size-4" />
					</Link>
				</Button>
			</CardContent>
		</Card>
	);
}

function WorkflowProgress({
	profileReady,
	contextReady,
	packReady,
	remixReady,
}: {
	profileReady: boolean;
	contextReady: boolean;
	packReady: boolean;
	remixReady: boolean;
}) {
	const steps = [
		{
			title: 'Create business profile',
			description: 'Tell LocalProof who the business serves and how it talks.',
			complete: profileReady,
			href: '/onboarding',
		},
		{
			title: 'Add Context Vault items',
			description: 'Save offers, rules, FAQs, reviews, and platform guidance.',
			complete: contextReady,
			href: '/context',
		},
		{
			title: 'Generate and save a pack',
			description: 'Turn one real job into platform-ready content.',
			complete: packReady,
			href: '/generate',
		},
		{
			title: 'Remix the content',
			description:
				'Make it more local, shorter, more professional, or a carousel.',
			complete: remixReady,
			href: '/generate',
		},
	];

	const completedCount = steps.filter(step => step.complete).length;

	return (
		<Card className="overflow-hidden border-white/10 bg-white/[0.04] shadow-sm backdrop-blur">
			<CardHeader className="border-b border-white/10 bg-white/[0.03] p-5">
				<div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
					<div>
						<CardTitle>Workflow Progress</CardTitle>
						<p className="mt-2 text-sm leading-6 text-muted-foreground">
							LocalProof works best when this loop is complete.
						</p>
					</div>

					<Badge variant="secondary">
						{completedCount}/{steps.length} complete
					</Badge>
				</div>
			</CardHeader>

			<CardContent className="space-y-4 p-5">
				{steps.map(step => (
					<Link
						key={step.title}
						href={step.href}
						className="block rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:bg-white/[0.05]"
					>
						<div className="flex gap-3">
							<div className="mt-0.5">
								{step.complete ? (
									<CheckCircle2 className="size-5" />
								) : (
									<Circle className="size-5 text-muted-foreground" />
								)}
							</div>

							<div>
								<p className="font-semibold">{step.title}</p>
								<p className="mt-1 text-sm leading-6 text-muted-foreground">
									{step.description}
								</p>
							</div>
						</div>
					</Link>
				))}
			</CardContent>
		</Card>
	);
}

function StatusWorkflowSummary({
	statusCounts,
}: {
	statusCounts: Record<ContentPackStatus, number>;
}) {
	const total = statusOptions.reduce(
		(count, status) => count + statusCounts[status],
		0,
	);

	return (
		<Card className="overflow-hidden border-white/10 bg-white/[0.04] shadow-sm backdrop-blur">
			<CardHeader className="border-b border-white/10 bg-white/[0.03] p-5">
				<div className="flex items-start justify-between gap-4">
					<div>
						<CardTitle>Draft Manager</CardTitle>
						<p className="mt-2 text-sm leading-6 text-muted-foreground">
							Track saved packs from draft to published.
						</p>
					</div>

					<Badge variant="secondary">{total} total</Badge>
				</div>
			</CardHeader>

			<CardContent className="space-y-3 p-5">
				{statusOptions.map(status => (
					<Link
						key={status}
						href="/posts"
						className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:bg-white/[0.05]"
					>
						<div>
							<p className="font-semibold">{statusLabels[status]}</p>
							<p className="mt-1 text-xs text-muted-foreground">
								{status === 'draft'
									? 'Still being worked on'
									: status === 'ready'
										? 'Ready to post'
										: status === 'scheduled'
											? 'Planned for publishing'
											: status === 'published'
												? 'Already published'
												: 'No longer active'}
							</p>
						</div>

						<Badge variant={statusCounts[status] > 0 ? 'default' : 'secondary'}>
							{statusCounts[status]}
						</Badge>
					</Link>
				))}
			</CardContent>
		</Card>
	);
}

function RecentSavedPacks({ savedPacks }: { savedPacks: SavedContentPack[] }) {
	return (
		<Card className="overflow-hidden border-white/10 bg-white/[0.04] shadow-sm backdrop-blur">
			<CardHeader className="border-b border-white/10 bg-white/[0.03] p-5">
				<div className="flex items-start justify-between gap-4">
					<div>
						<CardTitle>Recent Saved Packs</CardTitle>
						<p className="mt-2 text-sm leading-6 text-muted-foreground">
							Your latest reusable local content.
						</p>
					</div>

					<Button variant="outline" size="sm" asChild>
						<Link href="/posts">View All</Link>
					</Button>
				</div>
			</CardHeader>

			<CardContent className="space-y-4 p-5">
				{savedPacks.length === 0 ? (
					<div className="rounded-2xl border border-dashed border-white/10 p-8 text-center">
						<FileText className="mx-auto mb-4 size-8 text-muted-foreground" />
						<p className="text-sm leading-7 text-muted-foreground">
							No saved packs yet. Generate one content pack and save it to start
							your library.
						</p>

						<Button className="mt-5" asChild>
							<Link href="/generate">Generate First Pack</Link>
						</Button>
					</div>
				) : (
					savedPacks.map(pack => (
						<Link
							key={pack.id}
							href="/posts"
							className="block rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:bg-white/[0.05]"
						>
							<div className="mb-3 flex flex-wrap gap-2">
								<Badge variant="default">
									{statusLabels[getPackStatus(pack)]}
								</Badge>
								<Badge variant="secondary">{getPackIndustry(pack)}</Badge>
								<Badge variant="outline">{getPackLocation(pack)}</Badge>
								{hasCarouselAsset(pack) ? (
									<Badge variant="secondary">Remixed</Badge>
								) : null}
							</div>

							<p className="font-semibold">{getPackTitle(pack)}</p>
							<p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
								{getPackSummary(pack)}
							</p>
						</Link>
					))
				)}
			</CardContent>
		</Card>
	);
}

function ContextVaultPreview({
	activeContextItems,
}: {
	activeContextItems: ContextItem[];
}) {
	const visibleItems = activeContextItems.slice(0, 4);
	const hiddenCount = Math.max(
		activeContextItems.length - visibleItems.length,
		0,
	);

	return (
		<Card className="overflow-hidden border-white/10 bg-white/[0.04] shadow-sm backdrop-blur">
			<CardHeader className="border-b border-white/10 bg-white/[0.03] p-5">
				<div className="flex items-start justify-between gap-4">
					<div>
						<CardTitle>Active Context Vault</CardTitle>
						<p className="mt-2 text-sm leading-6 text-muted-foreground">
							These items are currently shaping generated content.
						</p>
					</div>

					<Button variant="outline" size="sm" asChild>
						<Link href="/context">Manage</Link>
					</Button>
				</div>
			</CardHeader>

			<CardContent className="space-y-4 p-5">
				{activeContextItems.length === 0 ? (
					<div className="rounded-2xl border border-dashed border-white/10 p-8 text-center">
						<Layers3 className="mx-auto mb-4 size-8 text-muted-foreground" />
						<p className="text-sm leading-7 text-muted-foreground">
							No active context yet. Add an offer, platform rule, review, FAQ,
							or brand note.
						</p>

						<Button className="mt-5" variant="outline" asChild>
							<Link href="/context">Add Context</Link>
						</Button>
					</div>
				) : (
					<>
						{visibleItems.map(item => (
							<div
								key={item.id}
								className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
							>
								<div className="mb-2 flex flex-wrap gap-2">
									<Badge variant="secondary">
										{contextTypeLabels[item.type]}
									</Badge>
									<Badge variant="outline">Active</Badge>
								</div>

								<p className="font-semibold">{item.title}</p>
								<p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
									{item.body}
								</p>
							</div>
						))}

						{hiddenCount > 0 ? (
							<p className="text-sm text-muted-foreground">
								+ {hiddenCount} more active context item
								{hiddenCount === 1 ? '' : 's'}
							</p>
						) : null}
					</>
				)}
			</CardContent>
		</Card>
	);
}

function NextBestAction({
	profileReady,
	contextReady,
	packReady,
	remixReady,
}: {
	profileReady: boolean;
	contextReady: boolean;
	packReady: boolean;
	remixReady: boolean;
}) {
	let title = 'Generate your first content pack';
	let description =
		'You are ready to turn one real job into local content proof.';
	let href = '/generate';
	let buttonText = 'Generate Pack';

	if (!profileReady) {
		title = 'Create your business profile';
		description =
			'Start by giving LocalProof the business name, services, area, tone, and CTA.';
		href = '/onboarding';
		buttonText = 'Create Profile';
	} else if (!contextReady) {
		title = 'Add active context';
		description =
			'Add at least one offer, platform rule, customer note, review, or FAQ to guide the generator.';
		href = '/context';
		buttonText = 'Add Context';
	} else if (!packReady) {
		title = 'Generate and save one pack';
		description =
			'Use one real job and save the result to begin building your local content library.';
		href = '/generate';
		buttonText = 'Generate Pack';
	} else if (!remixReady) {
		title = 'Try the remix controls';
		description =
			'Open the generator, load a saved job idea, and turn it into a carousel or stronger local version.';
		href = '/generate';
		buttonText = 'Remix Content';
	}

	return (
		<Card className="overflow-hidden border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.025] shadow-sm backdrop-blur">
			<CardHeader className="border-b border-white/10 bg-white/[0.03] p-5">
				<CardTitle>Next Best Action</CardTitle>
			</CardHeader>

			<CardContent className="p-5">
				<div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500 via-rose-500 to-amber-400 text-white shadow-[0_0_35px_rgba(236,72,153,0.25)]">
					<Sparkles className="size-5" />
				</div>

				<h3 className="text-2xl font-bold tracking-tight">{title}</h3>

				<p className="mt-3 text-sm leading-7 text-muted-foreground">
					{description}
				</p>

				<Button className="mt-6 w-full" asChild>
					<Link href={href}>
						{buttonText}
						<ArrowRight className="ml-2 size-4" />
					</Link>
				</Button>
			</CardContent>
		</Card>
	);
}
