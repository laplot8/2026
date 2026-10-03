# Project memory — For Kiran / THIRTEEN

Last reviewed: 4 October 2026. This is the durable design and engineering contract for the existing `2026` project. Read this entire file before changing the experience, then inspect the affected implementation. `README.md` contains setup commands; `VALIDATION.md` records dated evidence. This file explains what to preserve and why. Where implementation changes intentionally, update this document in the same change.

## 1. Identity and creative intent

- Project: `2026`; public brand: **For Kiran**; creative identity: **THIRTEEN**; subject: **Kiran Ali**.
- A concise cinematic editorial dedication, centered on a December beginning and a future birthday moment. It is not an official biography, personal portfolio, commercial endorsement or a site authored by Kiran.
- Emotional progression: midnight → anticipation → celestial entry → December sky → Kiran → warmth → dreams → constellation → midnight. The birthday is a time-dependent opening state, not an extra chronological story chapter.
- Actual page order: opening → Beginning → December Sky → In Her Own Way → Kiran Ali → Personality → Some Things Are Harder to Describe → Dreamer (including constellation) → Finale → Private Chapter → shared footer. Keep the private door after the emotional finale, as an invitation rather than an advertisement.
- Never drift into a birthday template, Valentine's page, SaaS dashboard, portfolio, generic glassmorphism landing page, particle demo or heavy 3D spectacle.

## 2. Principles and non-negotiables

Story first. Effects frame the text; they never compete with it. Typography stays sharp HTML. All environmental geometry is decorative. Every signature moment must settle. Mobile gets its own composition and restrained effect budget. Privacy, crawlability, accessibility and performance are design requirements.

Preserve the existing application. Make focused changes rather than rebuilding working architecture. No fake facts, portraits, weather, authentication or contact details. No bot-only copy. No user interaction required to fetch the story. No heavy library for a small effect. No unnecessary storage, tracking or cookie banner. No meaningful text exclusively in Canvas or SVG. No sound autoplay. No text in 3D.

## 3. Rendering, SEO and public routes

`app/page.tsx` is a Server Component. It passes server-authored story children through `MotionProvider` and `TimeProvider`. This composition does not make the story client-authored. The initial response contains every meaningful story section, the single primary H1 **Kiran Ali**, and footer, identically for humans and crawlers. `Visit Kiran` is a native `#beginning` anchor enhanced with motion. Never fetch or mount the story after clicking it. No-JavaScript visitors must be able to scroll the complete page.

The birthday greeting is an H2. Keep headings meaningful and ordered within sections; labels are not substitute headings. Text must remain selectable, accessible HTML. Do not hide SEO text or create alternate bot markup.

`lib/site.ts` centralizes titles, descriptions, canonical and social URLs. The homepage title is `Kiran Ali | For Kiran`. `app/layout.tsx` supplies metadataBase, fonts, viewport and environment-aware indexing behavior. Public utility routes `/privacy`, `/cookies`, `/accessibility`, `/sources`, `/site-notice` and the permanent informational profile `/kiran-ali` have their own metadata and appear with `/` in `app/sitemap.ts`, through `lib/routes.ts`. The profile is intentionally absent from all existing page/navigation/footer links. `app/robots.ts` uses the same origin. The 404 is noindex/follow.

JSON-LD in `app/page.tsx` describes WebSite, WebPage and a conservative Person main entity. It matches visible editorial content and does not include birthDate, address, school, occupation, nationality or invented social links. Escape `<` in serialized JSON-LD. Never inject untrusted HTML.

`config/deployment.mjs` is the canonical deployment policy. NEXT_PUBLIC_SITE_URL overrides the single intentional fallback https://forkiran.com. All absolute SEO URLs derive from it. VERCEL_ENV takes precedence over local SITE_ENV; only Production is indexable. Local/unclassified/Preview builds emit noindex metadata and HTTP headers, allow crawling to read that directive and expose an empty sitemap. Build checks validate generated HTML and metadata routes. Vercel uses npm run build; local production rehearsal uses SITE_ENV=production and npm run build:release. See DEPLOYMENT.md for manual live verification.

## 4. Absolute clock and presentation states

`lib/countdown.ts` is the sole timestamp/arithmetic source:

| State | Absolute interval | UI |
| --- | --- | --- |
| PRE_EVENT | Before 2026-12-13T00:00:00+05:00 | Main countdown; sealed private door |
| BIRTHDAY_LOCKED | Event inclusive to unlock exclusive | Birthday hero; secondary timer; sealed door |
| UNLOCKED | From 2026-12-13T01:00:00+05:00 | Birthday hero; open visual lock; unavailable future sign-in CTA |

These instants are 12 December 2026 at 19:00Z and 20:00Z, respectively. Never use locale-dependent date parsing or start a fresh hour when a browser discovers zero. Remaining seconds use ceiling and clamp at zero. Refresh and late arrival derive state from the same absolute instants.

`TimeProvider` owns one aligned timeout. Initial server/browser snapshots use `now: null` and matching fallback markup; the browser reads time after hydration. Visibility/pageshow resynchronizes after suspension, hidden tabs stop ticks, and ticks stop after unlock and its short transition window. `Countdown` has no independent interval. Its pause button freezes only that readout; it cannot postpone state transitions.

Birthday and unlock effects require a near-continuous boundary crossing (up to two seconds) while the corresponding section is visible. Seen flags are in memory, not storage. Late arrival, refresh and long suspension receive the settled composition. Birthday replay eligibility expires at T + 3 seconds; unlock at U + 2 seconds. Motion toggles must not resurrect old celebrations. The clock is a client presentation clock, susceptible to device time changes, **not a security boundary**.

### Local simulation

Run `npm run dev`, then open these relative URLs on localhost (default port 3000):

| Preview | URL | Simulated start |
| --- | --- | --- |
| Before | `/?preview=before` | T minus one day |
| Birthday arrived | `/?preview=birthday` | T |
| Thirty minutes remain | `/?preview=half-hour` | T plus 30 minutes |
| Morning (11 AM) | `/?preview=11-am` | T plus 11 hours |
| Afternoon (2:30 PM) | `/?preview=2-30-pm` | T plus 14.5 hours |
| Night (10 PM) | `/?preview=10-pm` | T plus 22 hours |
| Unlocked door | `/?preview=unlocked#private-chapter` | U plus one second |
| Birthday animation | `/?preview=birthday-transition` | T minus five seconds |
| Unlock animation | `/?preview=unlock-transition#private-chapter` | U minus five seconds |

These advance one mocked clock, not hand-written UI states. Reload restarts that preview. Remove the query for actual time. Invalid presets are ignored. Overrides and the small simulation badge exist only when `NODE_ENV === "development"`. Production builds ignore every preview query, even on staging. Never add a public production override or persist previews in user storage.

## 5. Birthday and private chapter

Before T, do not visibly reveal the event date in the opening. Preserve FOR KIRAN, editorial four-number countdown, short anticipation copy and Visit Kiran.

At T, the H2 birthday greeting immediately becomes available. Decorative choreography follows build-up → peak → calm: the orbit catches light; a champagne hero meteor crosses; two smaller distant trails follow; nine peripheral points bloom; a broad, low-opacity warm wave expands and disappears. Desktop wave lasts 2800ms; hero flight 1500ms after 280ms; companion flights 1250/1100ms after 600/850ms. None loops. The shared clock clears celebration at three seconds. Do not prolong this window without reviewing replay and suspension tests.

Phones/coarse pointers use two meteors, seven bloom points, shorter travel, 1100/900ms flights and a 1900ms wave. Reduced motion and still quality omit choreography while retaining the warm birthday atmosphere and instantly readable greeting. No balloons, confetti, emoji rain, fireworks, aggressive flashes or loud particle systems.

The secondary timer is smaller than the greeting. At U, the private seal rotates open, a short light response runs (1300ms), and the entry control fades in (700ms). Direct arrivals see the settled state. The private door is a restrained arched surface, not a login card or dashboard.

**Authentication is not implemented.** `Enter private chapter` is focusable and `aria-disabled`, with a visible explanation and no click handler, form, route or credential collection. Do not claim it signs anyone in.

## 6. Colors: actual design tokens

Source: `styles/tokens.css`. Eight-digit HEX values include alpha.

| Token | Value | Role / misuse to avoid |
| --- | --- | --- |
| --midnight | #080e1b | Main night background; maintain calm darkness |
| --night-surface | #101b2e | Raised dark surfaces, not every paragraph |
| --near-black | #060a12 | Deepest contrast; avoid flattening all depth |
| --ivory | #f4eee3 | Light text and warmth; not pure white glare |
| --ink | #242b35 | Text on light sections; not night text |
| --gold | #c7b38b | Champagne accent, never dominant yellow background |
| --gold-ink | #74603d | Gold-toned text on light surfaces; check contrast |
| --muted | #afb4c0 | Secondary text on dark surfaces; do not lower opacity arbitrarily |
| --muted-ink | #5b616b | Secondary text on light surfaces |
| --blush | #eadcd7 | Atmospheric warmth, not dominant pink UI |
| --lavender | #cac6dc | Restrained celestial accent, not saturated gradients |
| --celestial | #8fa9c5 | Cool sky accent; avoid neon blue |
| --surface-light | #eee6da | Warm editorial surface |
| --border | #ffffff24 | Quiet dark-surface border, not text color |
| --border-light | #242b352b | Fine border on warm light surfaces |

Important local optical colors: birthday text #f5eee0 / #dfc59b; entry trail transparent → #c7aa7255 → #e4c795 → #fff4db; entry head #fff9eb. Birthday hero is slightly brighter (#fffaf0 head) than entry, which is much brighter than the orbital border (#dec59869 top). Do not raise all three to the same brightness.

## 7. Typography, space and layers

`next/font` loads Cormorant Garamond (400, Latin, `--font-display`) and Manrope (`--font-body`) in `app/layout.tsx`, with swap and locally served output. Serif for display and numerals; sans for body, labels and controls. Georgia is the serif fallback. The OG renderer uses local `assets/fonts/CormorantGaramond.ttf` and its OFL license.

- `--text-small: .8125rem`; `--text-body: clamp(1rem,.94rem + .24vw,1.125rem)`; `--text-heading: clamp(2.3rem,1.5rem + 3.2vw,4.6rem)`.
- Birthday title: `clamp(2.8rem,8vw,6.5rem)`, line-height .98, letter-spacing -.035em. Landscape override 2.8rem. Main digits: `clamp(3rem,7.8vw,7.2rem)`.
- `--content-wide: 76rem`; `--content-prose: 42rem`; `--gutter: clamp(1.25rem,5vw,5rem)`; `--section-space: clamp(4.5rem,9vw,8rem)`.
- Spaces 1/2/3/4/6 = .5/1/1.5/2/3rem. Radius small .25rem, pill 999px; experience glass radius 1.6rem, mobile 1.2rem.
- Soft shadow: `0 1rem 3rem #00000014`. Layer tokens decoration/content/overlay/focus = 0/1/10/100. Audit local stacking contexts before adding overlays.

Use `.shell` for shared gutters, `.narrow`/prose width for reading. Aim for roughly 45–70 characters per ordinary body line (a future-copy guideline, not a fixed CSS measure). Never stretch legal copy across a desktop. Reserve uppercase/tracking for short labels. No 3D text, clipped fixed-height headings, excessive mobile tracking or tiny text to force layouts to fit. Preserve breathing room without filling pages with empty viewport-height containers.

## 8. Liquid Glass

`styles/glass.css` defines `.liquid-glass`: 1px #c5cbd02e border, #eee3c15e top edge, directional #fff9e90d highlight over #101b2eeb, subtle inset lights and low-opacity shadow. `--glass-highlight: #fff2d427`; `--glass-blur: 12px`; `--glass-opacity: .06` is a reserved design token, not blanket applied opacity. Supported backdrop filtering uses #101b2ecf, 12px blur and 115% saturation. Reduced transparency uses opaque navy; forced colors uses system colors.

Use glass for CTA, navigation, small interactive surfaces and the chapter dialog. The private door reuses the language but deliberately sets backdrop-filter to none. Do not wrap normal prose, whole sections or full-screen overlays in blur. Do not animate blur. New surfaces should reuse the class and a local radius, then justify any override. Readability matters more than refraction. Utility navigation is subtle and static.

## 9. Environment, depth and fallback

There is **no Three.js or WebGL dependency**. Desktop `StarField` dynamically imports a Canvas 2D projected xyz point cloud from `lib/star-field.ts`: 62 standard / 100 full stars, at most 30fps; DPR caps 1.25 / 1.5. Loading waits for fonts and an idle opportunity. Renderer sleeps between useful frames, pauses offscreen/hidden, resizes through ResizeObserver and reduces work after sustained slow frames. A retained mobile renderer branch is not used by the current caller.

Phones use `MobileDepthSky`: 32 deterministic SVG stars in three depth planes (8/11/13), subtle 70/95/120-second transform drift, paused when offscreen/background. Still quality and reduced motion preserve static celestial artwork. `deviceQuality` selects still for save-data, memory <=2GB or CPU <=2; mobile for <=600px/coarse pointer; full for >=8GB and >=8 cores; standard otherwise.

`Sky` and `Crescent` are decorative SVG. The orb uses CSS perspective and at most subtle pointer tilt, with accessible HTML buttons/copy. `Constellation` has exactly 13 significant stars and 12 connections, interpolating on scroll from scatter toward an abstract K, then yielding to HTML `Kiran.`. Static fallback remains composed. BirthdaySky adds only nine small fixed points and three short-lived CSS trails; no new canvas, asset, continuous loop or random hydration output.

Do not put required information in any of these layers. No giant textures, star rushes, high-DPI canvases, background videos, duplicate scenes or perpetual meteor loops. Verify CSS/SVG fallback if Canvas context creation fails.

## 10. Motion tiers and interruption

- Micro: `lib/motion.ts` 180ms; base CSS fast token 160ms. Press, focus-adjacent highlights and control response.
- Section: 700ms. Gentle fades/light shifts and small depth changes. SceneObserver uses IntersectionObserver and event-triggered rAF, not an endless scroll loop.
- Signature: entry 1450ms desktop / 950ms mobile; birthday under 3s; constellation scroll progression; private unlock short and finite. Keep these rarer than section motion.

`motion.ease` is cubic-bezier(.22,.68,.18,1); CSS `--ease-scene` is cubic-bezier(.2,.7,.2,1). Entry meteor uses cubic-bezier(.32,.1,.7,.9); birthday flight (.3,.1,.65,.9). These differences are intentional scene choreography, not permission to add arbitrary spring effects.

Entry recedes, moves a 2px champagne trail with a 5px gold-white head, and scrolls to Beginning. Its decorative layer is a sibling of fading content so it retains brightness. Wheel, touch, navigation keys, resize and visibility changes cancel cleanly. Finish updates native history and focuses the target without an extra scroll. Preserve modified-click behavior and the native reduced-motion anchor. The birthday hero is 2.5px with a 6px head, companions 1px/3px. Never turn these into lasers or glowing balls.

## 11. Responsive art direction

Mobile first: central vertical compositions, fewer effects, touch rather than hover, readable timer labels and 44px controls. Use modern small viewport units and safe-area offsets. Desktop gets controlled negative space, not unbounded type or huge detached illustrations. The royal-essence chapter uses its approved heading and three reflection cards, stacked on phones and arranged in a responsive grid on larger screens. Grid minimums shrink safely with enlarged text.

Required checks: 320×568, 360×800, 375×812, 390×844, 412×915, 430×932; 768×1024 and 820×1180; 1024×768, 1280×720, 1366×768, 1440×900, 1920×1080. Also landscape phones, especially short 568px-wide screens. Existing CSS has a max-height 500/min-width 480 landscape composition; do not break its two-column birthday layout.

At every size inspect horizontal overflow, timer wrapping, clipped headings, orbit/meteor composition, moon scale, door width, button targets, constellation edges, footer spacing, nav interference and oversized empty spaces. Test portrait↔landscape resize during animations and 200% text enlargement. Do not solve overflow by hiding meaningful text.

## 12. Performance and measurement

Runtime dependencies are next/react/react-dom and the production-gated @vercel/analytics integration. Keep Server Components by default; use client boundaries only for browser state and interactions. Prefer transform/opacity, finite animation, lazy enhancement and sleeping/offscreen renderers. Avoid large animation libraries, huge blur, high frame rates and large assets.

Historical local Lighthouse baseline (Step 3, before subsequent birthday refinements): mobile performance 94, accessibility/best practices/SEO 100; desktop 100 in all four categories. Mobile LCP 2.7s/TBT 170ms/CLS 0; desktop LCP .7s/TBT 30ms/CLS 0. These are lab results, not field Core Web Vitals or a guarantee for this revision. See dated validation evidence before quoting them as current. Previous three-state build initial gzip JS was 185,294 bytes and CSS 13,666 bytes; compare like-for-like production artifacts, not dev bundles.

## 13. Accessibility

Semantic main/sections/headings, skip link, visible 2px focus outlines and 44px targets are baseline. Decorative SVG/Canvas/effect wrappers are aria-hidden and pointer-events none. Preserve link semantics for navigation and buttons for actions. Never rely on hover or color alone.

Countdown uses role timer with live announcements off. One polite status region announces meaningful state transitions, never every second. Pause readouts independently without pretending the real schedule pauses. Lock status is explicit text. The unavailable entry control explains why it cannot act.

Native chapter dialog supports Tab/Shift+Tab cycling, Escape, saved scroll/focus restoration and route/unmount cleanup. Test these behaviors rather than adding ARIA to broken interactions. System reduced motion always wins; page-only Motion control can further reduce motion without storage. Forced colors, reduced transparency and no-JS compositions must remain useful. Automated axe is not a screen-reader certification; include real assistive-technology review before release.

## 14. Privacy and factual integrity

Only the supplied name/date and approved personality direction are personal source material. The public story includes 13 December 2009; do not duplicate it into every metadata field or Person birthDate. Do not invent/expose precise location, address, school, contact details, private usernames/accounts, family, relationships, private messages or photos.

No app cookies, localStorage, sessionStorage, advertising, embeds, forms or accounts exist. Motion, orb, readout pause and replay state are ephemeral memory. Vercel Web Analytics is opt-in through deployment configuration and limited to Vercel Production. It measures public page visits, not performance; strips page URL query/fragment data, drops unknown paths/custom events, and honors DNT/GPC. Provider request processing can include referrer, device and approximate geography. Do not claim it collects no personal data. lib/privacy.ts and the public policies describe actual conditional behavior. No cosmetic cookie banner is added. Review consent requirements before introducing additional services.

Hosting receives connection information; the real provider, logging/retention and a genuine reporting contact need deployment-specific verification. Never fabricate these. Sources: NASA lunar tables, contemporary JPL Geminid forecast and calendar reference live in `/sources`. Distinguish lunar-phase inference and forecast from a claim of an observed local sky. Birth date comes from the brief, not independent research. Historical weather is null: no verified location/observation is available. `WeatherNote` omits it; never fill with sample temperature. Review source URLs for location disclosure.

## 15. Adding approved images

There is currently no portrait. Before adding one, confirm explicit approval for public use and review privacy. Never create a fake portrait. Strip EXIF/location and identifying filenames. Store an optimized local asset in `public/` (or a justified approved asset source). Use next/image, explicit width/height or a stable aspect-ratio fill container, and accurate responsive `sizes` to prevent CLS and oversized downloads. Prefer appropriately compressed AVIF/WebP where supported; inspect actual visual quality. Do not introduce multi-megabyte originals or remote trackers.

Meaningful image: concise factual alt text. Pure decoration: empty alt. Never repeat a whole paragraph in alt. Test mobile crop/focal point and never distort faces. Suggested future starting ratios, not existing requirements: 4:5 for an approved portrait, 3:2 for editorial imagery, 16:9 for environmental context. Use natural dimensions when cropping damages meaning. For a future hero image, use a position-relative, stable aspect-ratio container inside the existing shell; if using fill, set an intentional object-fit/object-position and a sizes expression matching that shell. For an inline image, use a figure within the prose width, intrinsic width/height, width: 100% and height: auto; add a caption only when it contributes context. Do not attach an image to every chapter. Preload only the actual above-the-fold LCP image if measurement justifies it; lazy-load below the fold. Inspect the full app after introducing photography so it does not overpower the editorial reveal.

## 16. New containers and controls

Reuse `.shell`, prose widths, section spacing, tokens and existing compositions before inventing wrappers. A new container needs a narrative purpose; do not add cards around paragraphs. Keep native document order logical. Glass is optional, never automatic.

Primary experience navigation uses `.visit-link.liquid-glass`; secondary navigation uses `.text-link`. Preserve focus, contrast, 44px targets, subtle hover/press and reduced-motion behavior. Labels describe the action, not implementation. Disabled actions must explain availability; never attach a fake handler. Prefer native disabled for ordinary unavailable actions; the current private CTA deliberately uses aria-disabled to remain discoverable with its description and has no activation behavior. New links must have real destinations. Do not invent a universal component abstraction until multiple real uses justify it.

## 17. Adding pages and future authentication

Read installed Next docs under `node_modules/next/dist/docs/` before using APIs; this version has changed conventions (including the error boundary retry prop). New editorial pages should stay Server Components, reuse LegalPage or the appropriate shell, declare unique natural metadata/canonical, choose indexing intentionally and update sitemap/footer only when appropriate. Utility routes should not import the homepage renderer or cinematic scene styles unnecessarily. Check return navigation, 404/error handling, keyboard order and mobile readability.

Future authentication is a separate authorized feature. Server-side trusted time must enforce unlock in addition to session authentication and resource authorization on **every** protected request. Protect actual data, not just a route/button. Address CSRF, secure HttpOnly/SameSite cookies, session expiry, rate limiting, enumeration-resistant errors, secret management and access revocation according to the chosen provider. Review the current CSP `form-action 'none'` when real forms are added. Do not pre-render private content into public HTML. Update policies for actual storage/retention; never reuse preview state or client time for access decisions.

## 18. File and component map

| Path | Responsibility |
| --- | --- |
| app/page.tsx | Server story composition and conservative JSON-LD |
| app/layout.tsx, app/globals.css | Fonts, shared metadata, footer, base semantic styles |
| app/{privacy,cookies,accessibility,sources,site-notice}/page.tsx | Accurate lightweight public notices/reference pages |
| app/kiran-ali/{page.tsx,profile.module.css}; tests/profile.spec.ts | Server-rendered public profile, scoped reading styles and profile/privacy/navigation/reflow regression checks |
| app/{robots,sitemap,manifest}.ts | Public metadata endpoints |
| app/opengraph-image.tsx | Midnight/crescent/13-star share image, local font |
| app/{icon,apple-icon}.tsx; public/icon.svg | Shared geometric brand icons |
| app/{not-found,error}.tsx | Branded missing page and recoverable error experience |
| components/sections/CountdownSection.tsx | Server opening composition and decorative layers |
| components/sections/Story.tsx | Complete eight-chapter editorial story, sole H1 |
| components/sections/WeatherNote.tsx | Verified-data-only optional weather |
| components/Countdown.tsx | Accessible paused/unpaused main/secondary readouts |
| components/experience/TimeProvider.tsx | Shared clock, preview gate, state announcements/replay |
| components/experience/OpeningMoment.tsx | Pre-event/birthday hero markup |
| components/experience/PrivateChapter.tsx | Time lock, seal, honest unavailable entry point |
| components/experience/EntryLink.tsx | Interruptible native-anchor entry enhancement |
| components/experience/MotionProvider.tsx | Motion/quality context and ephemeral control |
| components/experience/SceneObserver.tsx | Active scene state and event-driven progression |
| components/experience/StarField.tsx; lib/star-field.ts | Lazy single desktop canvas lifecycle/renderer |
| components/experience/{PersonalityOrb,Constellation}.tsx | Decorative interactions around accessible HTML |
| components/experience/StoryNavigation.tsx | Chapter progress/menu/dialog lifecycle |
| components/ui/{Sky,Celestial,BirthdaySky,BrandMark}.tsx | Static deterministic decorative artwork |
| components/legal/LegalPage.tsx; components/Footer.tsx | Shared utility layout and public navigation |
| lib/{site,countdown,motion,privacy,weather}.ts | Central metadata/time/quality/storage/verified-weather contracts |
| styles/{tokens,glass,cinema,moments}.css | Design system, optics, scene layouts, time-state choreography |
| tests/{foundation,cinema,release,moments,preview}.spec.ts | HTML/SEO, interactions, release regression, time boundaries, dev previews |
| playwright.config.ts; playwright.preview.config.ts | Production port 3100 / dev port 3101 test lifecycles |
| scripts/check-release.mjs; next.config.ts | Real-origin gate and framework/security settings |
| README.md; VALIDATION.md; MEMORY.md | Operations, dated evidence, durable design/engineering contract |

## 19. Dependency policy

Current runtime: Next 16.3.6, React/React DOM 19.3.0, @vercel/analytics 2.0.1. TypeScript 6.0.3, Tailwind 4.3.3, ESLint, Playwright and axe are development tools. Node >=22. Keep package-lock synchronized. No Bootstrap, jQuery, component mega-library, animation framework or 3D library is justified by the current experience. Before adding any package, show a concrete benefit, inspect maintenance/security/size, and compare a small native implementation. Do not blindly upgrade across breaking framework/compiler APIs; read installed docs and rerun the full suite.

## 20. Copy and future editorial decisions

Warm, simple, precise, restrained and human. Short sections each do distinct work. Avoid generic AI poetry, adjective piles, romantic clichés, repetitive compliments, keyword stuffing and invented personal aspirations. The Dreamer heading is “So much of Her story lies ahead.” It replaces “Her story is still being written.” and expresses possibility without repeating the finale or inventing a profession/university. Preserve softness with strength through concise wording rather than repeated praise. Removing a weak paragraph or unnecessary effect is often the best improvement.

## 21. Change checklist and regression journeys

Before editing: read this file and relevant AGENTS.md/installed Next docs; inspect current code and tests; identify what is already strong; capture existing visuals for visual work. Make the smallest coherent change. Do not leave experiments, dead assets, placeholders pretending to work or unchecked TODOs.

For each relevant change:

- Run `npm run lint`, `npm run typecheck`, `npm run build`. Build fonts need network access. Check dependency integrity if dependencies changed.
- Run `npm run test:e2e` against a fresh production build and `npm run test:preview` separately for dev-only simulation. Set `PLAYWRIGHT_CHANNEL=chrome` if using installed Chrome. Preview tests can reuse a known dev server via PREVIEW_BASE_URL. Never stop an unrelated user's server.
- Inspect browser errors/warnings, hydration, failed assets and imports; don't treat build success as visual approval.
- Review all target widths, short landscape, touch and keyboard, Escape/focus restoration, enlarged text, forced colors, reduced motion and low-end/still fallback.
- Verify raw initial HTML with and without bot User-Agent, one H1, all editorial content, schema/metadata/robots/sitemap, utility links and no-JS readability. No public production query may override time.
- Test T−1s, T, T+1s, T+30m, T+59:59, U, U+1s, refresh, live crossing, paused readout, background suspension, replay expiration and clock recovery. No negative values or refreshed one-hour timer.
- Watch entry, birthday and unlock build-up/peak/calm repeatedly on mobile/desktop; effects must disappear, and interruption must not leave hidden content or active loops.
- Inspect CLS, lazy canvas behavior, DPR, offscreen pause and production bundle changes. Measure Lighthouse when performance-affecting changes warrant it; distinguish lab from field results.
- Audit every newly public fact, image metadata, external request, storage API and policy statement.
- Finish with a creative pass after tests: hierarchy, restraint, readable lines, negative space, finale/door pacing. Record actual results and remaining real-device/deployment limitations in VALIDATION.md.

Journey A: new visitor → countdown → Visit Kiran → all eight story chapters → private sealed door → legal pages → return.
Journey B: five-second birthday preview → clearly visible signature meteor/bloom → calm birthday greeting → smaller one-hour readout → locked door.
Journey C: live unlock near door → short seal response → honestly unavailable entry action; refresh shows settled state.
Journey D: no JS / blocked Canvas / reduced motion / low-memory device → meaningful story and functional public navigation without blank effect containers.
Journey E: keyboard menu and footer, portrait/landscape changes, back/forward, 404 and error retry; no trapped focus, scroll lock or stale enhancement.

## 22. Keep this memory current

Future developers and agents must read the entire guide, inspect the actual application, preserve working parts, implement focused changes, validate them and revise this memory when lasting decisions change. Update timestamps, tokens, file map, clock states, preview contract, dependencies, accessibility/privacy behavior and future-auth boundary when applicable. Put volatile run output and measured scores in VALIDATION.md, not unsupported claims here. If source and guide disagree, investigate and reconcile rather than blindly trusting either. Keep actual behavior clearly distinct from recommended future additions.

## 23. Royal essence and answerable editorial content

Chapter 03 is **In Her own way** (`#in-her-own-way`). Its heading is “Princess. Queen. Goddess.” with the primary lead: “Three poetic ways to describe Her: graceful in Her presence, quietly confident, and warm without losing Her strength.” It features three structured reflection cards: “She’s Home”, “She’s a Good Girl”, and “She’s the Best”. Pronouns referring to Her (Her, She, You) remain capitalized; the explanatory notes live in utility notices, not the story. Chapter 05 remains the four-quality personality interaction.

Chapter 06 (“Beyond words”) includes the reworded line: “Some qualities are noticed by the world; the finest are felt deeply by the heart.” Chapter 07 (“The dreamer”) includes additions: “May life give Her enough space, time, and freedom to become everything She wants to be.” and the blessing: “May Allah Almighty keep Her happy, protected, and blessed always.”

Vercel Web Analytics measures aggregate visit counts only when explicitly enabled in Production. Privacy/cookie notices accurately distinguish cookie-less measurement from request processing and infrastructure logs. The site notice explicitly preserves the nonofficial creative-dedication status.

December Sky is the single concise astronomy chapter, retaining Geminid/waning-crescent context and the source link. Beginning retains Sunday, the visual date and the explicit visible statement “Kiran Ali was born on 13 December 2009.” The Kiran reveal retains the sole H1 and traits, with capitalized pronouns throughout.

Homepage title: `Kiran Ali | For Kiran`. Description: “Meet Kiran Ali through a creative dedication to Her kindness, ambition, grace and warmth, from a December beginning to the chapters ahead.” Social metadata uses the same values. WebSite/WebPage/Person and mainEntity reference remain unchanged and valid.

## 24. Production release and operations

- Canonical fallback: https://forkiran.com, defined once in config/deployment.mjs. NEXT_PUBLIC_SITE_URL is the single custom-domain override; use the same canonical URL in Production and Preview scopes. Never use localhost or a generated Preview host.
- Environment variables: VERCEL_ENV is supplied automatically; SITE_ENV is local/CI only. ENABLE_VERCEL_ANALYTICS defaults false and works only in Vercel Production. GOOGLE_SITE_VERIFICATION accepts the real HTML-tag content value, only emitted in Production. No invented token. .env.example documents all settings; other .env files and .vercel are ignored.
- .github/workflows/ci.yml runs clean installation, dependency-audit policy/tests, config tests, lint, route-aware TypeScript, artifact-checked builds, full Chromium tests and development previews. A production/preview matrix checks built indexing and Analytics policy. Vercel Git integration deploys branches/PRs as Preview and main as Production. Branch protection and Vercel Deployment Checks are manual dashboard steps, not magically enforced by this workflow.
- New files: config/deployment.mjs and its declaration; lib/routes.ts; components/SiteAnalytics.tsx; tests/config.test.mjs, hosting.spec.ts and fixtures.ts; playwright.hosting.config.ts; DEPLOYMENT.md; CI workflow. Ordinary browser journeys use a fixed clock so tests remain valid after December; explicit boundary tests replace it. Mobile touch scenarios are reported separately for each viewport to avoid one cumulative timeout masking which size failed.
- check:release validates configuration; build validates generated canonicals, social URLs, schema, one H1, sitemap/robots and indexing headers. build:release rejects a nonproduction environment. Rebuild when changing deployment environment; these pages are prerendered.
- Search Console: deploy, add URL-prefix property, set genuine verification value if using HTML-tag method, redeploy, verify ownership, submit https://forkiran.com/sitemap.xml, inspect homepage and request indexing. No ranking or AI inclusion guarantee.
- Custom domain: add/verify domain and DNS in Vercel, update NEXT_PUBLIC_SITE_URL in Production and Preview, redeploy, configure path-preserving old-origin redirects, inspect canonical/social/schema/sitemap, verify new Search Console property and submit sitemap; use Change of Address only if eligible. See DEPLOYMENT.md for exact steps.
- Release checklist: pass all scripts, inspect production and Preview artifacts, verify no-JS/bot parity and timing, review responsive/a11y evidence, then inspect live headers, redirects, social image, provider Analytics intake and dashboard retention. Local tests stub the provider script; they do not prove live collection or infrastructure privacy behavior.
- No approved story copy, clock logic or signature effects were changed during this deployment pass. Footer/legal/menu controls were corrected to 44px; royal grid handles enlarged text; unused legacy card styles were removed.

## 25. Permanent public profile

`/kiran-ali` is the permanent public About/Profile page for Kiran Ali. It combines readable identity facts with the dedication author's personal perspective, with a single H1 and sections about identity, birth date, personality, inner beauty, interests, creativity, presence, individuality, poetic language and the dedication. The homepage remains the cinematic/story experience; no existing homepage, header, chapter navigation, floating menu, footer or utility page links to the profile. Discovery is through the direct URL, search engines and the existing sitemap. Do not add an inbound navigation link without a new explicit request.

The profile is a Server Component with all core content in initial HTML and no new client feature, canvas, asset or motion. It uses the existing utility reading shell, typography, midnight/ivory/champagne tokens and button language, plus scoped CSS. The root layout supplies exactly the existing shared footer with its unchanged links. Its “Experience For Kiran” CTA links to `/`.

Metadata uses `pageMetadata("Kiran Ali | About Her", ..., "/kiran-ali")`; the root template completes `Kiran Ali | About Her | For Kiran`. Description: “Learn about Kiran Ali, Her personality, inner beauty, interests, birthday, and the story behind For Kiran.” The relative self-canonical resolves through the centralized deployment origin. Production is index/follow and includes the profile in the existing sitemap without invented lastmod. Preview/local indexing restrictions remain intact. Robots continues to allow crawling. The public-route list also permits existing sanitized aggregate page-view handling for this route under the unchanged opt-in Analytics policy.

Approved public personal facts remain only the name and 13 December 2009 birth date. Profile qualities may describe kindness, caring, purity of heart, innocence/maasoom, gentleness, a soft-spoken nature, cheerfulness, confidence, calmness, peace, warmth, grace, sincerity, genuineness, thoughtfulness, quiet strength, comfort, emotional warmth, goodness, creativity, curiosity and individuality. Inner beauty concerns character beyond outward appearance. Approved interests are travelling, exploring new places and things, photography, nature, the sky, music, art and books; creative interests are drawing and writing. Do not invent a professional artistic background or career goal. “She’s Home” expresses calm, comfort, welcome, understanding and belonging in public, nonrelationship wording. Warmth/light/calm/grace/peace/home/gold are clearly poetic expressions rather than biography. Pronouns referring to Kiran stay capitalized, including She, Her, You and Herself.

On 4 October 2026, the owner explicitly supplied replacement public profile copy. Use that approved wording, including the heading “What Makes Her Unique”, first-person “To me” / “In my eyes” statements, the expanded individuality section, and the author's calm/comfort interpretation of “She’s Home”. Strong comparative language in this supplied copy expresses the author's subjective appreciation, not an objective ranking or new biography. This approval is specific to the profile copy; do not spread it into SEO metadata, structured data or other pages, or infer a private relationship from it.

All existing minor/privacy restrictions remain unchanged: no school, location, address, contacts, private profiles, family/relationship information, photographs, routine, schedules, conversations or inferred biography. Private source messages and poems are context only, never public content or quotations. The profile describes the dedication author's perspective rather than claiming to define Her; the shared Site Notice retains the explicit nonofficial/nonendorsement explanation. It adds no JSON-LD; the homepage WebSite/WebPage/Person graph is unchanged, with birthDate and other private/unsupported fields still excluded. Do not add FAQ or Person schema merely to pursue search features.

## 26. Git and dependency release hygiene

The owner selected the existing private GitHub repository `laplot8/2026`, configured as remote `laplot8`, for this project. Local `main` tracks `laplot8/main` and uses `laplot8` as its push remote; the separate `origin` is retained. Never replace remotes, force-push or bypass branch rules without an explicit request. Preparing a local commit is not a deployment, push or Search Console submission.

`.gitattributes` standardizes text to LF on Windows/Linux and preserves binary assets. Only `.env.example` is public configuration; environment variants, `.vercel`, dependencies, generated types/builds, logs and browser artifacts remain ignored. Do not add tokens, private profile information or source messages to Git.

`npm run audit:dependencies` uses the live npm audit report and committed lockfile. It fails on unexcepted high/critical findings and service/report errors. `npm run test:dependencies` verifies the policy. SECURITY.md documents the sole temporary exception for GHSA-vfj7-8cjw-p6xm in the development-only Next ESLint → fast-glob → micromatch → braces chain; every implicated lockfile package must remain dev-only. The exception expires 3 November 2026 UTC, is advisory-specific, does not exempt production dependencies or another advisory, and does not patch the installed vulnerable tooling. Keep the actual vulnerability visible; remove the exception when a compatible fix is available. Do not use a broad dev-dependency omission or incompatible forced downgrade as a substitute. Review the exception if lint configuration begins accepting untrusted globs.
