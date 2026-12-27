import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
const origin = process.env.BASE_URL || 'http://127.0.0.1:4173';
const dest = '.test-results/';
await mkdir(dest, { recursive: true });
const browser = await chromium.launch();
const p = await browser.newPage({
  viewport: { width: 390, height: 844 },
  reducedMotion: 'reduce',
  hasTouch: true,
});
p.setDefaultTimeout(6500);
const errors = [];
p.on('pageerror', (e) => errors.push(e.message));
p.on('response', (r) => {
  if (r.status() >= 400) errors.push(r.status() + ' ' + r.url());
});
const button = (name) => p.getByRole('button', { name, exact: true });
const field = (label) => p.getByLabel(label, { exact: true });
const visible = (sel) => p.locator(sel).first().waitFor({ state: 'visible' });
const snap = async (name) => p.screenshot({ path: dest + name + '.png', animations: 'disabled' });
const nav = async (key, sel) => {
  await p.goto(origin + '/#' + key);
  await visible(sel);
};
const checkSize = async (label) => {
  const overflow = await p.evaluate(() =>
    Math.max(
      document.documentElement.scrollWidth - window.innerWidth,
      ...[...document.querySelectorAll('dialog[open],#center-details,#oak')].map(
        (el) => el.scrollWidth - el.clientWidth,
      ),
    ),
  );
  if (overflow > 1) errors.push('Overflow ' + label + ' ' + overflow);
};
try {
  // This suite checks offline answers and must never call a configured AI provider.
  await p.route('**/api/health', (route) => route.fulfill({ json: { status: 'ok', hasGeminiKey: false } }));
  await p.route('**/api/oak', (route) => route.abort());
  await p.goto(origin);
  await visible('.poke-tile');
  await p.evaluate(() =>
    Promise.all([...document.querySelectorAll('.tile-art img')].slice(0, 6).map((i) => i.decode())),
  );
  console.log(
    'First six loaded',
    await p.evaluate(() => ({
      ms: Math.round(performance.now()),
      images: performance.getEntriesByType('resource').filter((r) => r.name.includes('/art/')).length,
      bytes: performance
        .getEntriesByType('resource')
        .filter((r) => r.name.includes('/art/'))
        .reduce((a, r) => a + r.encodedBodySize, 0),
    })),
  );
  await button('收藏妙蛙种子').click();
  await button('只看收藏').click();
  assert.equal(await p.locator('.poke-tile').count(), 1);
  await p.reload();
  await visible('.poke-tile');
  assert.equal(await button('收藏妙蛙种子').getAttribute('aria-pressed'), 'true');
  await field('搜索宝可梦').fill('#0025');
  assert.equal(await p.locator('.poke-tile').count(), 1);
  await button('查看皮卡丘').click();
  await visible('.stats');
  await button('加入队伍').click();
  await visible('.sheet-end button');
  await button('移出队伍').waitFor();
  await button('进化链').click();
  await visible('.evo img');
  await checkSize('evolution');
  await button('技能查询').click();
  await visible('.moves tbody tr');
  await field('搜索招式').fill('电光一闪');
  assert.ok((await p.locator('.moves tbody tr').count()) > 0);
  await snap('moves');
  await checkSize('moves');
  if (process.env.CARDS) {
    await button('PTCG 卡牌').click();
    for (const lang of ['简中', '繁中', '日文', '英文']) {
      await button(lang).click();
      const covers = p.locator('.card-cover');
      await covers.first().waitFor({ timeout: 25000 });
      assert.ok((await covers.count()) > 1);
      assert.equal(await p.locator('.printing').count(), 0);
      await covers
        .first()
        .locator('img')
        .evaluate((img) => img.decode());
      await checkSize('grid ' + lang);
      if (lang === '日文' || lang === '英文') {
        assert.ok((await covers.count()) > (lang === '日文' ? 300 : 230));
        assert.equal(await p.locator('.album-fallback').count(), 0);
        const thumbs = p.locator('.card-cover img');
        assert.ok((await thumbs.count()) < 50);
        await thumbs.evaluateAll((images) => Promise.all(images.map((img) => img.decode())));
        await snap(lang === '日文' ? 'ja-album' : 'en-album');
      }
      if (lang === '繁中') {
        assert.ok((await covers.count()) > 100);
        assert.equal(await p.locator('.card-cover', { hasText: '拉帝亞斯' }).count(), 0);
        await p
          .locator('.card-cover img')
          .evaluateAll((images) => Promise.all(images.map((img) => img.decode())));
        await snap('tc-album');
        const fullCount = await covers.count();
        await field('筛选卡牌').fill('皮卡丘');
        assert.equal(await covers.count(), fullCount);
        await field('筛选卡牌').fill('SV8-033');
        assert.equal(await covers.count(), 1);
      }
      if (lang === '简中') {
        const thumbs = () =>
          p
            .locator('.card-cover img')
            .evaluateAll((images) => Promise.all(images.map((img) => img.decode().catch(() => null))));
        await thumbs();
        await snap('gallery-390');
        await p.setViewportSize({ width: 1360, height: 925 });
        await p.waitForFunction(() => document.querySelectorAll('.card-cover img').length >= 12);
        await thumbs();
        await snap('gallery-1360');
        for (const w of [320, 375, 390, 430, 768, 844, 1024, 1280, 1440]) {
          await p.setViewportSize({ width: w, height: w === 844 ? 390 : 844 });
          await checkSize('gallery ' + w);
        }
        await p.setViewportSize({ width: 390, height: 844 });
        console.log(
          'gallery requests',
          await p.evaluate(() =>
            performance
              .getEntriesByType('resource')
              .filter((r) => r.name.includes('ptcg-thumb'))
              .slice(0, 6)
              .map((r) => r.encodedBodySize),
          ),
        );
      }
      await covers.first().click();
      await p.locator('.printing h3').waitFor({ timeout: 28000 });
      await checkSize('card ' + lang);
      console.log(lang, await p.locator('.printing h3').textContent());
      if (lang === '日文' || lang === '英文') {
        assert.match(await p.locator('.printing').innerText(), /HP \d+/);
        assert.equal(await p.locator('.printing .link').innerText(), 'CardCorpus');
        await p.locator('.printing img').evaluate((img) => img.decode());
        await snap(lang === '日文' ? 'ja-print' : 'en-print');
      }
      if (lang === '简中') {
        await p.locator('.printing img').evaluate((img) => img.decode());
        await snap('cards');
        await button('下一张').click();
        await p.locator('.printing h3').waitFor({ timeout: 20000 });
        assert.match(await p.locator('.viewer-nav span').innerText(), /^2 /);
        await p.keyboard.press('ArrowLeft');
        assert.match(await p.locator('.viewer-nav span').innerText(), /^1 /);
      }
      if (lang === '繁中') {
        assert.match(await p.locator('.printing').innerText(), /HP 200/);
        await p.locator('.printing img').evaluate((img) => img.decode());
        await snap('tc-print');
      }
      assert.equal(await p.locator('.sheet-title h2').innerText(), '皮卡丘');
      await button('返回卡册').click();
      if (lang === '繁中') {
        await button('下一只').click();
        assert.equal(await p.locator('.sheet-title h2').innerText(), '雷丘');
        assert.equal(await button('繁中').getAttribute('aria-pressed'), 'true');
        await covers.first().waitFor({ timeout: 20000 });
        await button('上一只').click();
        assert.equal(await p.locator('.sheet-title h2').innerText(), '皮卡丘');
        assert.equal(await button('繁中').getAttribute('aria-pressed'), 'true');
      }
      if (lang === '简中') {
        await field('筛选卡牌').fill('SMP-037');
        await covers.first().waitFor({ timeout: 20000 });
        assert.equal(await covers.count(), 1);
        await field('筛选卡牌').fill('');
        assert.ok((await covers.count()) >= 127);
        await field('筛选卡牌').fill('皮卡丘');
        await field('卡牌排序').selectOption('number');
        await covers.nth(13).scrollIntoViewIfNeeded();
        const offset = await p.locator('.sheet-body').evaluate((el) => el.scrollTop);
        await covers.nth(13).click();
        await button('返回卡册').waitFor();
        await p.keyboard.press('Escape');
        await p.locator('.card-viewer').waitFor({ state: 'hidden' });
        assert.ok(Math.abs((await p.locator('.sheet-body').evaluate((el) => el.scrollTop)) - offset) < 4);
        assert.equal(await field('筛选卡牌').inputValue(), '皮卡丘');
        assert.equal(await field('卡牌排序').inputValue(), 'number');
      }
    }
  }
  await button('关闭详情').click();
  await field('搜索宝可梦').fill('');
  await field('选择世代').selectOption('10');
  assert.equal(await p.locator('.poke-tile').count(), 5);
  for (const [n, w] of [
    ['叶眉鸟', '3.5'],
    ['博姆耿', '6.7'],
    ['妙澪儿', '4.3'],
  ]) {
    await button('查看' + n).click();
    await visible('dialog[open]');
    assert.equal(await p.locator('.stats').count(), 0);
    assert.ok((await p.locator('.facts').innerText()).includes(w + ' kg'));
    await checkSize(n);
    if (n === '博姆耿') await snap('partner');
    await button('关闭详情').click();
  }
  await button('重置').click();
  await field('选择特殊形态').selectOption('gmax');
  await button('查看喷火龙（超极巨化）').click();
  assert.equal(await button('超极巨化').getAttribute('aria-pressed'), 'true');
  await visible('.sheet .poke-art');
  await button('关闭详情').click();
  await button('重置').click();
  await button('属性筛选').click();
  await p.locator('.type-grid').getByText('草', { exact: true }).click();
  await p.locator('.type-grid').getByText('毒', { exact: true }).click();
  await p.keyboard.press('Escape');
  assert.ok((await p.locator('.poke-tile').first().innerText()).includes('妙蛙种子'));
  await button('重置').click();
  await button('列表视图').click();
  await checkSize('list');
  await button('网格视图').click();
  for (const n of ['深色模式', '像素模式', '闪光形态']) await button(n).click();
  await p
    .locator('.poke-art')
    .first()
    .evaluate((i) => i.decode());
  await snap('dark');
  await checkSize('dark');
  for (const n of ['深色模式', '像素模式', '闪光形态']) await button(n).click();
  await button('模块菜单').click();
  await p.locator('.mobile-nav').getByText('双星对比').click();
  await visible('.bar-pair');
  await field('左侧宝可梦').selectOption('25');
  await button('交换位置').click();
  assert.equal(await field('右侧宝可梦').inputValue(), '25');
  console.log('dex, forms, compare, filters, Gen10, dark, pixel, shiny OK');
  for (const [key, sel] of Object.entries({
    compare: '.bar-pair',
    team: '#team-builder-panel',
    quiz: '.answers',
    cry: '.listen',
    map: '#center-details',
    lab: '#oak',
    dex: '.poke-tile',
  })) {
    await nav(key, sel);
    for (const [width, height] of [
      [320, 660],
      [375, 812],
      [390, 844],
      [430, 932],
      [768, 1024],
      [844, 390],
      [1024, 768],
      [1280, 800],
      [1440, 900],
    ]) {
      await p.setViewportSize({ width, height });
      await checkSize(key + ' ' + width);
      if (width === 390 || width === 1280) await snap(key + '-' + width);
    }
    await p.setViewportSize({ width: 390, height: 844 });
    if (key === 'quiz' || key === 'cry') {
      if (key === 'cry') {
        const audio = p.waitForResponse((r) => r.url().includes('/cries/'));
        await button('播放叫声').click();
        assert.ok((await audio).ok());
      }
      await p.locator('.answers button').first().click();
      await button('下一题').click();
    }
    if (key === 'team') {
      await button('移除皮卡丘').click();
      await p.getByText('还没有队员').waitFor();
    }
    if (key === 'map') {
      await field('搜索宝可梦中心').fill('京都');
      await p.locator('#pokemon-center-passport button').filter({ hasText: '京都' }).first().click();
      await button('写一篇打卡日记').click();
      await field('打卡日记').fill('测试手账');
      await button('保存打卡日记').click();
      await p.getByText('测试手账').waitFor();
      await p.reload();
      await visible('#center-details');
      await p.locator('#pokemon-center-passport button').filter({ hasText: '京都' }).first().click();
      await p.getByText('测试手账').waitFor();
    }
    if (key === 'lab') {
      await field('咨询内容').fill('皮卡丘');
      await button('发送问题').click();
      await p.getByText(/种族值合计 320/).waitFor();
    }
    console.log(key, 'OK');
  }
  console.log('errors', errors);
  assert.deepEqual(errors, []);
} catch (e) {
  console.log(errors);
  await snap('error');
  throw e;
} finally {
  await browser.close();
}
