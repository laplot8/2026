# Deploying For Kiran

The existing Git repository is prepared for Vercel's Git integration. Public origin: **https://forkiran.com**. The selected GitHub target is the existing private repository **laplot8/2026**, configured as remote `laplot8`, with default branch `main`. The separate `origin` remote is retained; do not push to it accidentally. Local validation is not a deployment or a GitHub-hosted CI result.

## Done in code

- `config/deployment.mjs` centralizes the canonical origin, indexing, Analytics and Google verification policy. `NEXT_PUBLIC_SITE_URL` overrides the single approved fallback. MetadataBase, canonicals, OG/X images, JSON-LD, robots and sitemap all derive from it.
- Vercel Production is index/follow. Preview and unclassified/local environments are noindex/follow through metadata and an HTTP X-Robots-Tag; they expose an empty sitemap. Robots permits crawling so crawlers can read noindex. Noindex is not access control: use Vercel Deployment Protection for private previews.
- Vercel's `VERCEL_ENV` takes priority over local `SITE_ENV`. Development always remains noindex. The browser time simulation remains development-only, including when someone adds preview query parameters to a production-built Preview Deployment.
- The standard `npm run build` validates configuration before building and checks actual generated HTML, schema, social URLs, robots, sitemap and indexing headers afterwards. `build:release` additionally demands a production environment and is for deliberate local production rehearsals, not Vercel Preview builds.
- `.github/workflows/ci.yml` validates PRs and pushes to main. The quality job runs npm ci, dependency-audit policy and its regression tests, config tests, lint, route-aware TypeScript, production build, full Chromium regressions and dev-clock previews. Separate production/preview jobs build and test indexing and Analytics gating. No continue-on-error or deployment credentials are used. The sole time-limited development-tool advisory exception is documented in SECURITY.md; production findings are not exempt. npm downloads are cached; Playwright browsers are installed with Linux system dependencies, following its CI guidance. Failure traces/screenshots are retained seven days.

## Environment configuration

| Variable | Vercel Production | Vercel Preview | Meaning |
| --- | --- | --- | --- |
| NEXT_PUBLIC_SITE_URL | https://forkiran.com | Same canonical production URL | Optional initially due to approved fallback; explicitly set for clarity and domain migration. Never use a generated preview URL. |
| ENABLE_VERCEL_ANALYTICS | true after dashboard enablement, otherwise false | false or unset | Off by default. The flag cannot enable Analytics outside Vercel Production. |
| GOOGLE_SITE_VERIFICATION | Actual HTML-tag verification content, if needed | Unset | Optional and publicly visible metadata, not a secret. Paste the value, not the whole tag. |
| SITE_ENV | Do not set | Do not set | Local/CI production rehearsal only; Vercel's automatic environment wins. |
| VERCEL_ENV | Automatically supplied by Vercel | Automatically supplied by Vercel | Do not override manually. Keep automatic system environment variables enabled. |

`.env.example` is the only environment file intended for Git. `.env*`, `.vercel/`, generated types, logs, screenshots and test artifacts are ignored. No Vercel token or project ID is required in GitHub Actions. Google verification may remain empty until Search Console supplies a real value.

## Initial Vercel deployment: manual dashboard steps

1. Review `git status` and `git diff --cached --check` before committing. Do not force-add ignored environment files, local artifacts or node_modules. Push the reviewed commit to the selected existing repository with `git push laplot8 main`. Do not initialize another repository or replace the existing remotes. If branch rules require a PR, use a feature branch and follow those rules instead of bypassing them.
2. Enable GitHub Actions. Add branch protection/rules requiring **Quality and browser tests**, **Hosting policy (production)** and **Hosting policy (preview)** before merging PRs into main. Disallow routine direct pushes to main.
3. In Vercel, import that GitHub repository. Use the existing project root, Next.js framework detection, Node **22.x**, production branch **main**, install command `npm ci`, build command `npm run build`, and the framework's default output directory. No vercel.json is needed.
4. Configure the environment variables above. Keep Production and Preview scopes deliberate. Enable Web Analytics in the project dashboard before setting its production flag to true. This does not enable Speed Insights or custom events.
5. Set/confirm the project domain `forkiran.com`. Its availability/ownership is a dashboard requirement; the repository cannot reserve it. If unavailable, choose the actual domain and change NEXT_PUBLIC_SITE_URL before publishing.
6. Keep deployment protection for Preview environments as appropriate, but ensure the public production site has no authentication challenge or search-blocking firewall rule.
7. Configure Vercel **Deployment Checks** to require the CI jobs before production promotion if available for the account. Git integration can build concurrently with GitHub CI; the workflow alone does not make Vercel wait. Protected PR merges ensure reviewed commits reach main; Deployment Checks enforce the additional promotion gate. Do not assume strict ordering without that dashboard setup.
8. Deploy through the Git integration. Feature branch pushes/PRs get Preview deployments; merges to main get Production deployments. Do not also install a second GitHub CLI deployment pipeline.

## Verify the live release

- Open the production homepage, `/kiran-ali` and legal routes, including mobile navigation and the birthday/time-lock experience. Live time follows the absolute Karachi schedule; use local development for simulations. Verify `/kiran-ali` returns 200 without a redirect, has its own canonical and readable initial HTML, appears in the existing sitemap, and remains absent from existing page/navigation/footer links.
- Inspect the **server HTML**: one Kiran Ali H1, visible answer/birth statement, index/follow, canonical on the configured origin, correct social URLs, valid entity graph without extra personal fields.
- Check `/robots.txt`, `/sitemap.xml`, `/opengraph-image`, `/icon`, `/apple-icon`, `/manifest.webmanifest` and a real 404. Production responses must not carry noindex from Vercel protection or another dashboard setting.
- Inspect a Preview URL: noindex meta and header, empty sitemap, no Analytics script, no working time-override query. Do not block robots from reading the noindex directive.
- If Analytics is enabled, verify the Vercel-provided script/intake loads successfully and aggregate page views arrive. Confirm no cookies/localStorage/sessionStorage, query/fragment redaction, no custom events and suppression with DNT/GPC. Version 2 can use generated same-origin intake paths, so do not depend on one fixed endpoint name in live monitoring. Local hosting tests intentionally stub the provider script and do not prove remote collection, Vercel infrastructure cookies, hosting retention or dashboard settings.
- Review the enabled plan's actual aggregate/log retention and update the privacy notice if a more specific policy is established. A real accessibility/privacy reporting contact remains an operator decision; no address has been invented.
- Check social previews and run URL Inspection after verification. Rankings and AI-search inclusion are not guaranteed.

## Search Console after deployment

1. Use the existing verified property for `https://forkiran.com`, or verify a new property using a method appropriate to the domain you control. A URL-prefix property can use the configured HTML-tag method.
2. Choose the HTML-tag method if needed. Copy only the supplied `content` value into `GOOGLE_SITE_VERIFICATION` in Vercel's Production environment.
3. Redeploy Production; confirm the google-site-verification meta tag appears in initial HTML. No repository edit is needed.
4. Verify ownership in Search Console. Keep the verification method active afterwards.
5. Submit `https://forkiran.com/sitemap.xml` under Sitemaps.
6. Use URL Inspection for `https://forkiran.com/` and `https://forkiran.com/kiran-ali`, run the live test and confirm crawling/indexing are allowed. The owner must manually inspect the new profile after deployment; no indexing request is implied by repository preparation.
7. Request indexing. Review processing status later; neither acceptance of a request nor valid markup guarantees indexing or placement.

## Future custom domain migration

1. Add and verify the purchased domain in Vercel and configure its required DNS. Decide the preferred apex/www hostname; confirm HTTPS works.
2. Set **NEXT_PUBLIC_SITE_URL** to that HTTPS origin in both Production and Preview scopes. This one configuration controls every absolute SEO URL; no source rewrite is required.
3. Redeploy. In Vercel, configure permanent redirects from the former public origin and alternate hostnames to the new canonical hostname, preserving paths. Avoid redirect loops and confirm Preview protection remains correct. Do not add redirects before the new domain is functional.
4. Inspect live canonical, metadataBase-derived URLs, OG/X images, JSON-LD, sitemap and robots against the new origin. Test old links, utility routes and social sharing.
5. Add/verify the new Search Console property (DNS Domain verification is an option for a domain you own). Update the verification environment value if using a new HTML-tag token, redeploy if needed, and submit the new sitemap.
6. Keep access to the old Search Console property and redirects. Use Search Console's Change of Address tool if this property move is eligible; follow its live checks rather than assuming a migration is automatic. Inspect the new homepage and request indexing.
7. Update this guide and MEMORY.md with the final domain decision. The initial fallback remains inert while the explicit environment value is set.

## Local release rehearsal

PowerShell:

```powershell
$env:SITE_ENV='production'
$env:ENABLE_VERCEL_ANALYTICS='false'
npm ci
npm run test:dependencies
npm run audit:dependencies
npm run test:config
npm run lint
npm run typecheck
npm run build:release
$env:PLAYWRIGHT_CHANNEL='chrome' # only when using installed Chrome
npm run test:e2e
npm run test:preview
```

For hosting-policy tests, build separately with `VERCEL_ENV=production` or `preview` and `ENABLE_VERCEL_ANALYTICS=true`, then run `npm run test:hosting`. These are local environment simulations, not deployments. Rebuild before switching between modes: Next prerenders metadata, policy copy and Analytics gating at build time. Finish with the intended production configuration. Do not serve a build made for a different environment.

References: [Vercel Git integration](https://vercel.com/docs/git), [preview indexing](https://vercel.com/kb/guide/are-vercel-preview-deployment-indexed-by-search-engines), [Deployment Checks](https://vercel.com/docs/deployment-checks), [Web Analytics privacy](https://vercel.com/docs/analytics/privacy-policy), [Playwright CI](https://playwright.dev/docs/ci).

Search Console references: [ownership verification](https://support.google.com/webmasters/answer/9008080?hl=en), [Change of Address](https://support.google.com/webmasters/answer/9370220?hl=en).

