import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const base = process.env.BASE_URL || 'http://127.0.0.1:4173';
const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 320, height: 685 },
  hasTouch: true,
  reducedMotion: 'reduce',
});
page.setDefaultTimeout(6500);
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
const button = (name) => page.getByRole('button', { name, exact: true });
const field = (name) => page.getByLabel(name, { exact: true });
const covers = page.locator('.card-cover');
const viewer = page.locator('.card-viewer');
const grid = page.locator('.card-grid');
const card = (n, lang = 'CS') => ({
  id: lang + ':' + n,
  set: lang,
  number: String(n).padStart(3, '0'),
  printedNumber: n + '/400',
  name: lang + ' 皮卡丘',
  image: base + '/art/25.webp',
  rarity: 'R',
});
const cards = Array.from({ length: 380 }, (_, i) => card(i + 1, 'JA'));
cards[0].number = '';
delete cards[0].printedNumber;
let attempts = 0,
  details = 0,
  enRequests = 0;
let releaseTC, requestTC;
const tcDelay = new Promise((resolve) => (releaseTC = resolve));
const tcRequested = new Promise((resolve) => (requestTC = resolve));
const assertWidth = async () => {
  assert.ok(
    await page.evaluate(() =>
      [...document.querySelectorAll('dialog[open],.viewer-tools,.album-tools')].every(
        (el) => el.scrollWidth <= el.clientWidth + 1,
      ),
    ),
  );
};
try {
  await page.addInitScript(() => {
    window.sheetObservers = 0;
    const Original = window.IntersectionObserver;
    window.IntersectionObserver = class extends Original {
      constructor(cb, opts) {
        super(cb, opts);
        if (opts?.root?.classList?.contains('sheet-body')) window.sheetObservers++;
      }
    };
  });
  await page.route('**/api/ptcg-search?*', async (route) => {
    const q = new URL(route.request().url()).searchParams;
    const lang = q.get('region'),
      n = Number(q.get('page'));
    const send = (list, more = false, extra = {}) => route.fulfill({ json: { list, more, ...extra } });
    if (lang === 'CS') {
      if (n === 1) return send([card(1), card(2)], true);
      if (n === 2 && attempts++ === 0) return route.fulfill({ status: 502, json: { error: '第二页失败' } });
      if (n === 2) return send([], true);
      return send([card(2), card(3)]);
    }
    if (lang === 'TC') {
      requestTC();
      await tcDelay;
      return send([card(1, 'TC')]);
    }
    if (lang === 'EN') {
      enRequests++;
      if (enRequests === 1) return send([card(2, 'EN')], false, { fallback: 'TCGdex' });
      if (enRequests === 2) return send([], true);
      if (enRequests === 3) return route.fulfill({ status: 502, json: { error: '取回主库失败' } });
      return send([card(3, 'EN')]);
    }
    return send(cards);
  });
  await page.route('**/api/ptcg-detail?*', async (route) => {
    const key = new URL(route.request().url()).searchParams.get('key');
    const [lang, n] = key.split(':');
    const item = lang === 'JA' ? cards[Number(n) - 1] : card(Number(n), lang);
    const source = 'https://pokemon.cardcorpus.com/v1/text/example.json';
    if (lang === 'CS') {
      details++;
      if (details === 1) return route.fulfill({ json: { ...item, source, textUnavailable: true } });
      if (details === 2) return route.fulfill({ json: { ...item, source, number: '999', hp: 999 } });
    }
    return route.fulfill({ json: { ...item, source, hp: 90, description: '招式 ' + key } });
  });
  await page.goto(base);
  await field('搜索宝可梦').fill('#0025');
  await button('查看皮卡丘').click();
  await button('PTCG 卡牌').click();
  await page.getByText('第二页失败', { exact: false }).first().waitFor();
  assert.equal(await covers.count(), 2);
  await field('筛选卡牌').fill('ＣＳ－００３');
  assert.equal(await covers.count(), 0);
  await button('重试').click();
  await covers.first().waitFor();
  assert.match(await covers.first().innerText(), /003/);
  await field('筛选卡牌').fill('');
  assert.equal(await covers.count(), 3);
  await covers.nth(1).click();
  await viewer.getByRole('alert').waitFor();
  assert.equal(await viewer.locator('img').count(), 1);
  await button('重试').click();
  await page.getByText('卡面与详情不一致', { exact: false }).first().waitFor();
  assert.doesNotMatch(await viewer.innerText(), /HP 999/);
  await button('重试').click();
  await viewer.getByText('招式 CS:2').waitFor();
  await button('下一张').focus();
  await page.keyboard.press('Enter');
  await viewer.getByText('招式 CS:3').waitFor();
  assert.ok(await button('下一张').isDisabled());
  await page.keyboard.press('ArrowLeft');
  await viewer.getByText('招式 CS:2').waitFor();
  await page.keyboard.press('Escape');
  await viewer.waitFor({ state: 'detached' });
  assert.equal(await page.locator('.sheet-title h2').innerText(), '皮卡丘');
  await button('繁中').click();
  await tcRequested;
  await button('日文').click();
  await covers.first().waitFor();
  releaseTC();
  await page.waitForFunction(() => document.querySelectorAll('.card-cover img').length > 3);
  assert.equal(await covers.count(), 380);
  assert.ok((await grid.locator('img').count()) < 25);
  assert.ok((await page.evaluate(() => window.sheetObservers)) < 6);
  await assertWidth();
  await field('筛选卡牌').fill('无编号');
  assert.equal(await covers.count(), 1);
  await field('筛选卡牌').fill('300/400');
  assert.equal(await covers.count(), 1);
  await field('筛选卡牌').fill('');
  await covers.last().scrollIntoViewIfNeeded();
  await covers.last().locator('img').waitFor();
  const sheet = page.locator('.sheet-body');
  const offset = await sheet.evaluate((el) => el.scrollTop);
  assert.ok(offset > 0);
  await covers.last().click();
  await viewer.getByText('招式 JA:380').waitFor();
  await assertWidth();
  await page.keyboard.press('Escape');
  await viewer.waitFor({ state: 'detached' });
  assert.ok(Math.abs((await sheet.evaluate((el) => el.scrollTop)) - offset) < 2);
  await button('英文').click();
  await button('重试主卡库').waitFor();
  assert.match(await covers.first().innerText(), /002/);
  await button('重试主卡库').click();
  await page.getByText('取回主库失败', { exact: false }).first().waitFor();
  assert.match(await covers.first().innerText(), /002/);
  assert.equal(await page.locator('.album-fallback').count(), 1);
  await button('重试主卡库').click();
  await page.locator('.album-fallback').waitFor({ state: 'detached' });
  assert.equal(await covers.count(), 1);
  assert.match(await covers.first().innerText(), /003/);
  assert.deepEqual(errors, []);
  for (const query of [
    'id=25&region=xxx',
    'id=25&region=TC&region=TC',
    'id=25.0&region=JA',
    'id=25&region=EN&page=0',
  ]) {
    const res = await page.request.get(base + '/api/ptcg-search?' + query);
    assert.equal(res.status(), 400);
  }
  console.log(
    'OK album retries, deduplication, empty page, language race, fallback recovery, 380 covers, focus, scroll and 320px layout',
  );
} finally {
  releaseTC();
  await browser.close();
}
