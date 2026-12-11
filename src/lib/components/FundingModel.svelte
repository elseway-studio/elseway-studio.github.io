<script lang="ts">
	import { Check, Minus, X } from '@lucide/svelte';
	import { funding } from '#lib/content/studio.js';

	const icon = { free: Check, paid: Minus, never: X } as const;
	const iconClass = {
		free: 'bg-mint text-ink',
		paid: 'bg-stone text-ink',
		never: 'bg-ink text-paper'
	} as const;
</script>

<div class="grid border-t border-ink/80 md:grid-cols-3">
	{#each funding as col, i (col.title)}
		{@const Icon = icon[col.tone]}
		<section
			class="border-b border-stone py-8 md:border-b-0 md:py-10 {i > 0
				? 'md:border-l md:pl-8'
				: ''} {i < funding.length - 1 ? 'md:pr-8' : ''}"
			aria-labelledby="funding-{col.tone}"
		>
			<h3 id="funding-{col.tone}" class="t-h3">{col.title}</h3>
			<p class="mt-1 text-[0.9375rem] text-ink-soft">{col.note}</p>
			<ul class="mt-6 space-y-3">
				{#each col.items as item (item)}
					<li class="flex gap-3 text-[0.9375rem] leading-snug">
						<span
							class="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-[5px] {iconClass[
								col.tone
							]}"
						>
							<Icon class="size-3.5" strokeWidth={2.5} aria-hidden="true" />
						</span>
						<span>{item}</span>
					</li>
				{/each}
			</ul>
		</section>
	{/each}
</div>
