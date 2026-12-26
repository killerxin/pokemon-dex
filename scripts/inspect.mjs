import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';
await mkdir('.test-results', { recursive: true });
const browser = await chromium.launch();
const url = process.env.BASE_URL || 'http://127.0.0.1:4173';
const page = await browser.newPage({ reducedMotion: 'reduce' });
page.on('pageerror', (err) => console.log('PAGE ERROR', err.message));
page.on('response', (r) => {
  if (r.status() >= 400) console.log('network', r.url(), r.status());
});
await page.goto(url);
await page.waitForSelector('.tile-art', { timeout: 12000 });
for (const [width, height] of [
  [1440, 960],
  [390, 844],
  [768, 1024],
  [320, 680],
]) {
  await page.setViewportSize({ width, height });
  await page.evaluate(() =>
    Promise.all([...document.images].slice(0, 12).map((i) => i.decode().catch(() => null))),
  );
  console.log(
    width,
    await page.evaluate(() => [
      document.body.scrollWidth,
      document.querySelector('.tile-art').offsetHeight,
      document.querySelector('article').offsetHeight,
      document.querySelector('.toolbar').offsetHeight,
    ]),
  );
  await page.screenshot({ path: '.test-results/home-' + width + '.png' });
}
await page.getByRole('button', { name: '查看妙蛙种子', exact: true }).click();
await page.waitForSelector('dialog[open]');
for (const width of [390, 1280]) {
  await page.setViewportSize({ width, height: 850 });
  await page.screenshot({ path: '.test-results/details-' + width + '.png' });
}
await browser.close();
