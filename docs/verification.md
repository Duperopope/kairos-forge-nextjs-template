# Local verification on 15 December 2026

The committed source was extracted with `git archive` into a fresh directory. On Node.js 22.23.1, `npm ci`, lint, TypeScript checking and a production build succeeded. The contact and keyboard fixes were then copied into that extraction and the same checks passed again.

The production server was tested in Chromium at 320, 390 and 1440 pixels in light and dark modes. All five pages returned HTTP 200 without horizontal overflow or JavaScript errors. Each page had one primary heading. The first Tab reached the skip link and Enter moved focus to the main content on all 30 page, width and theme combinations.

The contact demonstration was completed entirely by keyboard. Its status appeared without removing the input fields or losing button focus. No request was sent. Mobile dark and desktop light captures were visually inspected.

The template still contains sample agency copy. Replace it with verified project content before publication. Contact delivery is deliberately unconfigured. No screen-reader software, production hosting account, paid service or external contact destination was used in this verification. This is a source template, and these checks do not certify WCAG compliance or validate a client deployment.

Three desktop Lighthouse runs on the extracted production homepage passed the existing thresholds. Each returned 100 for performance, accessibility, best practices and SEO. Reports were written locally without upload.
