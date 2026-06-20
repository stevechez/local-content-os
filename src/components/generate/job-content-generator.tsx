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
} from 'lucide-react';

import { generateContentPack } from '@/lib/generate-content-pack';
import { saveContentPack } from '@/lib/saved-content-packs';
import type {
	BusinessProfile,
	ContentAsset,
	JobContentInput,
	JobContentPack,
} from '@/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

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

export function JobContentGenerator() {
	const savedProfileSnapshot = useSyncExternalStore(
		subscribeToBusinessProfile,
		getBusinessProfileSnapshot,
		getBusinessProfileServerSnapshot,
	);

	const profile = useMemo(
		() => parseBusinessProfile(savedProfileSnapshot),
		[savedProfileSnapshot],
	);
	const [jobInput, setJobInput] = useState<JobContentInput>(initialInput);
	const [contentPack, setContentPack] = useState<JobContentPack | null>(null);
	const [copiedKey, setCopiedKey] = useState<string | null>(null);
	const [savedPackId, setSavedPackId] = useState<string | null>(null);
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

	function handleGenerate() {
		try {
			setError(null);

			const pack = generateContentPack(profile, jobInput);

			setContentPack(pack);
			setSavedPackId(null);
		} catch (caughtError) {
			console.error('Failed to generate content pack:', caughtError);
			setError('Something went wrong while generating the content pack.');
		}
	}

	function loadSample() {
		try {
			setError(null);

			const pack = generateContentPack(profile, sampleInput);

			setJobInput(sampleInput);
			setContentPack(pack);
			setSavedPackId(null);
		} catch (caughtError) {
			console.error('Failed to load sample content pack:', caughtError);
			setError('Something went wrong while loading the sample pack.');
		}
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
				<BusinessMemoryCard
					profile={profile}
					hasBusinessProfile={hasBusinessProfile}
				/>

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
						onCopy={copyText}
						onSave={handleSavePack}
					/>
				) : (
					<EmptyOutputState onLoadSample={loadSample} />
				)}
			</div>
		</div>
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
		<Card className="min-h-[620px] border-dashed shadow-sm">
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

function GeneratedContentPack({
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
		<div className="space-y-6">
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
		<Card className="shadow-sm">
			<CardHeader className="border-b bg-muted/30">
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
