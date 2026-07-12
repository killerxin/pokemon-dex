/**
 * Fetch missing MEGA evolution data from PokeAPI and append to mega_data.ts
 * Missing species: 15,18,65,80,103,105,115,127,208,229,308,310,319,321,323,334,354,380,381,428,460,475,531
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MEGA_FILE = path.join(__dirname, '..', 'src', 'data', 'mega_data.ts');

// PokeAPI form IDs for each missing mega (from known PokeAPI data)
const MISSING: Record<number, {formId:number;zhName:string;abilityZh:string}> = {
  15:  {formId:10090, zhName:'超级大针蜂', abilityZh:'适应力 (Adaptability)'},
  18:  {formId:10091, zhName:'超级大比鸟', abilityZh:'无防守 (No Guard)'},
  65:  {formId:10037, zhName:'超级胡地', abilityZh:'复制 (Trace)'},
  80:  {formId:10071, zhName:'超级呆河马', abilityZh:'硬壳盔甲 (Shell Armor)'},
  103: {formId:10175, zhName:'超级椰蛋树', abilityZh:'察觉 (Frisk)'},
  105: {formId:10174, zhName:'超级嘎啦嘎啦', abilityZh:'避雷针 (Lightning Rod)'},
  115: {formId:10039, zhName:'超级袋兽', abilityZh:'亲子爱 (Parental Bond)'},
  127: {formId:10047, zhName:'超级凯罗斯', abilityZh:'飞行皮肤 (Aerilate)'},
  208: {formId:10072, zhName:'超级大钢蛇', abilityZh:'沙之力 (Sand Force)'},
  229: {formId:10073, zhName:'超级黑鲁加', abilityZh:'太阳之力 (Solar Power)'},
  308: {formId:10076, zhName:'超级恰雷姆', abilityZh:'瑜伽之力 (Pure Power)'},
  310: {formId:10077, zhName:'超级雷电兽', abilityZh:'电气制造者 (Electric Surge)'},
  319: {formId:10078, zhName:'超级巨牙鲨', abilityZh:'加速 (Speed Boost)'},
  321: {formId:10136, zhName:'超级吼鲸王', abilityZh:'压迫感 (Pressure)'},
  323: {formId:10079, zhName:'超级喷火驼', abilityZh:'固拉多之力 (Desolate Land)'},
  334: {formId:10080, zhName:'超级七夕青鸟', abilityZh:'妖精皮肤 (Pixilate)'},
  354: {formId:10081, zhName:'超级诅咒娃娃', abilityZh:'恶作剧之心 (Prankster)'},
  428: {formId:10088, zhName:'超级长耳兔', abilityZh:'胆量 (Scrappy)'},
  460: {formId:10089, zhName:'超级暴雪王', abilityZh:'降雪 (Snow Warning)'},
  475: {formId:10087, zhName:'超级艾路雷朵', abilityZh:'正义之心 (Justified)'},
  531: {formId:10270, zhName:'超级差不多娃娃', abilityZh:'治愈之心 (Heal Heart)'},
};

const TYPE_MAP: Record<string,string> = {
  normal:'Normal',fire:'Fire',water:'Water',electric:'Electric',grass:'Grass',
  ice:'Ice',fighting:'Fighting',poison:'Poison',ground:'Ground',flying:'Flying',
  psychic:'Psychic',bug:'Bug',rock:'Rock',ghost:'Ghost',dragon:'Dragon',
  dark:'Dark',steel:'Steel',fairy:'Fairy',
};

async function main() {
  const lines = fs.readFileSync(MEGA_FILE, 'utf8').split('\n');
  // Find insertion point: before last `};` or at end
  let insertIdx = lines.length - 2;
  for (let i = lines.length-1; i>=0; i--) {
    if (lines[i].trimEnd() === '};') { insertIdx = i; break; }
  }

  const newEntries: string[] = [];
  let succeed = 0;
  let failed = 0;

  for (const [baseId, info] of Object.entries(MISSING)) {
    try {
      const r = await fetch(`https://pokeapi.co/api/v2/pokemon/${info.formId}`, {
        signal: AbortSignal.timeout(15000),
        headers: { 'User-Agent': 'pokemon-dex-gen/1.0' },
      });
      if (!r.ok) { failed++; console.error(`  #${baseId} fetch failed`); continue; }
      const d = await r.json();
      const types = d.types?.map((t:any) => TYPE_MAP[t.type.name] || t.type.name) || ['Normal'];
      const stat = (name:string) => d.stats?.find((s:any)=>s.stat.name===name)?.base_stat ?? 0;
      const ability = d.abilities?.[0]?.ability?.name || 'unknown';
      const height = (d.height / 10).toFixed(1);
      const weight = (d.weight / 10).toFixed(1);

      newEntries.push(`  ${baseId}: [`);
      newEntries.push(`    {`);
      newEntries.push(`      id: ${info.formId},`);
      newEntries.push(`      name: '${info.zhName}',`);
      newEntries.push(`      nameEn: 'Mega ${d.name.replace('-mega','').replace(/-/g,' ').replace(/^./,c=>c.toUpperCase())}',`);
      newEntries.push(`      types: [${types.map((t:string)=>`'${t}'`).join(',')}],`);
      newEntries.push(`      stats: {hp:${stat('hp')},attack:${stat('attack')},defense:${stat('defense')},spAtk:${stat('special-attack')},spDef:${stat('special-defense')},speed:${stat('speed')}},`);
      newEntries.push(`      height: ${height},`);
      newEntries.push(`      weight: ${weight},`);
      newEntries.push(`      ability: '${info.abilityZh}',`);
      newEntries.push(`      description: '${info.zhName}的力量。'`);
      newEntries.push(`    },`);
      newEntries.push(`  ],`);
      succeed++;
      await new Promise(r => setTimeout(r, 300));
    } catch (e) {
      failed++;
      console.error(`  #${baseId} error: ${e}`);
    }
  }

  // Insert before the closing `};`
  lines.splice(insertIdx, 0, ...newEntries);
  fs.writeFileSync(MEGA_FILE, lines.join('\n'), 'utf8');
  console.log(`Done! Added ${succeed} missing mega forms. Failed: ${failed}`);
}

main();
