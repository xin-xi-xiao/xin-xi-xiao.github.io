// Optional browser QA. Install playwright and @axe-core/playwright outside the repo.
const { chromium } = require('playwright');
const { default: AxeBuilder } = require('@axe-core/playwright');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

(async () => {
  const output = process.argv[2] || '/tmp/mingjun-homepage-qa';
  const url = process.argv[3] || pathToFileURL(path.resolve(__dirname, '../index.html')).href;
  fs.mkdirSync(output, { recursive: true });
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
  const reports = [];
  try {
    for (const width of [320, 375, 768, 896, 1440]) {
      const context = await browser.newContext({ viewport: { width, height: 960 } });
      const page = await context.newPage();
      const failures = [];
      page.on('pageerror', error => failures.push(error.message));
      page.on('requestfailed', request => failures.push(request.url()));
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.locator('.affiliation-logos').screenshot({ path: path.join(output, `logos-${width}.png`) });
      await page.screenshot({ path: path.join(output, `home-${width}.png`) });
      const layout = await page.evaluate(() => {
        const portrait = document.querySelector('.portrait-card');
        return {
          overflow: document.documentElement.scrollWidth > innerWidth,
          images: [...document.images].every(img => img.complete && img.naturalWidth > 0),
          portraitRadius: getComputedStyle(portrait).borderRadius,
          portraitWidth: portrait.getBoundingClientRect().width,
          publicationBorders: [...document.querySelectorAll('.pub-card')].every(card => {
            const style = getComputedStyle(card);
            return style.borderLeftWidth === style.borderRightWidth && style.borderLeftColor === style.borderRightColor;
          }),
          textOverflow: [...document.querySelectorAll('h1, h2, h3, p, .highlights a, .pub-tags, .pub-tags span, .pub-links, .skill-items, td, th')]
            .filter(el => el.scrollWidth > el.clientWidth + 1).map(el => el.textContent.slice(0, 100)),
        };
      });
      const accessibility = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      const wrongLinks = await page.locator('.pub-card').evaluateAll(cards => cards.filter(card => {
        const heading = card.querySelector('h3 a');
        const sources = card.querySelectorAll('.pub-links a[data-reading]');
        const target = sources[0] || card.querySelector('.pub-links a');
        return sources.length > 1 || !heading?.textContent.trim() || heading.href !== target?.href ||
          heading.target !== '_blank' || !heading.relList.contains('noopener');
      }).map(card => card.id));
      if (wrongLinks.length) failures.push('Incorrect paper title links: ' + wrongLinks.join(', '));
      for (const id of ['research-ai', 'research-3d', 'nsfc']) {
        await page.locator(`.hero-main a[href="#${id}"]`).click();
        await page.locator(`#${id}:target`).waitFor({ timeout: 3000 });
        await page.goBack();
      }
      for (const id of ['pub-silica', 'pub-cu3d', 'pub-domsim']) {
        await page.locator(`.highlights a[href="#${id}"]`).click();
        await page.locator(`#${id}:target`).waitFor({ timeout: 3000 });
        await page.goBack();
      }
      await page.locator('.nav-links a[href="#publications"]').click();
      await page.locator('.nav-links a[href="#publications"][aria-current="location"]').waitFor();
      await page.waitForTimeout(700);
      const anchorTop = await page.locator('#publications').evaluate(el => el.getBoundingClientRect().top);
      const navBottom = await page.locator('.topbar').evaluate(el => el.getBoundingClientRect().bottom);
      await page.screenshot({ path: path.join(output, `publications-${width}.png`) });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.locator('#research').screenshot({ path: path.join(output, `research-${width}.png`) });
      const compact = page.locator('#compact-papers');
      await compact.check();
      if (await page.locator('#paper-list .pub-card .desc:visible').count() ||
          await page.locator('#paper-list .pub-card .pub-links:visible').count() !== 26) failures.push('Incorrect compact view');
      await page.screenshot({ path: path.join(output, `compact-${width}.png`) });
      for (const [topic, count] of [['3d', 4], ['test', 10], ['ai', 15]]) {
        const filter = page.locator(`.pub-filters button[data-topic="${topic}"]`);
        await filter.focus();
        await page.keyboard.press('Enter');
        const shown = page.locator('#paper-list .pub-card:visible');
        if (await filter.getAttribute('aria-pressed') !== 'true' || await shown.count() !== count ||
            await shown.evaluateAll((cards, key) => cards.some(c => !c.dataset.topics.split(' ').includes(key)), topic)) {
          failures.push(`Incorrect filter results: ${topic}`);
        }
        if (!await page.locator('#preprints #pub-graph-world-models').isVisible()) failures.push('Preprint filtered out');
        if (await page.locator('#pub-hightpi').isVisible() !== (topic !== '3d')) failures.push('HighTPI topic mismatch');
        if (await page.locator('#pub-lpcm').isVisible() !== (topic === 'ai')) failures.push('LPCM topic mismatch');
        if (topic === '3d' && await page.locator('#papers-2024:visible, .pub-index a[href="#papers-2024"]:visible').count()) {
          failures.push('Empty year visible');
        }
      }
      await page.locator('#research a[href="#pub-domsim"]').focus();
      await page.keyboard.press('Enter');
      await page.locator('#pub-domsim:target').waitFor({ timeout: 3000 });
      if (await page.locator('#paper-list .pub-card:visible').count() !== 26) failures.push('Direct link did not restore papers');
      if (!await page.locator('#pub-domsim .desc').isVisible()) failures.push('Targeted paper is collapsed');
      await compact.uncheck();
      if (await page.locator('#paper-list .pub-card .desc:visible').count() !== 26) failures.push('Full view not restored');
      await page.locator('.pub-index a[href="#papers-2025"]').focus();
      await page.keyboard.press('Enter');
      await page.locator('#papers-2025:target').waitFor();
      await page.waitForFunction(bottom => {
        const top = document.getElementById('papers-2025').getBoundingClientRect().top;
        return top >= bottom - 1 && top <= bottom + 40;
      }, navBottom);
      await page.locator('#research a[href="#pub-spectra3d"]').focus();
      await page.keyboard.press('Enter');
      await page.locator('#pub-spectra3d:target').waitFor();
      await page.locator('.pub-index a[href="#preprints"]').click();
      await page.locator('#preprints:target').waitFor();
      await page.locator('#preprints').screenshot({ path: path.join(output, `preprints-${width}.png`) });
      for (const id of ['pub-lpcm', 'pub-hightpi']) {
        await page.locator(`#${id}`).screenshot({ path: path.join(output, `${id}-${width}.png`) });
      }
      await page.locator('#skills').scrollIntoViewIfNeeded();
      await page.screenshot({ path: path.join(output, `skills-${width}.png`) });
      const report = { width, layout, failures, anchorClear: anchorTop >= navBottom - 1,
        violations: accessibility.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.map(n => n.target) })) };
      reports.push(report);
      await context.close();
    }
  } finally {
    await browser.close();
  }
  fs.writeFileSync(path.join(output, 'layout-report.json'), JSON.stringify(reports, null, 2));
  console.log(JSON.stringify(reports, null, 2));
  if (reports.some(r => r.layout.overflow || !r.layout.images || !r.layout.publicationBorders || r.layout.textOverflow.length || r.failures.length || !r.anchorClear || r.violations.length)) {
    process.exitCode = 1;
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
