import assert from 'node:assert/strict';
import { chromium, webkit } from 'playwright';
import sharp from 'sharp';

// A fresh context and routed requests disable HTTP cache. All usable covers on
// a disconnected reload must therefore come from the app's persistent cache.
const engine = process.argv.includes('--webkit') ? webkit : chromium;
const base = process.env.BASE_URL || 'http://127.0.0.1:4173/#dex';
const browser = await engine.launch();
const page = await browser.newPage({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
  reducedMotion: 'reduce',
  serviceWorkers: 'block',
});
page.setDefaultTimeout(12000);
const errors = [],
  requests = [],
  thumbs = [],
  originals = [];
page.on('pageerror', (err) => errors.push(err.message));
const tap = (name) => page.getByRole('button', { name, exact: true }).tap();
const field = (name) => page.getByLabel(name, { exact: true });
const album = page.locator('.card-album');
const retry = album.getByRole('button', { name: /重试|重新加载|重新获取|重新同步/ });
const openCards = async () => {
  await field('搜索宝可梦').fill('#0025');
  await tap('查看皮卡丘');
  await tap('PTCG 卡牌');
};
const card = (number, name = '皮卡丘') => ({
  id: 'SVP:' + number,
  name,
  set: 'SVP',
  number,
  image: 'https://tcg.mik.moe/static/img/SVP/' + number + '.png',
});
const first = ['489', '177'],
  all = [...first, '211'];
const widths = new Map([...all, '313', '562'].map((n, i) => [n, 180 + i]));
const images = new Map();
// Check both the print identifiers and the decoded pixels (distinct widths).
async function expectCards(numbers, name = '皮卡丘') {
  await page.waitForFunction(
    (expected) => {
      const rows = document.querySelectorAll('.card-cover');
      return (
        rows.length === expected.length &&
        expected.every(([label, width], i) => {
          const img = rows[i].querySelector('img');
          return rows[i].getAttribute('aria-label') === label && img?.complete && img.naturalWidth === width;
        })
      );
    },
    numbers.map((n) => ['查看卡牌 ' + name + ' SVP ' + n, widths.get(n)]),
  );
}

// Only touch this test context. Age the freshness timestamp, not expiration,
// then reload to discard in-memory state and exercise background revalidation.
function stored({ covers, age }) {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open('dex-card-cache-v1');
    open.onerror = () => reject(open.error);
    open.onupgradeneeded = () => open.transaction.abort();
    open.onsuccess = () => {
      const db = open.result;
      const tx = db.transaction(['albums', 'covers'], age ? 'readwrite' : 'readonly');
      const albums = tx.objectStore('albums');
      const rows = albums.getAll();
      const count = tx.objectStore('covers').count();
      if (age)
        rows.onsuccess = () => {
          for (const row of rows.result) {
            row.value.savedAt = Date.now() - 10 * 60_000;
            albums.put(row);
          }
        };
      tx.oncomplete = () => resolve(rows.result.length > 0 && count.result >= covers);
      tx.onabort = () => reject(tx.error);
      db.close();
    };
  });
}
const staleReload = async () => {
  assert.ok(await page.evaluate(stored, { covers: 3, age: true }));
  await page.reload();
  await openCards();
};
let offline = false,
  fallback = false,
  updated = false,
  replaceFirst = false,
  failedPage = 0;
const gates = new Map();
function hold(key) {
  const { promise, resolve } = Promise.withResolvers();
  gates.set(key, promise);
  return () => {
    gates.delete(key);
    resolve();
  };
}
const waitForPage = (n) =>
  page.waitForRequest((req) => {
    const u = new URL(req.url());
    return u.pathname === '/api/ptcg-search' && u.searchParams.get('page') === String(n);
  });

try {
  for (const [number, width] of widths) {
    images.set(
      'SVP:' + number,
      await sharp({
        create: { width, height: 250, channels: 3, background: '#ffcb05' },
      })
        .webp()
        .toBuffer(),
    );
  }
  await page.route('https://tcg.mik.moe/**', (route) => {
    originals.push(route.request().url());
    return route.abort();
  });
  await page.route('**/api/ptcg-thumb?*', (route) => {
    const key = new URL(route.request().url()).searchParams.get('key');
    thumbs.push(key);
    if (offline || !images.has(key)) return route.abort();
    return route.fulfill({
      contentType: 'image/webp',
      headers: { 'cache-control': 'public, max-age=86400' },
      body: images.get(key),
    });
  });
  await page.route('**/api/ptcg-search?*', async (route) => {
    const q = new URL(route.request().url()).searchParams;
    const id = q.get('id'),
      lang = q.get('region'),
      n = Number(q.get('page'));
    const key = [id, lang, n].join('/');
    requests.push(key);
    if (offline) return route.abort();
    await gates.get(key);
    const send = (list, more = false, extra = {}) => route.fulfill({ json: { list, more, ...extra } });
    if (lang === 'TC') return send([{ id: 'cc:tc1', set: 'TC', number: '001', name: '皮卡丘（繁中）' }]);
    if (id === '26') return send([card('562', '雷丘')]);
    if (fallback)
      return send([{ id: 'cc:f', set: 'CS', number: '001', name: '备用记录' }], false, {
        fallback: 'CardCorpus',
      });
    if (n === failedPage) return route.fulfill({ status: 504, json: { error: '模拟分页超时' } });
    if (n === 1)
      return send(
        (replaceFirst ? first.slice(1) : first).map((num) => card(num)),
        true,
      );
    return send(updated ? [card('211'), card('313')] : [card('211')]);
  });

  const releaseCold = hold('25/CS/1'),
    releaseTail = hold('25/CS/2');
  await page.goto(base);
  await openCards();
  await album.locator('.pending-grid').waitFor();
  releaseCold();
  await expectCards(first);
  releaseTail();
  await expectCards(all);
  await page.waitForFunction(stored, { covers: 3 });
  await tap('基础资料');
  await tap('PTCG 卡牌');
  await expectCards(all);
  offline = true;
  await page.reload();
  await openCards();
  await expectCards(all);
  await field('筛选卡牌').fill('SVP-211');
  await expectCards(['211']);
  await field('筛选卡牌').fill('');
  await field('卡牌排序').selectOption('number');
  await expectCards(['177', '211', '489']);
  assert.deepEqual(requests, ['25/CS/1', '25/CS/2'], 'fresh albums should not refetch');
  assert.deepEqual(thumbs.slice().sort(), [...images.keys()].slice(0, 3).sort(), 'each cover fetched once');

  offline = false;
  const resumeFirst = hold('25/CS/1'),
    resumeSecond = hold('25/CS/2');
  const pendingFirst = waitForPage(1);
  failedPage = 2;
  await staleReload();
  await pendingFirst;
  await expectCards(all);
  const pendingSecond = waitForPage(2);
  resumeFirst();
  await pendingSecond;
  await expectCards(all);
  resumeSecond();
  await retry.waitFor();
  await expectCards(all);
  failedPage = 0;
  updated = true;
  await retry.tap();
  const refreshed = [...all, '313'];
  await expectCards(refreshed);
  await page.waitForFunction(stored, { covers: 4 });
  fallback = true;
  await staleReload();
  await retry.waitFor();
  await expectCards(refreshed);
  assert.doesNotMatch(await album.innerText(), /备用记录/);
  offline = true;
  await staleReload();
  await retry.waitFor();
  await expectCards(refreshed);
  assert.equal(thumbs.length, 4);

  offline = fallback = false;
  await tap('繁中');
  await album.getByText('皮卡丘（繁中）', { exact: true }).waitFor();
  assert.equal(await album.locator('.card-cover').count(), 1);
  await tap('简中');
  await expectCards(refreshed);
  await tap('下一只');
  await expectCards(['562'], '雷丘');
  await tap('上一只');
  await expectCards(refreshed);
  assert.deepEqual(originals, [], 'grid must not fetch full-size art');
  // Remove a card during revalidation. A viewer already opened on it must
  // stay on the original print and not refetch its detail or close itself.
  let detailCalls = 0;
  await page.route('**/api/ptcg-detail?*', async (r) => {
    detailCalls++;
    await r.fulfill({ json: { ...card('489'), source: 'https://tcg.mik.moe/', hp: 60 } });
  });
  const finish = hold('25/CS/1');
  replaceFirst = true;
  const start = waitForPage(1);
  await staleReload();
  await start;
  await expectCards(refreshed);
  await album.locator('.card-cover').first().tap();
  const viewer = page.locator('.card-viewer');
  await viewer.locator('h3').waitFor();
  finish();
  await expectCards(refreshed.slice(1));
  assert.ok(await viewer.isVisible());
  assert.match(await viewer.innerText(), /489/);
  assert.equal(detailCalls, 1);
  await tap('返回卡册');
  await expectCards(refreshed.slice(1));

  // Exercise a local abort separately from the HTTP 504 test above. Only the
  // clock for the card search deadline is shortened in this test context.
  await page.addInitScript(() => {
    const schedule = window.setTimeout;
    window.setTimeout = (fn, delay, ...args) => schedule(fn, delay === 26000 ? 1200 : delay, ...args);
  });
  const releaseTimeout = hold('25/CS/1');
  await staleReload();
  await album.getByText('卡库响应超时', { exact: false }).waitFor();
  await expectCards(refreshed.slice(1));
  releaseTimeout();
  assert.deepEqual(errors, []);
  console.log(engine.name(), 'card cache OK', { requests, thumbs });
} finally {
  await browser.close();
}
