export type BusinessProfile = {
	businessName: string;
	industry: string;
	serviceArea: string;
	mainServices: string;
	targetCustomer: string;
	brandTone: string;
	preferredCta: string;
	website: string;
	wordsToAvoid: string;
};

export type JobContentInput = {
	jobTitle: string;
	jobLocation: string;
	customerProblem: string;
	workCompleted: string;
	finalResult: string;
	extraDetails: string;
};

export type ContentAsset = {
	title: string;
	platform: string;
	helperText: string;
	body: string;
};

export type WeeklyPlanItem = {
	day: string;
	focus: string;
	post: string;
};

export type JobContentPack = {
	summary: string;
	assets: ContentAsset[];
	headlines: string[];
	hashtags: string[];
	weeklyPlan: WeeklyPlanItem[];
};

export type SavedContentPack = {
	id: string;
	profile: BusinessProfile;
	input: JobContentInput;
	pack: JobContentPack;
	createdAt: string;
	updatedAt: string;
	industry: string;
	jobLocation: string;
	title: string;
	businessName: string;
	serviceArea: string;
	jobTitle: string;
	status: ContentPackStatus;
};

export type ContextItemType =
	| 'brand'
	| 'offer'
	| 'service'
	| 'customer'
	| 'review'
	| 'faq'
	| 'rule'
	| 'platform'
	| 'local';

export type ContextItem = {
	id: string;
	title: string;
	type: ContextItemType;
	body: string;
	enabled: boolean;
	createdAt: string;
	updatedAt: string;
};

export type ContentPackStatus =
	| 'draft'
	| 'ready'
	| 'scheduled'
	| 'published'
	| 'archived';
