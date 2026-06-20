import type {
	BusinessProfile,
	JobContentInput,
	JobContentPack,
	SavedContentPack,
} from '@/types';

const STORAGE_KEY = 'localproof-saved-content-packs';

function canUseStorage() {
	return typeof window !== 'undefined' && Boolean(window.localStorage);
}

function createId() {
	if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
		return crypto.randomUUID();
	}

	return `pack-${Date.now()}-${Math.random().toString(36).slice(2)}`;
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

		return parsedPacks as SavedContentPack[];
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
		title:
			input.jobTitle.trim() || pack.headlines[0] || 'Untitled Content Pack',
		businessName: profile.businessName || 'Local business',
		industry: profile.industry || 'Local service business',
		serviceArea: profile.serviceArea || 'Local service area',
		jobTitle: input.jobTitle || 'Local service job',
		jobLocation: input.jobLocation || 'Local area',
		profile,
		input,
		pack,
	};

	window.localStorage.setItem(
		STORAGE_KEY,
		JSON.stringify([savedPack, ...savedPacks]),
	);

	window.dispatchEvent(new Event('localproof-saved-content-packs-updated'));

	return savedPack;
}

export function deleteSavedContentPack(id: string) {
	const savedPacks = getSavedContentPacks();

	const nextPacks = savedPacks.filter(pack => pack.id !== id);

	window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextPacks));

	window.dispatchEvent(new Event('localproof-saved-content-packs-updated'));

	return nextPacks;
}
