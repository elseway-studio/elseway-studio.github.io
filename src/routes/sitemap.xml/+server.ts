import { absoluteUrl } from '#lib/config/site.js';

export const prerender = true;

/** Public, indexable routes. `/legal` is excluded until it holds real details. */
const routes = ['/', '/studio', '/projects', '/principles', '/contact', '/privacy'] as const;

export function GET() {
	// Sitemaps require absolute URLs, so entries are only emitted once PUBLIC_SITE_URL is set.
	const urls = routes
		.map((path) => absoluteUrl(path))
		.filter((loc): loc is string => Boolean(loc))
		.map((loc) => `\t<url><loc>${loc}</loc></url>`)
		.join('\n');

	const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}${urls ? '\n' : ''}</urlset>\n`;
	return new Response(body, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
}
