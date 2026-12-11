<script lang="ts">
	import { absoluteUrl, site } from '#lib/config/site.js';

	let {
		title,
		description,
		path,
		noindex = false
	}: { title: string; description: string; path: `/${string}`; noindex?: boolean } = $props();

	const canonical = $derived(absoluteUrl(path));
	const image = $derived(absoluteUrl('/og.png') ?? '/og.png');
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	{#if canonical}
		<link rel="canonical" href={canonical} />
		<meta property="og:url" content={canonical} />
	{/if}
	{#if noindex}
		<meta name="robots" content="noindex" />
	{/if}
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="Elseway Studio: Familiar tools. Made properly." />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />
</svelte:head>
