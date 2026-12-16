# Marici implementation notes

This delivery implements the confirmed Marici frontend and local interaction flows. It does not mark the delivery plan's shared-foundation, migration or launch gates complete.

## Delivered surface

The app uses Next.js 16.5.1 App Router, React 19.3.1 and TypeScript in a pnpm/Turborepo workspace. Server-rendered static content is paired with client islands for the header, time dial, services stack, story slideshow, engagement models, process stepper, hover lists, explorers, assessment and contact. Styling is plain CSS in `src/styles` on top of `@helios/brand-tokens/marici.css`; Tailwind is no longer used (its PostCSS plugin is disabled; the unused dev dependencies can be removed in a later lockfile update). Motion uses `motion` (layout pills, scroll-linked scale) and `lenis` (smooth scrolling off for touch and reduced motion).

There are 21 generated HTML pages: home; remote development; Growth Engine; DevOps assessment; Microsoft practice; Python/Django; About; Helios Group; story index; seven story details; contact; privacy; cookies; terms; and a noindex follow-up page. Not-found and error UI are also present. The sitemap has 20 URLs and excludes the follow-up page.

The original Marici logo, coral/blue identity and local Poppins/Open Sans files are used. Three original project photos are used for their stories; other imagery is Unsplash stock (hot-linked from the Unsplash CDN under the Unsplash licence, map in `src/content/images.ts`), approved by the brand owner as stand-in photography. No stock photo is presented as a named Marici person or client. The signature 24-hour dial and interaction patterns are documented in [DESIGN.md](../DESIGN.md).

### v3 redesign (2026-12-16)

The frontend was rebuilt aesthetically from reference sites the brand owner supplied: mind.io (header morph), Zühlke (mega panels), thoughtbot (case studies), Simform (articles, contact), Cuberto (magnetic buttons, hover lists, flex panels), Linear/Gladia/Nodal/Isatis/Tieto/Gateway (overall restraint) and 21st.dev components (services stack, animated slideshow, CTA marquee, meadow-rise footer, process stepper line art, gradient background). Patterns were re-implemented in Marici's own identity; no code, artwork or copy was copied. Routes, content, inquiry logic, assessment logic, redirects, SEO and tests were preserved. RaDelta is not listed among sister brands, consistent with the group revamp scope.

## Architecture alignment

| Requirement | Implementation and boundary |
| --- | --- |
| Per-brand Next app in a monorepo | `Marici` is a separately buildable app, with standalone output and workspace commands. Other brand apps are outside this delivery. |
| Shared brand tokens | `@helios/brand-tokens` supplies CSS variables and a JSON reference inventory. CSS is maintained manually; Style Dictionary/source generation has not been implemented. |
| Shared UI | `@helios/ui` supplies arrows, icons and FAQ primitives. Most richer Marici components remain app-local; this is not a complete group design-system catalogue. |
| Transitional Git content | Typed service/story files and the `ContentSource` / `GitContentSource` story adapter isolate some content from rendering. This is TypeScript data, not an MDX authoring system or CMS. Some page copy remains in route templates. |
| Shared SEO | `@helios/seo` serializes JSON-LD safely. App metadata provides canonicals, descriptions, Open Graph, Twitter metadata, social image, organization/story data, sitemap and robots. |
| Unified inquiries | One intent-aware form plus optional server relay. No FastAPI platform-api, database, durable delivery queue or CRM is supplied. |
| Accessibility target | Semantic controls, keyboard navigation, focus, labels, responsive layouts and motion preferences; browser/axe testing supports review rather than certification. |
| Independent deployment | Next standalone artifact and local start script are provided. AWS/Cloudflare infrastructure, CI/CD, live staging, deployment and monitoring are not configured here. |

## Inquiry behavior and data boundary

The default path prepares an unsent `mailto:` draft. The review panel says it has not been sent, exposes its contents, and opens the visitor's email app only when requested. Returning to edit retains name, email, company, message, budget and NDA preference. State is local to the current UI session; this is not durable draft storage.

A long message produces a long `mailto:` URL. Some email clients and browsers truncate or refuse links above roughly 2,000 characters, so a very long brief may arrive cut short in the draft. The review panel shows the full text so it can be copied in by hand; connected mode removes the limit.

An optional RFP brief is a local file selection. Only its filename is remembered in the email draft as a reminder for manual attachment. No file is uploaded, transmitted, scanned or automatically attached. The optional booking link appears only when a real URL is configured.

When `MARICI_LEAD_API_URL` exists at build time, the static contact page renders connected mode. The route `/api/inquiries` reads its destination/token at runtime, validates origin when supplied, validates required fields and consent, checks a honeypot, and forwards JSON with brand, intent, contact details, message and applicable RFP metadata. A successful upstream HTTP response is required before the frontend moves to the follow-up page. Errors retain the form and present a delivery error. The selected file is never relayed.

These are basic relay protections, not the architecture's complete lead platform. Its content-length guard is not a comprehensive streaming body-size limit. Rate limiting, live bot verification, durable retries, attachment scanning, CRM mapping, retention/deletion controls, observability and real delivery checks belong to the platform/launch work. Keep attachments disabled in connected mode until an approved secure upload service exists. Do not treat an upstream 2xx alone as evidence that a downstream CRM processed a lead.

Changing the endpoint after a build does not update the pre-rendered connected-mode flag; rebuild to change modes. The server token can be injected at runtime and must never be exposed to client code.

## SEO and migration boundary

`SITE_INDEXABLE` defaults to false. Preview metadata, robots and `X-Robots-Tag` discourage indexing. Only exact `true` enables the launch setting; rebuild for the approved deployment. Robots settings are not access control. The follow-up page remains noindex.

The implemented redirects consolidate eight inquiry/contact aliases into `/connect-with-us`, Django into Python, and Dynamics/SharePoint into Microsoft practice. Next's `permanent: true` produces permanent framework redirects (308). This is a deliberately small explicit map, not the complete 152-URL migration plan. Unknown static slugs reach not-found behavior; no complete 410 retirement catalogue is supplied.

Seven story adaptations use local canonical metadata for this preview. The latest delivery plan's canonical group library on heliossolutions.co must be reconciled before launch. Client disclosure, derivative placement and source withdrawal policy are not established by the existence of the original public story.

## Verification record

v3 build, after the independent review's correction batch (see `.impeccable/review/FINISH_REVIEW.md`): `tsc --noEmit` clean; production build generates all routes; **all 20 Playwright tests pass**, including axe WCAG 2/2.1/2.2 A/AA scans on 13 routes with zero violations; no horizontal overflow at 320 to 1440px; Impeccable detect reports only advisory component font sizes. Review captures are `.impeccable/review/v3-*.png`. The paragraphs below describe the earlier build and are kept for history.


A single local mobile Lighthouse run scored **Performance 96, Accessibility 100, Best Practices 100**: FCP 0.8s, LCP 0.8s, CLS 0 and total blocking time 230ms. The report is `.impeccable/review/lighthouse-mobile.json`. SEO scoring was excluded because the preview is intentionally noindex. These local lab results do not establish production field Core Web Vitals or performance under real traffic.

Browser review found and corrected narrow-screen model-selector and story-heading overflow and dark Growth Engine paragraph contrast. Local Playwright captures verified decoded images. The Impeccable first-viewport CLI did not complete because its browser protocol connection failed; its gate must not be reported as passed.

Tests require a production build, Google Chrome and an available port 3001. Playwright reuses an existing server, so ensure it represents the build under review. Tests do not establish field performance/Core Web Vitals, a working live CRM, secure upload handling, full historical URL coverage or production readiness.

## Launch dependencies

1. Approve the group facts sheet, Marici contact facts, final copy, story disclosure and canonical ownership. Street address, phone, founding year, headcount and cumulative story totals remain intentionally unclaimed where unverified.
2. Complete the legal baseline and Marici addendum, including controller details, retention, governing law and final notices. Existing legal pages are drafts and not launch approved.
3. Recover the historical audit and analytics/backlink evidence, then sign off and implement the complete redirect/retirement map. Do not infer all historical outcomes from the current 89 sitemap URLs.
4. Configure the real inquiry destination and booking URL as applicable. Prove delivery, failure handling, retention, bot/rate controls and any future attachment workflow with the platform team.
5. Configure staging/production infrastructure, TLS, CI gates, secrets, WAF, health checks, monitoring, backups and a tested rollback. Capture performance baselines and complete keyboard, assistive-technology, cross-browser and mobile review.
6. Approve indexing and cutover only after the website and shared-foundation exit gates are satisfied. No deployment, DNS switch or launch approval is claimed by this implementation.

There are no analytics or marketing tags in the current build, no live consent-management platform, no AI publishing service, no admin/content hub and no authenticated customer/product portal. Add those only through their separately approved platform phases.
