<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import PageIntro from '#lib/components/PageIntro.svelte';

	/*
	 * PRE-LAUNCH TEMPLATE. Not linked from navigation and marked noindex.
	 * Fill in real details (see README → "Before launch"), then link it from the footer.
	 */
	const fields = [
		['Legal name', 'TODO before launch: registered name of the legal entity'],
		['Legal form', 'TODO before launch: e.g. sole proprietorship, association, company'],
		['Address', 'TODO before launch: registered postal address'],
		['Registration', 'TODO before launch: registry and number, if applicable'],
		['VAT number', 'TODO before launch: if applicable'],
		['Responsible person', 'TODO before launch: name of the person responsible for content'],
		['Contact', 'TODO before launch: a monitored email address']
	];
</script>

<Seo
	title="Legal notice: Elseway Studio"
	description="Legal notice for the Elseway Studio website (pre-launch template)."
	path="/legal"
	noindex
/>

<PageIntro title="Legal notice">
	<p>This page is a pre-launch template. The details below have not been filled in yet.</p>
</PageIntro>

<div class="frame pb-24">
	<dl class="max-w-3xl border-b border-stone">
		{#each fields as [label, value] (label)}
			<div class="grid gap-1 border-t border-stone py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
				<dt class="font-medium">{label}</dt>
				<dd class="font-mono text-[0.875rem] text-slate">{value}</dd>
			</div>
		{/each}
	</dl>
	<div class="prose-es mt-10">
		<h2>Liability for content and links</h2>
		<p>
			TODO before launch: add the liability and link disclaimers required in the jurisdiction where
			the studio is registered, reviewed by someone qualified to do so.
		</p>
	</div>
</div>
