# Kairos Forge Next.js template

Reusable starting point for a client website, using Next.js 16.5.1, React 19.3.1, TypeScript and Tailwind CSS 4.

<a id="demo"></a>
## First try: change the homepage

This is a source template, not an online site builder. The complete first-edit example is included: no account, API key, contact service or deployment is needed.

1. Download `Kairos-Forge-0.1.2-source.tar.gz` and `SHA256SUMS` from the [0.1.2 release](https://github.com/Duperopope/kairos-forge-nextjs-template/releases/tag/v0.1.2). Verify the archive with `sha256sum --check SHA256SUMS` where available, then extract it. Open a terminal inside the extracted folder.
2. With Node.js 22 installed, run:

   ```sh
   npm ci
   npm run demo
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000). The homepage must show **“A small studio with a clear first page.”** and **“This is my first Kairos Forge edit. I can now replace this example with my own introduction.”** The five-page layout, light/dark palettes, keyboard navigation and inert contact demo remain available.
4. Open [`src/content/home.json`](src/content/home.json). Change `title`, `emphasis` or `description`, save, and watch the page update while the development server runs. Keep valid JSON and the three keys. Text is rendered as text, not HTML. For example, replace the description with `A website for my next project.`

`npm run demo` copies [`examples/first-home.json`](examples/first-home.json) into the homepage content file. It refuses to overwrite custom content. To restore the supplied original **before making your own edits**, stop the server with Ctrl+C and run `npm run demo:reset`, then `npm run dev`. After custom edits, save a copy of your file and restore it manually from `examples/original-home.json` if desired.

For a production preview, stop the development server, run `npm run build` then `npm start`, and open the same local address. Rebuild whenever you change production content. If port 3000 is occupied, run `npm run dev -- --port 3001` and open http://localhost:3001 instead.

**Expected result:** one real content change on the existing homepage. Nothing is published or sent. The package includes both the original and the edited example, plus `npm run test:demo` to check apply/reset and protection of custom edits. The browser suite compares the rendered heading and introduction with the content file on every homepage size and theme.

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

## Browser tests

Install Chromium with `npx playwright install chromium` after installing the dependencies. Start the production build on the test port with `npm start -- --hostname 127.0.0.1 --port 3198` and run `npm run test:browser` in another terminal. The suite expects the unconfigured example site. It checks all five routes in light and dark themes, keyboard focus, the local demo with and without JavaScript, and axe accessibility rules. Local screenshots are written under `.verification/`.

## Distribution

Source code is available in this repository under the included LICENSE. A deployment needs a Node.js host compatible with Next.js, or a separately configured hosting provider. No hosting account, paid service or automatic deployment is included.

Typography uses the operating system font stack and requires no font download during build or page loading. Open Graph URLs are included only when `NEXT_PUBLIC_SITE_URL` is configured. The shared example notice identifies the sample agency content on every page.
