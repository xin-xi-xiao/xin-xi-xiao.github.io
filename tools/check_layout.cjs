// Optional browser QA. Install playwright and @axe-core/playwright outside the repo.
const { chromium } = require('playwright');
const { default: AxeBuilder } = require('@axe-core/playwright');
const fs = require('node:fs');
const path = require('node:path');

(async () => {
  const output = process.argv[2] || '/tmp/mingjun-homepage-qa';
  const url = process.argv[3] || 'https://homepage.test/';
  fs.mkdirSync(output, { recursive: true });
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
  const reports = [];
  try {
    for (const width of [320, 375, 768, 896, 1440]) {
      const context = await browser.newContext({ viewport: { width, height: 960 } });
      // Give axe a same-origin stylesheet without exposing the working tree over HTTP.
      if (!process.argv[3]) {
        await context.route('https://homepage.test/**', route => {
          const { pathname } = new URL(route.request().url());
          const file = pathname === '/' ? 'index.html' : pathname.slice(1);
          if (!/^(index\.html|favicon\.png|assets\/[\w.-]+)$/.test(file)) return route.abort();
          return route.fulfill({ path: path.resolve(__dirname, '..', file) });
        });
      }
      const page = await context.newPage();
      const failures = [];
      page.on('pageerror', error => failures.push(error.message));
      page.on('requestfailed', request => failures.push(request.url()));
      page.on('response', response => {
        if (response.status() >= 400) failures.push(response.status() + ' ' + response.url());
      });
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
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
      const scan = () => new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      const accessibility = await scan();
      const theme = page.locator('.theme-switch');
      await theme.click();
      await page.mouse.move(0, 0);
      if (await theme.getAttribute('aria-pressed') !== 'true') failures.push('Dark mode failed');
      await page.screenshot({ path: path.join(output, `dark-${width}.png`) });
      const dark = await scan();
      const study = page.locator('#study');
      const triggers = page.locator('.study-trigger');
      if (await triggers.count() !== 3) throw new Error('Expected three research brief triggers');
      for (const [i, id] of ['silica', 'cu3d', 'domsim'].entries()) {
        const trigger = triggers.nth(i);
        await trigger.focus();
        await page.keyboard.press('Enter');
        await study.waitFor();
        if (await study.locator('.study-links a').getAttribute('href') !== '#pub-' + id ||
            await study.evaluate(d => d.scrollWidth > d.clientWidth || !d.querySelector('#study-title'))) {
          failures.push('Broken study: ' + id);
        }
        if (i === 1) {
          const result = await new AxeBuilder({ page }).include('#study').withTags(['wcag2a', 'wcag2aa']).analyze();
          failures.push(...result.violations.map(v => 'Study accessibility: ' + v.id));
        }
        await study.screenshot({ path: path.join(output, `study-${id}-${width}.png`) });
        await page.keyboard.press('Escape');
        if (!await trigger.evaluate(el => el === document.activeElement)) failures.push('Study lost focus');
      }
      await theme.click();
      await triggers.nth(1).click();
      await study.screenshot({ path: path.join(output, `timing-${width}.png`) });
      await study.locator('.study-links a').click();
      await page.locator('#pub-cu3d:target').waitFor({ timeout: 3000 });
      if (await study.isVisible()) failures.push('Study obscures publication');
      await page.goBack();
      const resources = await page.locator('.selected article').evaluateAll(items => items.filter(item => {
        const record = document.querySelector(item.querySelector('a[href^="#pub-"]').hash);
        const links = [...record.querySelectorAll('.pub-links a')].map(a => a.href);
        return [...item.querySelectorAll('.outbound')].some(a => !links.includes(a.href));
      }).map(item => item.textContent));
      if (resources.length) failures.push('Selected resource missing from publication: ' + resources.join(', '));
      const archive = page.locator('#news summary');
      await archive.click();
      if (await page.locator('#news time:visible').count() !== 8) failures.push('Missing earlier news');
      await archive.click();
      const wrongLinks = await page.locator('.pub-card').evaluateAll(cards => cards.filter(card => {
        const heading = card.querySelector('h3 a');
        const sources = card.querySelectorAll('.pub-links a[data-reading]');
        const target = sources[0] || card.querySelector('.pub-links a');
        return sources.length > 1 || !heading?.textContent.trim() || heading.href !== target?.href ||
          heading.target !== '_blank' || !heading.relList.contains('noopener');
      }).map(card => card.id));
      if (wrongLinks.length) failures.push('Incorrect paper title links: ' + wrongLinks.join(', '));
      for (const id of ['research-ai', 'research-3d', 'research-test', 'nsfc']) {
        await page.locator(`.hero-main a[href="#${id}"]`).click();
        await page.locator(`#${id}:target`).waitFor({ timeout: 3000 });
        await page.goBack();
      }
      for (const id of ['pub-silica', 'pub-cu3d', 'pub-domsim', 'pub-circuitnet', 'pub-rtldistil']) {
        await page.locator(`.selected a[href="#${id}"]`).click();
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
      // Exercise canonical links from a non-canonical origin without modifying the user's clipboard.
      await page.evaluate(() => {
        Object.defineProperty(navigator, 'clipboard', { value: { writeText: async text => { window.copied = text; } } });
      });
      const copy = page.locator('#pub-cu3d .copy-link');
      await copy.click();
      if (await page.evaluate(() => window.copied) !== 'https://wang-mingjun.github.io/#pub-cu3d' ||
          await page.locator('.copy-link').count() !== 27) failures.push('Incorrect paper permalink');
      const citations = await page.locator('.pub-card').evaluateAll(cards => cards.map(card => {
        const cite = card.querySelector('.cite-paper');
        const sameRow = cite.getBoundingClientRect().top === card.querySelector('.copy-link').getBoundingClientRect().top;
        cite.click();
        const dialog = document.querySelector('dialog[open]');
        const bib = dialog.querySelector('pre').textContent;
        const file = dialog.querySelector('a');
        const authors = card.querySelector('.authors').textContent.replace(/[†‡]/g, '').slice(0, -1).split(', ').join(' and ');
        const title = card.querySelector('h3').textContent;
        const type = card.querySelector('.journal') ? 'article' : card.querySelector('.preprint') ? 'misc' : 'inproceedings';
        const doi = card.querySelector('a[href^="https://doi.org/"]');
        const valid = sameRow && bib.startsWith('@' + type + '{') && bib.includes('author = {' + authors + '}') &&
          bib.includes('title = {{' + title + '}}') && !/[†‡]/.test(bib) &&
          bib.includes('year = {' + card.querySelector('.venue').textContent.slice(-4) + '}') &&
          (!doi || bib.includes('doi = {' + doi.pathname.slice(1) + '}')) &&
          (type !== 'inproceedings' || (bib.includes('booktitle = {') &&
            bib.includes('venue = {' + card.querySelector('[data-bib="venue"]').textContent + '}'))) &&
          (type !== 'article' || bib.includes('journal = {')) &&
          (type !== 'misc' || bib.includes('eprint = {2604.27895}')) &&
          (card.id !== 'pub-domsim' || ['volume = {45}', 'number = {6}', 'pages = {2725--2738}'].every(s => bib.includes(s))) &&
          (card.id !== 'pub-lpcm' || bib.includes('eid = {153401}')) &&
          decodeURIComponent(file.href.split(',')[1]) === bib;
        dialog.close();
        return { id: card.id, valid, filename: file.download };
      }));
      if (new Set(citations.map(c => c.filename)).size !== 27) failures.push('Duplicate citation keys');
      for (const c of citations) if (!c.valid) failures.push('Citation mismatch: ' + c.id);
      const citeButton = page.locator('#pub-lpcm .cite-paper');
      await citeButton.focus();
      await page.keyboard.press('Enter');
      const dialog = page.getByRole('dialog');
      await page.screenshot({ path: path.join(output, `citation-${width}.png`) });
      if (await dialog.evaluate(d => d.scrollWidth > d.clientWidth || d.querySelector('pre').scrollWidth > d.querySelector('pre').clientWidth)) {
        failures.push('Citation overflow');
      }
      await dialog.locator('.cite-actions button').click();
      if (await page.evaluate(() => window.copied) !== await dialog.locator('pre').textContent()) failures.push('Incorrect clipboard citation');
      if (width === 1440) {
        const downloading = page.waitForEvent('download');
        await dialog.locator('a').click();
        const bib = await downloading;
        if (await bib.failure() || fs.readFileSync(await bib.path(), 'utf8') !== await dialog.locator('pre').textContent()) {
          failures.push('Incorrect downloaded citation');
        }
      }
      await page.keyboard.press('Escape');
      if (await dialog.isVisible() || !await citeButton.evaluate(b => document.activeElement === b)) failures.push('Incorrect citation focus');
      await page.locator('.nav-links a[href="#research"]').click();
      await page.screenshot({ path: path.join(output, `research-${width}.png`) });
      for (const [area, size] of [['ai', 15], ['3d', 4], ['test', 10]]) {
        const areaLink = page.locator('#research-' + area + ' .topic-link');
        await areaLink.click();
        if (area === '3d') await page.reload();
        const top = await page.locator('#publications').evaluate(el => el.getBoundingClientRect().top);
        if (top < navBottom - 1 || top > navBottom + 40 || await page.locator('#paper-list .pub-card:visible').count() !== size ||
            !page.url().endsWith('#papers-' + area) || !await areaLink.getByText(size + ' papers').count()) {
          failures.push('Subject link failed: ' + area);
        }
      }
      await page.locator('.nav-links a[href="#publications"]').click();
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
      const search = page.locator('#paper-search');
      await search.fill('cu3d');
      if (await page.locator('#paper-list .pub-card:visible').count() ||
          await page.locator('.result-count').textContent() !== 'No matching publications.' ||
          !await page.locator('#pub-graph-world-models').isVisible()) failures.push('Topic and search did not intersect');
      await page.locator('.clear-filters').click();
      if (await search.inputValue() || await page.locator('#paper-list .pub-card:visible').count() !== 26) failures.push('Clear failed');
      await search.fill('cu3d');
      await page.locator('button[data-topic="3d"]').click();
      if (!await page.locator('#pub-cu3d').isVisible() || await page.locator('.pub-year:visible').count() !== 1) {
        failures.push('Punctuation-insensitive search or year visibility failed');
      }
      await page.locator('button[data-topic="all"]').click();
      for (const [query, expected] of [['Mingjun Wang', 26], ['HighTPI Minjun', 1], ['Journal', 3], ['Spotlight', 1], ['co-first', 10]]) {
        await search.fill(query);
        if (await page.locator('#paper-list .pub-card:visible').count() !== expected) failures.push('Search mismatch: ' + query);
      }
      await search.fill('xiaoyi ICLR 2027');
      if (!await page.locator('#pub-silica').isVisible() || await page.locator('#paper-list .pub-card:visible').count() !== 1) {
        failures.push('Multi-term search failed');
      }
      await page.locator('#research a[href="#pub-domsim"]').focus();
      await page.keyboard.press('Enter');
      await page.locator('#pub-domsim:target').waitFor({ timeout: 3000 });
      if (await search.inputValue() || await page.locator('#paper-list .pub-card:visible').count() !== 26) failures.push('Direct link did not restore papers');
      if (!await page.locator('#pub-domsim .desc').isVisible()) failures.push('Targeted paper is collapsed');
      await search.fill('domsim');
      await page.locator('.selected a[href="#publications"]').click();
      if (await search.inputValue() || await page.locator('#paper-list .pub-card:visible').count() !== 26) failures.push('All publications shortcut failed');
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
        violations: [accessibility, dark].flatMap((result, i) => result.violations.map(v => ({
          mode: i ? 'dark' : 'light', id: v.id, impact: v.impact, nodes: v.nodes.map(n => n.target)
        }))) };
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
