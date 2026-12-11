<script lang="ts">
	/** Approved Elseway mark (static/brand/elseway-mark.svg). Geometry unchanged. */
	let { class: className = '', title }: { class?: string; title?: string } = $props();
</script>

<svg
	class={className}
	viewBox="0 0 80 80"
	role={title ? 'img' : undefined}
	aria-label={title}
	aria-hidden={title ? undefined : 'true'}
>
	<path
		d="M16 49V28c0-7 5-12 12-12h25"
		fill="none"
		stroke="#4B63F6"
		stroke-width="10"
		stroke-linecap="round"
		stroke-linejoin="round"
	/>
	<path
		d="M29 64h23c7 0 12-5 12-12V31"
		fill="none"
		stroke="#A9DFC2"
		stroke-width="10"
		stroke-linecap="round"
		stroke-linejoin="round"
	/>
</svg>
