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
p.on('response', (r) => {
  if (r.status() >= 400) errors.push(r.url());
});
const button = (name) => p.getByRole('button', { name, exact: true });
const field = (name) => p.getByLabel(name, { exact: true });
const sheet = p.locator('.sheet');
const team = p.locator('#team-builder-panel');
const visit = async (hash) => {
  await p.goto(base + '/#' + hash);
};
const roster = () =>
  p.evaluate(() => JSON.parse(localStorage.getItem('pokedex_team')).map((m) => [m.id, m.formId ?? null]));
const shot = async (name, fullPage = false) => {
  await p.mouse.move(0, 0);
  await p
    .locator('.team-member img,.journal-companion img')
    .evaluateAll((imgs) => Promise.all(imgs.map((img) => img.decode())));
  await p.screenshot({ path: '.test-results/' + name + '.png', animations: 'disabled', fullPage });
};
const sizes = async () => {
  for (const width of [320, 375, 390, 430, 600, 768, 844, 981, 1024, 1280, 1440]) {
    await p.setViewportSize({ width, height: width === 844 ? 390 : 900 });
    assert.ok(
      await p.evaluate(
        () =>
          document.documentElement.scrollWidth <= innerWidth + 1 &&
          [
            ...document.querySelectorAll(
              '#team-builder-panel,.team-heading,.team-member,.team-open,.team-summary-types,.team-picker',
            ),
          ].every((el) => el.scrollWidth <= el.clientWidth + 1),
      ),
      'overflow ' + width,
    );
    if (width === 390 || width === 1280) await shot('team-forms-' + width, true);
  }
};
const add = async (name, full = name) => {
  await field('搜索宝可梦').fill(name);
  await button('查看' + full).click();
  await button('加入队伍').click();
  await button('移出队伍').waitFor();
  await button('关闭详情').click();
};
try {
  await visit('dex');
  await add('超级喷火龙X', '超级喷火龙Ｘ');
  await add('阿罗拉六尾', '六尾（阿罗拉的样子）');
  await visit('team');
  await team.waitFor();
  assert.deepEqual(await roster(), [
    [6, 10034],
    [37, 10103],
  ]);
  await button('分析岩石属性弱点').click();
  assert.equal(await field('攻击属性').inputValue(), 'Rock');
  assert.deepEqual(await p.locator('.team-multipliers b').allTextContents(), ['×2', '×2']);
  assert.ok(await p.locator('.team-matchups').evaluate((el) => el.getBoundingClientRect().top < innerHeight));
  await p.reload();
  await team.waitFor();
  await button('查看队员超级喷火龙Ｘ').click();
  assert.ok(await button('上一只').isDisabled());
  await button('下一只').click();
  assert.match(await sheet.locator('.detail-art img').getAttribute('src'), /10103/);
  assert.ok(await button('下一只').isDisabled());
  await button('关闭详情').click();
  await visit('map');
  await button('写一篇打卡日记').click();
  await field('旅行同伴').selectOption('37');
  await field('打卡日记').fill('和六尾的旅行');
  await button('保存打卡日记').click();
  await p.locator('.journal-companion img').waitFor();
  await visit('dex');
  for (const [q, n] of [
    ['#0025', '皮卡丘'],
    ['#0001', '妙蛙种子'],
    ['#0007', '杰尼龟'],
    ['#0094', '耿鬼'],
  ])
    await add(q, n);
  await field('搜索宝可梦').fill('#0002');
  await button('查看妙蛙草').click();
  assert.ok(await button('队伍已满').isDisabled());
  await button('关闭详情').click();
  await visit('team');
  await team.waitFor();
  await sizes();
  await p.setViewportSize({ width: 390, height: 844 });
  await button('深色模式').click();
  await shot('team-forms-dark', true);
  await button('查看队员六尾（阿罗拉的样子）').click();
  await button('基础形态').click();
  await button('替换为基础形态').click();
  await button('移出队伍').waitFor();
  await button('上一只').click();
  await button('超级喷火龙Ｙ').click();
  await button('替换为当前形态').click();
  await button('移出队伍').waitFor();
  await button('关闭详情').click();
  assert.deepEqual(await roster(), [
    [6, 10035],
    [37, null],
    [25, null],
    [1, null],
    [7, null],
    [94, null],
  ]);
  await field('攻击属性').selectOption('Ground');
  assert.equal(await p.locator('.team-multipliers b').first().innerText(), '免疫');
  await button('查看队员六尾').click();
  await button('移出队伍').click();
  assert.equal(await sheet.locator('h2').innerText(), '皮卡丘');
  await button('关闭详情').click();
  await visit('map');
  await p.reload();
  await p.getByText('和六尾的旅行').waitFor();
  assert.match(await p.locator('.journal-companion img').getAttribute('src'), /10103/);
  await visit('team');
  await team.waitFor();
  p.once('dialog', (d) => d.dismiss());
  await button('清空队伍').click();
  assert.equal((await roster()).length, 5);
  p.once('dialog', (d) => d.accept());
  await button('清空队伍').click();
  await p.getByText('还没有队员', { exact: true }).waitFor();
  assert.deepEqual(await roster(), []);
  assert.deepEqual(errors, []);
  console.log(
    'OK team stats, defensive multipliers, 11 widths, form restoration/replacement, 6-slot cap, team navigation and journal snapshots',
  );
} finally {
  await browser.close();
}
