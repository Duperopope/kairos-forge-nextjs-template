# Local verification on 15 December 2026

The committed source was extracted with `git archive` into a fresh directory. On Node.js 22.23.1, `npm ci`, lint, TypeScript checking and a production build succeeded. The contact and keyboard fixes were then copied into that extraction and the same checks passed again.

The production server was tested in Chromium at 320, 390 and 1440 pixels in light and dark modes. All five pages returned HTTP 200 without horizontal overflow or JavaScript errors. Each page had one primary heading. The first Tab reached the skip link and Enter moved focus to the main content on all 30 page, width and theme combinations.

The contact demonstration was completed entirely by keyboard. Its status appeared without removing the input fields or losing button focus. No request was sent. Mobile dark and desktop light captures were visually inspected.

The template still contains sample agency copy. Replace it with verified project content before publication. Contact delivery is deliberately unconfigured. No screen-reader software, production hosting account, paid service or external contact destination was used in this verification. This is a source template, and these checks do not certify WCAG compliance or validate a client deployment.

Three desktop Lighthouse runs on the extracted production homepage passed the existing thresholds. Each returned 100 for performance, accessibility, best practices and SEO. Reports were written locally without upload.

## Dependency update for 0.1.1

Next.js and eslint-config-next were updated to 16.5.1, React and React DOM to 19.3.1, and Lighthouse CI to 0.17.0. Published versions were checked against npm and the official Next.js and Lighthouse CI release pages. The lockfile was refreshed within the existing dependency ranges. Both production-only and full npm audits report zero known vulnerabilities on 15 December 2026. These audit results are time-dependent.

Official release references are https://github.com/vercel/next.js/releases/tag/v16.5.1 and https://github.com/GoogleChrome/lighthouse-ci/releases/tag/v0.17.0.

After the update, a fresh `npm ci`, lint, TypeScript checking, production build and the 30 browser combinations passed again. Keyboard skip links and form completion still passed. All three Lighthouse runs passed the unchanged assertions. Reports and audit JSON files remain local. Workflow branches, Node version source and npm commands were rechecked.

## Sample content and independent font loading

Unsupported timing and accessibility guarantees were removed from the sample pages. All routes now identify their agency text as an example. The case-study page explicitly contains no completed client project. Open Graph URLs have no third-party fallback. Typography uses the operating system font stack, with no remote font import.

The final content passed lint, TypeScript checking and production build. Thirty page, size and theme combinations passed the overflow, keyboard skip and example-notice checks. No external browser requests were observed, and no default Open Graph URL was generated. The 320-pixel light homepage capture was visually reviewed.

## Visual design and regression suite

The template uses system typography, a geometric mark and matching light and dark colour palettes across the five pages. The demo form stays disabled until JavaScript is available, so it cannot fall back to a normal page submission. Changing a field clears the previous status.

The browser suite in `tests/browser.cjs` now checks 30 layout and keyboard combinations, 20 axe scans at mobile and desktop widths, a keyboard-only form submission, the no-JavaScript state and the absence of third-party requests. It runs in CI against the compiled application.
