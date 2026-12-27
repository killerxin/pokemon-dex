import { chromium } from 'playwright';
import { strict as assert } from 'node:assert';
import { mkdir } from 'node:fs/promises';
await mkdir('.test-results', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1360, height: 865 },
  hasTouch: true,
  reducedMotion: 'reduce',
});
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('response', (r) => {
  if (r.status() >= 400) errors.push(r.status() + ' ' + r.url());
});
page.setDefaultTimeout(5000);
const label = (text) => page.getByLabel(text, { exact: true });
const choose = (value) => label('切换图鉴').selectOption(String(value));
const button = (name) => page.getByRole('button', { name, exact: true });
const close = () => button('关闭详情').click();
const shot = async (name) => {
  await page.mouse.move(1, 1);
  await page.evaluate(() =>
    Promise.all(
      [...document.images]
        .filter((img) => img.getBoundingClientRect().top < innerHeight)
        .map((img) => img.decode()),
    ),
  );
  await page.screenshot({
    path: '.test-results/' + name + '.png',
    fullPage: name === 'winds-390',
    animations: 'disabled',
  });
};
const tiles = page.locator('.poke-tile');
const count = async () => Number((await page.locator('.view-tools b').innerText()).replace(',', ''));
const checkWidth = async () => {
  const overflow = await page.evaluate(() =>
    [
      ...document.querySelectorAll(
        'body,dialog[open],.tile-caption,.field,.mode-picker, .view-tools,.filters',
      ),
    ]
      .filter((el) => el.scrollWidth > el.clientWidth + 1)
      .map((el) => [el.className, el.scrollWidth, el.clientWidth, el.textContent.slice(0, 20)]),
  );
  assert.deepEqual(overflow, []);
};
try {
  await page.goto(process.env.BASE_URL || 'http://127.0.0.1:4173');
  await tiles.first().waitFor();
  assert.equal(await page.locator('.banner img').count(), 0);
  assert.equal(await count(), 1028);
  assert.equal(await label('切换图鉴').locator('option').count(), 28);
  assert.equal(
    await page.locator('.mode-picker').evaluate((el) => {
      const rect = el.getBoundingClientRect();
      return document.elementFromPoint(rect.left + 8, rect.top + rect.height / 2).tagName;
    }),
    'SELECT',
  );
  for (const id of await label('切换图鉴')
    .locator('option')
    .evaluateAll((a) => a.map((v) => v.value).filter((v) => Number(v) > 1))) {
    await choose(id);
    assert.equal(await label('切换图鉴').inputValue(), id);
    assert.equal(await label('搜索宝可梦').getAttribute('placeholder'), '搜索宝可梦名称、英文名或编号');
    assert.ok((await count()) > 100);
    assert.equal(
      await tiles.first().locator('.tile-num').textContent(),
      ['8', '9'].includes(id) ? '#000' : '#001',
    );
  }
  const search = label('搜索宝可梦');
  const expectHint = async () =>
    assert.equal(await search.getAttribute('placeholder'), '搜索宝可梦名称、英文名或编号');
  const checkFilterMenus = async () => {
    await choose(1);
    await label('选择世代').selectOption('4');
    await label('选择特殊形态').selectOption('regional');
    const neutral = await label('排序').evaluate((el) => getComputedStyle(el).color);
    for (const name of ['选择世代', '选择特殊形态']) {
      const field = label(name);
      await field.click();
      const colors = await field.evaluate((el) => ({
        caption: getComputedStyle(el.parentElement).color,
        menu: getComputedStyle(el).color,
        options: Array.from(el.options, (option) => getComputedStyle(option).color),
      }));
      await page.keyboard.press('Escape');
      assert.notEqual(colors.caption, neutral, name + ' should retain the active accent');
      assert.equal(colors.menu, neutral, name + ' menu inherited the active accent');
      assert.ok(colors.options.every((color) => color === neutral), name + ' option color');
    }
    await label('选择世代').selectOption('0');
    await label('选择特殊形态').selectOption('all');
  };
  const checkTheme = async (dark) => {
    const style = await search.evaluate((input) => {
      const rgb = (s) =>
        s
          .match(/[0-9]+/g)
          .slice(0, 3)
          .map(Number);
      const lum = (s) =>
        rgb(s)
          .map((v) => v / 255)
          .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
          .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
      const contrast = (a, b) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
      const bg = getComputedStyle(input.parentElement).backgroundColor;
      const hint = getComputedStyle(input, '::placeholder').color;
      const banner = getComputedStyle(document.querySelector('.banner')).backgroundImage;
      return {
        bg: lum(bg),
        banner: lum(banner),
        inner: getComputedStyle(input).backgroundColor,
        hint: contrast(hint, bg),
        text: contrast(getComputedStyle(input).color, bg),
      };
    });
    assert.equal(style.bg < 0.1, dark);
    assert.equal(style.banner < 0.1, dark);
    assert.equal(style.inner, 'rgba(0, 0, 0, 0)');
    assert.ok(style.hint >= 4.5 && style.text >= 4.5);
    console.log(dark ? 'Dark' : 'Light', 'contrast', style.hint.toFixed(1), style.text.toFixed(1));
  };
  await checkTheme(false);
  await checkFilterMenus();
  await button('深色模式').click();
  await page.locator('html.dark').waitFor();
  await page.reload();
  await page.locator('html.dark .banner').waitFor();
  await checkTheme(true);
  await checkFilterMenus();
  await shot('night');
  for (const id of await label('切换图鉴')
    .locator('option')
    .evaluateAll((a) => a.map((v) => v.value))) {
    await choose(id);
    await expectHint();
  }
  await choose(31);
  await page.keyboard.press('/');
  await search.fill('新叶喵');
  assert.equal(await count(), 1);
  await checkTheme(true);
  await shot('night-search');
  await button('清空搜索').click();
  await expectHint();
  await page.setViewportSize({ width: 390, height: 844 });
  await shot('night-region');
  await choose(-10);
  await shot('night-winds');
  await page.setViewportSize({ width: 1360, height: 865 });
  await button('深色模式').click();
  await page.locator('html:not(.dark)').waitFor();
  await choose(31);
  assert.equal(await count(), 400);
  assert.equal(await tiles.first().locator('h2').textContent(), '新叶喵');
  await shot('paldea');
  await label('排序').selectOption('1');
  assert.equal(await tiles.first().locator('.tile-num').textContent(), '#400');
  await label('搜索宝可梦').fill('#001');
  await button('查看新叶喵').click();
  assert.match(await page.locator('dialog .sheet-title small').innerText(), /帕底亚 #001 · 全国 #0906/);
  await close();
  await choose(-10);
  assert.equal(await count(), 5);
  await shot('winds');
  for (const [name, id] of [
    ['风风皮卡弟', 'windychu'],
    ['波波皮卡妹', 'wavychu'],
  ]) {
    const img = '/forms/' + id + '.png';
    assert.equal(await page.locator('#pokemon-card-form-' + id + ' img').getAttribute('src'), img);
    await button('查看' + name).click();
    assert.equal(await page.locator('.detail-art img').getAttribute('src'), img);
    assert.equal(await page.locator('.sheet-title h2').innerText(), name);
    assert.equal(
      await page
        .locator(
          '.sheet .stats,.sheet .facts,.sheet .trait,.sheet .type-chip,.sheet .detail-tabs,.sheet .cry',
        )
        .count(),
      0,
    );
    assert.equal(
      await page.locator('.sheet a').getAttribute('href'),
      'https://www.pokemon.co.jp/ex/winds_waves/sc/pokemon/202602_04/',
    );
    assert.equal(await label('切换形态').locator('option:checked').textContent(), name);
    await button('查看皮卡丘基础形态').click();
    await page.locator('.sheet .stats').waitFor();
    assert.equal(await page.locator('.detail-art img').getAttribute('src'), '/art/25.webp');
    await label('切换形态').selectOption({ label: name });
    await shot(id);
    await close();
  }
  await button('收藏波波皮卡妹').click();
  await choose(-2);
  assert.equal(await count(), 1);
  assert.equal(await tiles.first().locator('h2').innerText(), '波波皮卡妹');
  await choose(-1);
  assert.equal(await count(), 328);
  await label('选择特殊形态').selectOption('mega');
  await shot('mega');
  for (const id of [10034, 10035]) {
    const tile = page.locator('#pokemon-card-form-' + id);
    assert.equal(await tile.locator('img').getAttribute('src'), '/forms/' + id + '.webp');
    await tile.locator('h2 button').click();
    assert.equal(await page.locator('.detail-art img').getAttribute('src'), '/forms/' + id + '.webp');
    assert.equal(
      await tile.locator('.chip-row').textContent(),
      await page.locator('.sheet-title .chip-row').textContent(),
    );
    await close();
  }
  await label('选择特殊形态').selectOption('regional');
  await label('搜索宝可梦').fill('六尾');
  assert.equal(await count(), 1);
  assert.equal(await tiles.first().locator('.chip-row').textContent(), '冰');
  await button('列表视图').click();
  await tiles.first().locator('h2 button').click();
  assert.equal(await page.locator('.detail-art img').getAttribute('src'), '/forms/10103.webp');
  await close();
  await button('网格视图').click();
  await choose(1);
  await label('搜索宝可梦').fill('#0025');
  await button('查看皮卡丘').click();
  await label('切换形态').selectOption({ label: '风风皮卡弟' });
  assert.equal(await page.locator('.detail-art img').getAttribute('src'), '/forms/windychu.png');
  await close();
  for (const width of [320, 375, 390, 430, 768, 844, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: width === 844 ? 390 : 844 });
    await choose(13);
    await checkWidth();
    await choose(-1);
    await checkWidth();
    await button('列表视图').click();
    await checkWidth();
    await button('网格视图').click();
    await choose(-10);
    await checkWidth();
    if (width === 390) await shot('winds-390');
    await button('查看波波皮卡妹').click();
    await checkWidth();
    if (width === 390) await shot('wavychu-390');
    await close();
  }
  await choose(1);
  await label('搜索宝可梦').fill('windychu');
  assert.equal(await count(), 1);
  await button('像素模式').click();
  await button('闪光形态').click();
  assert.equal(await tiles.first().locator('img').getAttribute('src'), '/forms/windychu.png');
  assert.deepEqual(errors, []);
  console.log('OK 28 choices, 9 sizes, filter menu colors, numbering, forms, images, details and favorites.');
} catch (e) {
  await page.screenshot({ path: '.test-results/dex-failure.png' });
  throw e;
} finally {
  await browser.close();
}
