<script lang="ts">
	import type { Snippet } from 'svelte';

	let { title, children }: { title: string; children?: Snippet } = $props();
</script>

<div class="frame pt-16 pb-12 md:pt-24 md:pb-16">
	<h1 class="t-h1 max-w-4xl">{title}</h1>
	{#if children}
		<div class="t-lead mt-6 max-w-2xl">{@render children()}</div>
	{/if}
</div>
