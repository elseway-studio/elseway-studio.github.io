<script lang="ts">
	import { stages } from '#lib/content/studio.js';

	let { detailed = false }: { detailed?: boolean } = $props();
</script>

<ol class="flow relative grid gap-0 lg:grid-cols-5 lg:gap-6">
	{#each stages as stage, i (stage.name)}
		<li class="relative grid grid-cols-[1.5rem_1fr] gap-x-4 pb-8 last:pb-0 lg:block lg:pb-0">
			<span
				class="node relative z-10 mt-1 block size-4 rounded-[5px] border-2 border-ink lg:mt-0 {i ===
				0
					? 'bg-mint'
					: i === stages.length - 1
						? 'border-cobalt bg-cobalt'
						: 'bg-paper'}"
				aria-hidden="true"
			></span>
			<div class="lg:mt-6">
				<h3 class="t-h3">{stage.name}</h3>
				<p class="mt-1.5 text-[0.9375rem] leading-snug text-ink-soft">{stage.summary}</p>
				{#if detailed}
					<p class="mt-3 text-[0.9375rem] text-slate">{stage.detail}</p>
				{/if}
			</div>
		</li>
	{/each}
</ol>

<style>
	/* The route line: vertical on small screens, horizontal from lg up. */
	.flow li:not(:last-child)::before {
		content: '';
		position: absolute;
		left: calc(0.5rem - 0.75px);
		top: 1.25rem;
		bottom: 0.25rem;
		width: 1.5px;
		background: var(--ink);
		opacity: 0.6;
	}
	@media (min-width: 64rem) {
		.flow li:not(:last-child)::before {
			left: 1.5rem;
			right: -1.5rem;
			top: calc(0.5rem - 0.75px);
			bottom: auto;
			width: auto;
			height: 1.5px;
		}
	}
</style>
