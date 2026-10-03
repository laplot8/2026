# For Kiran / THIRTEEN

Production foundation in the existing 2026 project. Next.js 16.3.6 App Router, React 19.3.0, TypeScript 6.0.3, Tailwind 4, and a small custom CSS system. TypeScript 6 is intentional: the installed ESLint integration does not support the TypeScript 7 compiler API.

Read [MEMORY.md](MEMORY.md) before changing the project. It records the actual design system, architecture, future-change rules and regression checklist.

## Develop and validate

Use Node 22 or newer.

```sh
npm ci
npm run dev
```

For a production release rehearsal, set `SITE_ENV=production` before building (PowerShell: `$env:SITE_ENV='production'`). Keep `ENABLE_VERCEL_ANALYTICS=false` locally. Then run:

```sh
npm run test:dependencies
npm run audit:dependencies
npm run test:config
npm run lint
npm run typecheck
npm run build:release
npx playwright install chromium
npm run test:e2e
npm run test:preview
```

The browser tests start a production server on port 3100. Build first. If using an existing Chrome installation, set PLAYWRIGHT_CHANNEL=chrome (PowerShell: `$env:PLAYWRIGHT_CHANNEL='chrome'`). Test dependencies are development-only and never enter the shipped app.

## Rendering contract

The opening occupies at least one small viewport height. “Visit Kiran” is a native anchor to #beginning. The eight subsequent chapters, sole H1, and shared footer are emitted in the initial HTML for every user agent. Nothing is fetched, conditionally mounted, or gated after interaction. JavaScript failure leaves the story readable and navigation functional.

Editorial content remains in Server Components. Small client islands handle the clock, motion preferences, navigation, entry, orb and constellation. Server and first browser snapshots match. The clock is read after hydration, respects Karachi midnight (2026-12-13T00:00:00+05:00), clamps at zero, supports pause/resume, suspends background updates, and announces completion without reading every second aloud. The fallback remains visible if scripts fail.

Story sequence: opening → beginning → December sky → in her own way → Kiran Ali → essence → beyond words → dreamer → finale → private chapter → footer.

## Structure

- app/: static public routes, layout, metadata routes, generated share image and icon
- components/sections/: server-rendered story and optional weather note
- components/legal/: shared readable utility layout
- components/experience/: isolated progressive visual enhancements and motion controls
- lib/: site metadata, countdown arithmetic, motion/quality policy, lazy star renderer, storage inventory, verified-weather contract
- styles/tokens.css: shared design tokens; glass.css: restrained shared surfaces; cinema.css: homepage art direction
- tests/: production HTML, metadata/schema, no-JS, responsive, timer, privacy, keyboard and axe checks

Public routes: /, /kiran-ali, /privacy, /cookies, /accessibility, /sources, /site-notice. A branded 404 handles unknown routes. Footer links connect the utility pages. `/kiran-ali` is a readable, server-rendered profile; it is intentionally discoverable through the sitemap, search engines and direct URL, without links from existing pages or navigation. It links back to the cinematic homepage and uses the unchanged shared footer.

## Production deployment

Read [DEPLOYMENT.md](DEPLOYMENT.md) for GitHub/Vercel setup, environment variables, Search Console and domain migration. The single fallback origin is https://forkiran.com; NEXT_PUBLIC_SITE_URL overrides it. Production is index/follow; Preview and local builds are noindex. VERCEL_ENV is authoritative on Vercel. Use SITE_ENV=production only for local/CI release rehearsal.

Standard npm run build validates configuration and generated SEO artifacts. npm run build:release additionally requires production mode. CI runs clean installation, audit, lint, typecheck, builds, configuration tests, Chromium regressions and hosting-policy checks. Vercel Git integration handles deployment; dashboard protection/checks must be configured separately.

`npm run audit:dependencies` checks the registry audit against the lockfile. It blocks high/critical findings except the single temporary, development-only exception documented in [SECURITY.md](SECURITY.md). Audit service errors and expired exceptions fail the check. `.gitattributes` keeps text files in LF form across Windows and Linux; generated files and environment secrets stay ignored.

## Content and privacy

The supplied personal facts are limited to name and birth date. No birthDate appears in Person JSON-LD, and no birth date is amplified into titles or social metadata. This is a creative dedication, not an official biography. NASA lunar tables and the contemporary JPL Geminid forecast are documented in /sources, with calendar verification and explicit separation between facts and imagery.

Vercel Web Analytics is available only in Vercel Production with ENABLE_VERCEL_ANALYTICS=true. It measures aggregate page visits, not performance. The integration strips page URL queries/fragments, rejects unknown paths/custom events, and honors DNT/GPC. No application cookies or local/session storage are used. Policies describe provider processing and distinguish visitor-hash lifetime from aggregate/log retention. No accounts, forms, advertising or fake authentication are added. Fonts are served locally through next/font; builds need Google Fonts access.

lib/privacy.ts records the current inventory. There is no unused cookie banner. Review consent and notices before introducing other services; do not assume cookie-less means no personal-data processing.

Historical weather is null and renders nothing. Add only a verified date-specific observation with source, measurement type and verification date after the correct location is privately established. The public component does not require displaying the city. Review source links for location disclosure before publication.

## Cinematic enhancement contract

The server story remains the source of truth. MotionProvider receives server-rendered children; it does not move story authorship into a client bundle. Native entry and chapter anchors work without enhancement. No important content is conditionally mounted, fetched after entry, or placed inside a canvas.

On desktop, the opening uses one dynamically imported Canvas 2D renderer projecting a small three-dimensional point cloud. Phones use 32 stars across three compositor-driven SVG depth planes, avoiding canvas initialization. It needs no WebGL, textures, animation library or new runtime dependency. CSS perspective is reserved for the decorative orb and environmental forms; text remains ordinary HTML. Static SVG skies and the final constellation remain available if rendering fails.

lib/motion.ts centralizes interaction timing and automatic quality. Desktop gets 62 or 100 stars at up to 30 fps. Mobile planes drift slowly with CSS transforms and pause outside the opening. The renderer loads after fonts settle and the browser has an idle opportunity, then sleeps between useful frames. Pixel ratio is capped at 1.25–1.5. Constrained or data-saving devices use the still composition. Slow frames reduce the renderer further. Offscreen and background rendering stops. Scroll choreography is event-driven and updates only intersecting scenes.

The entry transition lasts 1.45 seconds on desktop and 0.95 seconds on mobile, and can be interrupted with scrolling, touch, resizing or navigation keys. Reduced motion uses the native anchor. Device reduced-motion preferences always take precedence; the optional control can further reduce motion for the current page, without storage. The native chapter dialog traps focus, supports Escape, restores position/focus, and releases scroll locking on route changes.

The 13 significant constellation stars interpolate from a scattered layout to an abstract K, then yield to HTML text. The still version shows the complete composition. Personality controls highlight already-visible copy, so touch, keyboard and no-JavaScript visitors can read every quality.

Glass is selective: entry, chapter controls and orb interactions. Utility pages use the shared restrained surface language without loading homepage visual components. No cookie banner is added for appearance; the actual storage and Analytics behavior is documented.

## Validation limits

Automated accessibility checks complement, but do not replace, assistive-technology review. Tests exercise Chromium; Safari, Firefox, real mobile devices and full screen-reader testing remain part of release QA. Live domain ownership, hosting retention and a real reporting contact still require operator verification.

## Final quality gate

Step 3 adds a dedicated short-landscape composition, tablet fact layout, explicit modal focus cycling, accessible motion names, geometric browser/Apple icons, a tested route error boundary and lightweight framing/object/base/form security restrictions. The error screen offers retry and a full document navigation, so it can recover even if the client router has failed. No loading overlay is needed for these prerendered routes.

The production suite covers foundation, cinema, release and time-state behavior, including enlarged text, landscape/orientation changes, blocked storage, idle offscreen canvas behavior, error recovery, 404 accessibility and icon metadata. See VALIDATION.md for measured results and release limitations. Do not replace the configured production origin with a placeholder or claim field Core Web Vitals from local audits.

## Birthday and private-chapter clock

`lib/countdown.ts` defines the two absolute instants: 13 December 2026 at 00:00 and 01:00 in Asia/Karachi (12 December at 19:00Z and 20:00Z). `TimeProvider` owns one aligned timeout and derives PRE_EVENT, BIRTHDAY_LOCKED or UNLOCKED from the current time. Refreshing never restarts an hour. Background tabs suspend updates and resynchronize on visibility/pageshow. Updates stop after unlock and its short animation window.

Countdown controls pause only their displayed readout. The clock and scheduled state transitions continue, so a paused display cannot hold the page in a locked or pre-event state. Each animation runs only for an observed, near-continuous boundary crossing while its section is visible. Late arrivals, refreshes and long suspension jumps receive the finished composition. Motion preferences can suppress effects; the content never waits for them. Replay flags expire rather than restarting when motion is later toggled.

All story sections and the sole Kiran Ali H1 stay in server HTML. The birthday heading is an H2. Before hydration, time-dependent UI uses a consistent fallback; it never fabricates countdown numbers or exposes the opening target date. Without JavaScript the full story is readable, and the private section explains that its time status needs JavaScript.

### Preview every state locally

Start `npm run dev` and use these URLs (default port 3000):

| View | URL |
| --- | --- |
| Before the event, one day remaining | http://localhost:3000/?preview=before |
| Birthday moment, one-hour lock begins | http://localhost:3000/?preview=birthday |
| Birthday with 30 minutes remaining | http://localhost:3000/?preview=half-hour |
| Private chapter unlocked | http://localhost:3000/?preview=unlocked#private-chapter |
| Birthday transition in five seconds | http://localhost:3000/?preview=birthday-transition |
| Unlock transition in five seconds | http://localhost:3000/?preview=unlock-transition#private-chapter |

The development clock advances normally from the chosen instant. Reloading restarts that preview; removing the query returns to real time. A small development-only badge identifies simulation. Invalid presets are ignored. There is no browser-storage persistence and no separate mock UI.

**Production ignores all preview parameters**, including on production-built staging deployments. Only `NODE_ENV === "development"` enables the override; `npm run build` / `npm run start` always use the real browser clock. This is covered by production tests at all seven boundary instants.

### Private-entry integration boundary

Unlock currently releases the visual time lock only. The focusable Enter private chapter button remains `aria-disabled`, with an explicit explanation that sign-in is not connected; it has no action, form, route, credential collection or fake authentication.

Client time is presentation, not authorization. When real authentication is commissioned, the server must independently verify its own current time against UNLOCK_TIME and enforce authentication/authorization on every protected request. Never use client phase, query parameters or this button's visibility to secure private data. There is currently no private data or protected resource to bypass.

### Clock validation commands

After `npm run build`, run `npm run test:e2e` for production behavior. Run `npm run test:preview` separately for development presets. The latter starts a development server on port 3101; Next uses its separate `.next/dev` output. If a development server is already running, point the tests at it instead of launching another:

```powershell
$env:PLAYWRIGHT_CHANNEL='chrome'
$env:PREVIEW_BASE_URL='http://localhost:3000'
npm run test:preview
```

Omit PREVIEW_BASE_URL when the test should manage its own server. Tests cover exact boundaries, refresh, live transitions, paused displays, suspension, non-replay, reduced motion, keyboard entry and production override rejection.
