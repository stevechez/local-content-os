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
