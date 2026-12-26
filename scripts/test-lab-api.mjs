import assert from 'node:assert/strict';
import { once } from 'node:events';

// The SDK receives only a placeholder and a local fetch stub. No real AI call is made.
process.env.GEMINI_API_KEY = 'local-test-placeholder';
const request = globalThis.fetch;
let response;
let calls = 0;
let payload;
globalThis.fetch = async (_url, options) => {
  calls++;
  payload = JSON.parse(options.body);
  return response();
};
const { lab } = await import('../services/lab.ts');
const server = lab.listen(0, '127.0.0.1');
await once(server, 'listening');
const base = 'http://127.0.0.1:' + server.address().port + '/api/';
const post = async (path, value, status = 200) => {
  const res = await request(base + path, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: typeof value === 'string' ? value : JSON.stringify(value),
  });
  const data = await res.json();
  assert.equal(res.status, status, JSON.stringify(data).slice(0, 150));
  return data;
};
const fixture = (parts) => () =>
  Response.json({ candidates: [{ content: { role: 'model', parts }, finishReason: 'STOP' }] });
try {
  await post('oak', 'not JSON', 400);
  await post('oak', { message: ' ' }, 400);
  await post('oak', { message: '测试', history: [null] }, 400);
  await post('pokemon-fuse', { pokemonA: {}, pokemonB: {} }, 400);
  await post('fakemon', { prompt: 42 }, 400);
  await post('pokemon-generate-image', { pokemon: { id: 25 } }, 400);
  assert.equal(calls, 0);
  response = fixture([{ text: '模拟回答' }]);
  assert.deepEqual(
    await post('oak', {
      message: '查询',
      history: Array.from({ length: 10 }, (_, i) => ({ sender: i % 2 ? 'oak' : 'user', text: String(i) })),
    }),
    { reply: '模拟回答' },
  );
  assert.equal(payload.contents.length, 7);
  response = fixture([{ text: ' ' }]);
  await post('oak', { message: '空响应' }, 503);
  response = fixture([{ text: 'invalid-json' }]);
  await post('fakemon', { prompt: '无效资料' }, 503);
  const item = {
    name: '测试伙伴',
    nameEn: 'Testing',
    types: ['Fire'],
    height: 1,
    weight: 20,
    ability: '测试',
    description: '浏览器测试',
    stats: { hp: 55, attack: 65, defense: 70, spAtk: 80, spDef: 40, speed: 65 },
  };
  response = fixture([{ text: JSON.stringify({ ...item, id: 25, imageUrl: 'external-image' }) }]);
  const a = await post('fakemon', { prompt: '测试' });
  assert.ok(a.id < 0 && a.isCustom && !a.imageUrl);
  const b = await post('pokemon-fuse', { pokemonA: a, pokemonB: { ...a, id: 25, name: '皮卡丘' } });
  assert.ok(b.isFusion && b.id < 0 && b.id !== a.id);
  assert.equal(b.fusionParents.idA, a.id);
  assert.equal(b.fusionParents.idB, 25);
  response = () =>
    Response.json(
      {
        error: { code: 400, message: 'INVALID_ARGUMENT provider-private-marker', status: 'INVALID_ARGUMENT' },
      },
      { status: 400 },
    );
  const error = await post('oak', { message: '服务异常' }, 503);
  assert.doesNotMatch(error.error, /provider-private-marker|placeholder/);
  console.log(
    'OK local stub, input validation, history, empty replies, provider failures, custom profiles, fusion identities',
  );
} finally {
  globalThis.fetch = request;
  server.close();
}
