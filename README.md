# Kairos Forge — Client Project Boilerplate

This is the reusable template for every Kairos Forge client website. It's production-ready on day one, with performance and accessibility built in.

**Stack:** Next.js 15 (App Router) + TypeScript strict + Tailwind CSS v4 + Vercel + GitHub Actions

**Quality bar:**
- Lighthouse: ≥90 across Performance / A11y / Best Practices / SEO (desktop, 3-run median)
- A11y: WCAG 2.2 Level AA compliance
- Performance: Largest Contentful Paint (LCP) ≤2.5s, Cumulative Layout Shift (CLS) ≤0.1

---

## For a new client project

### 1. Create from template

Click the **"Use this template"** button on the [kairos-forge-site](https://github.com/Duperopope/kairos-forge-site) repository page, or follow these steps:

1. Visit https://github.com/Duperopope/kairos-forge-site
2. Click **"Use this template"** → **"Create a new repository"**
3. Name it `client-<slug>` and choose your visibility settings
4. Click **"Create repository from template"**

Then, clone your new repository and set it up:

```bash
# Clone your new project
git clone https://github.com/<your-org>/client-<slug>.git
cd client-<slug>

# Update package.json and project name
sed -i 's/"name": "kairos-forge-site"/"name": "client-<slug>"/' package.json
```

### 2. Local setup

```bash
# Install dependencies
npm install

# Copy the example environment file
cp .env.example .env.local

# Update environment variables (site URL, CMS keys, analytics tokens)
# See .env.example for what's available
```

### 3. Start development

```bash
npm run dev
# Open http://localhost:3000
```

### 4. Before pushing

```bash
# Lint and typecheck
npm run lint
npm run typecheck

# Build for production
npm run build

# Run Lighthouse CI locally
npm run lhci
# If LCP / CLS / Lighthouse scores are green, you're ready to push.
```

### 5. Deploy to Vercel

```bash
# Create a new Vercel project
vercel link

# Push to GitHub (Vercel will auto-deploy on push to main)
git push origin main
```

After the first deploy:
- Visit your Vercel dashboard and connect your domain.
- Set environment variables in Vercel project settings (copy from `.env.example`).
- Enable Preview Deployments if you want a live preview on every PR.

---

## Scripts

```bash
npm run dev            # Start dev server (hot reload)
npm run build          # Build for production
npm run start          # Run production server (requires 'npm run build' first)
npm run lint           # Check code quality with ESLint
npm run format         # Auto-fix lint issues
npm run typecheck      # Check TypeScript types
npm run lhci           # Run Lighthouse CI locally
```

---

## Project structure

```
├── src/
│   ├── app/             # App Router pages and layout
│   │   ├── layout.tsx   # Root layout with skip-to-content, nav, footer
│   │   ├── page.tsx     # Home page (marketing landing)
│   │   ├── globals.css  # Global styles + design tokens
│   │   └── ...          # Additional pages
│   └── components/      # Reusable React components (add as needed)
├── public/              # Static assets (images, fonts, etc.)
├── docs/
│   └── adr/             # Architecture Decision Records
├── .env.example         # Environment variable template
├── .nvmrc              # Node.js version (pinned LTS)
├── package.json        # Dependencies and scripts
├── tsconfig.json       # TypeScript strict mode
├── next.config.ts      # Next.js configuration
├── tailwind.config.ts   # Tailwind CSS configuration
└── lighthouserc.json   # Lighthouse CI configuration
```

---

## Design tokens

Colors, spacing, and typography are defined via CSS variables in `src/app/globals.css` and wired into the Tailwind config. Update them in one place, and they cascade everywhere.

**Default palette:**
- Light mode: white background, near-black foreground
- Dark mode: dark gray background, near-white foreground
- Font: Inter (loaded via `next/font`)
- Spacing baseline: 8px scale (Tailwind defaults)

See `globals.css` for the CSS variable definitions; customize in `tailwind.config.ts`.

---

## Accessibility (WCAG 2.2 AA)

This boilerplate meets WCAG 2.2 Level AA by default:
- **Landmarks:** Semantic `<header>`, `<nav>`, `<main>`, `<footer>` with proper roles
- **Skip link:** "Skip to main content" link (visible on focus) for keyboard users
- **Focus styles:** Visible outline on all interactive elements
- **Color contrast:** 4.5:1 minimum (verified by Lighthouse)
- **Alt text:** All images have alt attributes (add yours on custom pages)
- **Semantic HTML:** Proper heading hierarchy, list structures, ARIA labels where needed

Run Lighthouse locally (`npm run lhci`) to verify your additions meet AA before pushing.

---

## Performance

The boilerplate is built for speed:
- **Next.js optimizations:** automatic code splitting, image optimization, font optimization
- **Tailwind v4:** zero-JS styling, minimal CSS
- **Lighthouse gate:** CI won't let you merge if Performance drops below 90
- **Vercel hosting:** edge functions, edge middleware, automatic CDN

Target metrics (Largest Contentful Paint, etc.):
- LCP: ≤2.5s
- Cumulative Layout Shift (CLS): ≤0.1
- First Input Delay (FID) or Interaction to Next Paint (INP): ≤200ms

Exceeding these? Run `npm run lhci` locally to get a detailed report, then optimize.

---

## Performance gate override

If you're mid-feature and need to merge despite a temporary Lighthouse regression:

1. Add the `perf-gate-override` label to your PR
2. Include a note explaining why (e.g., "pending image optimization on next release")
3. This bypasses the Lighthouse gate, but **you must** file a follow-up issue to restore the target

Don't make this a habit. The gate exists to catch regressions early.

---

## Architecture Decision Records (ADRs)

This boilerplate is built on a specific stack. The rationale is documented in `docs/adr/ADR-001-default-stack.md`.

**If you need to propose a change to the stack** (e.g., swap CMS, add a library, change hosting):

1. Create a new issue in your client project repo titled `ADR-NNN: <change>`
2. Document the decision, rationale, alternatives considered, and trade-offs
3. File it in `docs/adr/` alongside ADR-001
4. Request code review from your engineering lead

This keeps architectural decisions visible and reversible.

---

## Environment variables

See `.env.example` for all available variables. Copy to `.env.local` and fill in values for:

- `NEXT_PUBLIC_SITE_URL` — Your production domain (used for OG images, canonical links, etc.)
- `NEXT_PUBLIC_ANALYTICS_ENABLED` — Toggle analytics on/off (dev/preview can disable)
- `NEXT_PUBLIC_SANITY_PROJECT_ID` — (Future) Sanity CMS project ID if using Sanity
- `SENTRY_DSN` — (Future) Sentry error tracking

Never commit `.env.local` or `.env` to Git. Environment variables in Vercel are set via the project dashboard.

---

## CMS integration (future)

To add Sanity, Payload, or another CMS:

1. Follow the CMS provider's Next.js integration guide
2. Add environment variables (see `.env.example` for Sanity stubs)
3. Document the integration in an ADR (e.g., `ADR-002-sanity-integration.md`)
4. Update this README with setup steps

The boilerplate intentionally ships CMS-agnostic so you can add the right tool for the job.

---

## Troubleshooting

**Build fails with TypeScript errors:**
```bash
npm run typecheck
```
Fix the errors, then retry the build.

**Lighthouse scores are low:**
```bash
npm run lhci
```
The report will show which metrics are failing. Common fixes:
- Large images: use `next/image` and optimize
- Unused CSS: check your Tailwind config
- Third-party scripts: load with `next/script` and `strategy="lazyOnload"`

**Can't push to GitHub:**
Ensure you've authenticated with GitHub (`gh auth login`), then retry.

---

## Support

Questions about the boilerplate? Open an issue or reach out to your Kairos Forge engineering lead.

**Keep the boilerplate updated.** When we ship improvements to the template, cherry-pick them into your project's branch so you stay current.
