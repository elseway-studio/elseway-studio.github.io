<script lang="ts">
	import { footerNav } from '#lib/content/navigation.js';
	import { site } from '#lib/config/site.js';
	import Wordmark from './Wordmark.svelte';

	const year = new Date().getFullYear();
</script>

<footer class="border-t border-stone bg-paper">
	<div class="frame grid gap-10 py-14 md:grid-cols-12 md:py-16">
		<div class="md:col-span-5">
			<a href="/" class="-ml-1 inline-flex rounded-md p-1" aria-label="Elseway Studio, home">
				<Wordmark class="h-11 w-auto text-ink" />
			</a>
			<p class="mt-4 max-w-sm text-[0.9375rem] text-slate">
				An independent studio building everyday software in the open: free at its core, private by
				design, made to last.
			</p>
		</div>

		<nav aria-label="Footer" class="md:col-span-3 md:col-start-7">
			<p class="t-label mb-3">Site</p>
			<ul class="space-y-2">
				{#each footerNav as item (item.href)}
					<li>
						<a class="link text-[0.9375rem] no-underline hover:underline" href={item.href}>
							{item.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		{#if site.social.length || site.contactEmail}
			<div class="md:col-span-3">
				<p class="t-label mb-3">Elsewhere</p>
				<ul class="space-y-2">
					{#if site.contactEmail}
						<li>
							<a
								class="link text-[0.9375rem] no-underline hover:underline"
								href={`mailto:${site.contactEmail}`}
							>
								{site.contactEmail}
							</a>
						</li>
					{/if}
					{#each site.social as link (link.href)}
						<li>
							<a
								class="link text-[0.9375rem] no-underline hover:underline"
								href={link.href}
								rel="me"
							>
								{link.label}
							</a>
						</li>
					{/each}
				</ul>
			</div>
		{/if}
	</div>
	<div
		class="frame flex flex-col gap-2 border-t border-stone py-6 text-sm text-slate sm:flex-row sm:justify-between"
	>
		<p>© {year} Elseway Studio</p>
		<p>No cookies, no analytics, no tracking on this site.</p>
	</div>
</footer>
