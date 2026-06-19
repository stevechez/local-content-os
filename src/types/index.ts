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
	createdAt: string;
	title: string;
	businessName: string;
	industry: string;
	serviceArea: string;
	jobTitle: string;
	jobLocation: string;
	profile: BusinessProfile;
	input: JobContentInput;
	pack: JobContentPack;
};
