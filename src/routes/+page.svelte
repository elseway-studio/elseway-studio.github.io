<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import Seo from '#lib/components/Seo.svelte';
	import TileField from '#lib/components/TileField.svelte';
	import SameJob from '#lib/components/SameJob.svelte';
	import FundingModel from '#lib/components/FundingModel.svelte';
	import ProcessFlow from '#lib/components/ProcessFlow.svelte';
	import Mark from '#lib/components/Mark.svelte';
	import GithubIcon from '#lib/components/GithubIcon.svelte';
	import { principles } from '#lib/content/studio.js';
	import { absoluteUrl, site } from '#lib/config/site.js';

	const preview = principles.slice(0, 4);

	const jsonLd = JSON.stringify({
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'Organization',
				name: site.name,
				description: site.description,
				...(site.siteUrl && {
					url: absoluteUrl('/'),
					logo: absoluteUrl('/brand/elseway-mark.svg')
				}),
				...(site.social.length && { sameAs: site.social.map((s) => s.href) })
			},
			{
				'@type': 'WebSite',
				name: site.name,
				...(site.siteUrl && { url: absoluteUrl('/') })
			}
		]
	}).replace(/</g, '\\u003c');
</script>

<Seo
	title="Elseway Studio: Familiar tools. Made properly."
	description="Elseway Studio is an independent, open-source studio building the everyday software people already rely on, without ads, tracking or lock-in."
	path="/"
/>

<svelte:head>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- static JSON-LD from site config, `<` escaped -->
	{@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>

<!-- Hero -->
<section class="relative overflow-hidden" aria-labelledby="hero-title">
	<div
		class="frame grid items-center gap-10 pt-14 pb-16 md:pt-20 lg:grid-cols-12 lg:gap-8 lg:pt-24 lg:pb-28"
	>
		<div class="lg:col-span-7">
			<h1 id="hero-title" class="t-display">
				<span class="block">Familiar tools.</span>
				<span class="block">Made properly.</span>
			</h1>
			<p class="t-lead mt-7 max-w-[34rem]">
				We build the software people already reach for every day, as open-source tools that keep
				your data on your device and leave out the ads, tracking and lock-in.
			</p>
			<div class="mt-9 flex flex-wrap gap-3">
				<Button href="/studio" size="lg">
					How we work
					<ArrowRight data-icon="inline-end" class="size-4" aria-hidden="true" />
				</Button>
				{#if site.githubUrl}
					<Button href={site.githubUrl} size="lg" variant="outline">
						<GithubIcon class="size-4" />
						Follow on GitHub
					</Button>
				{:else}
					<Button href="/principles" size="lg" variant="outline">Our principles</Button>
				{/if}
			</div>
		</div>
		<div class="relative -mr-24 sm:-mr-40 lg:col-span-5 lg:-mr-48">
			<TileField class="h-auto w-full max-w-none" />
		</div>
	</div>
</section>

<!-- Statement -->
<section class="border-y border-stone bg-white" aria-labelledby="statement-title">
	<div class="frame grid gap-8 py-20 md:py-28 lg:grid-cols-12">
		<h2 id="statement-title" class="t-h2 lg:col-span-7">
			Most of the software we need already exists. Much of it has become harder to trust.
		</h2>
		<div class="space-y-4 text-ink-soft lg:col-span-4 lg:col-start-9 lg:pt-2">
			<p>
				Simple jobs now come with accounts, uploads, subscriptions and settings you did not ask for.
				The useful part is still there, buried under everything else.
			</p>
			<p>
				We rebuild those tools with the useful part at the centre: original code, open source, and
				built to work on your own machine wherever that makes sense.
			</p>
		</div>
	</div>
</section>

<!-- Same job, less in the way -->
<section class="frame py-20 md:py-28" aria-labelledby="samejob-title">
	<div class="mb-10 max-w-2xl">
		<h2 id="samejob-title" class="t-h2">Same job. Less in the way.</h2>
		<p class="t-lead mt-4">
			Whatever the tool, the work it does for you is usually short. We keep that part, and remove
			the steps that exist for someone else’s benefit.
		</p>
	</div>
	<SameJob />
</section>

<!-- Funding -->
<section class="bg-stone-soft" aria-labelledby="funding-title">
	<div class="frame py-20 md:py-28">
		<div class="mb-12 grid gap-6 lg:grid-cols-12">
			<h2 id="funding-title" class="t-h2 lg:col-span-6">
				Free where it should be. Paid where it costs us.
			</h2>
			<p class="text-ink-soft lg:col-span-5 lg:col-start-8 lg:pt-2">
				Good software needs to pay for itself to stay maintained. Ours does that honestly: the tool
				is free, and money only enters where we have real costs to cover. Each project states its
				licence and any paid options before release.
			</p>
		</div>
		<FundingModel />
	</div>
</section>

<!-- Process -->
<section class="frame py-20 md:py-28" aria-labelledby="process-title">
	<div class="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
		<h2 id="process-title" class="t-h2 max-w-xl">How a tool gets made</h2>
		<a href="/studio" class="link inline-flex items-center gap-1.5 font-medium">
			More about the studio <ArrowRight class="size-4" aria-hidden="true" />
		</a>
	</div>
	<ProcessFlow />
</section>

<!-- Principles preview -->
<section class="border-t border-stone" aria-labelledby="principles-title">
	<div class="frame grid gap-10 py-20 md:py-28 lg:grid-cols-12">
		<div class="lg:col-span-4">
			<h2 id="principles-title" class="t-h2">What we hold ourselves to</h2>
			<a href="/principles" class="link mt-6 inline-flex items-center gap-1.5 font-medium">
				All seven principles <ArrowRight class="size-4" aria-hidden="true" />
			</a>
		</div>
		<dl class="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
			{#each preview as p (p.title)}
				<div class="border-t border-stone py-6">
					<dt class="t-h3">{p.title}</dt>
					<dd class="mt-2 text-ink-soft">{p.short}</dd>
				</div>
			{/each}
		</dl>
	</div>
</section>

<!-- Close -->
<section class="bg-ink text-paper" aria-labelledby="close-title">
	<div class="frame grid items-center gap-12 py-20 md:py-28 lg:grid-cols-12">
		<div class="lg:col-span-7">
			<h2 id="close-title" class="t-h1">Follow the work as it happens.</h2>
			<p class="t-lead mt-6 max-w-xl text-on-ink-muted!">
				Our first tools are in progress. Everything we build is developed in the open, so you can
				watch, try early versions and tell us where we are wrong.
			</p>
			<div class="mt-9 flex flex-wrap gap-3">
				{#if site.githubUrl}
					<Button href={site.githubUrl} size="lg" variant="inverse">
						<GithubIcon class="size-4" />
						Elseway Studio on GitHub
					</Button>
				{/if}
				{#if site.contactEmail}
					<Button
						href="/contact"
						size="lg"
						variant={site.githubUrl ? 'ghost' : 'inverse'}
						class={site.githubUrl ? 'text-paper hover:bg-paper/10 hover:text-paper' : ''}
					>
						Get in touch
					</Button>
				{:else if !site.githubUrl}
					<Button href="/studio" size="lg" variant="inverse">Explore the studio</Button>
				{/if}
			</div>
		</div>
		<div class="hidden justify-end lg:col-span-4 lg:col-start-9 lg:flex">
			<Mark class="size-56" />
		</div>
	</div>
</section>
