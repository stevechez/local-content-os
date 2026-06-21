import type {
	BusinessProfile,
	ContentPackStatus,
	JobContentInput,
	JobContentPack,
	SavedContentPack,
} from '@/types';

const STORAGE_KEY = 'localproof-saved-content-packs';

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

const emptyInput: JobContentInput = {
	jobTitle: '',
	jobLocation: '',
	customerProblem: '',
	workCompleted: '',
	finalResult: '',
	extraDetails: '',
};

const emptyPack: JobContentPack = {
	summary: '',
	assets: [],
	headlines: [],
	hashtags: [],
	weeklyPlan: [],
};

function canUseStorage() {
	return typeof window !== 'undefined' && Boolean(window.localStorage);
}

function createId() {
	if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
		return crypto.randomUUID();
	}

	return `pack-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function dispatchSavedPacksUpdated() {
	if (!canUseStorage()) {
		return;
	}

	window.dispatchEvent(new Event('localproof-saved-content-packs-updated'));
}

function normalizeStatus(status: unknown): ContentPackStatus {
	if (
		status === 'draft' ||
		status === 'ready' ||
		status === 'scheduled' ||
		status === 'published' ||
		status === 'archived'
	) {
		return status;
	}

	return 'draft';
}

function normalizeSavedPack(pack: Partial<SavedContentPack>): SavedContentPack {
	const profile = pack.profile ?? emptyProfile;
	const input = pack.input ?? emptyInput;
	const contentPack = pack.pack ?? emptyPack;

	return {
		id: pack.id ?? createId(),
		createdAt: pack.createdAt ?? new Date().toISOString(),
		updatedAt: pack.updatedAt ?? new Date().toISOString(),
		scheduledFor: pack.scheduledFor ?? null,
		title:
			pack.title ??
			input.jobTitle ??
			contentPack.headlines[0] ??
			'Untitled Content Pack',
		businessName: pack.businessName ?? profile.businessName ?? 'Local business',
		industry: pack.industry ?? profile.industry ?? 'Local service business',
		serviceArea:
			pack.serviceArea ?? profile.serviceArea ?? 'Local service area',
		jobTitle: pack.jobTitle ?? input.jobTitle ?? 'Local service job',
		jobLocation: pack.jobLocation ?? input.jobLocation ?? 'Local area',
		status: normalizeStatus(pack.status),
		profile,
		input,
		pack: contentPack,
	};
}

export function getSavedContentPacks(): SavedContentPack[] {
	if (!canUseStorage()) {
		return [];
	}

	const rawPacks = window.localStorage.getItem(STORAGE_KEY);

	if (!rawPacks) {
		return [];
	}

	try {
		const parsedPacks = JSON.parse(rawPacks);

		if (!Array.isArray(parsedPacks)) {
			return [];
		}

		return parsedPacks.map(pack =>
			normalizeSavedPack(pack as Partial<SavedContentPack>),
		);
	} catch {
		return [];
	}
}

export function saveContentPack({
	profile,
	input,
	pack,
}: {
	profile: BusinessProfile;
	input: JobContentInput;
	pack: JobContentPack;
}) {
	const savedPacks = getSavedContentPacks();

	const savedPack: SavedContentPack = {
		id: createId(),
		createdAt: new Date().toISOString(),
		updatedAt: new Date().toISOString(),
		scheduledFor: null,
		title:
			input.jobTitle.trim() || pack.headlines[0] || 'Untitled Content Pack',
		businessName: profile.businessName || 'Local business',
		industry: profile.industry || 'Local service business',
		serviceArea: profile.serviceArea || 'Local service area',
		jobTitle: input.jobTitle || 'Local service job',
		jobLocation: input.jobLocation || 'Local area',
		status: 'draft',
		profile,
		input,
		pack,
	};

	window.localStorage.setItem(
		STORAGE_KEY,
		JSON.stringify([savedPack, ...savedPacks]),
	);

	dispatchSavedPacksUpdated();

	return savedPack;
}

export function deleteSavedContentPack(id: string) {
	const savedPacks = getSavedContentPacks();

	const nextPacks = savedPacks.filter(pack => pack.id !== id);

	window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextPacks));

	dispatchSavedPacksUpdated();

	return nextPacks;
}

export function updateSavedContentPackStatus(
	id: string,
	status: ContentPackStatus,
) {
	const savedPacks = getSavedContentPacks();

	const nextPacks = savedPacks.map(pack => {
		if (pack.id !== id) {
			return pack;
		}

		return {
			...pack,
			status,
		};
	});

	window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextPacks));

	dispatchSavedPacksUpdated();

	return nextPacks;
}
export function updateSavedContentPackSchedule(
	id: string,
	scheduledFor: string | null,
) {
	const savedPacks = getSavedContentPacks();

	const nextPacks = savedPacks.map(pack => {
		if (pack.id !== id) {
			return pack;
		}

		return {
			...pack,
			scheduledFor,
			status: scheduledFor ? 'scheduled' : pack.status,
		};
	});

	window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextPacks));

	dispatchSavedPacksUpdated();

	return nextPacks;
}
