import assert from 'node:assert/strict';
const base = (process.env.BASE_URL || 'http://127.0.0.1:4173') + '/api/ptcg-';
async function check(id, region) {
  const query = '?id=' + id + '&region=' + region;
  const list = [];
  for (let page = 1; ; page++) {
    assert.ok(page <= 50, 'pagination did not end');
    const result = await fetch(base + 'search' + query + '&page=' + page);
    const batch = await result.json();
    assert.ok(result.ok, batch.error);
    assert.equal(batch.fallback, undefined, '主卡库未响应，已切换备用来源 ' + batch.fallback);
    list.push(...batch.list);
    if (!batch.more) break;
  }
  console.log(id, region, 'records', list.length, 'with images', list.filter((c) => c.image).length);
  assert.ok(list.length);
  assert.equal(new Set(list.map((c) => c.id)).size, list.length);
  if (id === 25 && ['EN', 'JA'].includes(region)) {
    assert.ok(list.filter((c) => c.image).length > (region === 'JA' ? 300 : 230));
    assert.ok(list.some((c) => !c.number));
  }
  if (id === 25 && region === 'CS') {
    for (const key of ['151C:173', 'SMP:037', 'SSP:109', 'SVP:489'])
      assert.ok(
        list.some((c) => c.id === key),
        key,
      );
  }
  if (id === 25 && region === 'TC') {
    assert.ok(list.some((c) => c.id === 'M6a:017'));
    assert.ok(!list.some((c) => c.id === 'SV-P:098' || c.name === '拉帝亞斯'));
  }
  const card = list.find((c) => c.image) || list[0];
  if (region === 'CS' && id === 25) {
    const preview = await fetch(base + 'thumb?key=' + encodeURIComponent(card.id), {
      redirect: 'manual',
      signal: AbortSignal.timeout(15000),
    });
    assert.equal(preview.status, 200, '简中缩略图应直接返回图片');
    assert.equal(preview.headers.get('content-type'), 'image/webp');
    const bytes = Buffer.from(await preview.arrayBuffer());
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
    console.log('CS thumbnail', card.id, bytes.length, 'bytes');
  }
  const res = await fetch(base + 'detail' + query + '&key=' + encodeURIComponent(card.id));
  const d = await res.json();
  console.log(id, region, res.status, d.id, d.name, d.hp, d.error, d.description?.slice(0, 32));
  assert.equal(d.id, card.id);
  assert.equal(d.name, card.name);
  assert.ok(d.hp > 0);
  if (d.image) {
    const face = await fetch(d.image, { signal: AbortSignal.timeout(12000) });
    console.log(d.image, face.status, face.headers.get('content-type'));
    assert.ok(face.headers.get('content-type')?.startsWith('image/'));
    await face.arrayBuffer();
  }
}
for (const group of [
  [
    [25, 'CS'],
    [25, 'TC'],
    [25, 'JA'],
    [25, 'EN'],
  ],
  [
    [1, 'CS'],
    [6, 'CS'],
    [133, 'CS'],
  ],
]) {
  const results = await Promise.allSettled(group.map(([i, r]) => check(i, r)));
  for (const r of results)
    if (r.status === 'rejected') {
      console.error(r.reason.message);
      process.exitCode = 1;
    }
}
