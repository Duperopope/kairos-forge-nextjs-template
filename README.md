# Kairos Forge Next.js template

Reusable starting point for a client website, using Next.js 16.5.1, React 19.3.1, TypeScript and Tailwind CSS 4.

## Run locally

Use Node.js 22 LTS and npm. Clone this public repository, then run the following commands in its directory.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. No environment file is required for local development. Set `NEXT_PUBLIC_SITE_URL` to your own production URL when configuring deployment metadata.

## Validate a build

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

The included pages cover home, about, services, case studies and contact. Replace all sample content before using this template for a client. The contact form is a demonstration and does not send messages. Connect and test a delivery service before enabling actual submissions.

## Accessibility and performance

The layout includes semantic landmarks, a keyboard skip link and visible focus styles. Accessibility compliance and production performance require a review of the completed website. No compliance certification is claimed by this template.

`npm run lhci` requires a built application and Chrome. Reports are saved locally under `.lighthouseci`. Its configured score thresholds are development targets. Repository branch protection and deployment are configured separately by the owner.

## Distribution

Source code is available in this repository under the included LICENSE. A deployment needs a Node.js host compatible with Next.js, or a separately configured hosting provider. No hosting account, paid service or automatic deployment is included.

Typography uses the operating system font stack and requires no font download during build or page loading. Open Graph URLs are included only when `NEXT_PUBLIC_SITE_URL` is configured. The shared example notice identifies the sample agency content on every page.
