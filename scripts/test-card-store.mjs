import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';
import { chromium, webkit } from 'playwright';

const bundle = await build({
  entryPoints: [fileURLToPath(new URL('../src/utils/cardStore.ts', import.meta.url))],
  bundle: true,
  format: 'iife',
  globalName: 'cardStore',
  write: false,
});
const engine = process.argv.includes('--webkit') ? webkit : chromium;
const browser = await engine.launch();
try {
  for (const mode of ['normal', 'denied', 'incompatible']) {
    // Separate ephemeral origins from the user's browser. No server or real site requests.
    const page = await browser.newPage({ serviceWorkers: 'block' });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.route('**/*', (route) => route.fulfill({ contentType: 'text/html', body: '<!doctype html>' }));
    await page.goto('http://localhost/card-store-test');
    if (mode === 'denied') {
      await page.evaluate(() => {
        Object.defineProperty(window, 'indexedDB', {
          get() {
            throw new DOMException('Storage denied', 'SecurityError');
          },
        });
      });
    }
    if (mode === 'incompatible') {
      await page.evaluate(
        () =>
          new Promise((resolve, reject) => {
            const req = indexedDB.open('dex-card-cache-v1', 999);
            req.onerror = () => reject(req.error);
            req.onsuccess = () => {
              req.result.close();
              resolve();
            };
          }),
      );
    }
    await page.addScriptTag({ content: bundle.outputFiles[0].text });
    await page.evaluate(async (mode) => {
      const { readCache, writeCache, dropCache } = window.cardStore;
      // Deterministic lastUsed ordering, even for writes in the same millisecond.
      let now = Date.now();
      Date.now = () => ++now;
      for (const [store, limit, mib] of [
        ['albums', 40, 6],
        ['covers', 120, 12],
      ]) {
        const max = mib * 1024 * 1024;
        const put = (key, bytes = 32) => writeCache(store, key, key, bytes, now + 60_000);
        const check = async (key, present) => {
          const value = await readCache(store, key);
          if (value !== (present ? key : undefined))
            throw Error(`${mode}/${store}/${key}: expected ${present ? 'hit' : 'miss'}, got ${value}`);
        };
        await put('probe');
        await check('probe', mode === 'normal');
        await dropCache(store, 'probe');
        await check('probe', false);
        if (mode !== 'normal') continue;

        for (let i = 0; i < limit; i++) await put(String(i));
        await check('0', true);
        await put('extra');
        await check('1', false);
        await check('0', true);
        await check('2', true);
        await check('extra', true);
        now += 61_000;
        await check('extra', false);

        // Exercise byte accounting without actually allocating megabytes of data.
        await put('a', max / 2);
        await put('b', max / 2);
        await check('a', true);
        await put('tiny', 1);
        await check('b', false);
        await put('oversized', max + 1);
        await check('oversized', false);
        await check('a', true);
        await check('tiny', true);
      }
    }, mode);
    assert.deepEqual(errors, []);
    await page.close();
  }
  console.log(engine.name(), 'card store OK: LRU, entry/byte limits, expiry, disabled and incompatible IDB');
} finally {
  await browser.close();
}
