<script lang="ts">
	import './layout.css';
	import type { LayoutProps } from './$types';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';

	let { children }: LayoutProps = $props();
</script>

<a
	href="#main"
	class="fixed top-2 left-2 z-50 -translate-y-20 rounded-md bg-ink px-4 py-2 text-sm font-medium text-paper focus:translate-y-0"
>
	Skip to content
</a>

<div class="flex min-h-dvh flex-col">
	<Header />
	<main id="main" tabindex="-1" class="flex-1 outline-none">
		{@render children()}
	</main>
	<Footer />
</div>
