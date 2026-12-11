import tailwindcss from '@tailwindcss/vite';
import { defineConfig, loadEnv } from 'vite';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';

/**
 * Optional public configuration, read once at build time from the environment or `.env`.
 * Every value is optional; anything unset is simply hidden on the site.
 * See `.env.example` and `src/lib/config/site.ts`.
 */
const PUBLIC_KEYS = [
	'PUBLIC_SITE_URL',
	'PUBLIC_CONTACT_EMAIL',
	'PUBLIC_GITHUB_URL',
	'PUBLIC_LINKEDIN_URL',
	'PUBLIC_MASTODON_URL'
] as const;

export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, process.cwd(), 'PUBLIC_');
	const publicEnv = Object.fromEntries(
		PUBLIC_KEYS.map((key) => [key, (process.env[key] ?? env[key] ?? '').trim()])
	);

	return {
		define: {
			__PUBLIC_ENV__: JSON.stringify(publicEnv)
		},
		plugins: [
			tailwindcss(),
			sveltekit({
				compilerOptions: {
					// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
					runes: ({ filename }) =>
						filename.split(/[/\\]/).includes('node_modules') ? undefined : true
				},
				adapter: adapter({ strict: true, fallback: '404.html' })
			})
		],
		test: {
			expect: { requireAssertions: true },
			projects: [
				{
					extends: './vite.config.ts',
					test: {
						name: 'server',
						environment: 'node',
						include: ['src/**/*.{test,spec}.{js,ts}'],
						exclude: ['src/**/*.svelte.{test,spec}.{js,ts}']
					}
				}
			]
		}
	};
});
