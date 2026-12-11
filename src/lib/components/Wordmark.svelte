<script lang="ts">
	/**
	 * Approved Elseway Studio wordmark lockup (static/brand/elseway-wordmark.svg), inlined so the
	 * wordmark text renders in the bundled Inter. Geometry is unchanged from the brand file.
	 */
	let { class: className = '', title }: { class?: string; title?: string } = $props();
</script>

<svg
	class={className}
	viewBox="0 0 420 92"
	role={title ? 'img' : undefined}
	aria-label={title}
	aria-hidden={title ? undefined : 'true'}
>
	<g transform="translate(0 6)">
		<path
			d="M12 52V28c0-7 5-12 12-12h27"
			fill="none"
			stroke="#4B63F6"
			stroke-width="9"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
		<path
			d="M26 66h24c7 0 12-5 12-12V30"
			fill="none"
			stroke="#A9DFC2"
			stroke-width="9"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
	</g>
	<text
		x="88"
		y="54"
		fill="currentColor"
		font-family="'Inter Variable', Inter, Arial, sans-serif"
		font-size="48"
		font-weight="650"
		letter-spacing="-2"
	>
		elseway
	</text>
	<text
		x="91"
		y="79"
		fill="#66717D"
		font-family="'Inter Variable', Inter, Arial, sans-serif"
		font-size="13"
		font-weight="600"
		letter-spacing="7"
	>
		STUDIO
	</text>
</svg>
