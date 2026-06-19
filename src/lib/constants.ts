export const brand = {
	name: 'LocalProof',
	tagline: 'The AI content engine for businesses that do real work.',
	description:
		'Turn job photos, reviews, FAQs, and service notes into local content that builds trust and brings in more calls.',
};

export const navItems = [
	{
		label: 'How it works',
		href: '/#how-it-works',
	},
	{
		label: 'Examples',
		href: '/examples',
	},
	{
		label: 'Generate',
		href: '/generate',
	},
	{
		label: 'Posts',
		href: '/posts',
	},
	{
		label: 'Calendar',
		href: '/calendar',
	},
	{
		label: 'Pricing',
		href: '/#pricing',
	},
];

export const contentTypes = [
	'Google Business Profile posts',
	'Facebook posts',
	'Instagram captions',
	'LinkedIn posts',
	'Short video scripts',
	'Review-based posts',
	'FAQ content',
	'Email blurbs',
];

export const proofStats = [
	{
		value: '10+',
		label: 'content assets from one job',
	},
	{
		value: '5 min',
		label: 'from job note to content pack',
	},
	{
		value: '0',
		label: 'generic AI fluff required',
	},
];

export const pricingPlans = [
	{
		name: 'Starter',
		price: '$29',
		description: 'For one local business getting consistent.',
		features: [
			'100 generated posts/month',
			'Brand voice profile',
			'Job-to-content generator',
			'Saved posts',
			'Copy/export content',
		],
	},
	{
		name: 'Pro',
		price: '$79',
		description:
			'For serious local businesses building a weekly content habit.',
		features: [
			'500 generated posts/month',
			'30-day content calendar',
			'Review-to-post generator',
			'FAQ-to-content generator',
			'Photo content prompts',
			'Priority templates',
		],
		featured: true,
	},
	{
		name: 'Agency',
		price: '$199',
		description: 'For managing content across multiple local clients.',
		features: [
			'Multiple business profiles',
			'Client workspaces',
			'Reusable templates',
			'White-label export',
			'Higher usage limits',
		],
	},
];
