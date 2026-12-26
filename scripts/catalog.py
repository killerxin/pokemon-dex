"""Build the checked-in catalog from PokeAPI CSVs and the author's Chinese dex."""
import csv,json,sys,collections,re,pathlib
def rows(table):
 with open('.cache/'+table+'.csv',encoding='utf-8-sig') as f: yield from csv.DictReader(f)
def write(path,data):
 with open(path,'w',encoding='utf8') as f: json.dump(data,f,ensure_ascii=False,separators=(',',':'))
types='- Normal Fighting Flying Poison Ground Rock Bug Ghost Steel Fire Water Grass Electric Psychic Ice Dragon Dark Fairy'.split()
def labels(table,idkey,lang='12',value='name'):
 return {int(r[idkey]):r[value] for r in rows(table) if r['local_language_id']==lang}
base=pathlib.Path(sys.argv[1])
dex={int(d['zukan_id']):d for d in json.loads((base/'pokemon_dex.json').read_text()) if not int(d['zukan_sub_id'])}
zh={int(d['zukan_id']):d['name_zh'] for d in json.loads((base/'pokemon_data.json').read_text())}
en=labels('pokemon_species_names','pokemon_species_id','9')
gens={int(r['id']):int(r['generation_id']) for r in rows('pokemon_species')}
names=labels('ability_names','ability_id')
eng=labels('ability_names','ability_id','9')
desc={a['name_zh']:a['description'] for d in json.loads((base/'pokemon_abilities.json').read_text()) for a in d['abilities']}
forms=collections.defaultdict(list)
stats=collections.defaultdict(dict)
abilities=collections.defaultdict(list)
elements=collections.defaultdict(list)
for r in rows('pokemon_stats'): stats[int(r['pokemon_id'])][int(r['stat_id'])]=int(r['base_stat'])
for r in rows('pokemon_types'): elements[int(r['pokemon_id'])].append(types[int(r['type_id'])])
for r in rows('pokemon_abilities'):
 k=int(r['ability_id'])
 abilities[int(r['pokemon_id'])].append([names.get(k) or eng[k],r['is_hidden']=='1'])
labels_zh=labels('pokemon_form_names','pokemon_form_id','12','form_name')
formNames={int(r['pokemon_id']):labels_zh.get(int(r['id'])) for r in rows('pokemon_forms') if r['is_default']=='1'}
group_gen={r['id']:int(r['generation_id']) for r in rows('version_groups')}
form_gen={int(r['pokemon_id']):group_gen[r['introduced_in_version_group_id']] for r in rows('pokemon_forms') if r['is_default']=='1'}
catalog=[]
extras={}
for p in rows('pokemon'):
 i=int(p['id']); j=int(p['species_id']); slug=p['identifier']
 st=[stats[i][k] for k in range(1,7)]
 attrs=[elements[i],st,int(p['height'])/10,int(p['weight'])/10]
 if i==j:
  d=dex[j]
  catalog.append([j,d['name'] or zh[j],en[j],gens[j],*attrs,abilities[i][0][0]])
  extras[j]=[d['category'],d['pokedex_entries'][0],abilities[i]]
 else:
  kind='mega' if '-mega' in slug else 'gmax' if '-gmax' in slug else 'regional' if re.search('-(alola|galar|hisui|paldea)',slug) and not slug.endswith('-cap') else 'other'
  label=formNames.get(i) or slug.split('-',1)[-1].replace('-',' ').title()
  label={'Rock Star':'摇滚巨星','Belle':'贵妇','Pop Star':'偶像','Phd':'博士','Libre':'摔角手','Cosplay':'换装','Starter':'搭档','Battle Bond':'牵绊变身','Own Tempo':'我行我素','O Totem':'霸主','Totem':'霸主','Totem Alola':'阿罗拉霸主','Totem Disguised':'霸主 · 画皮','Totem Busted':'霸主 · 现形'}.get(label,label)
  if 10264<=i<=10271:label=['制限形态','疾驰形态','破浪形态','乘风形态','低功率模式','行驶模式','浮水模式','滑翔模式'][i-10264]
  if kind=='gmax':label='超极巨化'+{'urshifu-single-strike-gmax':' · 一击流','urshifu-rapid-strike-gmax':' · 连击流','toxtricity-amped-gmax':' · 高调','toxtricity-low-key-gmax':' · 低调'}.get(slug,'')
  suffix={10178:'伽勒尔',10118:'群聚变形',10314:'雄性',10326:'雌性',10318:'500 年前的颜色',10322:'上弓姿势',10323:'下垂姿势',10324:'平挺姿势'}
  if 10130<=i<=10135:label+=' · '+['橙色','黄色','绿色','浅蓝色','蓝色','紫色'][i-10130]
  if i in suffix:label+=' · '+suffix[i]
  forms[j].append([i,label,kind,form_gen.get(i,gens[j]),*attrs,abilities[i]])
assert [row[0] for row in catalog]==list(range(1,1026)) and len(set(row[1] for row in catalog))==1025
# Regional numbers are version-specific. Both Unova editions start at 000.
regional=collections.defaultdict(dict)
for r in rows('pokemon_dex_numbers'):
 k=int(r['pokedex_id'])
 if k in (2,3,4,5,6,7,8,9,12,13,14,15,16,21,26,27,28,29,30,31,32,33,34,35):
  regional[k][int(r['pokedex_number'])]=int(r['species_id'])
dexes={}
for k,nums in sorted(regional.items()):
 start=min(nums)
 order=[nums[n] for n in range(start,max(nums)+1)]
 assert len(order)==len(set(order)) and all(1<=i<=len(catalog) for i in order)
 dexes[k]=[start,order]
assert len(dexes)==24
write('src/data/regional.json',dexes)
write('src/data/formData.json',forms)
write('src/data/catalog.json',catalog)
write('src/data/profiles.json',dict(extras=extras,descriptions=desc))
print('catalog',len(catalog),'variants',sum(map(len,forms.values())))
# Keep moves in distinct game versions. Never infer a move from a species type.
games={25:'朱／紫',24:'传说 阿尔宙斯',23:'晶灿钻石／明亮珍珠',20:'剑／盾',19:'皮卡丘／伊布',18:'究极之日／究极之月',16:'欧米伽红宝石／阿尔法蓝宝石',14:'黑２／白２',10:'心金／魂银',9:'白金',6:'绿宝石',4:'水晶版',1:'红／蓝'}
moves=collections.defaultdict(lambda:collections.defaultdict(list))
for r in rows('pokemon_moves'):
 g=int(r['version_group_id']); m=int(r['pokemon_move_method_id'])
 if g in games and m in (1,2,3,4):
  moves[int(r['pokemon_id'])][g].append([int(r['move_id']),m,int(r['level'])])
zhmov=labels('move_names','move_id')
enmov=labels('move_names','move_id','9')
skills={int(r['id']):[zhmov.get(int(r['id'])) or enmov.get(int(r['id'])) or r['identifier'],types[int(r['type_id'])] if int(r['type_id'])<len(types) else '',r['power'],r['accuracy'],r['pp'],r['damage_class_id']] for r in rows('moves')}
write('src/data/skills.json',dict(games=games,skills=skills))
shards=collections.defaultdict(dict)
for i,versions in moves.items():
 shards[i//25][i]={g:sorted({tuple(a) for a in v},key=lambda x:(x[1],x[2],x[0])) for g,v in versions.items()}
for idx,shard in shards.items():write('public/data/moves-'+str(idx)+'.json',shard)
print('species with moves',sum(i<=1025 for i in moves),'missing',sorted(set(range(1,1026))-set(moves))[:30])
