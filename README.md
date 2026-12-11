# Elseway Studio website

The public website of Elseway Studio: a small, fully static site built with SvelteKit, Svelte 5, TypeScript, Vite, Tailwind CSS and shadcn-svelte. Every page is prerendered to plain HTML. There is no server, database, CMS, analytics or tracking.

## Prerequisites

- Node.js 22 or newer (developed on Node 26)
- pnpm 10 (`npm install -g pnpm`, or `corepack enable` on Node versions that ship Corepack)

## Commands

| Task                      | Command        |
| ------------------------- | -------------- |
| Install dependencies      | `pnpm install` |
| Start the dev server      | `pnpm dev`     |
| Type-check                | `pnpm check`   |
| Lint and check formatting | `pnpm lint`    |
| Format                    | `pnpm format`  |
| Unit tests                | `pnpm test`    |
| Production build          | `pnpm build`   |
| Preview the build         | `pnpm preview` |

The build writes static files to **`build/`**. The build fails if any internal link points to a page or file that does not exist.

## Routes

| Path                          | Purpose                                                                               |
| ----------------------------- | ------------------------------------------------------------------------------------- |
| `/`                           | What the studio makes, the approach, funding model, process and principles            |
| `/studio`                     | Mission, vision, beliefs, process, how projects are chosen, funding, stack            |
| `/projects`                   | Project listing. Empty for now, with an explanation of what each listing will include |
| `/principles`                 | The seven standards every project is held to                                          |
| `/contact`                    | Email and profiles, each shown only when configured                                   |
| `/privacy`                    | The site's actual data practices                                                      |
| `/legal`                      | Pre-launch legal notice template (`noindex`, not linked anywhere)                     |
| `/robots.txt`, `/sitemap.xml` | Generated at build time                                                               |

## Configuration

All configuration is optional and public. Copy `.env.example` to `.env`, or set the variables in your host's build environment. Values are read **at build time**, so rebuild after changing them.

| Variable                                     | Effect when set                                                                                                                                            |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PUBLIC_SITE_URL`                            | Canonical links, absolute Open Graph URLs, sitemap entries, JSON-LD `url`. Leave unset until the domain is real.                                           |
| `PUBLIC_CONTACT_EMAIL`                       | "Get in touch" in the header and closing section; email and `mailto:` action on `/contact`; footer link.                                                   |
| `PUBLIC_GITHUB_URL`                          | GitHub buttons in the header, hero, closing section and `/projects`; footer and `/contact` links. The organisation is `https://github.com/elseway-studio`. |
| `PUBLIC_LINKEDIN_URL`, `PUBLIC_MASTODON_URL` | Footer and `/contact` links (Mastodon gets `rel="me"`).                                                                                                    |

Values that are not valid `http(s)` URLs or email addresses are ignored rather than shown. Parsing lives in `src/lib/config/site.ts` and is covered by `src/lib/config/site.spec.ts`.

### Adding the contact email and social links

1. Set `PUBLIC_CONTACT_EMAIL` (and any profile URLs) in the build environment.
2. Rebuild. The contact actions and links appear automatically; nothing else needs editing.

## Project structure

```text
src/
  lib/
    components/       Header, Footer, TileField, SameJob, FundingModel, ProcessFlow, Seo, …
    components/ui/    shadcn-svelte components (button), tuned to the brand
    config/site.ts    typed, validated public configuration
    content/          navigation, projects (typed, empty), shared studio copy
  routes/             one folder per page; layout.css holds the brand tokens
static/
  brand/              approved logo SVGs (do not edit their geometry)
  og.png, favicon.svg, icons, site.webmanifest
```

Brand tokens (the seven brand colours, type scale, radii) are CSS custom properties in `src/routes/layout.css`, exposed to Tailwind as `ink`, `cobalt`, `cobalt-deep`, `mint`, `slate`, `stone`, `stone-soft` and `paper`. Fonts (Inter, JetBrains Mono) are bundled from Fontsource, so the site makes no third-party requests.

## Adding a project

Projects live in `src/lib/content/projects.ts`. While the list is empty, `/projects` shows the "nothing to show yet" state. To publish a project:

1. Add an entry with only facts that are true today: name, one-sentence summary, status, and (once they exist) platforms, licence, where data lives, source URL and download URL.
2. Use `status: 'In development'` until there is something people can actually use, then `'Preview'`, then `'Available'`.
3. Rebuild. The project card renders automatically. If the project gets its own page, add a route under `src/routes/projects/<slug>/` and link to it from the card.

## Deployment

The output in `build/` is plain static files and works on any static host. Pages are written as `studio.html`, `projects.html` and so on, and linked without the extension. Most static hosts serve `/studio` from `studio.html` automatically. If yours does not, set `trailingSlash = 'always'` in `src/routes/+layout.ts` to emit `studio/index.html` instead.

`build/404.html` is the not-found page. Point your host's custom 404 setting at it if it does not pick it up on its own.

The site assumes it is served from the domain root. To serve it from a sub-path, set `paths.base` in `vite.config.ts`, wrap internal links in `resolve()` from `$app/paths`, and re-enable the `svelte/no-navigation-without-resolve` lint rule.

### GitHub Pages (current setup)

The site is published at **https://elseway-studio.github.io** by `.github/workflows/deploy.yml`. The repository is named `elseway-studio.github.io`, which makes it the organisation's root Pages site, so no base path is needed.

- **Every push to `main`** runs lint, type-check and tests, builds the site and deploys it.
- **Pull requests** run the same checks and build, without deploying.
- **Manual runs** are available from the Actions tab (`workflow_dispatch`).
- **Configuration** comes from repository variables (Settings → Secrets and variables → Actions → Variables) named like the environment variables above. `PUBLIC_SITE_URL` defaults to the Pages URL and `PUBLIC_GITHUB_URL` to the organisation; everything else is hidden until set.
- **Pages source** must be set to "GitHub Actions" (Settings → Pages).

### Other static hosts

1. Set the environment variables above in the host's build settings.
2. Build command `pnpm build`, output directory `build`.
3. Deploy and check every route, `robots.txt` and `sitemap.xml` on the live domain.

## Before launch

- [ ] **Custom domain (optional)**: the site already runs at https://elseway-studio.github.io. To move to your own domain, add it under Settings → Pages and set the `PUBLIC_SITE_URL` repository variable to match.
- [ ] **Contact**: set `PUBLIC_CONTACT_EMAIL` to a monitored address.
- [ ] **Profiles**: set `PUBLIC_LINKEDIN_URL` / `PUBLIC_MASTODON_URL` repository variables for any real profiles.
- [ ] **Privacy page**: name the hosting provider (GitHub Pages), link its privacy policy and state its log retention (search `TODO before launch` in `src/routes/privacy/+page.svelte`).
- [ ] **Legal notice**: fill in the real entity details in `src/routes/legal/+page.svelte`, have them checked for your jurisdiction, remove `noindex`, remove `Disallow: /legal` from `src/routes/robots.txt/+server.ts`, add `/legal` to the sitemap and link it from the footer.
- [ ] **Name clearance**: "Elseway Studio" is a working name. Check trademarks, company registries and domains in the markets you care about.
- [ ] **Funding model**: the "Always free / Paid, when it costs us / Never" commitments on the site are public promises. Confirm they match how the studio will actually operate.
