<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import PageIntro from '#lib/components/PageIntro.svelte';
	import { principles } from '#lib/content/studio.js';

	const slug = (s: string) =>
		s
			.toLowerCase()
			.replace(/[^a-z0-9]+/g, '-')
			.replace(/^-|-$/g, '');
</script>

<Seo
	title="Principles: Elseway Studio"
	description="The seven standards every Elseway Studio project is held to: useful before new, data ownership, no tracking, open code, honest money, small and maintained, responsible craft."
	path="/principles"
/>

<PageIntro title="The standards every project is held to.">
	<p>
		These are not aspirations. They decide what we build, what we refuse to build, and when a
		release is ready.
	</p>
</PageIntro>

<div class="frame pb-24">
	<ol class="border-b border-stone">
		{#each principles as p (p.title)}
			<li
				id={slug(p.title)}
				class="grid gap-3 border-t border-stone py-10 md:grid-cols-12 md:gap-8 md:py-12"
			>
				<h2 class="t-h2 text-[1.75rem]! md:col-span-5">{p.title}</h2>
				<div class="md:col-span-6 md:col-start-7">
					<p class="text-lg font-medium tracking-tight text-ink">{p.short}</p>
					<p class="mt-3 text-ink-soft">{p.body}</p>
				</div>
			</li>
		{/each}
	</ol>
</div>
