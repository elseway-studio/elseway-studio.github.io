/**
 * Central, typed site configuration.
 *
 * Optional values come from `PUBLIC_*` environment variables at build time (see `.env.example`).
 * Nothing here is invented: an unset or malformed value resolves to `undefined`, and every
 * component that uses it hides itself instead of showing a placeholder.
 */

export type SocialLink = { label: string; href: string };

/** Returns a normalised http(s) URL without a trailing slash, or `undefined`. */
export function parseHttpUrl(value: string | undefined): string | undefined {
	if (!value) return undefined;
	try {
		const url = new URL(value.trim());
		if (url.protocol !== 'https:' && url.protocol !== 'http:') return undefined;
		if (!url.hostname.includes('.')) return undefined;
		return url.toString().replace(/\/+$/, '');
	} catch {
		return undefined;
	}
}

/** Returns a plausible email address, or `undefined`. Deliberately simple. */
export function parseEmail(value: string | undefined): string | undefined {
	if (!value) return undefined;
	const email = value.trim();
	return /^[^\s@<>()"',;:]+@[^\s@<>()"',;:]+\.[a-z]{2,}$/i.test(email) ? email : undefined;
}

export type RawPublicEnv = Partial<typeof __PUBLIC_ENV__>;

export function createSiteConfig(env: RawPublicEnv) {
	const githubUrl = parseHttpUrl(env.PUBLIC_GITHUB_URL);
	const social: SocialLink[] = [
		{ label: 'GitHub', href: githubUrl },
		{ label: 'LinkedIn', href: parseHttpUrl(env.PUBLIC_LINKEDIN_URL) },
		{ label: 'Mastodon', href: parseHttpUrl(env.PUBLIC_MASTODON_URL) }
	].filter((link): link is SocialLink => Boolean(link.href));

	return {
		name: 'Elseway Studio',
		shortName: 'Elseway',
		tagline: 'Familiar tools. Made properly.',
		description:
			'Elseway Studio builds the everyday software people already rely on, as open-source tools that keep your data yours and leave out ads, tracking and lock-in.',
		siteUrl: parseHttpUrl(env.PUBLIC_SITE_URL),
		contactEmail: parseEmail(env.PUBLIC_CONTACT_EMAIL),
		githubUrl,
		social
	};
}

export type SiteConfig = ReturnType<typeof createSiteConfig>;

export const site: SiteConfig = createSiteConfig(__PUBLIC_ENV__);

/** Absolute URL for a path when `PUBLIC_SITE_URL` is configured, otherwise `undefined`. */
export function absoluteUrl(path: string, config: SiteConfig = site): string | undefined {
	if (!config.siteUrl) return undefined;
	return `${config.siteUrl}${path === '/' ? '/' : path}`;
}
