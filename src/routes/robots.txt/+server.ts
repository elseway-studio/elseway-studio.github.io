import { absoluteUrl } from '#lib/config/site.js';

export const prerender = true;

export function GET() {
	const sitemap = absoluteUrl('/sitemap.xml');
	const body = ['User-agent: *', 'Allow: /', 'Disallow: /legal', sitemap && `Sitemap: ${sitemap}`]
		.filter(Boolean)
		.join('\n');
	return new Response(`${body}\n`, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
