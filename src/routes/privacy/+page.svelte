<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import PageIntro from '#lib/components/PageIntro.svelte';
	import { site } from '#lib/config/site.js';
</script>

<Seo
	title="Privacy: Elseway Studio"
	description="How the Elseway Studio website handles data: no cookies, no analytics, no tracking, no forms."
	path="/privacy"
/>

<PageIntro title="Privacy">
	<p>The short version: this website does not try to learn anything about you.</p>
</PageIntro>

<div class="frame pb-24">
	<div class="prose-es">
		<p class="text-sm text-slate">
			Applies to this website only. Each project publishes its own privacy notes.
		</p>

		<h2>What this site does not do</h2>
		<ul>
			<li>It sets no cookies and uses no local storage.</li>
			<li>It runs no analytics, session recording, advertising pixels or tracking scripts.</li>
			<li>
				It loads no third-party content: fonts, images and code are served from the same place as
				the pages.
			</li>
			<li>
				It has no accounts, forms or newsletter sign-up, so it does not collect personal data.
			</li>
		</ul>

		<h2>Hosting logs</h2>
		<p>
			Like any website, this one is served by a hosting provider. Hosting providers typically keep
			short-lived technical logs, such as IP addresses, requested pages and browser information, to
			operate and secure their service. What is logged, and for how long, depends on the provider.
		</p>
		<!-- TODO before launch: name the hosting provider, link its privacy policy and state its log retention. -->
		<p>
			<strong>Before launch:</strong> the hosting provider and its log retention will be named here.
		</p>

		<h2>Links to other sites</h2>
		<p>
			When you follow a link to another site, such as a code repository, that site’s own privacy
			practices apply.
		</p>

		<h2>Contact</h2>
		{#if site.contactEmail}
			<p>
				Questions about privacy can be sent to <a href={`mailto:${site.contactEmail}`}>
					{site.contactEmail}
				</a>.
			</p>
		{:else}
			<p>
				A contact address for privacy questions will be published on our
				<a href="/contact">contact page</a>.
			</p>
		{/if}

		<p class="pt-6 text-sm text-slate">
			This page describes the site as built. It has not been reviewed by a lawyer.
		</p>
	</div>
</div>
