'use client';

import Link from 'next/link';
import { useMemo, useState, useSyncExternalStore } from 'react';
import {
	ArrowRight,
	CheckCircle2,
	Clipboard,
	ClipboardCheck,
	Save,
	Sparkles,
	Wand2,
} from 'lucide-react';
import { improveContentPackScore } from '@/lib/improve-content-pack-score';
import {
	getActiveContentSkills,
	scoreContentPackWithSkills,
} from '@/lib/skill-aware-score';
import {
	contentRemixActions,
	remixContentPack,
	type ContentRemixAction,
} from '@/lib/remix-content-pack';
import { toast } from 'sonner';

import { generateContentPack } from '@/lib/generate-content-pack';
import { saveContentPack } from '@/lib/saved-content-packs';
import {
	CONTEXT_VAULT_STORAGE_KEY,
	contextTypeLabels,
} from '@/lib/context-vault-storage';
import type {
	BusinessProfile,
	ContentAsset,
	ContentPackScore,
	ContextItem,
	JobContentInput,
	JobContentPack,
	SavedContentPack,
} from '@/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const SAVED_CONTENT_PACKS_STORAGE_KEY = 'localproof-saved-content-packs';

function subscribeToSavedPackLoader(callback: () => void) {
	if (typeof window === 'undefined') {
		return () => {};
	}

	window.addEventListener('storage', callback);
	window.addEventListener('localproof-saved-content-packs-updated', callback);
	window.addEventListener('popstate', callback);

	return () => {
		window.removeEventListener('storage', callback);
		window.removeEventListener(
			'localproof-saved-content-packs-updated',
			callback,
		);
		window.removeEventListener('popstate', callback);
	};
}

function getSavedPackLoadSnapshot() {
	if (typeof window === 'undefined') {
		return null;
	}

	const params = new URLSearchParams(window.location.search);

	return JSON.stringify({
		packId: params.get('packId'),
		packs: window.localStorage.getItem(SAVED_CONTENT_PACKS_STORAGE_KEY),
	});
}

function getSavedPackLoadServerSnapshot() {
	return null;
}

function parseSavedPackToLoad(
	snapshot: string | null,
): SavedContentPack | null {
	if (!snapshot) {
		return null;
	}

	try {
		const parsedSnapshot = JSON.parse(snapshot) as {
			packId: string | null;
			packs: string | null;
		};

		if (!parsedSnapshot.packId || !parsedSnapshot.packs) {
			return null;
		}

		const parsedPacks = JSON.parse(parsedSnapshot.packs);

		if (!Array.isArray(parsedPacks)) {
			return null;
		}

		return (
			(parsedPacks as SavedContentPack[]).find(
				pack => pack.id === parsedSnapshot.packId,
			) ?? null
		);
	} catch {
		return null;
	}
}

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

const initialInput: JobContentInput = {
	jobTitle: '',
	jobLocation: '',
	customerProblem: '',
	workCompleted: '',
	finalResult: '',
	extraDetails: '',
};

const sampleInput: JobContentInput = {
	jobTitle: 'Broken garage door spring replacement',
	jobLocation: 'Aptos, CA',
	customerProblem:
		'their garage door was stuck halfway open before work and the homeowner was worried about security',
	workCompleted:
		'replaced the broken spring, balanced the door, tested the opener, checked the safety sensors, and cleaned up the work area',
	finalResult:
		'the door was moving smoothly again the same day and the homeowner could use the garage safely',
	extraDetails:
		'This was a same-day repair for a local homeowner who needed the issue handled quickly.',
};

const BUSINESS_PROFILE_STORAGE_KEY = 'localproof-business-profile';

function subscribeToBusinessProfile(callback: () => void) {
	if (typeof window === 'undefined') {
		return () => {};
	}

	window.addEventListener('storage', callback);
	window.addEventListener('localproof-business-profile-updated', callback);

	return () => {
		window.removeEventListener('storage', callback);
		window.removeEventListener('localproof-business-profile-updated', callback);
	};
}

function getBusinessProfileSnapshot() {
	if (typeof window === 'undefined') {
		return null;
	}

	return window.localStorage.getItem(BUSINESS_PROFILE_STORAGE_KEY);
}

function getBusinessProfileServerSnapshot() {
	return null;
}

function parseBusinessProfile(savedProfile: string | null): BusinessProfile {
	if (!savedProfile) {
		return emptyProfile;
	}

	try {
		const parsedProfile = JSON.parse(savedProfile) as Partial<BusinessProfile>;

		return {
			...emptyProfile,
			...parsedProfile,
		};
	} catch {
		return emptyProfile;
	}
}

function subscribeToContextVault(callback: () => void) {
	if (typeof window === 'undefined') {
		return () => {};
	}

	window.addEventListener('storage', callback);
	window.addEventListener('localproof-context-vault-updated', callback);

	return () => {
		window.removeEventListener('storage', callback);
		window.removeEventListener('localproof-context-vault-updated', callback);
	};
}

function getContextVaultSnapshot() {
	if (typeof window === 'undefined') {
		return null;
	}

	return window.localStorage.getItem(CONTEXT_VAULT_STORAGE_KEY);
}

function getContextVaultServerSnapshot() {
	return null;
}

function parseEnabledContextItems(snapshot: string | null): ContextItem[] {
	if (!snapshot) {
		return [];
	}

	try {
		const parsedItems = JSON.parse(snapshot);

		if (!Array.isArray(parsedItems)) {
			return [];
		}

		return (parsedItems as ContextItem[]).filter(item => item.enabled);
	} catch {
		return [];
	}
}

export function JobContentGenerator() {
	const savedProfileSnapshot = useSyncExternalStore(
		subscribeToBusinessProfile,
		getBusinessProfileSnapshot,
		getBusinessProfileServerSnapshot,
	);

	const contextVaultSnapshot = useSyncExternalStore(
		subscribeToContextVault,
		getContextVaultSnapshot,
		getContextVaultServerSnapshot,
	);

	const savedPackLoadSnapshot = useSyncExternalStore(
		subscribeToSavedPackLoader,
		getSavedPackLoadSnapshot,
		getSavedPackLoadServerSnapshot,
	);

	const profile = useMemo(
		() => parseBusinessProfile(savedProfileSnapshot),
		[savedProfileSnapshot],
	);

	const enabledContextItems = useMemo(() => {
		return parseEnabledContextItems(contextVaultSnapshot);
	}, [contextVaultSnapshot]);

	const savedPackToLoad = useMemo(() => {
		return parseSavedPackToLoad(savedPackLoadSnapshot);
	}, [savedPackLoadSnapshot]);

	const [jobInput, setJobInput] = useState<JobContentInput>(initialInput);
	const [contentPack, setContentPack] = useState<JobContentPack | null>(null);
	const [generatedContextItems, setGeneratedContextItems] = useState<
		ContextItem[]
	>([]);
	const [remixHistory, setRemixHistory] = useState<ContentRemixAction[]>([]);
	const [copiedKey, setCopiedKey] = useState<string | null>(null);
	const [savedPackId, setSavedPackId] = useState<string | null>(null);
	const [loadedSourcePackId, setLoadedSourcePackId] = useState<string | null>(
		null,
	);
	const [error, setError] = useState<string | null>(null);

	const hasBusinessProfile = useMemo(() => {
		return Boolean(
			profile.businessName ||
			profile.industry ||
			profile.serviceArea ||
			profile.mainServices,
		);
	}, [profile]);

	function updateField(field: keyof JobContentInput, value: string) {
		setJobInput((current: JobContentInput) => ({
			...current,
			[field]: value,
		}));
	}

	function handleLoadSavedPack(packToLoad: SavedContentPack) {
		setError(null);
		setJobInput(packToLoad.input);
		setContentPack(
			packToLoad.pack.score
				? packToLoad.pack
				: attachScore(packToLoad.pack, packToLoad.input),
		);
		setGeneratedContextItems(enabledContextItems);
		setSavedPackId(null);
		setRemixHistory([]);
		setLoadedSourcePackId(packToLoad.id);

		toast.success('Saved pack loaded', {
			description:
				'You can remix it, edit the job details, or save a new version.',
		});
	}

	function attachScore(pack: JobContentPack, input: JobContentInput) {
		return {
			...pack,
			score: scoreContentPackWithSkills({
				profile,
				input,
				pack,
				contextItems: enabledContextItems,
			}),
		};
	}

	function handleGenerate() {
		try {
			setError(null);

			const generatedPack = generateContentPack(
				profile,
				jobInput,
				enabledContextItems,
			);

			const scoredPack = attachScore(generatedPack, jobInput);

			setContentPack(scoredPack);
			setGeneratedContextItems(enabledContextItems);
			setSavedPackId(null);
			setRemixHistory([]);
		} catch (caughtError) {
			console.error('Failed to generate content pack:', caughtError);
			setError('Something went wrong while generating the content pack.');
		}
	}

	function loadSample() {
		try {
			setError(null);

			const generatedPack = generateContentPack(
				profile,
				sampleInput,
				enabledContextItems,
			);

			const pack = attachScore(generatedPack, sampleInput);

			setGeneratedContextItems(enabledContextItems);
			setJobInput(sampleInput);
			setContentPack(pack);
			setSavedPackId(null);
			setRemixHistory([]);
		} catch (caughtError) {
			console.error('Failed to load sample content pack:', caughtError);
			setError('Something went wrong while loading the sample pack.');
		}
	}

	function handleImproveScore() {
		if (!contentPack) {
			return;
		}

		const improvedPack = improveContentPackScore({
			pack: contentPack,
			profile,
			input: jobInput,
			contextItems: generatedContextItems,
		});

		setContentPack(improvedPack);
		setSavedPackId(null);
		const improveAction: ContentRemixAction = 'stronger-cta';

		setRemixHistory((current: ContentRemixAction[]) =>
			[improveAction, ...current].slice(0, 5),
		);

		toast.success('Score improved', {
			description:
				'LocalProof strengthened the proof, CTA, and local trust signals.',
		});
	}

	function handleRemix(action: ContentRemixAction) {
		if (!contentPack) {
			return;
		}

		const remixedPack = remixContentPack({
			pack: contentPack,
			profile,
			input: jobInput,
			contextItems: generatedContextItems,
			action,
		});

		setContentPack(remixedPack);
		setSavedPackId(null);
		setRemixHistory((current: ContentRemixAction[]) =>
			[action, ...current].slice(0, 5),
		);

		const actionLabel =
			contentRemixActions.find(remixAction => remixAction.id === action)
				?.label ?? 'Content remixed';

		toast.success(actionLabel, {
			description: 'Your content pack was updated.',
		});
	}

	function handleSavePack() {
		if (!contentPack) {
			return;
		}

		const savedPack = saveContentPack({
			profile,
			input: jobInput,
			pack: contentPack,
		});

		setSavedPackId(savedPack.id);
	}

	async function copyText(key: string, text: string) {
		try {
			await navigator.clipboard.writeText(text);
			setCopiedKey(key);

			window.setTimeout(() => {
				setCopiedKey(null);
			}, 1600);
		} catch {
			setCopiedKey(null);
		}
	}

	return (
		<div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">
			<div className="space-y-6 lg:sticky lg:top-24 lg:self-start">
				{savedPackToLoad && loadedSourcePackId !== savedPackToLoad.id ? (
					<SavedPackLoaderCard
						savedPack={savedPackToLoad}
						onLoad={() => handleLoadSavedPack(savedPackToLoad)}
					/>
				) : null}

				<BusinessMemoryCard
					profile={profile}
					hasBusinessProfile={hasBusinessProfile}
				/>

				<ContextMemoryCard enabledContextItems={enabledContextItems} />

				<Card className="overflow-hidden border-white/10 bg-white/[0.04] shadow-sm backdrop-blur">
					<CardHeader className="border-b border-white/10 bg-white/[0.03] p-5">
						<CardTitle>Job Details</CardTitle>
						<p className="text-sm leading-6 text-muted-foreground">
							Describe one real job. LocalProof turns it into a full content
							pack.
						</p>
					</CardHeader>

					<CardContent className="space-y-5">
						<div className="space-y-2">
							<Label htmlFor="jobTitle">Job or service completed</Label>
							<Input
								id="jobTitle"
								placeholder="Example: Broken garage door spring replacement"
								value={jobInput.jobTitle}
								onChange={event => updateField('jobTitle', event.target.value)}
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="jobLocation">Job location</Label>
							<Input
								id="jobLocation"
								placeholder="Example: Aptos, CA"
								value={jobInput.jobLocation}
								onChange={event =>
									updateField('jobLocation', event.target.value)
								}
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="customerProblem">
								What problem did the customer have?
							</Label>
							<Textarea
								id="customerProblem"
								className="min-h-24"
								placeholder="Example: Their garage door was stuck halfway open before work..."
								value={jobInput.customerProblem}
								onChange={event =>
									updateField('customerProblem', event.target.value)
								}
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="workCompleted">What work was completed?</Label>
							<Textarea
								id="workCompleted"
								className="min-h-24"
								placeholder="Example: Replaced the spring, balanced the door, tested the opener..."
								value={jobInput.workCompleted}
								onChange={event =>
									updateField('workCompleted', event.target.value)
								}
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="finalResult">What was the result?</Label>
							<Textarea
								id="finalResult"
								className="min-h-24"
								placeholder="Example: The door moved smoothly again and the homeowner could use the garage safely..."
								value={jobInput.finalResult}
								onChange={event =>
									updateField('finalResult', event.target.value)
								}
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="extraDetails">Extra details</Label>
							<Textarea
								id="extraDetails"
								className="min-h-20"
								placeholder="Example: Same-day repair, before/after photos available, customer mentioned the opener sounded quieter..."
								value={jobInput.extraDetails}
								onChange={event =>
									updateField('extraDetails', event.target.value)
								}
							/>
						</div>

						<div className="space-y-3 border-t border-white/10 pt-5">
							<div className="flex flex-col gap-3 sm:flex-row">
								<Button type="button" size="lg" onClick={handleGenerate}>
									<Sparkles className="mr-2 size-4" />
									Generate Content Pack
								</Button>

								<Button
									type="button"
									size="lg"
									variant="outline"
									onClick={loadSample}
								>
									Load Sample
								</Button>
							</div>

							{error ? (
								<p className="text-sm font-medium text-destructive">{error}</p>
							) : null}
						</div>
					</CardContent>
				</Card>
			</div>

			<div>
				{contentPack ? (
					<GeneratedContentPack
						pack={contentPack}
						copiedKey={copiedKey}
						savedPackId={savedPackId}
						enabledContextItems={generatedContextItems}
						remixHistory={remixHistory}
						onCopy={copyText}
						onSave={handleSavePack}
						onRemix={handleRemix}
						onImproveScore={handleImproveScore}
					/>
				) : (
					<EmptyOutputState onLoadSample={loadSample} />
				)}
			</div>
		</div>
	);
}

function SavedPackLoaderCard({
	savedPack,
	onLoad,
}: {
	savedPack: SavedContentPack;
	onLoad: () => void;
}) {
	return (
		<Card className="overflow-hidden border-[#5B74FF]/30 bg-[linear-gradient(180deg,rgba(95,182,255,0.08)_0%,rgba(10,16,34,0.98)_42%,rgba(10,16,34,1)_100%)] shadow-[0_0_35px_rgba(91,116,255,0.16)]">
			<CardHeader className="border-b border-white/10 bg-white/[0.03] p-5">
				<div className="flex items-start justify-between gap-4">
					<div>
						<CardTitle className="text-xl">Saved Pack Found</CardTitle>

						<p className="mt-2 text-sm leading-6 text-muted-foreground">
							Load this saved pack into the generator so you can remix it.
						</p>
					</div>

					<Badge variant="secondary">Remix</Badge>
				</div>
			</CardHeader>

			<CardContent className="space-y-4 p-5">
				<div>
					<p className="text-sm font-semibold">{savedPack.title}</p>
					<p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">
						{savedPack.pack.summary}
					</p>
				</div>

				<div className="flex flex-wrap gap-2">
					<Badge variant="outline">{savedPack.jobLocation}</Badge>
					<Badge variant="secondary">{savedPack.industry}</Badge>
				</div>

				<Button className="w-full" onClick={onLoad}>
					<Wand2 className="mr-2 size-4" />
					Load Pack for Remix
				</Button>
			</CardContent>
		</Card>
	);
}

function BusinessMemoryCard({
	profile,
	hasBusinessProfile,
}: {
	profile: BusinessProfile;
	hasBusinessProfile: boolean;
}) {
	return (
		<Card className="overflow-hidden border-white/10 bg-white/[0.04] shadow-sm backdrop-blur">
			<CardHeader className="border-b border-white/10 bg-white/[0.03] p-5">
				<div className="flex items-start justify-between gap-4">
					<div>
						<CardTitle className="text-xl">Business Memory</CardTitle>

						<p className="mt-2 text-sm leading-6 text-muted-foreground">
							LocalProof uses your onboarding profile to make content more
							specific.
						</p>
					</div>

					<Badge
						variant={hasBusinessProfile ? 'default' : 'secondary'}
						className="mt-0.5 shrink-0"
					>
						{hasBusinessProfile ? 'Loaded' : 'Missing'}
					</Badge>
				</div>
			</CardHeader>

			<CardContent className="space-y-4 p-5">
				{hasBusinessProfile ? (
					<>
						<MemoryItem label="Business" value={profile.businessName} />
						<MemoryItem label="Industry" value={profile.industry} />
						<MemoryItem label="Service area" value={profile.serviceArea} />
						<MemoryItem label="Tone" value={profile.brandTone} />
						<MemoryItem label="CTA" value={profile.preferredCta} />

						<Button variant="outline" className="w-full" asChild>
							<Link href="/onboarding">Edit Business Profile</Link>
						</Button>
					</>
				) : (
					<div className="space-y-4">
						<p className="text-sm leading-7 text-muted-foreground">
							No business profile found yet. You can still test the generator,
							but the output gets stronger after onboarding.
						</p>

						<Button className="w-full" asChild>
							<Link href="/onboarding">
								Create Business Profile
								<ArrowRight className="ml-2 size-4" />
							</Link>
						</Button>
					</div>
				)}
			</CardContent>
		</Card>
	);
}

function MemoryItem({ label, value }: { label: string; value: string }) {
	return (
		<div>
			<p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
				{label}
			</p>
			<p className="text-sm leading-6">{value || 'Not set'}</p>
		</div>
	);
}

function EmptyOutputState({ onLoadSample }: { onLoadSample: () => void }) {
	return (
		<Card className="min-h-[620px] border-dashed border-white/10 bg-white/[0.03] shadow-sm backdrop-blur">
			<CardContent className="flex min-h-[620px] flex-col items-center justify-center p-8 text-center">
				<div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-muted">
					<Sparkles className="size-6" />
				</div>

				<h2 className="text-3xl font-bold tracking-tight">
					Your content pack will appear here.
				</h2>

				<p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
					Add one real job, then generate a complete content pack for Google,
					Facebook, Instagram, LinkedIn, short video, FAQ, email, headlines,
					hashtags, and a weekly plan.
				</p>

				<Button className="mt-6" variant="outline" onClick={onLoadSample}>
					Load Sample Job
				</Button>
			</CardContent>
		</Card>
	);
}

function ContextMemoryCard({
	enabledContextItems,
}: {
	enabledContextItems: ContextItem[];
}) {
	const visibleItems = enabledContextItems.slice(0, 4);
	const hiddenCount = Math.max(
		enabledContextItems.length - visibleItems.length,
		0,
	);

	return (
		<Card className="overflow-hidden border-white/10 bg-white/[0.04] shadow-sm backdrop-blur">
			<CardHeader className="border-b border-white/10 bg-white/[0.03] p-5">
				<div className="flex items-start justify-between gap-4">
					<div>
						<CardTitle className="text-xl">Active Context</CardTitle>

						<p className="mt-2 text-sm leading-6 text-muted-foreground">
							Enabled Context Vault items are ready to guide this content pack.
						</p>
					</div>

					<Badge
						variant={enabledContextItems.length > 0 ? 'default' : 'secondary'}
						className="mt-0.5 shrink-0"
					>
						{enabledContextItems.length}
					</Badge>
				</div>
			</CardHeader>

			<CardContent className="space-y-4 p-5">
				{enabledContextItems.length === 0 ? (
					<div className="space-y-4">
						<p className="text-sm leading-7 text-muted-foreground">
							No active context yet. Add brand rules, offers, FAQs, reviews, or
							platform instructions in the Context Vault.
						</p>

						<Button variant="outline" className="w-full" asChild>
							<Link href="/context">
								Add Context
								<ArrowRight className="ml-2 size-4" />
							</Link>
						</Button>
					</div>
				) : (
					<>
						<div className="space-y-3">
							{visibleItems.map(item => (
								<div
									key={item.id}
									className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
								>
									<div className="mb-2 flex flex-wrap items-center gap-2">
										<Badge variant="secondary">
											{contextTypeLabels[item.type]}
										</Badge>
										<Badge variant="outline">On</Badge>
									</div>

									<p className="text-sm font-semibold">{item.title}</p>
									<p className="mt-2 line-clamp-2 text-xs leading-6 text-muted-foreground">
										{item.body}
									</p>
								</div>
							))}
						</div>

						{hiddenCount > 0 ? (
							<p className="text-xs text-muted-foreground">
								+ {hiddenCount} more active context item
								{hiddenCount === 1 ? '' : 's'}
							</p>
						) : null}

						<Button variant="outline" className="w-full" asChild>
							<Link href="/context">Manage Context Vault</Link>
						</Button>
					</>
				)}
			</CardContent>
		</Card>
	);
}

function ActiveContextCard({
	enabledContextItems,
}: {
	enabledContextItems: ContextItem[];
}) {
	if (enabledContextItems.length === 0) {
		return (
			<Card className="overflow-hidden border-white/10 bg-white/[0.03] shadow-sm backdrop-blur">
				<CardContent className="p-5">
					<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
						<div>
							<p className="font-semibold">No Context Vault items active</p>
							<p className="mt-1 text-sm leading-6 text-muted-foreground">
								This pack was generated from the business profile and job
								details only.
							</p>
						</div>

						<Button variant="outline" asChild>
							<Link href="/context">Add Context</Link>
						</Button>
					</div>
				</CardContent>
			</Card>
		);
	}

	return (
		<Card className="overflow-hidden border-white/10 bg-white/[0.04] shadow-sm backdrop-blur">
			<CardHeader className="border-b border-white/10 bg-white/[0.03] p-5">
				<div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
					<div>
						<CardTitle>Context Used</CardTitle>
						<p className="mt-2 text-sm leading-6 text-muted-foreground">
							These enabled Context Vault items were active while generating
							this pack.
						</p>
					</div>

					<Badge variant="secondary">{enabledContextItems.length} active</Badge>
				</div>
			</CardHeader>

			<CardContent className="space-y-3 p-5">
				{enabledContextItems.map(item => (
					<div
						key={item.id}
						className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
					>
						<div className="mb-2 flex flex-wrap gap-2">
							<Badge variant="secondary">{contextTypeLabels[item.type]}</Badge>
							<Badge variant="outline">Enabled</Badge>
						</div>

						<p className="font-semibold">{item.title}</p>
						<p className="mt-2 whitespace-pre-line text-sm leading-7 text-muted-foreground">
							{item.body}
						</p>
					</div>
				))}
			</CardContent>
		</Card>
	);
}

function RemixControls({
	remixHistory,
	onRemix,
}: {
	remixHistory: ContentRemixAction[];
	onRemix: (action: ContentRemixAction) => void;
}) {
	return (
		<Card className="overflow-hidden border-white/10 bg-white/[0.04] shadow-sm backdrop-blur">
			<CardHeader className="border-b border-white/10 bg-white/[0.03] p-5">
				<div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
					<div>
						<CardTitle>Remix This Pack</CardTitle>
						<p className="mt-2 text-sm leading-6 text-muted-foreground">
							Refine the generated content without starting over.
						</p>
					</div>

					{remixHistory.length > 0 ? (
						<Badge variant="secondary">
							{remixHistory.length} remix
							{remixHistory.length === 1 ? '' : 'es'}
						</Badge>
					) : null}
				</div>
			</CardHeader>

			<CardContent className="space-y-5 p-5">
				<div className="grid gap-3 md:grid-cols-2">
					{contentRemixActions.map(action => (
						<Button
							key={action.id}
							type="button"
							variant="outline"
							className="h-auto justify-start whitespace-normal rounded-2xl p-4 text-left"
							onClick={() => onRemix(action.id)}
						>
							<div>
								<p className="font-semibold">{action.label}</p>
								<p className="mt-1 text-xs leading-5 text-muted-foreground">
									{action.description}
								</p>
							</div>
						</Button>
					))}
				</div>

				{remixHistory.length > 0 ? (
					<div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
						<p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
							Recent remix actions
						</p>

						<div className="flex flex-wrap gap-2">
							{remixHistory.map((action, index) => {
								const actionLabel =
									contentRemixActions.find(
										remixAction => remixAction.id === action,
									)?.label ?? action;

								return (
									<Badge key={`${action}-${index}`} variant="secondary">
										{actionLabel}
									</Badge>
								);
							})}
						</div>
					</div>
				) : null}
			</CardContent>
		</Card>
	);
}

function SkillBadgesCard({
	enabledContextItems,
}: {
	enabledContextItems: ContextItem[];
}) {
	const activeSkills = getActiveContentSkills(enabledContextItems);

	if (activeSkills.length === 0) {
		return null;
	}

	return (
		<Card className="overflow-hidden border-[#5B74FF]/20 bg-white/[0.04] shadow-sm backdrop-blur">
			<CardHeader className="border-b border-white/10 bg-white/[0.03] p-5">
				<div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
					<div>
						<CardTitle>Skills Used</CardTitle>

						<p className="mt-2 text-sm leading-6 text-muted-foreground">
							This content pack was generated with active prebuilt content
							skills from your Context Vault.
						</p>
					</div>

					<Badge variant="secondary">
						{activeSkills.length} skill
						{activeSkills.length === 1 ? '' : 's'}
					</Badge>
				</div>
			</CardHeader>

			<CardContent className="flex flex-wrap gap-2 p-5">
				{activeSkills.map(skill => (
					<Badge key={skill.id} variant="outline">
						✓ {skill.title}
					</Badge>
				))}
			</CardContent>
		</Card>
	);
}

function GeneratedPackActionBar({
	pack,
	copiedKey,
	savedPackId,
	onCopy,
	onSave,
}: {
	pack: JobContentPack;
	copiedKey: string | null;
	savedPackId: string | null;
	onCopy: (key: string, text: string) => Promise<void>;
	onSave: () => void;
}) {
	return (
		<Card className="overflow-hidden border-[#5B74FF]/30 bg-white/[0.04] shadow-sm backdrop-blur">
			<CardContent className="space-y-4 p-5">
				<div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
					<div>
						<p className="font-semibold">Content pack ready</p>
						<p className="mt-1 text-sm leading-6 text-muted-foreground">
							Save this pack so you can reuse, schedule, or repurpose it later.
						</p>
					</div>

					<div className="flex flex-col gap-2 sm:flex-row">
						<Button size="sm" onClick={onSave} disabled={Boolean(savedPackId)}>
							{savedPackId ? (
								<>
									<CheckCircle2 className="mr-2 size-4" />
									Saved
								</>
							) : (
								<>
									<Save className="mr-2 size-4" />
									Save Pack
								</>
							)}
						</Button>

						<CopyButton
							copied={copiedKey === 'summary'}
							onClick={() => onCopy('summary', pack.summary)}
						/>
					</div>
				</div>

				{savedPackId ? (
					<div className="rounded-2xl border border-[#5B74FF]/25 bg-[#5B74FF]/10 p-4">
						<p className="font-semibold">What happens next?</p>

						<p className="mt-2 text-sm leading-6 text-muted-foreground">
							This pack is now saved. Go to Saved Packs to schedule it, copy
							assets, remix it, or repurpose it into new content angles.
						</p>

						<div className="mt-4 flex flex-wrap gap-2">
							<Button variant="outline" size="sm" asChild>
								<Link href="/posts">View Saved Packs</Link>
							</Button>

							<Button variant="outline" size="sm" asChild>
								<Link href={`/repurpose?packId=${savedPackId}`}>
									Repurpose This Pack
								</Link>
							</Button>
						</div>
					</div>
				) : null}
			</CardContent>
		</Card>
	);
}

function GeneratedContentPack({
	pack,
	copiedKey,
	savedPackId,
	enabledContextItems,
	remixHistory,
	onCopy,
	onSave,
	onRemix,
	onImproveScore,
}: {
	pack: JobContentPack;
	copiedKey: string | null;
	savedPackId: string | null;
	enabledContextItems: ContextItem[];
	remixHistory: ContentRemixAction[];
	onCopy: (key: string, text: string) => Promise<void>;
	onSave: () => void;
	onRemix: (action: ContentRemixAction) => void;
	onImproveScore: () => void;
}) {
	return (
		<div className="space-y-6">
			<GeneratedPackActionBar
				pack={pack}
				copiedKey={copiedKey}
				savedPackId={savedPackId}
				onCopy={onCopy}
				onSave={onSave}
			/>

			{pack.score ? (
				<LocalProofScoreCard
					score={pack.score}
					onImproveScore={onImproveScore}
				/>
			) : (
				<ScoreUnavailableCard onImproveScore={onImproveScore} />
			)}

			<SkillBadgesCard enabledContextItems={enabledContextItems} />

			<ActiveContextCard enabledContextItems={enabledContextItems} />
			<RemixControls remixHistory={remixHistory} onRemix={onRemix} />
			<Card className="overflow-hidden border-white/10 bg-white/[0.04] shadow-sm backdrop-blur">
				<CardHeader className="border-b border-white/10 bg-white/[0.03] p-5">
					<div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
						<div>
							<Badge variant="secondary" className="mb-3">
								Generated Content Pack
							</Badge>

							<CardTitle className="text-3xl">
								Real work turned into local proof.
							</CardTitle>

							<p className="mt-3 text-sm leading-7 text-muted-foreground">
								{pack.summary}
							</p>
						</div>

						<div className="flex flex-col gap-2 sm:flex-row">
							<Button
								variant="outline"
								size="sm"
								onClick={onSave}
								disabled={Boolean(savedPackId)}
							>
								{savedPackId ? (
									<>
										<CheckCircle2 className="mr-2 size-4" />
										Saved
									</>
								) : (
									<>
										<Save className="mr-2 size-4" />
										Save Pack
									</>
								)}
							</Button>

							<CopyButton
								copied={copiedKey === 'summary'}
								onClick={() => onCopy('summary', pack.summary)}
							/>
						</div>
					</div>
				</CardHeader>
			</Card>

			<div className="grid gap-5">
				{pack.assets.map(asset => (
					<ContentAssetCard
						key={asset.title}
						asset={asset}
						copied={copiedKey === asset.title}
						onCopy={() => onCopy(asset.title, asset.body)}
					/>
				))}
			</div>

			<Card className="overflow-hidden border-white/10 bg-white/[0.04] shadow-sm backdrop-blur">
				<CardHeader className="border-b border-white/10 bg-white/[0.03] p-5">
					<CardTitle>Headline Options</CardTitle>
				</CardHeader>

				<CardContent className="space-y-3">
					{pack.headlines.map(headline => (
						<div
							key={headline}
							className="rounded-xl border bg-muted/20 px-4 py-3 text-sm font-medium"
						>
							{headline}
						</div>
					))}

					<Button
						variant="outline"
						onClick={() => onCopy('headlines', pack.headlines.join('\n'))}
					>
						{copiedKey === 'headlines' ? (
							<ClipboardCheck className="mr-2 size-4" />
						) : (
							<Clipboard className="mr-2 size-4" />
						)}
						Copy Headlines
					</Button>
				</CardContent>
			</Card>

			<Card className="overflow-hidden border-white/10 bg-white/[0.04] shadow-sm backdrop-blur">
				<CardHeader className="border-b border-white/10 bg-white/[0.03] p-5">
					<CardTitle>Hashtags</CardTitle>
				</CardHeader>

				<CardContent>
					<div className="flex flex-wrap gap-2">
						{pack.hashtags.map(hashtag => (
							<Badge key={hashtag} variant="secondary">
								{hashtag}
							</Badge>
						))}
					</div>

					<Button
						className="mt-5"
						variant="outline"
						onClick={() => onCopy('hashtags', pack.hashtags.join(' '))}
					>
						{copiedKey === 'hashtags' ? (
							<ClipboardCheck className="mr-2 size-4" />
						) : (
							<Clipboard className="mr-2 size-4" />
						)}
						Copy Hashtags
					</Button>
				</CardContent>
			</Card>

			<Card className="overflow-hidden border-white/10 bg-white/[0.04] shadow-sm backdrop-blur">
				<CardHeader className="border-b border-white/10 bg-white/[0.03] p-5">
					<CardTitle>5-Day Posting Plan</CardTitle>
					<p className="text-sm leading-6 text-muted-foreground">
						One job can support multiple angles across the week.
					</p>
				</CardHeader>

				<CardContent className="space-y-4">
					{pack.weeklyPlan.map(item => (
						<div
							key={item.day}
							className="grid gap-3 rounded-2xl border p-4 md:grid-cols-[120px_180px_1fr]"
						>
							<p className="text-sm font-bold">{item.day}</p>
							<p className="text-sm text-muted-foreground">{item.focus}</p>
							<p className="text-sm leading-6">{item.post}</p>
						</div>
					))}
				</CardContent>
			</Card>
		</div>
	);
}

function LocalProofScoreCard({
	score,
	onImproveScore,
}: {
	score: ContentPackScore;
	onImproveScore: () => void;
}) {
	return (
		<Card className="overflow-hidden border-[#5B74FF]/30 bg-[linear-gradient(180deg,rgba(95,182,255,0.08)_0%,rgba(10,16,34,0.98)_38%,rgba(10,16,34,1)_100%)] shadow-[0_0_35px_rgba(91,116,255,0.14)]">
			<CardHeader className="border-b border-white/10 bg-white/[0.03] p-5">
				<div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
					<div>
						<Badge variant="secondary" className="mb-3">
							LocalProof Score
						</Badge>

						<CardTitle className="text-3xl">
							{score.total}/100 · {score.grade}
						</CardTitle>

						<p className="mt-2 text-sm leading-6 text-muted-foreground">
							Scored for local trust, proof, clarity, CTA strength, and reuse
							value.
						</p>

						<Button className="mt-5" onClick={onImproveScore}>
							<Wand2 className="mr-2 size-4" />
							Improve Score
						</Button>
					</div>
				</div>
			</CardHeader>

			<CardContent className="space-y-5 p-5">
				<div className="grid gap-3 md:grid-cols-2">
					{score.factors.map(factor => (
						<div
							key={factor.label}
							className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
						>
							<div className="mb-2 flex items-center justify-between gap-3">
								<p className="font-semibold">{factor.label}</p>

								<Badge variant="outline">
									{factor.score}/{factor.maxScore}
								</Badge>
							</div>

							<p className="text-sm leading-6 text-muted-foreground">
								{factor.feedback}
							</p>
						</div>
					))}
				</div>

				<div className="grid gap-4 md:grid-cols-2">
					<div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
						<p className="mb-3 font-semibold">What is working</p>

						<div className="space-y-2">
							{score.strengths.length > 0 ? (
								score.strengths.map(item => (
									<p
										key={item}
										className="text-sm leading-6 text-muted-foreground"
									>
										✓ {item}
									</p>
								))
							) : (
								<p className="text-sm leading-6 text-muted-foreground">
									Generate or improve this pack to identify strengths.
								</p>
							)}
						</div>
					</div>

					<div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
						<p className="mb-3 font-semibold">Improve next</p>

						<div className="space-y-2">
							{score.improvements.length > 0 ? (
								score.improvements.map(item => (
									<p
										key={item}
										className="text-sm leading-6 text-muted-foreground"
									>
										→ {item}
									</p>
								))
							) : (
								<p className="text-sm leading-6 text-muted-foreground">
									This pack is already in strong shape.
								</p>
							)}
						</div>
					</div>
				</div>
			</CardContent>
		</Card>
	);
}

function ScoreUnavailableCard({
	onImproveScore,
}: {
	onImproveScore: () => void;
}) {
	return (
		<Card className="overflow-hidden border-[#5B74FF]/20 bg-white/[0.04] shadow-sm backdrop-blur">
			<CardHeader className="border-b border-white/10 bg-white/[0.03] p-5">
				<div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
					<div>
						<Badge variant="secondary" className="mb-3">
							LocalProof Score
						</Badge>

						<CardTitle className="text-3xl">Not scored yet</CardTitle>

						<p className="mt-2 text-sm leading-6 text-muted-foreground">
							This pack was created before scoring was added. Improve it once to
							create a scored version.
						</p>

						<Button className="mt-5" onClick={onImproveScore}>
							<Wand2 className="mr-2 size-4" />
							Improve Score
						</Button>
					</div>
				</div>
			</CardHeader>
		</Card>
	);
}

function ContentAssetCard({
	asset,
	copied,
	onCopy,
}: {
	asset: ContentAsset;
	copied: boolean;
	onCopy: () => Promise<void>;
}) {
	return (
		<Card className="overflow-hidden border-white/10 bg-white/[0.04] shadow-sm backdrop-blur">
			<CardHeader className="border-b border-white/10 bg-white/[0.03] p-5">
				<div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
					<div>
						<div className="mb-2 flex flex-wrap items-center gap-2">
							<Badge variant="outline">{asset.platform}</Badge>
							<Badge variant="secondary">Ready to copy</Badge>
						</div>

						<CardTitle>{asset.title}</CardTitle>

						<p className="mt-2 text-sm leading-6 text-muted-foreground">
							{asset.helperText}
						</p>
					</div>

					<CopyButton copied={copied} onClick={onCopy} />
				</div>
			</CardHeader>

			<CardContent className="p-5">
				<p className="whitespace-pre-line text-sm leading-7">{asset.body}</p>
			</CardContent>
		</Card>
	);
}

function CopyButton({
	copied,
	onClick,
}: {
	copied: boolean;
	onClick: () => void | Promise<void>;
}) {
	return (
		<Button variant="outline" size="sm" onClick={onClick}>
			{copied ? (
				<>
					<CheckCircle2 className="mr-2 size-4" />
					Copied
				</>
			) : (
				<>
					<Clipboard className="mr-2 size-4" />
					Copy
				</>
			)}
		</Button>
	);
}
