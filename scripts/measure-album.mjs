import { chromium, webkit } from 'playwright';
import { setTimeout as sleep } from 'node:timers/promises';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

// Both runs use identical routes, which also disable the ordinary HTTP cache.
// Measure the first animation frame with rows / nonempty decoded image sizes.
const base = process.env.BASE_URL || 'http://127.0.0.1:4173';
const engine = process.argv.includes('--webkit') ? webkit : chromium;
const browser = await engine.launch();
const body = await readFile(new URL('../public/art/25.webp', import.meta.url));
const list = Array.from({ length: 12 }, (_, i) => {
  const number = String(489 + i);
  return {
    id: 'SVP:' + number,
    name: '皮卡丘',
    set: 'SVP',
    number,
    image: 'https://tcg.mik.moe/static/img/SVP/' + number + '.png',
  };
});
const times = { cold: [], warm: [], reload: [] };
try {
  for (let trial = 0; trial < 3; trial++) {
    const ctx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      reducedMotion: 'reduce',
      serviceWorkers: 'block',
    });
    const page = await ctx.newPage();
    page.setDefaultTimeout(10000);
    let searches = 0,
      images = 0;
    await page.route('**/api/ptcg-search?*', async (r) => {
      searches++;
      await sleep(700);
      await r.fulfill({
        json: { list, more: false },
        headers: { 'cache-control': 'public, max-age=900' },
      });
    });
    await page.route('**/api/ptcg-thumb?*', async (r) => {
      images++;
      await sleep(350);
      await r.fulfill({
        body,
        contentType: 'image/webp',
        headers: { 'cache-control': 'public, max-age=86400' },
      });
    });
    await page.route('https://tcg.mik.moe/**', (r) => r.abort());
    const tap = (name) => page.getByRole('button', { name, exact: true }).tap();
    await page.goto(base + '/#dex');
    for (const phase of Object.keys(times)) {
      if (phase === 'warm') await tap('基础资料');
      else {
        if (phase === 'reload') await page.reload();
        await page.getByLabel('搜索宝可梦', { exact: true }).fill('#0025');
        await tap('查看皮卡丘');
      }
      const before = [searches, images];
      await page.getByRole('button', { name: 'PTCG 卡牌', exact: true }).evaluate((el) => {
        window.timing = null;
        el.addEventListener(
          'click',
          () => {
            const start = performance.now(),
              sample = {};
            function frame() {
              const time = Math.round(performance.now() - start);
              const rows = document.querySelectorAll('.card-cover');
              if (rows.length && rows[0].getClientRects().length) sample.list ??= time;
              const ready = Array.from(rows)
                .slice(0, 3)
                .filter((row) => {
                  const img = row.querySelector('img');
                  return img?.complete && img.naturalWidth && img.getClientRects().length;
                }).length;
              if (ready) sample.first ??= time;
              if (ready === 3) window.timing = { ...sample, three: time };
              else requestAnimationFrame(frame);
            }
            requestAnimationFrame(frame);
          },
          { capture: true, once: true },
        );
      });
      await tap('PTCG 卡牌');
      const result = await (await page.waitForFunction(() => window.timing)).jsonValue();
      assert.ok(result.list >= 0);
      await sleep(350);
      times[phase].push({
        ...result,
        searches: searches - before[0],
        images: images - before[1],
      });
    }
    await ctx.close();
  }
  console.log(engine.name(), JSON.stringify(times));
  for (const [phase, samples] of Object.entries(times))
    console.log(
      phase,
      Object.fromEntries(
        Object.keys(samples[0]).map((k) => [k, samples.map((s) => s[k]).sort((a, b) => a - b)[1]]),
      ),
    );
} finally {
  await browser.close();
}
