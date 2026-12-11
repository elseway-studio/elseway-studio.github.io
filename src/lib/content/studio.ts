/** Shared studio content used on more than one page. */

export type Stage = { name: string; summary: string; detail: string };

export const stages: Stage[] = [
	{
		name: 'Notice',
		summary: 'Find a tool people rely on, and what gets in their way.',
		detail:
			'We start from everyday jobs that already have software, then look closely at where the common options make that job harder than it needs to be.'
	},
	{
		name: 'Scope',
		summary: 'Define the smallest version that does the job well.',
		detail:
			'We write down what the tool must do, what it will not do, and where the data lives, before writing code.'
	},
	{
		name: 'Build',
		summary: 'Open code, local-first, tested.',
		detail:
			'One shared stack, original design and code, and the same standards for accessibility, privacy and reliability on every project.'
	},
	{
		name: 'Release',
		summary: 'Publish the source, the builds and the docs together.',
		detail:
			'A release is something you can download, read and verify, with its licence and any paid options stated up front.'
	},
	{
		name: 'Maintain',
		summary: 'Fix, improve and keep it small.',
		detail:
			'We listen to the people using it, fix what breaks, and add features only when they serve the original job.'
	}
];

export type Principle = { title: string; short: string; body: string };

export const principles: Principle[] = [
	{
		title: 'Useful before new',
		short: 'Build the tool people already need, and check that the need is real.',
		body: 'Most good software ideas already exist. We would rather make a familiar tool properly than invent a novel one nobody asked for. Interest is not evidence, so we test the problem with real people before we commit to building.'
	},
	{
		title: 'Your data stays yours',
		short: 'Local-first where it fits. Exportable, in open formats, always.',
		body: 'Where a tool can work on your own device, it does. Your records live in files you can find, back up and take elsewhere. Export is a feature we design from the start, not a request you have to make.'
	},
	{
		title: 'No ads, no tracking, no dark patterns',
		short: 'Nothing in our tools works against the person using them.',
		body: 'We do not sell attention or data. There is no hidden telemetry, no manipulative prompts, and no artificial friction designed to push you towards an upgrade.'
	},
	{
		title: 'Open code',
		short: 'The source is public, so anyone can read, audit and build it.',
		body: 'Our projects are open source. Where a project needs to protect the studio from straightforward commercial resale, it may use a source-available licence instead, which still keeps every line readable and auditable. Each project states its licence plainly.'
	},
	{
		title: 'Honest money',
		short: 'Pay for what costs us something to provide. Never to get your own work back.',
		body: 'The core of each tool is free. When something has real running costs, like hosted sync or dedicated support, it may be paid. We will never paywall a feature that already exists in the free version, or hold your data hostage.'
	},
	{
		title: 'Small and maintained',
		short: 'Fewer features, kept working, beats a long list left to rot.',
		body: 'We avoid infrastructure and complexity that do not create value for the person using the tool. A small, well-kept product is easier to trust, easier to audit and cheaper to sustain.'
	},
	{
		title: 'Responsible craft',
		short: 'Accessibility, security and licensing are requirements, not extras.',
		body: 'Keyboard access, readable contrast, careful dependency choices, correct licensing and the relevant regulations are part of the definition of done for every release.'
	}
];

export type FundingColumn = {
	title: string;
	note: string;
	items: string[];
	tone: 'free' | 'paid' | 'never';
};

export const funding: FundingColumn[] = [
	{
		title: 'Always free',
		note: 'The tool that does the job.',
		tone: 'free',
		items: [
			'The core app, with no time limit or feature lock',
			'The full source code',
			'Local storage, import and export',
			'Security fixes'
		]
	},
	{
		title: 'Paid, when it costs us',
		note: 'Optional, and only for things with real running costs.',
		tone: 'paid',
		items: [
			'Hosted extras such as encrypted sync or backup',
			'Signed builds through app stores',
			'Priority support',
			'Commercial licences for organisations, where a project needs one'
		]
	},
	{
		title: 'Never',
		note: 'Not as an experiment, not later.',
		tone: 'never',
		items: [
			'Advertising',
			'Selling or sharing personal data',
			'Removing free features to sell them back',
			'Locking your data in'
		]
	}
];
