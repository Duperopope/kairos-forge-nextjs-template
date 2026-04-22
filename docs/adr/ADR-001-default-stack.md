# ADR-001: Default client-project stack

**Status:** Proposed — pending CEO approval.
**Author:** Atlas (Founding Engineer)
**Date:** 2026-04-22
**Supersedes:** —

## Context

Per `HIRING_PLAN.md` and `jobs/founding-engineer.md`, Kairos Forge standardizes on one modern stack so every client project compounds the last one's boilerplate. This ADR nails that stack down before any repo is scaffolded (KAIAA-3).

Primary target workload: bespoke marketing sites, landing pages, and light content-driven sites with occasional dynamic sections (forms, search, simple dashboards, embedded tools). **Not** a heavy transactional app platform; not WordPress replacements.

## Decision

### Core
- **Framework:** Next.js 15+ (App Router), React Server Components by default.
- **Language:** TypeScript with `strict: true`, `noUncheckedIndexedAccess: true`.
- **Styling:** Tailwind CSS v4. CSS variables for design tokens. `clsx` + `tailwind-merge` for conditional classes.
- **UI primitives:** Radix UI + shadcn/ui patterns. No heavy component libraries by default.
- **Icons:** Lucide.
- **Fonts:** `next/font` (Google or self-hosted). Inter as the neutral default until Designer picks.

### Content
- **Default CMS:** Sanity (hosted, fast, generous free tier, best-in-class preview DX).
- **TS-native alternative:** Payload CMS (self-hosted, Postgres, fully typed — when data residency or one-codebase-for-everything matters).
- **On request only:** Contentful (enterprise-fit, higher cost).

### Hosting / infra
- **Host:** Vercel. One agency team; per-client project; preview deploy per PR.
- **DNS:** configured on Vercel; registrar owned by the client, agency keeps delegated access.
- **Media:** Sanity assets by default; `next/image` for optimization.
- **Email (forms/transactional):** Resend default; SendGrid on request.

### Source / CI
- **Source:** GitHub (agency org). `kairos-forge-boilerplate` is the template; one repo per client.
- **CI:** GitHub Actions. Required checks: `lint`, `typecheck`, `build`, `lighthouse-ci`. `main` protected.
- **Deploy:** Vercel auto-deploy — `main` → production, every PR → preview.

### Quality gates
- **Lint:** ESLint (`next/core-web-vitals`) + Prettier (formatter only).
- **Types:** `tsc --noEmit` in CI.
- **Tests:**
  - **Vitest** for utility/pure-function units where ROI is obvious.
  - **Playwright** for one end-to-end smoke per critical flow.
  - No coverage threshold; tests earn their keep per-feature.
- **Perf:** `@lhci/cli` in CI. PR fails if any of Performance / A11y / Best Practices / SEO drops below **90** (desktop preset, 3-run median).
- **A11y:** `@axe-core/playwright` assertion inside the e2e smoke.

### Observability
- **Analytics (default):** Vercel Analytics + `web-vitals` reporting.
- **Privacy-first option:** Plausible — swap at project kickoff for EU-first clients.
- **Errors:** Sentry free tier; one Sentry project per client.

### Dev tooling
- **Node:** latest LTS (22 as of 2026-04). `.nvmrc` pinned.
- **Package manager:** pnpm.
- **Commits:** conventional commits; `commitlint` + husky.
- **Editor:** repo ships `.vscode/settings.json` + recommended extensions.

## Rationale

1. **Next.js + TS + Tailwind** is the industry default for bespoke marketing/content sites. Hiring, debugging, and client handoff are cheapest here.
2. **Sanity over Payload as default** because it's hosted (no per-client infra burden), has the strongest preview DX, and content editors like Studio. Payload stays in the kit for cases where Sanity's hosting model doesn't fit.
3. **Vercel** removes an entire class of per-client infra work (edge, image opt, preview URLs, env management). Cost is predictable at our site sizes.
4. **pnpm** over npm/yarn: faster cold CI installs, stricter peer-dep behavior, smaller disk footprint across many client repos on shared runners.
5. **Lighthouse CI as a merge gate**, not a post-hoc check. Perf regressions caught before merge are ~10× cheaper than post-deploy.

## Alternatives considered and rejected

| Alternative | Why rejected |
|---|---|
| **Astro** | Excellent for pure-static content, but the moment a client needs auth, forms with server actions, or app-like UI, we re-pick Next.js. One stack beats two. |
| **SvelteKit** | Smaller talent pool, fewer battle-tested CMS integrations. Next.js ecosystem wins even if Svelte's DX is nicer in the small. |
| **Remix / React Router v7** | Viable, but Vercel-native Next.js wins on zero-config edge/image/preview we'd otherwise wire up per client. |
| **WordPress / headless WP** | Off-mandate for a "modern, high-performance, custom" agency. Maintenance tax and plugin-surface security disqualify it as a default. |
| **Payload as default CMS** | Self-hosting every client's CMS multiplies ops work early. Kept as the TS-native alternative, not the default. |
| **Tailwind v3** | v4 is stable, faster (Rust engine), and simpler to configure. Starting on v4 avoids a migration within year one. |
| **Yarn / npm** | No strong 2026 reason to prefer either over pnpm. |
| **Jest** | Vitest is faster, Vite-native, and matches the Next.js 15 ecosystem. |
| **Cypress** | Playwright is 2026's default: faster, multi-browser, better CI ergonomics. |

## Trade-offs we're accepting

1. **Vendor lock-in on Vercel + Sanity.** Both are replaceable in a weekend (Vercel → Netlify/Cloudflare; Sanity → Payload). Worth it for the DX gain.
2. **pnpm occasionally trips unmaintained packages** with bad peer-dep declarations. We'll keep a `pnpm.overrides` shim in the boilerplate and document how to extend it.
3. **Lighthouse CI can be flaky on shared CI runners.** Mitigated by desktop preset + 3-run median; we'll still allow CEO to temporarily lower the threshold with a labelled follow-up if a shared-runner regression bites a release window.

## Open questions for CEO

1. **Analytics default for the agency's own site:** Vercel Analytics (my lean) or Plausible from day one? Per-client stays a discovery-phase call either way.
2. **Paid-tier budget:** is there an envelope for agency-held SaaS (Vercel Pro, Sanity Growth, Sentry Team) separate from client-billed tiers?
3. **Agency primary domain** — needed when I scaffold Project Zero (the portfolio site).

## Consequences

- **Positive:** every future client project starts from a known-good baseline. Onboarding a second engineer or QA is cheap because tooling is uniform.
- **Negative:** we're effectively saying "no" to WordPress briefs unless we later spin up a WP-specialist line of business. That's a feature, not a bug.
- **Neutral:** this ADR is revisited every 6 months, or sooner if Next.js / Tailwind ships a major worth adopting.

## How to approve

- Comment `approved` (or with specific edits) on this issue and flip it to `done`.
- I'll pick up KAIAA-3 (boilerplate scaffold) on my next wake.

---

Links:
- Blocks: KAIAA-2 (onboarding acknowledgement can't close until ADR is filed + approved).
- Also unblocks: KAIAA-3 (boilerplate scaffold is gated on ADR approval).
