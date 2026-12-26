import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const base = process.env.BASE_URL || 'http://127.0.0.1:4173';
await mkdir('.test-results', { recursive: true });
const browser = await chromium.launch();
const p = await browser.newPage({
  hasTouch: true,
  reducedMotion: 'reduce',
  viewport: { width: 390, height: 844 },
});
p.setDefaultTimeout(6500);
const errors = [];
p.on('pageerror', (e) => errors.push(e.message));
const button = (name) => p.getByRole('button', { name, exact: true });
const field = (name) => p.getByLabel(name, { exact: true });
const search = field('搜索对比宝可梦');
const totals = () => p.locator('.bar-total b').allInnerTexts();
const shot = async (name) => {
  await p.mouse.move(0, 0);
  await p
    .locator('.comparison img,.sheet img')
    .evaluateAll((imgs) => Promise.all(imgs.map((img) => img.decode())));
  await p.screenshot({ path: '.test-results/' + name + '.png', animations: 'disabled' });
};
const checkSize = async (label) =>
  assert.ok(
    await p.evaluate(
      () =>
        document.documentElement.scrollWidth <= innerWidth + 1 &&
        [
          ...document.querySelectorAll(
            '.comparison,.compare-pair > div,.compare-hit,dialog[open],.detail-nav button',
          ),
        ].every((el) => el.scrollWidth <= el.clientWidth + 1),
    ),
    label,
  );
try {
  await p.goto(base + '/#compare');
  await search.waitFor();
  await p.keyboard.press('/');
  assert.equal(await p.evaluate(() => document.activeElement.getAttribute('aria-label')), '搜索对比宝可梦');
  for (const name of ['风风皮卡弟', '波波皮卡妹', '叶眉鸟', 'Browt']) {
    await search.fill(name);
    assert.match(await p.locator('.compare-results').innerText(), /种族值尚未公布/);
    assert.equal(await p.locator('.compare-hit').count(), 0);
  }
  await search.press('Escape');
  await search.fill('＃００３７');
  await button('六尾放到右侧').click();
  assert.equal(await field('右侧宝可梦').inputValue(), '37');
  await search.fill('阿罗拉六尾');
  await button('六尾（阿罗拉的样子）放到右侧').click();
  assert.equal(await field('右侧形态').inputValue(), '10103');
  await search.fill('超级喷火龙X');
  await button('超级喷火龙Ｘ放到左侧').click();
  assert.deepEqual(await totals(), ['634', '299']);
  assert.equal(await field('左侧形态').inputValue(), '10034');
  assert.match(await p.locator('.compare-pair .chip-row').first().innerText(), /龙/);
  assert.match(await p.locator('.compare-pair .chip-row').last().innerText(), /冰/);
  const hpWidth = await p
    .locator('.bar-pair i span')
    .first()
    .evaluate((el) => el.style.width);
  assert.equal(hpWidth, '60%');
  for (const width of [320, 360, 375, 390, 430, 768, 844, 1024, 1280, 1440]) {
    await p.setViewportSize({ width, height: width === 844 ? 390 : 890 });
    await checkSize(width + ' compare');
    if (width === 390 || width === 1280) await shot('forms-compare-' + width);
    await search.fill('喷火龙');
    await checkSize(width + ' results');
    if (width === 390) await shot('compare-search');
    await search.press('Escape');
  }
  await p.setViewportSize({ width: 390, height: 844 });
  await button('交换位置').click();
  assert.equal(await field('右侧形态').inputValue(), '10034');
  assert.equal(await field('左侧形态').inputValue(), '10103');
  await button('深色模式').click();
  await shot('compare-dark');
  await button('查看右侧超级喷火龙Ｘ的详情').click();
  const sheet = p.locator('dialog.sheet');
  const favorite = (name) => sheet.getByRole('button', { name: '收藏' + name, exact: true });
  await sheet.waitFor();
  assert.match(await sheet.locator('.sheet-title').innerText(), /超级喷火龙Ｘ/);
  await favorite('超级喷火龙Ｘ').click();
  assert.equal(await favorite('超级喷火龙Ｘ').getAttribute('aria-pressed'), 'true');
  await button('关闭详情').click();
  assert.deepEqual(await totals(), ['299', '634']);
  await field('右侧形态').selectOption('10196');
  assert.deepEqual(await totals(), ['299', '534']);
  await p.locator('.compare-note').waitFor();
  await field('右侧宝可梦').selectOption('25');
  assert.equal(await field('右侧形态').inputValue(), '');
  assert.equal(await field('右侧形态').locator('option[value="windychu"]').count(), 0);
  await p.goto(base + '/#dex');
  await field('切换图鉴').selectOption('-10');
  await button('查看风风皮卡弟').click();
  await favorite('风风皮卡弟').click();
  await button('下一只').click();
  assert.equal(await favorite('波波皮卡妹').getAttribute('aria-pressed'), 'false');
  await favorite('波波皮卡妹').click();
  await shot('favorite-winds');
  await button('关闭详情').click();
  await p.reload();
  await field('切换图鉴').selectOption('-2');
  assert.equal(await p.locator('.poke-tile').count(), 3);
  await button('查看风风皮卡弟').click();
  await favorite('风风皮卡弟').click();
  assert.equal(await sheet.locator('h2').innerText(), '波波皮卡妹');
  await favorite('波波皮卡妹').click();
  assert.equal(await sheet.locator('h2').innerText(), '超级喷火龙Ｘ');
  await favorite('超级喷火龙Ｘ').click();
  await sheet.waitFor({ state: 'detached' });
  await p.getByText('还没有收藏', { exact: true }).waitFor();
  await p.reload();
  assert.deepEqual(await p.evaluate(() => JSON.parse(localStorage.getItem('pokedex_favorites'))), []);
  assert.deepEqual(errors, []);
  console.log(
    'OK shape-specific stats, 10 widths, keyboard, unavailable data, swaps, opening details and favorite persistence/removal',
  );
} finally {
  await browser.close();
}
