"""Join evolution records by form ID, then map to Pokémon IDs used by the artwork."""
import collections
import csv
import json
from pathlib import Path

data = Path('src/data')

def rows(name):
    with open('.cache/' + name + '.csv', encoding='utf-8-sig') as f:
        yield from csv.DictReader(f)

def write(name, obj):
    (data/name).write_text(json.dumps(obj, ensure_ascii=False, separators=(',', ':')),encoding='utf8')

catalog = json.loads((data/'catalog.json').read_text())
forms = json.loads((data/'formData.json').read_text())
skills = json.loads((data/'skills.json').read_text())['skills']
parents = {int(p['id']): int(p['evolves_from_species_id'] or 0) for p in rows('pokemon_species')}
art = {f['id']: int(f['pokemon_id']) for f in rows('pokemon_forms')}
items = {i['item_id']: i['name'] for i in rows('item_names') if i['local_language_id']=='12'}
times = {'day':'白天', 'night':'夜晚', 'dusk':'黄昏', 'full-moon':'满月夜'}
regions = {'7':'阿罗拉','8':'伽勒尔','9':'洗翠'}
def form_id(species, key):
    if not key or art[key] == species:
        return 0
    assert art[key] in {f[0] for f in forms[str(species)]}, (species, key)
    return art[key]

def method(r, dest):
    trigger = int(r['evolution_trigger_id'])
    if trigger == 5:
        return '携带糖饰旋转 · 花色随条件变化'
    parts = []
    if r['region_id']:
        parts.append(regions[r['region_id']])
    if r['gender_id']:
        parts.append('雌性' if r['gender_id']=='1' else '雄性')
    if r['nature_bitmask']:
        parts.append('依性格分支')
    if r['time_of_day']:
        parts.append(times[r['time_of_day']])
    if r['trigger_item_id']:
        parts.append(items[r['trigger_item_id']])
    if r['held_item_id']:
        parts.append('携带'+items[r['held_item_id']])
    if r['minimum_happiness']:
        parts.append('高亲密度')
    if r['minimum_affection']:
        parts.append('友好度 ≥ '+r['minimum_affection'])
    if r['minimum_beauty']:
        parts.append('美丽度 ≥ '+r['minimum_beauty'])
    if r['known_move_id']:
        parts.append('学会'+skills[r['known_move_id']][0])
    if r['known_move_type_id']=='18':
        parts.append('学会妖精属性招式')
    if r['relative_physical_stats']:
        parts.append({'0':'攻击＝防御','1':'攻击＞防御','-1':'攻击＜防御'}[r['relative_physical_stats']])
    if r['party_species_id']:
        parts.append('队伍中有'+catalog[int(r['party_species_id'])-1][1])
    if r['party_type_id']=='17':
        parts.append('队伍中有恶属性宝可梦')
    if r['trade_species_id']:
        parts.append('与'+catalog[int(r['trade_species_id'])-1][1])
    if r['location_id'] and trigger!=9:
        parts.append({470:'青苔岩附近',471:'冰岩附近',740:'拉纳基拉山'}.get(dest,'特殊磁场'))
    if r['needs_overworld_rain']=='1':
        parts.append('下雨时')
    if r['turn_upside_down']=='1':
        parts.append('倒置设备')
    if r['needs_multiplayer']=='1':
        parts.append('连接圈中')
    if r['minimum_steps']:
        parts.append('同行'+r['minimum_steps']+'步')
    if r['used_move_id']:
        style={11:'迅疾',12:'刚猛'}.get(trigger,'')
        parts.append(style+'使用'+skills[r['used_move_id']][0]+' '+r['minimum_move_count']+'次')
    if r['minimum_level']:
        parts.append('Lv.'+r['minimum_level'])
    if trigger==1 and not r['minimum_level']:
        parts.append('升级')
    action={2:'连接交换',4:'土居忍士进化时留空位和精灵球',6:'恶之塔',7:'水之塔',8:'同一场对战击中要害 3 次',
            9:'受到至少 49 点伤害后经过特定石门',10:'对战中升级',13:'累计反作用力伤害 ≥ 294，期间未倒下',
            14:'升级' if dest==979 else '',15:'击败 3 只携带头领凭证的劈斩司令后升级',
            16:'收集 999 枚索财灵的硬币后升级',17:'Pokémon GO · 400 个美录坦的糖果'}.get(trigger)
    if action:
        parts.append(action)
    if r['percentage_chance']:
        parts.append(r['percentage_chance']+'%')
    return ' · '.join(parts)

edges = collections.defaultdict(list)
for r in rows('pokemon_evolution'):
    target=int(r['evolved_species_id'])
    parent=parents[target]
    assert parent
    start=form_id(parent,r['required_pokemon_form_id'])
    end=form_id(target,r['evolved_pokemon_form_id'])
    conditions=edges[parent,start,target,end]
    text=method(r,target)
    if text and text not in conditions:
        conditions.append(text)
assert set(t for p,f,t,e in edges)=={i for i,p in parents.items() if p}
write('evolutions.json',[[*key,methods] for key,methods in edges.items()])
# Ordinary Dynamax is a battle mechanic. Only include the Sword/Shield roster.
roster={int(m['pokemon_id']) for m in rows('pokemon_moves') if m['version_group_id']=='20' and int(m['pokemon_id'])<=898}
write('dynamax.json', sorted(roster-{888,889,890}))
print(len(edges), 'evolution paths;',len(roster-{888,889,890}),'Sword/Shield Dynamax candidates')

