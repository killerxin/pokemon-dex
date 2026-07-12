/**
 * Vercel Serverless Function — Get PTCG card detail via external APIs.
 */
export default async (req: any, res: any) => {
  const { setCode, cardIndex, isEnglish } = req.query;
  if (!setCode || typeof setCode !== 'string' || !cardIndex || typeof cardIndex !== 'string') {
    return res.status(400).json({ error: 'Missing setCode or cardIndex' });
  }

  // English detail via pokemontcg.io
  if (isEnglish === 'true') {
    try {
      const r = await fetch(
        `https://api.pokemontcg.io/v2/cards?q=set.id:"${encodeURIComponent(setCode)}" number:"${encodeURIComponent(cardIndex)}"`
      );
      if (!r.ok) throw new Error(`pokemontcg.io status ${r.status}`);
      const json = await r.json();
      if (json.data?.length > 0) {
        const card = json.data[0];
        const t2l = (t: string): string => {
          const m: Record<string, string> = { Grass: 'G', Fire: 'R', Water: 'W', Lightning: 'L', Psychic: 'P', Fighting: 'F', Darkness: 'D', Metal: 'M', Dragon: 'N', Colorless: 'C' };
          return m[t] || 'C';
        };
        return res.json({
          code: 200,
          data: {
            name: card.name,
            nameEn: card.name,
            releaseDate: card.set?.releaseDate || '',
            setCode: card.set?.id || setCode,
            cardIndex: card.number || cardIndex,
            rarity: card.rarity || 'Common',
            artist: card.artist || 'Unknown',
            description: card.rules?.join('\n') || '',
            imageUrl: card.images?.large || card.images?.small,
            isEnglish: true,
            pokemonAttr: {
              hp: card.hp || '100',
              stage: card.subtypes?.[0] || 'Basic',
              energyType: t2l(card.types?.[0] || 'Colorless'),
              attack: card.attacks?.map((att: any) => ({
                cost: att.cost?.map((c: string) => t2l(c)).join('') || 'C',
                name: att.name,
                damage: att.damage || '',
                text: att.text || '',
              })) || [],
            },
            regulationLegal: { standard: card.legalities?.standard === 'Legal' },
            regulationMark: card.regulationMark || '',
          },
        });
      }
    } catch (_e) {
      // fall through to tcg.mik.moe
    }
  }

  // Fallback to tcg.mik.moe for CS/TC/JP
  try {
    const r = await fetch('https://tcg.mik.moe/api/v3/card/card-detail', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ setCode, cardIndex }),
    });
    if (!r.ok) throw new Error(`tcg.mik.moe status ${r.status}`);
    const data = await r.json();
    return res.json(data);
  } catch (e: any) {
    return res.status(500).json({ error: 'Detail fetch failed' });
  }
};
