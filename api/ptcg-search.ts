/**
 * Vercel Serverless Function — Search PTCG cards via external APIs.
 * Replaces the Express route in server.ts for static Vercel deployments.
 */
export default async (req: any, res: any) => {
  const { name, nameEn, region = 'CS' } = req.query;
  if (!name || typeof name !== 'string') {
    return res.status(400).json({ error: 'Missing name parameter' });
  }
  const targetRegion = (region as string).toUpperCase();

  // EN → pokemontcg.io
  if (targetRegion === 'EN' && nameEn) {
    try {
      const r = await fetch(`https://api.pokemontcg.io/v2/cards?q=name:"${encodeURIComponent(nameEn)}"&pageSize=60`);
      if (!r.ok) throw new Error(`pokemontcg.io status ${r.status}`);
      const json = await r.json();
      const list = (json.data || []).map((card: any) => ({
        setCode: card.set.id,
        cardIndex: card.number,
        cardName: card.name,
        rarity: card.rarity || 'Common',
        artist: card.artist || 'Unknown',
        imageUrl: card.images?.small || card.images?.large,
        isEnglish: true,
        region: 'EN',
      }));
      return res.json({ code: 200, msg: 'success', data: { list } });
    } catch (e: any) {
      // fall through to tcg.mik.moe
    }
  }

  // CS / TC / JA → tcg.mik.moe
  try {
    const r = await fetch('https://tcg.mik.moe/api/v3/card/card-basic-search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        searchText: name,
        exact: false,
        unique: true,
        page: 1,
        pageSize: 100,
      }),
    });
    if (!r.ok) {
      return res.json({ code: 200, msg: 'mik.moe unavailable', data: { list: [] } });
    }
    const json = await r.json();
    if (json.code === 200 && json.data?.list) {
      json.data.list = json.data.list.map((card: any) => ({
        ...card,
        region: guessRegion(card.setCode || ''),
      }));
    }
    return res.json(json);
  } catch (e: any) {
    return res.json({ code: 200, data: { list: [] } });
  }
};

function guessRegion(setCode: string): string {
  if (!setCode) return 'JP';
  const s = setCode.replace(/[^A-Za-z]/g, '').toLowerCase();
  if (['sm', 'swsh', 'sv', 'xy', 'bw', 'dp', 'pl', 'hgss', 'pop', 'np', 'dv'].some((p) => s.startsWith(p))) return 'EN';
  if (setCode.endsWith('C') || setCode.endsWith('CS')) return 'CS';
  if (setCode.endsWith('F') || setCode.endsWith('TC')) return 'TC';
  return 'JP';
}
