import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const home = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'src/content/home.json'), 'utf8'));
const base = process.argv[2] || 'http://127.0.0.1:3198';
const output = process.argv[3] || path.join(__dirname, '..', '.verification', 'final-review');
(async () => {
  fs.mkdirSync(output, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    const errors = [], external = [], results = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('request', request => {
      if (new URL(request.url()).origin !== new URL(base).origin) external.push(request.url());
    });
    for (const colorScheme of ['light', 'dark']) {
      for (const width of [320, 390, 1440]) {
        await page.emulateMedia({ colorScheme });
        await page.setViewportSize({ width, height: 900 });
        for (const route of ['/', '/about', '/services', '/case-studies', '/contact']) {
          const response = await page.goto(base + route);
          if (response.status() !== 200) throw new Error(`HTTP ${response.status()} on ${route}`);
          if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) throw new Error(`Overflow on ${route} at ${width}`);
          if (route === '/' && ((await page.locator('h1').innerText()) !== home.title + ' ' + home.emphasis || (await page.locator('.lead').innerText()) !== home.description)) throw new Error('Homepage does not match src/content/home.json');
          if (await page.locator('h1').count() !== 1) throw new Error(`Expected one h1 on ${route}`);
          await page.getByText('Example website.', { exact: false }).waitFor();
          if (await page.locator('meta[property="og:url"]').count()) throw new Error('Unexpected default Open Graph URL');
          if (width === 390 || width === 1440) {
            await page.addScriptTag({path: require.resolve('axe-core/axe.min.js')});
            const issues = await page.evaluate(async () => (await axe.run(document, {
              runOnly:{type:'tag', values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}
            })).violations.map(v => [v.id,v.nodes.map(n => n.target)]));
            if (issues.length) throw new Error(JSON.stringify({route,width,colorScheme,issues}));
          }
          await page.keyboard.press('Tab');
          if (await page.evaluate(() => document.activeElement.textContent.trim()) !== 'Skip to main content') throw new Error(`First Tab is not skip link on ${route}`);
          await page.keyboard.press('Enter');
          if (await page.evaluate(() => document.activeElement.id) !== 'main-content') throw new Error(`Skip link did not move focus on ${route}`);
          results.push({ route, width, colorScheme, status: 200, keyboardSkip: true });
        }
        await page.goto(base + '/');
        await page.screenshot({ path: path.join(output, `home-${colorScheme}-${width}.png`), fullPage: true });
        await page.goto(base + '/contact');
        await page.screenshot({ path: path.join(output, `contact-${colorScheme}-${width}.png`), fullPage: true });
      }
    }
    const disabled = await browser.newPage({ javaScriptEnabled: false });
    await disabled.goto(base + '/contact');
    if (!await disabled.locator('#name').isDisabled() || !await disabled.locator('form button').isDisabled()) {
      throw new Error('The demo must remain inert without JavaScript');
    }
    await disabled.close();
    await page.locator('#name').focus();
    await page.keyboard.type('Test');
    await page.keyboard.press('Tab');
    await page.keyboard.type('test@example.invalid');
    await page.keyboard.press('Tab');
    await page.keyboard.type('Local keyboard test');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await page.getByRole('status').filter({ hasText: 'No message was sent' }).waitFor();
    if (await page.evaluate(() => document.activeElement.tagName) !== 'BUTTON') throw new Error('Focus lost after demo submission');
    await page.locator('#name').fill('Revised');
    if (await page.getByRole('status').textContent()) throw new Error('Stale confirmation after edit');
    if (errors.length || external.length) throw new Error(JSON.stringify({ errors, external }));
    fs.writeFileSync(path.join(output, 'results.json'), JSON.stringify({ results, keyboardSubmit: true, errors, external }, null, 2));
    console.log('30 layout and keyboard checks, 20 axe scans, demo submission, no-JS and network checks passed');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
