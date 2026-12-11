<script lang="ts">
	import { page } from '$app/state';
	import { Button } from '#lib/components/ui/button/index.js';
</script>

<svelte:head>
	<title>{page.status === 404 ? 'Page not found' : 'Something went wrong'}: Elseway Studio</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="frame grid gap-10 py-24 md:py-32 lg:grid-cols-12">
	<div class="lg:col-span-7">
		<h1 class="t-h1">
			{page.status === 404 ? 'This page is somewhere else.' : 'Something went wrong.'}
		</h1>
		<p class="t-lead mt-6 max-w-lg">
			{page.status === 404
				? 'The address may have changed, or the page may never have existed. The links below are a good place to continue.'
				: 'Please try again in a moment.'}
		</p>
		<div class="mt-9 flex flex-wrap gap-3">
			<Button href="/" size="lg">Back to the home page</Button>
			<Button href="/studio" size="lg" variant="outline">About the studio</Button>
		</div>
	</div>
	<div
		class="hidden grid-cols-4 gap-3 self-center justify-self-end lg:col-span-4 lg:col-start-9 lg:grid"
		aria-hidden="true"
	>
		{#each Array.from({ length: 12 }, (_, i) => i) as i (i)}
			<span
				class="size-14 rounded-xl {i === 5
					? 'border-[1.5px] border-dashed border-slate'
					: i === 10
						? 'bg-cobalt'
						: 'bg-stone'}"
			></span>
		{/each}
	</div>
</section>
