import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
const base = process.env.BASE_URL || 'http://127.0.0.1:4173';
await mkdir('.test-results', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 320, height: 690 },
  hasTouch: true,
  reducedMotion: 'reduce',
});
page.setDefaultTimeout(6500);
const button = (name) => page.getByRole('button', { name, exact: true });
const field = (name) => page.getByLabel(name, { exact: true });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
const send = async (text) => {
  await field('咨询内容').fill(text);
  await button('发送问题').click();
};
const custom = {
  id: -42,
  name: '测试伙伴',
  nameEn: 'Example',
  isCustom: true,
  types: ['Fire'],
  height: 1,
  weight: 15,
  stats: { hp: 48, attack: 51, defense: 66, spAtk: 81, spDef: 90, speed: 66 },
  ability: '测试',
  description: '测试伙伴的资料',
  imageUrl: '/ball.svg',
};
let online = false,
  chatCalls = 0,
  fusionCalls = 0;
try {
  await page.addInitScript((item) => {
    if (!localStorage.getItem('pokedex_custom_pokemons'))
      localStorage.setItem('pokedex_custom_pokemons', JSON.stringify([item]));
  }, custom);
  await page.route('**/api/**', async (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path === '/api/health') return route.fulfill({ json: { status: 'ok', hasGeminiKey: online } });
    if (path === '/api/oak') {
      chatCalls++;
      return route.fulfill({ json: chatCalls === 1 ? { reply: null } : { reply: '模拟服务回答' } });
    }
    if (path === '/api/pokemon-fuse') {
      const { pokemonA, pokemonB } = route.request().postDataJSON();
      assert.equal(pokemonA.id, -42);
      assert.equal(pokemonB.id, 25);
      assert.equal(pokemonA.imageUrl, undefined);
      assert.equal(pokemonA.fusionParents, undefined);
      fusionCalls++;
      return route.fulfill({
        json: {
          ...custom,
          id: -43,
          imageUrl: undefined,
          name: '融合伙伴',
          isFusion: true,
          fusionParents: {
            idA: -42,
            idB: fusionCalls === 1 ? 125 : 25,
            nameA: '测试伙伴',
            nameB: '皮卡丘',
            isCustomA: true,
          },
        },
      });
    }
    if (path === '/api/fakemon') return route.fulfill({ json: { name: '残缺记录', types: ['Fire'] } });
    return route.abort();
  });
  await page.goto(base + '/#lab');
  await page.getByText('本地图鉴查询', { exact: true }).waitFor();
  assert.ok(await field('咨询内容').evaluate((el) => el.getBoundingClientRect().bottom <= innerHeight));
  await send('#0025');
  await page.getByText(/种族值合计 320/).waitFor();
  await send('阿罗拉六尾');
  await page.getByText(/雪隐/).waitFor();
  await send('风风皮卡弟');
  await page.getByText(/属性、特性和种族值尚未公布/).waitFor();
  await send('测试伙伴的属性');
  await page.getByText(/种族值合计 402/).waitFor();
  assert.equal(chatCalls, 0);
  assert.ok(await button('生成原创宝可梦').isDisabled());
  online = true;
  await page.reload();
  await page.getByText('AI 问答', { exact: true }).waitFor();
  await send('超级喷火龙X');
  await page.getByText(/已改用本地资料/).waitFor();
  await page.getByText(/种族值合计 634/).waitFor();
  await send('第二次提问');
  await page.getByText('模拟服务回答', { exact: true }).waitFor();
  await field('原创设计').fill('仅供本机测试');
  await button('生成原创宝可梦').click();
  await page.getByText(/返回的宝可梦资料不完整/).waitFor();
  await button('宝可梦融合').click();
  await button('选择宝可梦 A').click();
  const dialog = page.locator('dialog.lab-picker');
  await dialog.waitFor();
  assert.equal(await dialog.locator('.lab-candidate').count(), 30);
  await dialog.getByRole('button', { name: '加载更多' }).click();
  assert.equal(await dialog.locator('.lab-candidate').count(), 60);
  await field('检索宝可梦').fill('查不到的东西');
  await dialog.getByText('没有匹配的宝可梦。').waitFor();
  // Chromium consumes the first Escape in a nonempty native search field.
  await page.keyboard.press('Escape');
  assert.equal(await field('检索宝可梦').inputValue(), '');
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'detached' });
  assert.ok(await button('选择宝可梦 A').evaluate((el) => el === document.activeElement));
  await page.keyboard.press('Enter');
  await field('检索宝可梦').fill('测试伙伴');
  await button('选择测试伙伴').focus();
  await page.keyboard.press('Enter');
  await button('选择宝可梦 B').click();
  await field('检索宝可梦').fill('＃００２５');
  assert.equal(await dialog.locator('.lab-candidate').count(), 1);
  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 820 });
    assert.ok(
      await dialog.evaluate(
        (el) =>
          el.scrollWidth <= el.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1,
      ),
    );
  }
  await button('选择皮卡丘').click();
  await button('生成融合宝可梦').click();
  await page.getByText(/融合资料与所选宝可梦不一致/).waitFor();
  await button('生成融合宝可梦').click();
  await button('保存到本地图鉴').click();
  await button('已保存到本地图鉴').waitFor();
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('pokedex_custom_pokemons')));
  assert.equal(saved[0].fusionParents.imageUrlA, '/ball.svg');
  assert.equal(saved.length, 2);
  assert.equal(fusionCalls, 2);
  assert.deepEqual(errors, []);
  console.log(
    'OK local names/forms, offline and empty AI answers, keyboard picker, batch size, bad profiles, local image retention and saving',
  );
} finally {
  await browser.close();
}
