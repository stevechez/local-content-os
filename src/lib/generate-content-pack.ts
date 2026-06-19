import type { BusinessProfile, JobContentInput, JobContentPack } from '@/types';

function clean(value: string | undefined, fallback: string) {
	const trimmed = value?.trim();
	return trimmed && trimmed.length > 0 ? trimmed : fallback;
}

function firstServiceArea(serviceArea: string) {
	return serviceArea.split(',')[0]?.trim() || serviceArea;
}

function makeHashtag(value: string) {
	return value
		.replace(/[^a-zA-Z0-9\s]/g, '')
		.split(' ')
		.filter(Boolean)
		.map(word => word.charAt(0).toUpperCase() + word.slice(1))
		.join('');
}

export function generateContentPack(
	profile: BusinessProfile,
	input: JobContentInput,
): JobContentPack {
	const businessName = clean(profile.businessName, 'this local business');
	const industry = clean(profile.industry, 'local service business');
	const serviceArea = clean(profile.serviceArea, 'the local area');
	const primaryArea = firstServiceArea(serviceArea);
	const cta = clean(profile.preferredCta, 'Reach out for local service.');
	const targetCustomer = clean(
		profile.targetCustomer,
		'local homeowners who want the job done right',
	);

	const jobTitle = clean(input.jobTitle, 'Local service job');
	const jobLocation = clean(input.jobLocation, primaryArea);
	const customerProblem = clean(
		input.customerProblem,
		'a problem that needed fast, reliable attention',
	);
	const workCompleted = clean(
		input.workCompleted,
		'diagnosed the issue, completed the repair, tested the work, and cleaned up the area',
	);
	const finalResult = clean(
		input.finalResult,
		'the customer had a safer, smoother, more reliable result',
	);
	const extraDetails = input.extraDetails.trim();

	const summary = `${businessName} completed a ${jobTitle.toLowerCase()} in ${jobLocation}. The customer was dealing with ${customerProblem}. The work included: ${workCompleted}. The result: ${finalResult}.`;

	const googlePost = `${jobTitle} completed in ${jobLocation}. The customer was dealing with ${customerProblem}, which can quickly become frustrating when it interrupts the day or creates uncertainty at home.

${businessName} handled the work by ${workCompleted}. The result was simple: ${finalResult}.

Need help from a ${industry.toLowerCase()} serving ${serviceArea}? ${cta}`;

	const facebookPost = `Real local work, real result.

A customer in ${jobLocation} was dealing with ${customerProblem}. ${businessName} helped by ${workCompleted}.

By the time the job was finished, ${finalResult}.

This is the kind of everyday work that builds trust: show up, solve the problem, test the result, and make the next step easier for the customer.

${cta}`;

	const instagramCaption = `${jobTitle} in ${jobLocation}.

The problem:
${customerProblem}

The work:
${workCompleted}

The result:
${finalResult}

Real work. Local service. A better experience for the customer.

${cta}`;

	const linkedInPost = `Consistency in a local service business is not just about marketing. It is about turning real customer problems into proof.

Recently, ${businessName} completed a ${jobTitle.toLowerCase()} in ${jobLocation}. The customer was dealing with ${customerProblem}. The work involved ${workCompleted}, and the final result was that ${finalResult}.

For ${targetCustomer}, details like responsiveness, clear communication, and follow-through matter. This is the kind of practical proof that helps a local business earn trust before the next call even happens.`;

	const reelScript = `Hook:
"Here is what a real ${jobTitle.toLowerCase()} looks like in ${jobLocation}."

Scene 1:
Show the problem or describe the situation: ${customerProblem}.

Scene 2:
Show the work in progress: ${workCompleted}.

Scene 3:
Show the finished result: ${finalResult}.

Voiceover:
"This customer needed help with ${customerProblem}. ${businessName} handled the job, tested the result, and made sure the customer was taken care of before wrapping up."

CTA on screen:
${cta}`;

	const faq = `Question:
What should I do if I am dealing with ${customerProblem}?

Answer:
The best first step is to have the issue checked by a qualified local professional. Problems like this can sometimes point to a larger issue, and waiting too long can make the repair more expensive or inconvenient. ${businessName} helps ${targetCustomer} in ${serviceArea} understand the problem, complete the work, and confirm the result before the job is finished.`;

	const emailBlurb = `Subject: Recent ${jobTitle} in ${jobLocation}

Hi,

Here is a quick example of the kind of work ${businessName} handles for local customers.

A customer in ${jobLocation} was dealing with ${customerProblem}. We helped by ${workCompleted}. After the work was complete, ${finalResult}.

${extraDetails ? `${extraDetails}\n\n` : ''}${cta}`;

	const headlines = [
		`${jobTitle} in ${jobLocation}`,
		`Real Local Work: ${jobTitle}`,
		`From Problem to Proof in ${jobLocation}`,
		`${businessName}: ${jobTitle} Completed`,
		`A Better Result for a Local Customer`,
	];

	const hashtags = [
		`#${makeHashtag(jobLocation)}`,
		`#${makeHashtag(primaryArea)}`,
		`#${makeHashtag(industry)}`,
		'#LocalBusiness',
		'#LocalService',
		'#CustomerProof',
	];

	return {
		summary,
		assets: [
			{
				title: 'Google Business Profile Post',
				platform: 'Google',
				helperText:
					'Best for local search visibility, service-area relevance, and trust.',
				body: googlePost,
			},
			{
				title: 'Facebook Post',
				platform: 'Facebook',
				helperText:
					'Best for community trust, homeowner awareness, and relationship-building.',
				body: facebookPost,
			},
			{
				title: 'Instagram Caption',
				platform: 'Instagram',
				helperText:
					'Best paired with a job photo, before/after image, or short video.',
				body: instagramCaption,
			},
			{
				title: 'LinkedIn Post',
				platform: 'LinkedIn',
				helperText: 'Best for a more professional, business-building angle.',
				body: linkedInPost,
			},
			{
				title: 'Short Reel Script',
				platform: 'Video',
				helperText:
					'Best for a 20–40 second short video using job footage or simple photos.',
				body: reelScript,
			},
			{
				title: 'FAQ Content',
				platform: 'Website / Google / Social',
				helperText:
					'Best for education, local SEO, and answering common customer questions.',
				body: faq,
			},
			{
				title: 'Email Newsletter Blurb',
				platform: 'Email',
				helperText:
					'Best for staying visible with past customers and local leads.',
				body: emailBlurb,
			},
		],
		headlines,
		hashtags,
		weeklyPlan: [
			{
				day: 'Monday',
				focus: 'Proof post',
				post: `Share the ${jobTitle.toLowerCase()} story from ${jobLocation}.`,
			},
			{
				day: 'Tuesday',
				focus: 'Education',
				post: `Answer the FAQ about what to do when dealing with ${customerProblem}.`,
			},
			{
				day: 'Wednesday',
				focus: 'Behind the scenes',
				post: `Show or describe the work completed: ${workCompleted}.`,
			},
			{
				day: 'Thursday',
				focus: 'Trust builder',
				post: `Explain why ${finalResult} matters to ${targetCustomer}.`,
			},
			{
				day: 'Friday',
				focus: 'Call to action',
				post: cta,
			},
		],
	};
}
