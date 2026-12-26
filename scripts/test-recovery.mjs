import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 360, height: 780 }, reducedMotion: 'reduce' });
page.setDefaultTimeout(6500);
const errors = [];
page.on('pageerror', (err) => errors.push(err.message));
const origin = process.env.BASE_URL || 'http://127.0.0.1:4173';
const button = (name) => page.getByRole('button', { name, exact: true });
const field = (name) => page.getByLabel(name, { exact: true });
const original = {
  team: [null, { id: 25 }, { id: 25 }, { id: -2, isCustom: true, stats: null }, { id: 99999 }],
  custom_pokemons: [{}, null, { id: -2, isCustom: true, stats: {}, types: '火' }],
  center_checkins: {
    kyoto: { date: '2026/12/01', note: '保留的手账', rating: 4 },
    'tokyo-dx': { date: '2026/12/01', note: '无效', rating: -3 },
  },
};
try {
  // This is a fresh Playwright context. Nothing in the user's browser is read or written.
  await page.addInitScript((data) => {
    for (const [key, v] of Object.entries(data))
      if (!localStorage.getItem('pokedex_' + key)) localStorage.setItem('pokedex_' + key, JSON.stringify(v));
  }, original);
  await page.goto(origin + '/#team');
  await button('移除皮卡丘').waitFor();
  assert.equal(await button('移除皮卡丘').count(), 1);
  await page.goto(origin + '/#map');
  const center = page.locator('#center-details');
  await center.waitFor();
  const search = field('搜索宝可梦中心');
  await search.fill('无此地点');
  await center.waitFor({ state: 'hidden' });
  await search.fill(' 京都 ');
  await page.getByText('保留的手账').waitFor();
  await search.fill('');
  await button('台湾').click();
  assert.match(await center.innerText(), /台北/);
  const storage = await page.evaluate(() =>
    Object.fromEntries(
      ['team', 'custom_pokemons', 'center_checkins'].map((k) => [
        k,
        JSON.parse(localStorage.getItem('pokedex_' + k)),
      ]),
    ),
  );
  assert.deepEqual(storage, original);
  await button('写一篇打卡日记').click();
  await field('打卡日记').fill('这篇在台北');
  await button('日本').click();
  assert.match(await center.innerText(), /台北/);
  await button('保存打卡日记').click();
  await button('台湾').click();
  await page.getByText('这篇在台北').waitFor();
  await page.goto(origin + '/#dex');
  await button('查看妙蛙种子').click();
  await page.route('**/data/moves-0.json', (r) => r.fulfill({ status: 503, json: { error: 'temporary' } }), {
    times: 1,
  });
  await button('技能查询').click();
  await button('加载失败，重试').click();
  await page.locator('.moves tbody tr').first().waitFor();
  assert.deepEqual(errors, []);
  console.log('OK invalid stored records, journal filtering and draft location, moves retry');
} finally {
  await browser.close();
}
