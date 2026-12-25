// Run after rendering index.html when the portrait, affiliation or research areas change.
const { chromium } = require('playwright');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

(async () => {
  const root = path.resolve(__dirname, '..');
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({
      viewport: { width: 1200, height: 630 }, colorScheme: 'light', reducedMotion: 'reduce',
    });
    await page.goto(pathToFileURL(path.join(root, 'index.html')).href);
    await page.evaluate(() => {
      const brand = document.querySelector('.brand');
      brand.querySelector('span').textContent = new URL(document.querySelector('link[rel=canonical]').href).hostname;
      const projects = document.querySelector('.highlights');
      const topics = document.querySelectorAll('.focus-card h3');
      projects.querySelectorAll('article').forEach((article, i) => {
        article.replaceChildren(article.querySelector('img'), topics[i]);
      });
      document.body.replaceChildren(brand, document.querySelector('.identity'),
        document.querySelector('.portrait-card'), projects);
    });
    await page.addStyleTag({ content: `
      body { padding: 50px 68px; }
      .brand { font: 550 26px var(--font-sans); gap: 16px; color: var(--c-primary); }
      .brand-mark { width: 50px; height: 50px; border: none; }
      .identity { margin: 22px 0 46px; }
      h1 { font-size: 76px; margin-bottom: 12px; }
      .subtitle { font-size: 30px; line-height: 1.4; }
      .portrait-card { position: absolute; right: 80px; top: 54px; width: 180px; height: 252px; }
      .highlights { padding-top: 32px; border-top: 2px solid var(--c-border); }
      .highlights article { padding: 0; }
      .highlights img { position: static; }
      .highlights h3 { font-size: 25px; margin-top: 8px; color: var(--accent); }
    ` });
    const ready = await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map(img => img.decode()));
      return document.body.scrollHeight <= innerHeight && document.querySelectorAll('.highlights img').length === 3;
    });
    if (!ready) throw new Error('Check profile layout before capturing the share image');
    await page.screenshot({ path: path.join(root, 'assets/share.png') });
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
