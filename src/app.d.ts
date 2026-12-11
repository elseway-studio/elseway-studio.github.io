// See https://svelte.dev/docs/kit/types#app.d.ts
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}

	/** Optional public settings injected at build time by `vite.config.ts`. */
	const __PUBLIC_ENV__: Record<
		| 'PUBLIC_SITE_URL'
		| 'PUBLIC_CONTACT_EMAIL'
		| 'PUBLIC_GITHUB_URL'
		| 'PUBLIC_LINKEDIN_URL'
		| 'PUBLIC_MASTODON_URL',
		string
	>;
}

export {};
