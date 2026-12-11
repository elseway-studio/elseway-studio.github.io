<script lang="ts">
	import type { Attachment } from 'svelte/attachments';

	/** One generic everyday job, done two ways. Deliberately not tied to a product category. */
	const usual = [
		'Create an account before you can start',
		'Send your files or records to someone else’s servers',
		'Work around ads, queues and upgrade prompts',
		'Hit a limit that only a subscription removes',
		'Ask for an export when you want to leave'
	];

	const proper = [
		'Open the app and start',
		'Your work stays on your device',
		'The whole tool, with nothing in the way',
		'Export at any time, in open formats'
	];

	/**
	 * Draws the strike lines when the panel scrolls into view. Without JavaScript, or with reduced
	 * motion, the lines are simply already drawn.
	 */
	const strikeOnView: Attachment<HTMLElement> = (node) => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const rect = node.getBoundingClientRect();
		if (rect.top < innerHeight * 0.85) return;
		node.dataset.armed = '';
		const io = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				node.dataset.inview = '';
				io.disconnect();
			},
			{ rootMargin: '0px 0px -20% 0px' }
		);
		io.observe(node);
		return () => io.disconnect();
	};
</script>

<figure class="m-0">
	<div
		{@attach strikeOnView}
		class="specimen grid overflow-hidden rounded-2xl border border-stone bg-white md:grid-cols-2"
	>
		<div class="border-b border-stone p-6 sm:p-8 md:border-r md:border-b-0">
			<h3 class="t-label flex items-center justify-between">
				<span>The usual version</span>
				<span>{usual.length} steps</span>
			</h3>
			<ol class="mt-5 space-y-3.5">
				{#each usual as step, i (step)}
					<li class="flex gap-3 text-slate">
						<span class="mt-[0.55rem] size-2 shrink-0 rounded-[3px] bg-stone"></span>
						<span class="strike" style:--i={i}>{step}</span>
					</li>
				{/each}
			</ol>
		</div>
		<div class="bg-paper/60 p-6 sm:p-8">
			<h3 class="t-label flex items-center justify-between">
				<span class="text-ink">Made properly</span>
				<span>{proper.length} steps</span>
			</h3>
			<ol class="route-list mt-5 space-y-3.5">
				{#each proper as step, i (step)}
					<li class="relative flex gap-3 font-medium text-ink">
						<span
							class="relative z-10 mt-[0.45rem] size-3 shrink-0 rounded-[4px] {i ===
							proper.length - 1
								? 'bg-cobalt'
								: 'bg-mint'}"
						></span>
						<span>{step}</span>
					</li>
				{/each}
			</ol>
		</div>
	</div>
	<figcaption class="mt-4 text-sm text-slate">
		A general picture of how we approach any everyday tool, not a specific product.
	</figcaption>
</figure>

<style>
	.strike {
		background-image: linear-gradient(var(--slate), var(--slate));
		background-repeat: no-repeat;
		background-position: 0 58%;
		background-size: 100% 1px;
	}
	.specimen:global([data-armed]) .strike {
		background-size: 0% 1px;
	}
	.specimen:global([data-armed][data-inview]) .strike {
		background-size: 100% 1px;
		transition: background-size 220ms var(--ease-out-expo);
		transition-delay: calc(120ms + var(--i) * 90ms);
	}
	@media print {
		.specimen .strike {
			background-size: 100% 1px !important;
		}
	}
	.route-list li:not(:last-child)::before {
		content: '';
		position: absolute;
		left: calc(0.375rem - 0.5px);
		top: 1.1rem;
		bottom: -1.3rem;
		width: 1px;
		background: var(--ink);
		opacity: 0.35;
	}
</style>
