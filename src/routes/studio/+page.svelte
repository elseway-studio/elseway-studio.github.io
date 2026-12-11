<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import PageIntro from '#lib/components/PageIntro.svelte';
	import ProcessFlow from '#lib/components/ProcessFlow.svelte';
	import FundingModel from '#lib/components/FundingModel.svelte';

	const criteria = [
		['People already rely on it', 'The job is common and the need is proven by everyday use.'],
		[
			'The usual options get in the way',
			'Accounts, uploads, ads, subscriptions or complexity that the job does not require.'
		],
		[
			'A small version can do it well',
			'A focused first release covers the core job without cutting corners.'
		],
		[
			'It can run on your device',
			'Or, where it cannot, the hosted part is optional, minimal and clearly explained.'
		],
		[
			'We can maintain it',
			'Support, updates and running costs fit a small studio for the long term.'
		],
		[
			'It is ours to build',
			'Licences, data-provider terms and regulations allow an independent, original product.'
		]
	];

	const stack = [
		['Interface', 'Svelte, TypeScript, Tailwind CSS, shadcn-svelte'],
		['Tooling', 'Vite, pnpm'],
		['Desktop', 'Rust, Tauri'],
		['Data', 'SQLite and plain local files']
	];
</script>

<Seo
	title="Studio: Elseway Studio"
	description="Why Elseway Studio exists, how it chooses and builds everyday software, how it is funded, and the stack every project shares."
	path="/studio"
/>

<PageIntro title="A small studio for everyday software.">
	<p>
		Elseway Studio builds independent, open-source versions of the tools people use every day. We
		are not trying to reinvent categories. We are trying to make the familiar tool properly, and
		keep it that way.
	</p>
</PageIntro>

<section class="border-y border-stone bg-white" aria-label="Mission and vision">
	<div class="frame grid gap-10 py-16 md:grid-cols-2 md:gap-16 md:py-20">
		<p class="text-[1.375rem] leading-snug font-medium tracking-tight text-ink">
			We exist to make the everyday software people depend on trustworthy: open, private and built
			to last.
		</p>
		<p class="text-[1.375rem] leading-snug font-medium tracking-tight text-ink">
			We are working towards a set of focused tools that each do one job well, without ads,
			tracking, lock-in or needless complexity.
		</p>
	</div>
</section>

<section class="frame grid gap-10 py-20 md:py-24 lg:grid-cols-12" aria-labelledby="believe">
	<h2 id="believe" class="t-h2 lg:col-span-4">What we believe</h2>
	<div class="prose-es lg:col-span-7 lg:col-start-6">
		<p>
			<strong>The idea is rarely the hard part.</strong> Most useful software already exists in some form.
			What separates a good tool from a frustrating one is everything around the idea: how much it asks
			of you, where your data goes, and whether it is still working in five years.
		</p>
		<p>
			<strong>Fit matters more than features.</strong> People use the same kind of tool in different ways,
			languages, currencies and constraints. We build with those differences in mind instead of assuming
			one version suits everyone.
		</p>
		<p>
			<strong>Everything is built independently.</strong> Each project gets its own design, code, name
			and documentation. We learn from how people use existing tools; we do not reuse anyone else’s code,
			interface or brand.
		</p>
	</div>
</section>

<section class="border-t border-stone" aria-labelledby="process">
	<div class="frame py-20 md:py-24">
		<h2 id="process" class="t-h2 mb-14 max-w-xl">How a tool gets made</h2>
		<ProcessFlow detailed />
	</div>
</section>

<section class="bg-stone-soft" aria-labelledby="choose">
	<div class="frame grid gap-10 py-20 md:py-24 lg:grid-cols-12">
		<div class="lg:col-span-4">
			<h2 id="choose" class="t-h2">How we choose what to build</h2>
			<p class="mt-4 text-ink-soft">
				A project starts only when all six hold. If one stops holding, we say so and change course.
			</p>
		</div>
		<dl class="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
			{#each criteria as [title, body] (title)}
				<div class="border-t border-ink/15 py-5">
					<dt class="font-semibold tracking-tight">{title}</dt>
					<dd class="mt-1.5 text-[0.9375rem] text-ink-soft">{body}</dd>
				</div>
			{/each}
		</dl>
	</div>
</section>

<section class="frame py-20 md:py-24" aria-labelledby="funded">
	<div class="mb-12 grid gap-6 lg:grid-cols-12">
		<h2 id="funded" class="t-h2 lg:col-span-5">How the studio is funded</h2>
		<div class="prose-es lg:col-span-6 lg:col-start-7">
			<p>
				Free software still has costs: time, signing certificates, servers for anything hosted,
				support. We cover them without turning the people using our tools into the product.
			</p>
			<p>
				Code is public. Most projects are open source; a project that needs protection from
				straightforward commercial resale may use a source-available licence that keeps every line
				readable. Each project publishes its licence and paid options before its first release.
			</p>
		</div>
	</div>
	<FundingModel />
</section>

<section class="border-t border-stone bg-white" aria-labelledby="stack">
	<div class="frame grid gap-10 py-20 md:py-24 lg:grid-cols-12">
		<div class="lg:col-span-5">
			<h2 id="stack" class="t-h2">One stack for everything</h2>
			<p class="mt-4 text-ink-soft">
				Every project uses the same small set of tools. Fixes, components and lessons carry over,
				contributors only learn one setup, and each product stays light enough to run well on
				ordinary hardware.
			</p>
		</div>
		<dl class="lg:col-span-6 lg:col-start-7">
			{#each stack as [layer, tools] (layer)}
				<div class="grid grid-cols-[7rem_1fr] gap-4 border-t border-stone py-4 last:border-b">
					<dt class="t-label pt-0.5">{layer}</dt>
					<dd class="font-mono text-[0.875rem] text-ink">{tools}</dd>
				</div>
			{/each}
		</dl>
	</div>
</section>

<section class="frame grid gap-10 py-20 md:py-24 lg:grid-cols-12" aria-labelledby="small">
	<h2 id="small" class="t-h2 lg:col-span-4">Staying small, on purpose</h2>
	<div class="prose-es lg:col-span-7 lg:col-start-6">
		<p>
			A small studio cannot afford infrastructure it does not need, so we do not build it.
			Local-first tools have no servers to keep running for their core features. A shared stack
			means one set of dependencies to watch.
		</p>
		<p>
			Being small is not an excuse for lower standards. Accessibility, security reviews, careful
			licensing and clear documentation are part of every release, and we would rather ship fewer
			tools than ship them unfinished.
		</p>
		<p><a href="/principles">Read the principles we hold every project to</a>.</p>
	</div>
</section>
