<script lang="ts">
	import { Mail } from '@lucide/svelte';
	import Seo from '#lib/components/Seo.svelte';
	import PageIntro from '#lib/components/PageIntro.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import { site } from '#lib/config/site.js';
</script>

<Seo
	title="Contact: Elseway Studio"
	description="How to reach Elseway Studio about its projects, contributions or collaboration."
	path="/contact"
/>

<PageIntro title="Get in touch.">
	<p>
		Questions about a project, an idea for a tool, or an interest in contributing are all welcome.
	</p>
</PageIntro>

<section class="frame pb-24" aria-label="Contact details">
	<div class="grid gap-6 md:grid-cols-2">
		<div class="rounded-2xl border border-stone bg-white p-6 sm:p-8">
			<h2 class="t-h3">Email</h2>
			{#if site.contactEmail}
				<p class="mt-2 text-ink-soft">We read everything and reply when we can.</p>
				<p class="mt-6 font-mono text-[0.9375rem]">{site.contactEmail}</p>
				<Button href={`mailto:${site.contactEmail}`} size="lg" class="mt-6">
					<Mail data-icon="inline-start" class="size-4" aria-hidden="true" />
					Write to us
				</Button>
			{:else}
				<p class="mt-2 text-ink-soft">
					A contact address is being set up and will be published here. Until then, the best way to
					reach us is through the studio’s public profiles.
				</p>
			{/if}
		</div>

		<div class="rounded-2xl border border-stone bg-white p-6 sm:p-8">
			<h2 class="t-h3">Elsewhere</h2>
			{#if site.social.length}
				<p class="mt-2 text-ink-soft">
					Issues, discussions and pull requests are welcome on our repositories.
				</p>
				<ul class="mt-6 divide-y divide-stone border-y border-stone">
					{#each site.social as link (link.href)}
						<li>
							<a
								href={link.href}
								rel="me"
								class="flex items-center justify-between py-3.5 font-medium text-ink hover:text-cobalt-deep"
							>
								<span>{link.label}</span>
								<span class="font-mono text-sm font-normal text-slate">
									{link.href.replace(/^https?:\/\//, '')}
								</span>
							</a>
						</li>
					{/each}
				</ul>
			{:else}
				<p class="mt-2 text-ink-soft">Public profiles will be listed here once they are live.</p>
			{/if}
		</div>
	</div>
	<p class="mt-8 max-w-2xl text-[0.9375rem] text-slate">
		This site has no contact form and does not store anything about your visit. See the <a
			class="link"
			href="/privacy"
		>
			privacy page
		</a> for details.
	</p>
</section>
