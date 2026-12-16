# Marici

Marici's English website, rebuilt with its original coral/blue identity in the Helios pnpm workspace. This is a reviewable frontend implementation, not a completed production migration. Read [PRODUCT.md](PRODUCT.md) for the confirmed scope, [DESIGN.md](DESIGN.md) for the implemented visual system, and [implementation notes](docs/IMPLEMENTATION_NOTES.md) for launch dependencies.

## Run locally

Use Node.js 22 or 24 and pnpm 10.32.1 (the version declared by the workspace). This implementation was tested with Node.js 24.18; Next.js requires at least Node.js 20.9. Run these commands from `Monorepo`, the directory containing `pnpm-workspace.yaml`:

```powershell
pnpm install
pnpm dev:marici
```

Open <http://localhost:3001>. The app lives in `Monorepo/Marici`; shared packages live in `Monorepo/packages`.

For a production build and local standalone server:

```powershell
pnpm build:marici
pnpm --filter @helios/web-marici start
```

The start script copies public assets and Next static assets into the standalone output and listens on `127.0.0.1:3001` by default. `PORT` changes the port; `MARICI_HOSTNAME` changes the bind address. This start script is also used by Playwright.

## Configuration

Copy `Marici/.env.example` to `Marici/.env.local` when configuration is needed. Keep local secrets out of version control.

| Variable | Behavior |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Absolute canonical origin, default `https://marici.io`. Set before building a preview that needs a different origin. |
| `SITE_INDEXABLE` | Default false. Only the exact string `true` enables indexing. Metadata, robots and response headers protect previews. Rebuild after changing it; enable only after launch approval. |
| `MARICI_LEAD_API_URL` | Optional server-side lead relay destination. Its presence also selects the contact page's connected mode at build time, so configure before building. |
| `MARICI_LEAD_API_TOKEN` | Optional bearer token used by the server relay at runtime. Never expose it through a `NEXT_PUBLIC_` variable. |
| `NEXT_PUBLIC_BOOKING_URL` | Optional expert booking link, embedded at build time. No booking service is supplied. |

Without a lead destination the form prepares an **unsent email draft** for `info@marici.io`, lets the visitor review it, and preserves editable details. The optional RFP brief stays on the visitor's device: its filename is added as a reminder to attach it manually in their email app. There is no file upload or malware scanning service. With a destination configured, `/api/inquiries` validates form data and relays a JSON inquiry. It does not provide a CRM, durable queue, delivery monitoring or secure attachments.

## Checks

From `Monorepo`:

```powershell
pnpm check:marici
pnpm build:marici
pnpm --filter @helios/web-marici test:e2e
```

The browser suite uses installed Google Chrome (`channel: chrome`) and port 3001. Build before running it and stop an unrelated process on that port: the configuration reuses an existing server. Browser checks include navigation, filtering, assessment, inquiry handoff, responsive overflow and axe accessibility scans. Production build, typecheck and all 20 Playwright tests passed on the current (v3) build. The 13 main desktop routes had zero axe violations in the configured WCAG A/AA checks. These checks support a WCAG 2.2 AA target; they do not certify complete conformance.

An earlier build's local mobile Lighthouse run scored Performance 96, Accessibility 100 and Best Practices 100 (LCP 0.8s, CLS 0, TBT 230ms). This is one local lab measurement, not production field performance; SEO scoring was excluded because this preview is intentionally noindex. See [implementation notes](docs/IMPLEMENTATION_NOTES.md) for evidence and remaining acceptance work.

## Structure

| Location | Responsibility |
| --- | --- |
| `src/app` | App Router routes (one folder per page), static generation, metadata, robots, sitemap, social image and inquiry relay |
| `src/components` | `layout` (header, footer, Lenis and magnetic behaviour), `sections` (server sections, time dial, line art), `interactive` (client islands: services stack, slideshow, stepper, explorers, forms), `cards`, `ui` |
| `src/styles` | Plain CSS in five layers: base, components, layout, sections, pages (imported through `index.css`) |
| `src/content` | Typed page data, navigation, capabilities, stock image map and seven sourced, anonymised stories |
| `public/brand`, `public/fonts`, `public/images` | Original brand assets, locally loaded WOFF2 fonts and optimised source imagery |
| `../packages/brand-tokens` | Marici CSS variables and token inventory |
| `../packages/ui` | Shared icons, arrows and FAQ primitives |
| `../packages/content-sdk` | Story contract and transitional Git content source |
| `../packages/seo` | Shared structured-data serialization |
| `docs/research` | Original-site crawl, sitemap inventory, CSS evidence and homepage screenshot |

The 21 generated HTML pages comprise 20 sitemap entries plus the noindex follow-up page. Error and not-found UI are also implemented. Only a small explicit set of legacy redirects is configured; the full historical redirect map remains open. See the [original site audit](docs/ORIGINAL_SITE_AUDIT.md).
