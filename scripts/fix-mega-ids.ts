/**
 * Fix wrong Mega PokeAPI IDs in mega_data.ts
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MEGA_FILE = path.join(__dirname, '..', 'src', 'data', 'mega_data.ts');

const FIXES: Record<number, {formId:number;zhName:string;abilityZh:string}> = {
  18:  {formId:10073, zhName:'超级大比鸟', abilityZh:'无防守 (No Guard)'},
  310: {formId:10055, zhName:'超级雷电兽', abilityZh:'电气制造者 (Electric Surge)'},
  319: {formId:10070, zhName:'超级巨牙鲨', abilityZh:'加速 (Speed Boost)'},
  323: {formId:10087, zhName:'超级喷火驼', abilityZh:'终结之地 (Desolate Land)'},
  354: {formId:10056, zhName:'超级诅咒娃娃', abilityZh:'恶作剧之心 (Prankster)'},
  460: {formId:10060, zhName:'超级暴雪王', abilityZh:'降雪 (Snow Warning)'},
  475: {formId:10068, zhName:'超级艾路雷朵', abilityZh:'正义之心 (Justified)'},
  531: {formId:10069, zhName:'超级差不多娃娃', abilityZh:'治愈之心 (Heal Heart)'},
};

const TYPE_MAP: Record<string,string> = {
  normal:'Normal',fire:'Fire',water:'Water',electric:'Electric',grass:'Grass',
  ice:'Ice',fighting:'Fighting',poison:'Poison',ground:'Ground',flying:'Flying',
  psychic:'Psychic',bug:'Bug',rock:'Rock',ghost:'Ghost',dragon:'Dragon',
  dark:'Dark',steel:'Steel',fairy:'Fairy',
};

async function main() {
  let txt = fs.readFileSync(MEGA_FILE, 'utf8');

  for (const [baseId, info] of Object.entries(FIXES)) {
    try {
      const r = await fetch(`https://pokeapi.co/api/v2/pokemon/${info.formId}`, {
        signal: AbortSignal.timeout(15000),
        headers: { 'User-Agent': 'pokemon-dex-gen/1.0' },
      });
      if (!r.ok) { console.error(`  #${baseId} fetch failed`); continue; }
      const d = await r.json();
      const types = d.types?.map((t:any) => TYPE_MAP[t.type.name] || t.type.name) || ['Normal'];
      const stat = (name:string) => d.stats?.find((s:any)=>s.stat.name===name)?.base_stat ?? 0;
      const height = (d.height / 10).toFixed(1);
      const weight = (d.weight / 10).toFixed(1);

      const enName = String(d.name).replace('-mega','').replace(/-/g,' ').replace(/^./,c=>c.toUpperCase()).replace(/\s+/g,' ');

      const block = `  ${baseId}: [\n    {\n      id: ${info.formId},\n      name: '${info.zhName}',\n      nameEn: 'Mega ${enName}',\n      types: [${types.map((t:string)=>`'${t}'`).join(',')}],\n      stats: {hp:${stat('hp')},attack:${stat('attack')},defense:${stat('defense')},spAtk:${stat('special-attack')},spDef:${stat('special-defense')},speed:${stat('speed')}},\n      height: ${height},\n      weight: ${weight},\n      ability: '${info.abilityZh}',\n      description: '${info.zhName}的力量。'\n    },\n  ],`;

      // Replace existing block for this species
      const re = new RegExp(`\\s+${baseId}:\\s*\\[\\n[\\s\\S]*?\\n\\s+\\],`);
      if (re.test(txt)) {
        txt = txt.replace(re, `\n${block}`);
        console.log(`  Updated #${baseId}`);
      } else {
        // Insert before closing `};`
        const idx = txt.lastIndexOf('};');
        txt = txt.slice(0, idx) + block + '\n' + txt.slice(idx);
        console.log(`  Added #${baseId}`);
      }
      await new Promise(r => setTimeout(r, 300));
    } catch (e) {
      console.error(`  #${baseId} error: ${e}`);
    }
  }

  fs.writeFileSync(MEGA_FILE, txt, 'utf8');
  console.log('Done!');
}

main();
