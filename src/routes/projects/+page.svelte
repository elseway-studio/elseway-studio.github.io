<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import PageIntro from '#lib/components/PageIntro.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import GithubIcon from '#lib/components/GithubIcon.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import { projects } from '#lib/content/projects.js';
	import { site } from '#lib/config/site.js';

	const listing = [
		['Status', 'In development, preview or available. Nothing is listed before it can be tried.'],
		['Source code', 'A public repository you can read, audit and build yourself.'],
		['Licence', 'Stated plainly, before the first release.'],
		['Platforms', 'Exactly where it runs today, not where it might run later.'],
		['Your data', 'Where your records live, and how to export them.'],
		['Paid options', 'If there are any, what they cost and why they exist.']
	];
</script>

<Seo
	title="Projects: Elseway Studio"
	description="Elseway Studio's projects. The first tools are in development and will be listed here once they can be downloaded and used."
	path="/projects"
/>

{#if projects.length}
	<PageIntro title="Projects">
		<p>Tools from Elseway Studio. Each one is open, documented and states where your data lives.</p>
	</PageIntro>
	<div class="frame space-y-6 pb-24">
		{#each projects as project (project.slug)}
			<ProjectCard {project} />
		{/each}
	</div>
{:else}
	<PageIntro title="Nothing to show yet, on purpose.">
		<p>
			Our first tools are being built. A project appears here when there is something you can
			actually download, read and use, not before.
		</p>
	</PageIntro>

	<section class="frame pb-20 md:pb-24" aria-label="Upcoming listings">
		<div class="rounded-2xl border border-stone bg-white p-6 sm:p-10">
			<div class="grid gap-10 lg:grid-cols-12">
				<div class="lg:col-span-4">
					<div class="grid w-fit grid-cols-4 gap-2.5" aria-hidden="true">
						{#each Array.from({ length: 12 }, (_, i) => i) as i (i)}
							<span
								class="size-10 rounded-[9px] sm:size-12 {i === 6
									? 'border-[1.5px] border-dashed border-slate bg-paper'
									: i === 1
										? 'bg-mint'
										: 'bg-stone-soft'}"
							></span>
						{/each}
					</div>
					<h2 class="t-h3 mt-8">What every listing will include</h2>
					<p class="mt-2 text-[0.9375rem] text-slate">
						The same facts for every project, so you can judge it before you install it.
					</p>
				</div>
				<dl class="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
					{#each listing as [label, body] (label)}
						<div class="border-t border-stone py-5">
							<dt class="t-label">{label}</dt>
							<dd class="mt-1.5 text-ink-soft">{body}</dd>
						</div>
					{/each}
				</dl>
			</div>
		</div>

		<div class="mt-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
			<p class="max-w-xl text-ink-soft">
				Want to know what kind of tools we mean? The <a class="link" href="/">home page</a> shows
				how we approach a familiar tool, and the <a class="link" href="/studio">studio page</a> explains
				how we choose what to build.
			</p>
			{#if site.githubUrl}
				<Button href={site.githubUrl} size="lg" variant="outline" class="shrink-0">
					<GithubIcon class="size-4" />
					Watch the work on GitHub
				</Button>
			{/if}
		</div>
	</section>
{/if}
