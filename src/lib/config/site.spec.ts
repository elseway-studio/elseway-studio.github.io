import { describe, expect, it } from 'vitest';
import { absoluteUrl, createSiteConfig, parseEmail, parseHttpUrl } from './site.js';

describe('parseHttpUrl', () => {
	it('accepts http(s) URLs and strips trailing slashes', () => {
		expect(parseHttpUrl('https://example.org/')).toBe('https://example.org');
		expect(parseHttpUrl(' https://example.org/org/ ')).toBe('https://example.org/org');
	});

	it('rejects empty, malformed and non-web values', () => {
		expect(parseHttpUrl(undefined)).toBeUndefined();
		expect(parseHttpUrl('')).toBeUndefined();
		expect(parseHttpUrl('not a url')).toBeUndefined();
		expect(parseHttpUrl('javascript:alert(1)')).toBeUndefined();
		expect(parseHttpUrl('ftp://example.org')).toBeUndefined();
		expect(parseHttpUrl('http://localhost')).toBeUndefined();
	});
});

describe('parseEmail', () => {
	it('accepts a plain address', () => {
		expect(parseEmail(' hello@example.org ')).toBe('hello@example.org');
	});

	it('rejects malformed addresses', () => {
		expect(parseEmail('')).toBeUndefined();
		expect(parseEmail('hello')).toBeUndefined();
		expect(parseEmail('hello@example')).toBeUndefined();
		expect(parseEmail('a b@example.org')).toBeUndefined();
	});
});

describe('createSiteConfig', () => {
	it('hides everything optional when nothing is configured', () => {
		const config = createSiteConfig({});
		expect(config.siteUrl).toBeUndefined();
		expect(config.contactEmail).toBeUndefined();
		expect(config.githubUrl).toBeUndefined();
		expect(config.social).toEqual([]);
		expect(absoluteUrl('/studio', config)).toBeUndefined();
	});

	it('keeps only valid social links, in a stable order', () => {
		const config = createSiteConfig({
			PUBLIC_GITHUB_URL: 'https://example.org/gh',
			PUBLIC_LINKEDIN_URL: 'nope',
			PUBLIC_MASTODON_URL: 'https://example.social/@studio'
		});
		expect(config.social.map((s) => s.label)).toEqual(['GitHub', 'Mastodon']);
	});

	it('builds absolute URLs from the configured site URL', () => {
		const config = createSiteConfig({ PUBLIC_SITE_URL: 'https://example.org/' });
		expect(absoluteUrl('/', config)).toBe('https://example.org/');
		expect(absoluteUrl('/studio', config)).toBe('https://example.org/studio');
	});
});
