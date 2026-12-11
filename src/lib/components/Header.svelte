<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { Menu, X } from '@lucide/svelte';
	import { primaryNav } from '#lib/content/navigation.js';
	import { site } from '#lib/config/site.js';
	import Wordmark from './Wordmark.svelte';
	import Mark from './Mark.svelte';
	import GithubIcon from './GithubIcon.svelte';

	let open = $state(false);
	let toggle = $state<HTMLButtonElement | null>(null);

	afterNavigate(() => {
		open = false;
	});

	function isCurrent(href: string) {
		return page.url.pathname === href || page.url.pathname.startsWith(`${href}/`);
	}

	function onkeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && open) {
			open = false;
			toggle?.focus();
		}
	}
</script>

<svelte:window {onkeydown} />

<header class="sticky top-0 z-40 border-b border-stone bg-paper">
	<div class="frame flex h-16 items-center justify-between gap-6">
		<a
			href="/"
			class="-ml-1 flex shrink-0 items-center rounded-md p-1"
			aria-label="Elseway Studio, home"
		>
			<Wordmark class="hidden h-10 w-auto text-ink sm:block" />
			<Mark class="size-9 sm:hidden" />
		</a>

		<nav aria-label="Main" class="hidden md:block">
			<ul class="flex items-center gap-1">
				{#each primaryNav as item (item.href)}
					<li>
						<a
							href={item.href}
							aria-current={isCurrent(item.href) ? 'page' : undefined}
							class="relative rounded-md px-3 py-2 text-[0.9375rem] text-ink-soft transition-colors duration-200 hover:text-ink aria-[current=page]:text-ink aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-3 aria-[current=page]:after:-bottom-[13px] aria-[current=page]:after:h-0.5 aria-[current=page]:after:rounded-full aria-[current=page]:after:bg-cobalt"
						>
							{item.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<div class="flex items-center gap-2">
			{#if site.contactEmail}
				<a
					href="/contact"
					class="hidden h-9 items-center rounded-md bg-cobalt px-3.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-cobalt-deep md:inline-flex"
				>
					Get in touch
				</a>
			{:else if site.githubUrl}
				<a
					href={site.githubUrl}
					class="hidden h-9 items-center gap-2 rounded-md border border-ink/15 bg-white px-3.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink/30 md:inline-flex"
				>
					<GithubIcon class="size-4" />
					GitHub
				</a>
			{/if}

			<button
				bind:this={toggle}
				type="button"
				class="inline-flex size-10 items-center justify-center rounded-md text-ink hover:bg-stone-soft md:hidden"
				aria-expanded={open}
				aria-controls="mobile-nav"
				onclick={() => (open = !open)}
			>
				{#if open}<X class="size-5" aria-hidden="true" />{:else}<Menu
						class="size-5"
						aria-hidden="true"
					/>{/if}
				<span class="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
			</button>
		</div>
	</div>

	<nav
		id="mobile-nav"
		aria-label="Main"
		class="border-t border-stone bg-paper md:hidden"
		hidden={!open}
	>
		<ul class="frame flex flex-col py-3">
			{#each primaryNav as item (item.href)}
				<li>
					<a
						href={item.href}
						aria-current={isCurrent(item.href) ? 'page' : undefined}
						class="flex items-center justify-between border-b border-stone/70 py-3.5 text-lg font-medium tracking-tight text-ink aria-[current=page]:text-cobalt-deep"
					>
						{item.label}
					</a>
				</li>
			{/each}
			{#if site.contactEmail}
				<li class="pt-4 pb-2">
					<a
						href="/contact"
						class="flex h-12 items-center justify-center rounded-lg bg-cobalt font-medium text-white"
					>
						Get in touch
					</a>
				</li>
			{:else if site.githubUrl}
				<li class="pt-4 pb-2">
					<a
						href={site.githubUrl}
						class="flex h-12 items-center justify-center gap-2 rounded-lg border border-ink/15 bg-white font-medium text-ink"
					>
						<GithubIcon class="size-4" /> Follow on GitHub
					</a>
				</li>
			{/if}
		</ul>
	</nav>
</header>
