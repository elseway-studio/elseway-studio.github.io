<script lang="ts">
	import type { Project } from '#lib/content/projects.js';

	let { project }: { project: Project } = $props();

	const meta = $derived(
		[
			['Status', project.status],
			['Platforms', project.platforms],
			['Licence', project.licence],
			['Your data', project.dataLocation]
		].filter((row): row is [string, string] => Boolean(row[1]))
	);
</script>

<article class="rounded-2xl border border-stone bg-white p-6 sm:p-8">
	<h3 class="t-h2">{project.name}</h3>
	<p class="t-lead mt-3 max-w-2xl">{project.summary}</p>
	<dl class="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
		{#each meta as [label, value] (label)}
			<div class="border-t border-stone pt-3">
				<dt class="t-label">{label}</dt>
				<dd class="mt-0.5">{value}</dd>
			</div>
		{/each}
	</dl>
	{#if project.url || project.sourceUrl}
		<p class="mt-6 flex flex-wrap gap-x-6 gap-y-2">
			{#if project.url}<a class="link font-medium" href={project.url}>Get {project.name}</a>{/if}
			{#if project.sourceUrl}<a class="link font-medium" href={project.sourceUrl}>
					{project.name} source code
				</a>{/if}
		</p>
	{/if}
</article>
