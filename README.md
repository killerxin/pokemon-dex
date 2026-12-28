# 添の宝可梦图鉴 1.6.5

在 GitHub [master 的 da69014](https://github.com/killerxin/pokemon-dex/commit/da69014cdaa2dc74939afb7be695cc093b4c3522) 上迭代。该提交和 gh-pages 与对照的 [Vercel 页面](https://pokemon-dex-sandy.vercel.app/) 内容不同。叫声猜猜、像素显示和第十世代资料在此工作副本中重新实现。

## 本地运行

macOS 安装 Node.js 24 后，双击项目里的「启动宝可梦图鉴.command」即可打开图鉴。首次启动会安装依赖并构建。使用期间请保持终端窗口打开，按 Ctrl+C 停止服务，下次双击即可重新启动。

本次构建使用 Node.js 24。安装依赖并启动开发服务后，访问 [本机图鉴](http://127.0.0.1:4173/)。

```sh
npm ci
npm run dev
```

用下面的命令检查数据和类型，生成前端与本机生产服务。

```sh
npm run check
npm run lint
npm run build
npm start
```

本地开发和生产默认都使用 4173 端口，可用 PORT 指定不同端口。Vercel 使用 vercel.json 中的构建配置及 api 目录的函数。仅打开 index.html 或单独托管 dist 时无法提供服务端卡牌查询和 AI 功能。

- 点击顶部图鉴标题切换图鉴。全国模式按全国编号排序。24 套地区与版本图鉴按 [PokeAPI 图鉴编号表](https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_dex_numbers.csv) 排序，输入编号时按当前图鉴查询。地区模式筛选的是该地区图鉴收录的物种，详情页仍可查看其在其他作品中的形态。
- 特殊形态按形态登场世代和对应属性过滤，可以分别收藏。首页默认按物种统计，形态不会重复增加总数。
- 按 / 聚焦图鉴搜索，可用中英文名称或 #0025 这样的编号。点爱心收藏。组合筛选最多选两个属性。
- 详情页的爱心对应正在查看的形态。在收藏图鉴里取消收藏时，优先显示下一项，末尾回到上一项，全部移除后返回列表。
- 双星对比支持按 / 搜索、通过中英文名称或全国编号选择左右两侧，也可以直接搜索“阿罗拉六尾”“超级喷火龙X”等形态。点击立绘可打开对应详情。六项种族值共用刻度，合计单独计算。未公布种族值的条目暂不纳入对比。
- 战术阵容允许选择有种族值的形态，每个物种占一个队伍位置，最多六只。更换形态会原位替换队员，旧记录按基础形态读取。从队伍点开成员后可以按队伍顺序翻页。点选共同弱点、抗性或攻击属性可查看每位成员的防守倍率，计算仅考虑属性。手账会保留打卡时选择的同伴形态。
- 详情页顶部可按「上一只」「下一只」或键盘左右键浏览当前结果，包括尚未滚动到的条目。只搜到一项时会保留图鉴、排序和其他筛选，按去掉关键词后的列表浏览。通过进化链跳出当前图鉴时，改用全国顺序。关闭详情后保留原列表。
- 收藏、队伍、外观、原创记录、答题纪录和打卡保存在当前浏览器的本地存储中。换域名、设备或浏览器时不会自动同步。原版与此版使用相同的队伍和打卡键名。
- 实验室的本地查询支持名称、全国编号、已收录的形态和本机原创记录。AI 问答异常时尝试显示本地资料。AI 问答、原创和融合需要服务端 GEMINI_API_KEY。融合只提交所需资料，已保存的图片留在浏览器。请勿将密钥写入前端或提交到 Git。启用付费模型前应自行配置访问控制和用量上限。

## 卡册缓存

同一浏览器和站点会优先读取看过的卡册。目录按接口版本、宝可梦、语言和页序隔离。5 分钟内复用已完成的目录，之后再次进入时先显示旧内容、后台更新。简中分页中断可重试。刷新失败或只有备用数据时，保留已有主库记录。

- IndexedDB 最多保存 40 份目录（合计 6 MiB，最长 24 小时）和 120 张缩略图（合计 12 MiB，单张不超过 256 KiB）。按最近使用时间淘汰，容量按内容计算。
- 首排优先，后续按滚动位置加载。仅保存允许缓存的已浏览区域小图，简中最多 24 小时，其他来源最多 7 天。大图按需打开，备用目录不持久化。
- 浏览器可能自行清理缓存。存储不可用时继续联网查看。首次进入、未保存的卡图和卡面文字需要网络。此功能不提供整站离线访问。

## 数据与边界

- 进化链按起始与目标形态配对。游戏版本间存在差异，图中合并部分条件，纯外观差异可能共用同一条路径。特殊形态视图按独立立绘统计，普通极巨化通过形态菜单单独筛选。
- [极巨化](https://swordshield.pokemon.com/en-us/gameplay/pokemon-become-huge-dynamax/)使用基础插图，候选名单依据《剑／盾》招式数据推算，排除苍响、藏玛然特和无极汰那。此名单按物种整理，无法说明每个个体在所有规则下都能使用。[超极巨化](https://swordshield.pokemon.com/en-us/gameplay/gigantamax/)与[超级进化](https://legends.pokemon.com/en-au/mega-pokemon)单独展示。

- 《风与波》的[风风皮卡弟和波波皮卡妹](https://www.pokemon.co.jp/ex/winds_waves/sc/pokemon/202602_04/)共用皮卡丘全国编号，使用[官网](https://windswaves.pokemon.com/en-us/)提供的独立透明 PNG，留空未公布的数值、属性与招式。第十世代列表同时展示最初的搭档和这两只皮卡丘。
- 基础目录有 1,025 种宝可梦。按 PokeAPI 的 species_id 关联 326 个形态，按 generation_id 划分世代。额外三位[《风与波》最初的搭档](https://www.pokemon.co.jp/ex/winds_waves/sc/pokemon/)仅用英文名作内部键，未编入全国编号、种族值排名和组队。更新官方资料时改 src/data/pokemon.ts 并同步回归测试。
- [PokeAPI 数据表](https://github.com/PokeAPI/pokeapi/tree/master/data/v2/csv)、[进化路径和形态关联](https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_evolution.csv)和作者本地中文图鉴参数提供数值、形态、特性、进化和描述。招式记录按版本区分，招式参数为同一份当前快照。空缺数据直接提示，保留在仓库中的旧生成器不再用于网页。
- 图鉴缩略图来自 [PokeAPI sprites](https://github.com/PokeAPI/sprites)，叫声来自 [PokeAPI cries](https://github.com/PokeAPI/cries)。水上形态配图取自[《朱／紫》官网](https://www.pokemon.co.jp/ex/sv/sc/story/220803_04/)。本项目为非官方爱好者图鉴，素材及品牌版权归各自权利人。
- 打开 PTCG 卡牌标签后，自动查询各页的实体卡目录，滚动到附近才请求卡图。点击卡牌放大，此时方向键只切换卡牌。按 Esc 回到原来的卡册位置。卡包和卡号可以组合搜索，例如 SMP-037。
- 简中使用 [Cryst 卡库](https://tcg.mik.moe/)，按宝可梦卡类型、简中卡包、卡号、物种名及形态后缀核对。卡图使用站内 WebP 预览。首批目录连接失败时，尝试读取 CardCorpus 的 zh-hans 索引。后续页失败可重试该页，避免在同一列表中混用不同来源的编号。
- 繁中、日文和英文使用 [CardCorpus](https://github.com/cardcorpus/pokemon-card-dataset) 的 zh-hant、japanese 和 english 目录。项目核对实际印刷语言、物种、卡包和卡片标识，匹配搜索别名，并对属性及阶段做本地化。卡面无编号时保留该记录，缺图或缺文字时不借用其他版本。同一编号下的不同闪膜不单独计数。日文和英文目录未响应时尝试用 [TCGdex](https://tcgdex.dev/) 精确查询物种编号。备用来源会在界面标明，第三方卡库的覆盖随更新变化。
- CardCorpus 数据整理工作 © 2026 The CardCorpus Authors，依 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用。授权范围、商标及卡图和卡面文字的权利归属见 [CardCorpus NOTICE](https://github.com/cardcorpus/pokemon-card-dataset/blob/main/NOTICE)。
- 日常运行使用仓库内已有资源。需更新数据时，先运行 node scripts/sources.mjs，再运行 python3 scripts/catalog.py 指向包含 pokemon_dex.json、pokemon_data.json、pokemon_abilities.json 的目录。之后运行 python3 scripts/evolutions.py 更新进化路径。缩略图可用 node scripts/thumbnails.mjs 补齐，模式图与音频可用 node scripts/media.mjs 补齐，转换叫声时使用 FFmpeg。

## 测试

`npm run verify` 会检查类型、版本一致性和数据，并执行生产构建。`npm run test:lab` 通过本机模拟响应测试实验室接口。准备好 Playwright Chromium 并启动图鉴服务后，可用 `npm run test:ui` 运行完整浏览器回归，或单独运行下列测试。

```sh
npm test
CARDS=1 npm test
node scripts/live-cards.mjs
node scripts/inspect.mjs
node scripts/test-dex.mjs
node scripts/test-evolution.mjs
node scripts/test-navigation.mjs
npm run test:detail
node scripts/test-recovery.mjs
node scripts/test-album.mjs
npm run test:cards
node scripts/measure-album.mjs
node scripts/test-compare.mjs
node scripts/test-team.mjs
node scripts/test-lab.mjs
```

详情面板测试会从图鉴搜索进入详情，测量标签切换、延迟加载和旋屏前后的布局，并检查滚动、触控和键盘焦点。默认使用 Chromium。安装 WebKit（`npx playwright install webkit`）后，可运行 `npm run test:detail -- --webkit` 复核。

可用 BASE_URL 指向另一端口的本地服务。浏览器测试在隔离存储下运行，检查 7 个模块和 9 种视口。对比与队伍模块额外检查 10 和 11 种宽度。带 CARDS 的测试和 live-cards 会访问外部卡库，记录样本随卡库更新发生变化。测试截图写入 .test-results。


## 版本记录

从 v1.3.0 起，本地 Git 使用与版本号对应的提交和带注释的标签。更新时一并维护 package.json、package-lock.json、src/data/version.ts、README.md 和 CHANGELOG.md。运行 `npm run lint`、`npm run check`、`npm run build` 及相关界面测试后建立版本标签。使用 `git log --oneline --decorate` 查看本地记录。源码包由对应标签导出，不包含缓存、密钥、依赖或测试截图。

卡册测试使用独立浏览器上下文与模拟响应。运行 `node scripts/test-card-cache.mjs --webkit` 和 `node scripts/test-card-store.mjs --webkit` 可复核 WebKit。测速脚本支持同样的参数，固定目录延迟 700 毫秒、缩略图延迟 350 毫秒，输出三轮从点击到列表和卡图就绪的中位数，不能代表真实外网速度。
