import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
await mkdir('.test-results', { recursive: true });
const browser = await chromium.launch();
const p = await browser.newPage({ viewport: { width: 1280, height: 1000 }, reducedMotion: 'reduce' });
const errors = [];
p.on('pageerror', (e) => errors.push(e.message));
p.on('response', (r) => {
  if (r.status() >= 400) errors.push(r.url());
});
p.setDefaultTimeout(5500);
const button = (name) => p.getByRole('button', { name, exact: true });
const dialog = p.locator('dialog.sheet');
const close = () => button('关闭详情').click();
const family = async (id) => {
  await p.getByLabel('搜索宝可梦', { exact: true }).fill('#' + id);
  await p.locator('.tile-title button').click();
  await button('进化链').click();
  await p.locator('.family').waitFor();
  await p.locator('.family img').evaluateAll((imgs) => Promise.all(imgs.map((i) => i.decode())));
};
const shot = async (name) => {
  await p.mouse.move(0, 0);
  await p.screenshot({ path: '.test-results/' + name + '.png', animations: 'disabled' });
};
const edge = async (from, to, text) => {
  const node = p
    .locator('.evo')
    .filter({ has: p.locator('img[src="' + from + '"]') })
    .filter({ has: p.locator('img[src="' + to + '"]') });
  assert.equal(await node.count(), 1);
  assert.ok((await node.innerText()).includes(text));
};
const article = async (id) => {
  await p.locator('.detail-art img[src="/forms/' + id + '.webp"]').waitFor();
  assert.equal(await button('基础资料').getAttribute('aria-pressed'), 'true');
};
try {
  await p.goto(process.env.BASE_URL || 'http://127.0.0.1:4173');
  await family(6);
  for (const id of [10034, 10035, 10196])
    assert.equal(await p.locator('.family img[src="/forms/' + id + '.webp"]').count(), 1);
  await shot('charizard');
  await button('查看喷火龙（超极巨化）资料').click();
  await article(10196);
  await button('极巨化').click();
  assert.match(await p.locator('.mechanic-note').textContent(), /3 回合/);
  await close();
  await family(37);
  await edge('/art/37.webp', '/art/38.webp', '火之石');
  await edge('/forms/10103.webp', '/forms/10104.webp', '冰之石');
  await shot('vulpix');
  await button('查看九尾（阿罗拉的样子）资料').click();
  await article(10104);
  await close();
  await family(52);
  await edge('/forms/10161.webp', '/art/863.webp', 'Lv.28');
  await shot('meowth');
  await close();
  await family(79);
  await edge('/forms/10164.webp', '/forms/10165.webp', '伽勒豆蔻手环');
  await edge('/forms/10164.webp', '/forms/10172.webp', '伽勒豆蔻花圈');
  await close();
  await family(25);
  await edge('/art/25.webp', '/forms/10100.webp', '雷之石');
  await button('查看波波皮卡妹资料').click();
  assert.equal(await p.locator('.special-profile').count(), 1);
  await close();
  await family(128);
  assert.equal(await p.locator('.family .evo-node img[src^="/forms/"]').count(), 3);
  await close();
  await family(888);
  assert.equal(await p.locator('.family .dmax-art').count(), 0);
  await close();
  await family(6);
  for (const width of [320, 375, 390, 430, 768, 844, 1024, 1280, 1440]) {
    await p.setViewportSize({ width, height: width === 844 ? 390 : 844 });
    assert.ok(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth + 1));
    if (width === 390) await shot('charizard-390');
  }
  await close();
  await p.getByLabel('选择特殊形态').selectOption('dmax');
  assert.equal(await p.locator('.poke-tile').count(), 1);
  await button('查看喷火龙（极巨化）').click();
  assert.equal(await p.locator('.detail-art .dmax-art').count(), 1);
  assert.deepEqual(errors, []);
  console.log(
    'OK regional branches, Mega X/Y, Gigantamax, Dynamax, special Pikachu, selected forms and 9 viewports.',
  );
} finally {
  await browser.close();
}
