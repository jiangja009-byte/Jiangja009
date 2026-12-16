const { chromium } = require('playwright');
const { createServer } = require('node:http');
const { readFileSync } = require('node:fs');
const { mkdirSync, existsSync } = require('node:fs');
const assert = require('node:assert/strict');

async function main() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined)
  });
  const errors = [];
  const files = new Map([
    ['index.html', 'text/html'], ['style.css', 'text/css'],
    ['app.js', 'text/javascript'], ['assets/beauty.png', 'image/png']
  ]);
  const server = createServer((req, res) => {
    const file = req.url.slice(1) || 'index.html';
    if (!files.has(file)) return res.writeHead(404).end();
    res.writeHead(200, { 'Content-Type': files.get(file) });
    res.end(readFileSync(file));
  });
  try {
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    mkdirSync('test-results', { recursive: true });
    for (const width of [1440, 820, 390, 320]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, hasTouch: width < 500 });
      page.setDefaultTimeout(4500);
      page.on('pageerror', error => errors.push(error.message));
      page.on('requestfailed', request => errors.push(request.url()));
      const click = selector => width < 500 ? page.tap(selector) : page.click(selector);
      const fits = async () => assert.equal(await page.evaluate(() =>
        document.documentElement.scrollWidth <= innerWidth &&
        [...document.querySelectorAll('dialog[open]')].every(el => el.scrollWidth <= el.clientWidth)
      ), true, 'overflow at ' + width);
      await page.goto('http://127.0.0.1:' + server.address().port);
      await page.evaluate(() => document.fonts.ready);
      await fits();
      await page.screenshot({ path: `test-results/home-${width}.png`, fullPage: true });
      assert.equal(await page.locator('.card').count(), 3);
      await click('[data-feature="2"]');
      await click('#read');
      assert.match(await page.innerText('dialog'), /巴黎/);
      await fits();
      await page.keyboard.press('Escape');
      assert.equal(await page.evaluate(() => document.activeElement.id), 'read');
      await click('#all');
      assert.equal(await page.locator('.card').count(), 4);
      await click('nav button:nth-child(2)');
      assert.equal(await page.locator('.card').count(), 2);
      await click('.card [data-save="1"]');
      await click('#language');
      await fits();
      await page.reload();
      assert.equal(await page.locator('html').getAttribute('lang'), 'en');
      await click('#favorites');
      assert.equal(await page.locator('.match').count(), 1);
      await click('.match');
      assert.match(await page.innerText('dialog'), /Tokyo/);
      await click('dialog [data-save]');
      await click('#back');
      assert.equal(await page.locator('.match').count(), 0);
      await click('.close');
      await click('#open-search');
      await page.fill('input', '查無此文章');
      assert.match(await page.innerText('#matches'), /No matches/);
      await page.fill('input', '里斯本');
      await click('.match');
      assert.match(await page.innerText('dialog'), /Lisbon/);
      await fits();
      await click('#back');
      assert.equal(await page.inputValue('input'), '里斯本');
      await click('.close');
      await page.close();
      console.log('PASS', width, 'px');
    }
    assert.deepEqual(errors, []);
  } finally {
    server.close();
    await browser.close();
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
