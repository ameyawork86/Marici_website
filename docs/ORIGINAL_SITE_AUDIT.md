# Original Marici site audit

Audit date: 16 December 2026. This records the observed public site, the supplied planning documents and the choices behind the implemented frontend. It is not the missing historical 152-URL verdict spreadsheet or a legal/content launch approval.

## Evidence and coverage

The saved [sitemap inventory](research/sitemap-inventory.json) produced **89 distinct public content URLs**. The [crawl](research/original-site-crawl.json) contains all 89 with zero recorded fetch errors, including **17 `/customer-stories/…` detail pages**. Other top-level story duplicates also exist. The evidence captures URL, title, text, links, images and style references. It does not establish traffic, backlinks, form delivery, private WordPress state, indexing status of every URL or ownership of client material.

The [style extraction](research/original-styles.json) and [homepage screenshot](research/original-home-desktop.png) complement the content crawl. Browser review established the original logo and coral/blue identity. The original body's computed typeface was Poppins; Open Sans was also loaded. Some extracted text includes encoding artifacts from the legacy site. Treat these files as evidence to interpret, not copy to publish verbatim.

The delivery plan cites a **152-URL** Marici audit with 15 Update, 7 Rewrite, 33 Merge, 14 Redirect and 83 Retire verdicts. Its workbook and per-URL records were not available here. The current 89-URL sitemap inventory cannot recover the missing 63 historical URLs or establish their individual verdicts. The difference may involve historical or unsitemapped URLs; the exact cause is unverified. A complete migration requires the original audit plus analytics/Search Console/backlink exports and owner review.

## Planning authority and conflicts

Read the root [architecture blueprint](../../../HELIOS_GROUP_WEB_ECOSYSTEM_ARCHITECTURE.md), [website-wise delivery plan](../../../Helios%20websites%20website-wise%20phase%20delivery%20plan.md) and this app's [PRODUCT.md](../PRODUCT.md) together.

The architecture supplies the technical direction: independently deployable Next.js apps, shared packages, Git-managed transitional content and later platform services. The later website-wise plan supplies the current brand/site scope and page decisions. Explicit user decisions recorded in PRODUCT.md override conflicting visual proposals or optional offers.

| Topic | Architecture / earlier proposal | Later plan or confirmed decision | Applied here |
| --- | --- | --- | --- |
| Programme scope | Includes RaDelta; a Phase 1 launch order starting with it | Five audited websites, excludes RaDelta, orders Nordic → SOL BI → Benelux → Marici → Helios Solutions | Only Marici implemented. Existing group relationship content may mention RaDelta; no RaDelta app was built. |
| Site phases | Six platform phases, with frontend revamp called Phase 1 | Seven phases per website, with frontend build called Phase 3 | Do not equate phase numbers across documents or claim a phase exit gate has passed. |
| Visual identity | Shared foundation and proposed group styling | User chose original Marici identity | Original logo, coral/blue, local Poppins/Open Sans and Helios footer relationship. |
| Story authority | Examples allow Marici canonical stories and cross-brand placements | Shared canonical library on heliossolutions.co; derivatives or references elsewhere | Seven local anonymised adaptations with source metadata; interim local canonicals need group editorial reconciliation. |
| Products / services | Broader legacy estate and future capabilities | Default Marici scope: remote, Growth Engine, DevOps, Microsoft, Python; retire digital marketing and unconfirmed products | Confirmed scope built; omitted offers are not silently represented as active. |
| Foundation gates | Full delivery infrastructure and minimal platform API envisaged | Shared foundations must exist before the website's Phase 3 gate | A local frontend and optional relay are delivered; full foundations and staging acceptance remain open. |

The inspiration board guided composition and clarity; it does not override verified brand facts or the user's selected identity.

## Brand and communication

The original Marici story is independent and conversational: remote collaboration, asynchronous work, distributed engineering and custom solutions. The opening copy says “We redefined how we worked” and positions lockdown-era remote work experience as its differentiator. The strongest useful idea is understanding collaboration across geography and time zones. The rebuild retains that idea and explains delivery models more directly, avoiding pandemic chronology as the central sales argument.

The incumbent palette is unusually specific: dynamic theme CSS repeatedly uses coral `#ff5433` and blue `#5694ff`, with charcoal `#1b1b1b` and white. These recurring values are stronger brand evidence than incidental product-page colors or the earlier navy proposal. The original logo is retained. Large rounded controls and a clear relationship motif preserve friendliness without reproducing the legacy page builder.

The homepage mixes remote engineering, transformation, cloud, digital marketing, Warehouse X products, named tools and a story feed. This breadth obscures the next step and treats products of uncertain status as current proof. The rebuild focuses the opening on remote development and moves group context into dedicated content. It uses no invented client logos, fresh team photography, guarantees or unsupported performance figures.

## Information architecture findings

The legacy navigation exposes Who We Are, What We Do, Remote Capabilities, Customer Stories, Warehouse-X, ZEBOC and DevOps Assessment. Capability subdivisions list languages, frameworks, infrastructure tools and Microsoft productivity products. These are individually searchable but form a dense technology inventory rather than a clear buyer journey.

Contact intent is spread over general inquiry, request for services, RFP, expert conversation, startup and product/partnership pages, as well as story-specific contact. Several flows ask a visitor to choose a page before describing the need. A consolidated inquiry screen preserves intent with a selector and query parameters, so service and model links carry context into one flow.

Stories are the strongest evidence source, but duplicate top-level and `/customer-stories/` paths fragment authority. Examples include patient records, luxury watches, health monitoring, vending management and bike rental. Archive/demo/sample/old story pages coexist with a current index. The rebuild uses a filterable story library and one consistent detail template rather than migrating duplicate presentations.

The sitemap also exposes clear unrelated demo posts: skincare, road trips, mountain goats, yoga, travel and generic lifestyle content. The e-commerce template homepage, thin products and inappropriate product slugs such as `/migration-patterns-of-birds-explained/` weaken trust. None of this content is carried into the new navigation or sitemap. The frontend does not configure every legacy retirement as a 410; those decisions need the complete migration map.

## Retain, consolidate, omit

| Area | Decision and rationale |
| --- | --- |
| Home and remote development | Rewrite around engineering collaboration, engagement models, practical process and sourced work. Retain the existing remote-development URL. |
| About / Helios Group | Retain their URLs and separate Marici's approach from group context. Remove unsupported founding-year, headcount and success-story totals pending an approved facts sheet. |
| Growth Engine | Keep startup and enterprise support as a focused offer. This P2 topic was explicitly requested for the current build. |
| DevOps assessment | Build an ungated five-question local self-assessment with recommendations and an optional expert inquiry. It does not inspect systems or deliver a professional audit. |
| Microsoft | Consolidate the Dynamics/SharePoint discussion into `/microsoft-practice`. Keep no unsupported certification or partner claims. |
| Python / Django | Retain `/python-development-services` and merge Django intent there. |
| Customer stories | Adapt seven of the 17 discovered detail stories, anonymised and traceable to source; do not claim all original stories were migrated. |
| Contact | Consolidate intents into `/connect-with-us`, with a clear distinction between unsent email review and configured relay delivery. |
| Legal | Add privacy, cookies and terms drafts for review, with no optional analytics or marketing trackers in this build. Legal controller details remain incomplete. |
| Products / digital marketing | Omit under explicit user direction; activity was unconfirmed. Do not substitute guessed offers or declare them permanently retired without the migration review. |
| Other technology / cloud / transformation pages | Do not reproduce the thin legacy technology tree. Future redirects to approved group service destinations require confirmed target URLs. |
| Demo and duplicate material | Exclude from generated content and sitemap. Full redirect/410 execution remains a launch task. |

The seven adapted stories cover remote cruise guest-platform delivery, manufacturing predictive analytics, mobile commerce, watch provenance, mobile lock access, quality assurance and fleet communications. Source references are stored in `src/content/stories.ts`. Qualitative outcomes reflect the source narrative; they are not verified numeric business results. Client disclosure permissions and group canonical ownership still require editorial approval.

Three image families are retained from original work: manufacturing, commerce and luxury watches. They are optimised locally. Abstract ring compositions represent the other stories; no image is presented as a newly verified team or client asset.

## Contrast and accessibility decisions

Original coral and blue remain brand primitives. Their darker text companions (`#b8351d` and `#2552a0`) support readable small text and visible focus. Primary coral actions use charcoal text. Dark sections override muted copy with lighter grays. This preserves identity while avoiding bright-accent text as the default reading color.

The rebuild adds semantic navigation disclosures, a skip link, clear labels, native inputs, visible focus outlines, reduced-motion handling and forced-color adaptations. Mobile model controls wrap and grids shrink. Axe scans and browser checks support review, but full WCAG 2.2 AA conformance still requires manual testing, assistive-technology review and final content validation.

## Decisions still needed before migration

Recover the historical URL audit, analytics and backlink evidence; approve a complete old-to-new redirect/retire map; verify contact facts, legal entity and controller; approve all copy and client material; reconcile canonical stories with the group library; connect and test the lead service; and approve indexing only after staging, delivery and operational checks. The original site must remain available until its cutover and rollback plans are ready.
