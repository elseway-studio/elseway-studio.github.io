<script lang="ts">
	/**
	 * The Elseway tile field: a quiet grid of Stone tiles where one Mint tile and one Cobalt tile
	 * are joined by a route, a useful pattern carried somewhere new. Decorative only.
	 * Motion: on first paint the route draws and the Cobalt tile settles one cell into place.
	 */
	let { class: className = '' }: { class?: string } = $props();

	const COLS = 8;
	const ROWS = 6;
	const SIZE = 64;
	const GAP = 14;
	const STEP = SIZE + GAP;

	// Cells left empty so the field breathes, plus the three special cells.
	const empty = new Set(['0-0', '1-0', '0-1', '2-0', '0-2', '7-5', '6-5', '0-5', '3-5']);
	const mint = { c: 1, r: 4 };
	const transit = { c: 3, r: 4 };
	const cobalt = { c: 5, r: 1 };
	const special = new Set([
		`${mint.c}-${mint.r}`,
		`${transit.c}-${transit.r}`,
		`${cobalt.c}-${cobalt.r}`
	]);

	// Tone deepens from the lower left (where the route starts) towards the upper right (where it
	// arrives), so the field reads as carried somewhere rather than as a static grid.
	const tiles: { x: number; y: number; fill: string }[] = [];
	for (let r = 0; r < ROWS; r++) {
		for (let c = 0; c < COLS; c++) {
			const key = `${c}-${r}`;
			if (empty.has(key) || special.has(key)) continue;
			const t = (c + (ROWS - 1 - r)) / (COLS + ROWS - 2); // 0 = lower left, 1 = upper right
			const jitter = ((c * 7 + r * 13) % 5) / 40; // small, deterministic variation
			const mix = Math.round(Math.min(1, Math.max(0, 0.15 + t * 0.85 + jitter - 0.05)) * 100);
			tiles.push({
				x: c * STEP,
				y: r * STEP,
				fill: `color-mix(in oklab, var(--stone) ${mix}%, var(--paper))`
			});
		}
	}

	const cx = (c: number) => c * STEP + SIZE / 2;
	const cy = (r: number) => r * STEP + SIZE / 2;
	const R = 22;
	// Route: from the Mint tile, along the row, through the transit tile, then up to Cobalt.
	const route = `M ${cx(mint.c)} ${cy(mint.r)} H ${cx(cobalt.c) - R} q ${R} 0 ${R} ${-R} V ${cy(cobalt.r)}`;

	const width = COLS * STEP - GAP;
	const height = ROWS * STEP - GAP;
</script>

<svg
	class={className}
	viewBox="0 0 {width} {height}"
	aria-hidden="true"
	focusable="false"
	preserveAspectRatio="xMinYMid meet"
>
	{#each tiles as t, i (i)}
		<rect x={t.x} y={t.y} width={SIZE} height={SIZE} rx="12" fill={t.fill} />
	{/each}

	<path class="route" d={route} fill="none" stroke="var(--ink)" stroke-width="2" pathLength="1" />

	<rect
		x={transit.c * STEP + 1}
		y={transit.r * STEP + 1}
		width={SIZE - 2}
		height={SIZE - 2}
		rx="12"
		fill="var(--paper)"
		stroke="var(--slate)"
		stroke-width="1.5"
		stroke-dasharray="5 5"
	/>
	<rect x={mint.c * STEP} y={mint.r * STEP} width={SIZE} height={SIZE} rx="12" fill="var(--mint)" />
	<g class="arrive">
		<rect
			x={cobalt.c * STEP}
			y={cobalt.r * STEP}
			width={SIZE}
			height={SIZE}
			rx="12"
			fill="var(--cobalt)"
		/>
	</g>

	<circle cx={cx(mint.c)} cy={cy(mint.r)} r="5" fill="var(--ink)" />
	<circle
		cx={cx(transit.c)}
		cy={cy(transit.r)}
		r="4"
		fill="var(--paper)"
		stroke="var(--ink)"
		stroke-width="2"
	/>
	<circle class="end" cx={cx(cobalt.c)} cy={cy(cobalt.r)} r="5" fill="var(--white)" />
</svg>

<style>
	.route {
		stroke-dasharray: 1;
		stroke-dashoffset: 0;
	}
	@media (prefers-reduced-motion: no-preference) {
		.route {
			animation: draw 900ms var(--ease-out-expo) 100ms both;
		}
		.arrive {
			animation: arrive 700ms var(--ease-out-expo) 250ms both;
		}
		.end {
			animation: fade 240ms ease-out 700ms both;
		}
	}
	@keyframes draw {
		from {
			stroke-dashoffset: 1;
		}
	}
	@keyframes arrive {
		from {
			transform: translateX(-78px);
			opacity: 0.35;
		}
	}
	@keyframes fade {
		from {
			opacity: 0;
		}
	}
</style>
