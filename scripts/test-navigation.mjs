import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
await mkdir('.test-results', { recursive: true });
const browser = await chromium.launch();
const p = await browser.newPage({ viewport: { width: 1280, height: 940 }, reducedMotion: 'reduce' });
p.setDefaultTimeout(6500);
const errors = [];
p.on('pageerror', (e) => errors.push(e.message));
const button = (name) => p.getByRole('button', { name, exact: true });
const field = (name) => p.getByLabel(name, { exact: true });
const sheet = p.locator('.sheet');
const body = p.locator('.sheet-body');
const next = button('下一只'),
  prev = button('上一只');
const close = () => button('关闭详情').click();
const header = () => p.locator('.sheet-title h2').innerText();
const shot = async (name) => {
  await p.mouse.move(1, 1);
  await p.locator('.detail-art img').evaluate((img) => img.decode());
  await p.screenshot({ path: '.test-results/' + name + '.png', animations: 'disabled' });
};
try {
  await p.goto(process.env.BASE_URL || 'http://127.0.0.1:4173');
  await button('查看妙蛙种子').click();
  assert.ok(await prev.isDisabled());
  await next.click();
  assert.equal(await header(), '妙蛙草');
  await shot('detail-nav-desktop');
  await button('进化链').click();
  await p.locator('.family').waitFor();
  await p.keyboard.press('ArrowRight');
  assert.equal(await header(), '妙蛙花');
  assert.equal(await button('进化链').getAttribute('aria-pressed'), 'true');
  await p.keyboard.press('ArrowLeft');
  assert.equal(await header(), '妙蛙草');
  await button('技能查询').click();
  await field('搜索招式').fill('冲');
  await p.keyboard.press('ArrowLeft');
  assert.equal(await header(), '妙蛙草');
  await next.click();
  assert.equal(await header(), '妙蛙花');
  assert.equal(await button('技能查询').getAttribute('aria-pressed'), 'true');
  await button('基础资料').click();
  for (const width of [320, 375, 390, 430, 768, 844, 1024, 1280, 1440]) {
    await p.setViewportSize({ width, height: width === 844 ? 390 : 844 });
    await body.evaluate((el) => (el.scrollTop = el.scrollHeight));
    assert.equal(await sheet.evaluate((el) => el.scrollTop), 0);
    assert.ok(
      await sheet.evaluate((el) => {
        let n = el.querySelector('.detail-nav'),
          d = el.querySelector('.detail-tabs');
        return (
          n.getBoundingClientRect().bottom <= d.getBoundingClientRect().top + 1 &&
          el.scrollWidth <= el.clientWidth + 1 &&
          [...n.querySelectorAll('button')].every((b) => b.scrollWidth <= b.clientWidth + 1)
        );
      }),
      'overflow at ' + width,
    );
    await prev.click();
    assert.equal(await body.evaluate((el) => el.scrollTop), 0);
    assert.equal(await header(), '妙蛙草');
    if (width === 390) await shot('detail-nav-mobile');
    await next.click();
  }
  await close();
  await field('搜索宝可梦').fill('#0025');
  await button('查看皮卡丘').click();
  await next.click();
  assert.equal(await header(), '雷丘');
  await prev.click();
  assert.equal(await header(), '皮卡丘');
  await close();
  assert.equal(await field('搜索宝可梦').inputValue(), '#0025');
  await field('搜索宝可梦').fill('');
  await field('选择世代').selectOption('10');
  await button('查看风风皮卡弟').click();
  await next.click();
  assert.equal(await header(), '波波皮卡妹');
  assert.ok(await next.isDisabled());
  await p.keyboard.press('ArrowLeft');
  assert.equal(await header(), '风风皮卡弟');
  await close();
  await field('切换图鉴').selectOption('8');
  await p.locator('.tile-title button').first().click();
  assert.ok(await prev.isDisabled());
  await next.click();
  assert.match(await p.locator('.sheet-title small').innerText(), /#001/);
  await close();
  await field('切换图鉴').selectOption('1');
  await field('排序').selectOption('1');
  const openers = p.locator('.tile-title button');
  const after = (await openers.nth(1).getAttribute('aria-label')).slice(2);
  await openers.first().click();
  await next.click();
  assert.equal(await header(), after);
  await close();
  await field('排序').selectOption('0');
  await openers.nth(35).click();
  await next.click();
  assert.equal(await header(), '六尾');
  await close();
  assert.deepEqual(errors, []);
  console.log(
    'OK detail navigation, preserved tabs, inputs, single search, special forms, regional order, sort, pagination and 9 viewports',
  );
} finally {
  await browser.close();
}
