import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium, webkit } from 'playwright';

const base = process.env.BASE_URL || 'http://127.0.0.1:4173';
const engine = process.argv.includes('--webkit') ? webkit : chromium;
const browser = await engine.launch();
const results = [];
const dir = '.test-results/detail-' + engine.name();
await mkdir(dir, { recursive: true });

// Pause both lazy code and data at known states, without relying on network speed.
async function hold(page, pattern, reply) {
  let resume;
  const wait = new Promise((resolve) => (resume = resolve));
  await page.route(pattern, async (route) => {
    await wait;
    if (reply) await route.fulfill({ json: reply });
    else await route.continue();
  });
  return resume;
}
const frames = (p) =>
  p.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve(true)))),
  );

async function exercise(width, height, touch, dark) {
  const page = await browser.newPage({
    viewport: { width, height },
    hasTouch: touch,
    isMobile: touch,
    reducedMotion: 'reduce',
  });
  page.setDefaultTimeout(16000);
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const sheet = page.locator('dialog.sheet[open]');
  const body = sheet.locator('.sheet-body');
  const button = (name) => page.getByRole('button', { name, exact: true });
  const press = (b) => (touch ? b.tap() : b.click());
  const tab = async (name, target) => {
    await press(button(name));
    await body.locator(target).first().waitFor();
    await frames(page);
    assert.equal(await body.evaluate((el) => el.scrollTop), 0);
  };
  const open = async (id, name) => {
    await page.getByLabel('搜索宝可梦', { exact: true }).fill('#' + id);
    await press(button('查看' + name));
    await sheet.waitFor();
    await frames(page);
    assert.ok(
      await sheet.evaluate(
        (el) =>
          document.activeElement === el &&
          getComputedStyle(el).outlineStyle === 'none' &&
          !el.querySelector('.detail-nav button:focus-visible'),
      ),
      'Opening should not paint a focus box on the dialog or first arrow',
    );
  };
  async function measure(label, reference) {
    const measurement = await sheet.evaluate((el) => {
      const nav = el.querySelector('.detail-nav');
      const tabs = el.querySelector('.detail-tabs');
      const body = el.querySelector('.sheet-body');
      const title = el.querySelector('.sheet-top');
      const rect = (node) => {
        const { x, y, width, height } = node.getBoundingClientRect();
        return [x, y, width, height];
      };
      const controls = [...el.querySelectorAll('.detail-nav button,.detail-tabs button')];
      const fits = [el, el.querySelector('.sheet-inner'), nav, tabs, title, body, ...controls].every(
        (node) => node.scrollWidth <= node.clientWidth + 1,
      );
      const hitAreas = controls.every((node) => {
        const [x, y, w, h] = rect(node);
        return (
          w >= 44 &&
          h >= 44 &&
          x >= 0 &&
          x + w <= innerWidth + 1 &&
          node.contains(document.elementFromPoint(x + w / 2, y + h / 2))
        );
      });
      return {
        frame: [rect(el), rect(nav), rect(title), rect(tabs), rect(body)].flat(),
        fits,
        hitAreas,
        outerScroll: el.scrollTop,
        outerRange: el.scrollHeight - el.clientHeight,
        pageY: scrollY,
        viewport: [innerWidth, innerHeight],
      };
    });
    const key = measurement.viewport.join('x') + ' ' + label;
    const { frame, fits, hitAreas, outerScroll, outerRange, pageY, viewport } = measurement;
    assert.ok(fits && hitAreas, key + ' overflow or obstructed control ' + JSON.stringify(measurement));
    assert.ok(outerScroll === 0 && outerRange <= 1, key + ' nested scrolling');
    assert.ok(frame[1] >= -1 && frame[1] + frame[3] <= viewport[1] + 1, key + ' panel outside viewport');
    assert.ok(frame[13] + frame[15] <= frame[17] + 1 && frame[19] >= 105, key + ' insufficient reading area');
    if (reference) {
      assert.equal(pageY, reference.pageY, key + ' background scrolled');
      const delta = Math.max(...frame.map((n, i) => Math.abs(n - reference.frame[i])));
      assert.ok(delta <= 0.5, key + ' moved ' + delta + 'px');
    }
    results.push({ label, ...measurement });
    return measurement;
  }
  const cards = Array.from({ length: 72 }, (_, i) => ({
    id: 'CS:' + i,
    set: 'CS',
    number: String(i),
    name: '皮卡丘',
    image: base + '/art/25.webp',
  }));
  const evolution = await hold(
    page,
    /\/(assets\/Evolution-[^/]*\.js|src\/components\/Evolution\.tsx)(\?.*)?$/,
  );
  const moves = await hold(page, '**/data/moves-1.json');
  const album = await hold(page, '**/api/ptcg-search?*', { list: cards, more: false });
  const bottom = async (target, requireScroll = true) => {
    await body.evaluate((el) => (el.scrollTop = el.scrollHeight));
    await frames(page);
    if (requireScroll) assert.ok(await body.evaluate((el) => el.scrollTop > 0), target + ' did not scroll');
    assert.ok(
      await body
        .locator(target)
        .last()
        .evaluate((el) => {
          const item = el.getBoundingClientRect(),
            region = el.closest('.sheet-body').getBoundingClientRect();
          return item.bottom <= region.bottom + 1 && item.bottom > region.top;
        }),
      target + ' clipped at end',
    );
  };
  try {
    await page.goto(base + '/#dex');
    if (dark) await press(button('深色模式'));
    await open('0025', '皮卡丘');
    const basic = await measure('basic');
    const pic = (name) => page.screenshot({ path: dir + '/' + width + '-' + name + '.png' });
    await sheet.locator('.detail-art img').evaluate((img) => img.decode());
    await pic('open');
    if (height >= 1180) {
      assert.ok(
        await body
          .locator('.sheet-end')
          .evaluate(
            (el) =>
              el.getBoundingClientRect().bottom <=
              el.closest('.sheet-body').getBoundingClientRect().bottom + 1,
          ),
        'Footer actions should fit the tall tablet view',
      );
    }
    if (!touch) {
      await page.keyboard.press('PageDown');
      assert.ok(await body.evaluate((el) => el.scrollTop > 0), 'PageDown ignored on open');
      await page.keyboard.press('PageUp');
      assert.equal(await body.evaluate((el) => el.scrollTop), 0);
    }
    await bottom('.sheet-end', false);
    await measure('basic footer', basic);
    await tab('进化链', '[role="status"]');
    await measure('loading component', basic);
    evolution();
    await body.locator('.family').waitFor();
    if (!touch) {
      await page.keyboard.press('End');
      assert.ok(
        await body.evaluate((el) => el.scrollTop > 0 && el.scrollHeight - el.clientHeight - el.scrollTop < 1),
      );
      await page.keyboard.press('Home');
      assert.equal(await body.evaluate((el) => el.scrollTop), 0);
      await body.hover();
      await page.mouse.wheel(0, 260);
      await page.waitForFunction(() => document.querySelector('.sheet-body')?.scrollTop > 0);
      await measure('mouse wheel', basic);
    }
    await bottom('.family > small');
    await measure('evolution scrolled', basic);
    await tab('技能查询', 'p[role="status"]');
    await body.getByText('载入招式中…').waitFor();
    await measure('loading moves', basic);
    moves();
    await body.locator('.moves tbody tr').first().waitFor();
    await bottom('.moves tbody tr');
    await measure('moves scrolled', basic);
    await tab('PTCG 卡牌', '.pending-grid');
    await measure('loading cards', basic);
    album();
    await body.locator('.card-cover').first().waitFor();
    await bottom('.card-cover');
    await measure('cards scrolled', basic);
    await tab('基础资料', '.facts');
    await measure('basic again', basic);
    if (touch) {
      await page.setViewportSize({ width: height, height: width });
      await frames(page);
      const rotated = await measure('rotated');
      await bottom('.sheet-end', false);
      await measure('rotated footer', rotated);
      await tab('进化链', '.family');
      await bottom('.family > small');
      await measure('rotated scrolled', rotated);
      await tab('技能查询', '.move-tools');
      await measure('rotated moves', rotated);
      await tab('PTCG 卡牌', '.card-cover');
      await measure('rotated cards', rotated);
      await page.setViewportSize({ width, height });
      await frames(page);
      await measure('rotate back', basic);
      await tab('基础资料', '.facts');
    }
    await press(button('下一只'));
    assert.equal(await sheet.locator('h2').innerText(), '雷丘');
    await press(button('上一只'));
    assert.equal(await sheet.locator('h2').innerText(), '皮卡丘');
    if (touch) {
      assert.equal(await sheet.locator('.detail-nav nav button:focus-visible').count(), 0);
    }
    const favorite = sheet.locator('.detail-favorite');
    await press(favorite);
    assert.equal(await favorite.getAttribute('aria-pressed'), 'true');
    await press(favorite);
    await press(button('关闭详情'));
    await sheet.waitFor({ state: 'detached' });
    await open('0967', '摩托蜥');
    const short = await measure('no evolution basic');
    await tab('进化链', '.family-empty');
    await measure('no evolution', short);
    await press(button('返回基础资料'));
    await body.locator('.facts').waitFor();
    await measure('return from empty', short);
    await page.keyboard.press('Escape');
    await sheet.waitFor({ state: 'detached' });
    if (!touch) {
      const toggle = button('查看摩托蜥');
      await toggle.focus();
      await page.keyboard.press('Enter');
      await sheet.waitFor();
      await page.keyboard.press('Tab');
      const previous = button('上一只');
      assert.ok(
        await previous.evaluate(
          (el) =>
            el.matches(':focus-visible') &&
            getComputedStyle(el).outlineStyle === 'solid' &&
            parseFloat(getComputedStyle(el).outlineWidth) >= 2,
        ),
        'Missing keyboard focus',
      );
      await pic('focus');
      for (const name of ['下一只', '收藏摩托蜥', '关闭详情']) {
        await page.keyboard.press('Tab');
        const control = sheet.getByRole('button', { name, exact: true });
        assert.ok(await control.evaluate((el) => el.matches(':focus-visible')), name);
      }
      // WebKit may skip the native sound and shiny buttons depending on OS settings.
      const basics = button('基础资料');
      for (let i = 0; i < 3; i++) {
        await page.keyboard.press('Tab');
        if (await basics.evaluate((el) => el.matches(':focus-visible'))) break;
      }
      assert.ok(await basics.evaluate((el) => el.matches(':focus-visible')), 'Cannot reach tab controls');
      await page.keyboard.press('Tab');
      assert.ok(await button('进化链').evaluate((el) => el.matches(':focus-visible')));
      await page.keyboard.press('Enter');
      await body.locator('.family-empty').waitFor();
      await page.keyboard.press('ArrowRight');
      assert.equal(await sheet.locator('h2').innerText(), '拖拖蚓');
      await page.keyboard.press('ArrowLeft');
      await page.keyboard.press('Escape');
      await sheet.waitFor({ state: 'detached' });
      assert.ok(
        await toggle.evaluate((el) => document.activeElement === el),
        'Focus did not return to the opener',
      );
    }
    assert.deepEqual(errors, []);
    console.log(engine.name(), width, height, 'OK');
  } catch (e) {
    await page.screenshot({ path: dir + '/' + width + '-failure.png' }).catch(() => {});
    throw e;
  } finally {
    evolution();
    moves();
    album();
    await page.close();
  }
}
try {
  for (const [width, height, touch, dark] of [
    [390, 844, true, false],
    [820, 1180, true, true],
    [1440, 900, false, false],
    [320, 568, true, true],
    [430, 932, true, false],
    [1024, 1366, true, false],
  ])
    await exercise(width, height, touch, dark);
  console.log(
    'OK',
    results.length,
    'layout samples, dynamic content, rotation, scrolling, touch and keyboard focus',
  );
} finally {
  await writeFile(dir + '/metrics.json', JSON.stringify(results, null, 2));
  await browser.close();
}
