# 小小探索岛

爸爸为 7 岁女儿手选的儿童科普与音乐探索岛——单文件零构建 PWA，基于 B 站官方嵌入播放器，所有标题与引导均配预录自然中文语音，让孩子不用识很多字也能自己听、自己逛、离开屏幕去动手试。

- **在线体验**：https://madkyotiger.github.io/little-explorer/
- **分支约定**：`live` 为线上正式分支（GitHub Pages 部署源）；`main` 为日常开发与每周自动巡检分支（推送 `main` 不会直接上线）；`v2` 为早期版本归档。

---

## 设计原则

- **100% 手选，零推荐算法**：没有信息流、没有自动连播、没有上滑刷下一条。每条视频都经 B 站公开接口核验免费可看，并由家长人工复核画面与封面。
- **有世界和角色，没有“账本”**：不做积分、连续打卡、完成率进度条、解锁徽章或分类上锁；驱动孩子的是好奇心、扮演与惊喜，留下的痕迹来自“她亲手做了什么”，而不是“她刷了多少条”。
- **低龄友好，语音优先**：采用明亮活泼的「晴空魔法探索岛」水彩绘本风与离线子集化圆润字体（站酷快乐体、霞鹜文楷 Lite、Fredoka），弱化识字门槛；全站标题、线下小卡、欢迎语与向导提示共配备 **212 条**预录自然女声（`zh-CN-XiaoxiaoNeural`，原速原调），点黄色小喇叭即可收听。

---

## 8 大主题展厅

当前共收录 **131 条**视频（单集 92 条 + 分 P／番剧单集 39 条）、**28 只**每日轮换小客人、**24 张**线下“我想试试”小卡（每展厅 3 张）与 **37 条**播完线索纸条：

| 展厅 | 数据分类 / 路由 | 条数 | 场景视觉与小互动 | 代表内容 |
|---|---|---:|---|---|
| **动物医院** | `小动物医生` / `#place/vet` | 13 | 蜜桃奶油无缝软木照片墙、彩色图钉与波点胶带 | 宠物医生日常、动物园兽医、小雪豹体检、熊猫量血压、给河马刷牙 |
| **动物园** | `动物世界` / `#place/zoo` | 12 | 蜜桃奶油无缝软木照片墙、彩色图钉与波点胶带 | 小熊猫与浣熊、鸭嘴兽、变色龙、水豚、水獭、猫咪、企鹅、深海发光生物、海豚（TED-Ed） |
| **微观世界** | `细菌和病毒` / `#place/lab` | 18 | 人鱼蓝培养皿、可戳破的漂浮彩色肥皂泡泡 | 细菌与病毒科普、噬菌体、酸奶益生菌、蛀牙、创可贴、霉菌、4K 草履虫、显微镜世界、神奇校车 |
| **恐龙谷** | `恐龙和古生物` / `#place/dino` | 11 | 暖桃杏色砂岩峡谷与标本牌 | 霸王龙、羽王龙、蛮龙、贝贝龙、邓氏鱼、化石形成、地球 46 亿年、寒武纪与古生物餐厅 |
| **游泳湾** | `游泳` / `#place/swim` | 11 | 阳光水彩泳池、小黄鸭、点水面漾开波纹 | 奥运游泳与花样游泳夺冠、漂浮原理、蛙泳／自由泳换气、仰漂站立、下水前热身 |
| **舞台** | `爵士舞` / `#place/stage` | 22 | 玫紫梦幻剧场、彩虹串灯、星星打拍器、多排金色挂绳 | 街头钢琴即兴／四手联弹／斗琴、少儿爵士舞与齐舞展演、芭蕾足尖与转圈科普 |
| **云上山海** | `山海经` / `#place/myth` | 26 | 朝霞蜜桃青绿长卷、红流苏“上次看到”书签 | 《给孩子的山海经》（20）、《经典老动画》（5）、《山海经奇》（1） |
| **英语小剧场** | `英文动画` / `#place/english` | 18 | 星空靛蓝露天放映场、彩色 35mm 胶片带、系列筛选 | 《彼得兔的故事》（8）、《海底小纵队》（6）、《神奇校车》（4） |

> [!NOTE]
> 为兼容既有本地收藏与家长面板保存的自定义视频，**舞台**展厅在数据层沿用内部 `category` 键名 `爵士舞`，实际内容已涵盖街头钢琴即兴合奏与少儿爵士舞。

---

## 孩子端体验

- **昼夜天光与全岛彩蛋**：小岛随真实时间在晨光、日光、晚霞、星空夜灯间柔和过渡（也可点左上角 `天光` 手动切换）；内置 Web Audio 合成拟音与粒子特效——点草地随机开出小花并弹奏五声音阶、点白云飘落小心心、点海湾小黄鸭嘎嘎转圈、碰蕨叶飞出七只彩蝶、点铅笔画彩虹星星。
- **语音小向导**：左下角小向导（桌面与 iPad 横屏从底边立体探出招手，手机竖屏收进阳光金圆徽章）随时陪伴，轻点即可轮播 10 条预录语音提示（`audio/line-guide0.mp3`～`line-guide9.mp3`），引导孩子发现岛上的互动与新内容。
- **今日来客（草莓粉火漆信）**：每天 1 只小动物趴在系金丝带的草莓粉信封上探头来访（28 只轮换，约四周不重样）；轻敲 3 下（`敲 → 咚 → 开`）拆开信纸听它提问，对应视频里就藏着答案，看完还能直接录一句回信并盖上“已回信”邮戳。
- **挖化石 & 转转看**：沙滩边摆着每日砂岩化石（在 `<canvas>` 上刷开泥土挖出今日惊喜视频）和彩色指针罗盘“转转看”（随机抽一条有趣视频并自动朗读标题）；完全自愿，不点也没有任何损失。
- **我想试试（把好奇带回线下）**：每个展厅底部都有一张锯齿邮票入口，随机抽出一张线下动手小卡（共 24 张），做到后可拍照贴进探索本，且绝不与“换取看视频时长”挂钩。
- **双页硬壳探索本**：左页是贴着和纸胶带的拍立得相册（支持放大查看、关联对应小卡与手盖树叶／爪印／星星火漆章），右页是带动态波形的录音磁带与“我想知道”漂流瓶（最长 1 分钟），底部是收藏小胶片；删除作品采用温柔的站内确认弹层。
- **上新置顶、轻痕迹与单张线索**：新加入的视频自动排在非系列展厅前列（家长面板手动添加的视频始终排在首位），未看前带「上新」角标，看完自动隐去；播完仅留极轻的 `看过啦` / `上次看到` 印记；回答孩子提问的视频会在展厅顶部呈现“爸爸为你找到啦”火漆特快明信片；播完遮罩最多递出 1 张“顺藤摸瓜”线索纸条（来自 `clues` 或同系列下一集）。

---

## 家长端守护与控制面板

- **温和计时与萤火虫休息页**：默认每段 **30 分钟**（含 3 分钟宽限，绝不半路打断正在看的视频）、休息 **10 分钟**，工作日每天 **30 分钟**、周末每天 **90 分钟**。播放页采用柔和的黄铜沙漏条（轻点可切换精确剩余分钟数）；到点进入日落呼吸光晕与逐颗点亮的萤火虫休息页（全天用完切换为晚安草地）；孩子也可随时点首页右上角 **`歇一歇`** 进入 1 分钟 5 颗萤火虫的主动放松小憩（不锁定视频）。
- **防跳出 B 站与防刷推荐**：iPad／电脑桌面端播放器启用 `sandbox`（禁止弹窗跳出），点标题、UP 主头像或画面均留在站内（手机端因 B 站 H5 播放器在 `sandbox` 下会黑屏而未启用）；播放页底部 **`给大人看（来源与外链）`** 默认折叠，其中的 B 站外链需**长按 1.5 秒**才会显露；视频临近结束时自动弹出自绘“看完啦”遮罩盖住片尾推荐，并在 **20 秒**后移除播放器 `iframe`。
- **PIN 锁控制面板**（首页右上角锁形 **`大人`**，路由 `#grownup`）：首次进入设置 4 位密码（存本机 `island-pin-v1`），离开即重新上锁，采用与孩子画面区隔的系统设置风格：
  - **观看时长与临时加时**：用加减按钮调整单段、休息、工作日与周末时长（即改即存），或一键“今天加 15 分钟”／“结束休息”。
  - **本机增删视频**：按展厅填入 B 站链接或 BV 号（支持 `?p=` 分 P 与番剧 `ep` 号；`b23.tv` 短链接需先在浏览器打开再复制完整地址）、儿童标题、分钟数与可选“点播”问题，保存在本机 `island-custom-v1`（封面使用地点横幅 `assets/place-*.webp`，标题由系统中文语音朗读）。
  - **私人档案备份（可选，默认关闭）**：照片与录音默认仅以 `ArrayBuffer` 存于本机 IndexedDB `island-book-2`（兼容 iPad Safari），不联网上传。若家里电脑配有个人 Tailscale HTTPS 备份服务，填入地址（存 `island-archive-url-v1`，不写进公开代码）后开启**单向增量上传**（`POST /api/work`、`POST /api/state`、`GET /api/ping`）；孩子在探索本删掉的作品服务端不会删除，目前暂不支持从服务端自动拉回恢复。
  - **使用摘要与手动更新**：支持一键导出或复制匿名使用摘要 JSON（仅含观看统计与作品文字清单，不含密码、照片与录音文件），以及点击 **「检查更新」** 立即拉取线上新版本。

---

## 离线缓存、自动更新与 iPad 须知

- **核心壳秒级激活**：`sw.js` 在 `install` 阶段**仅阻塞下载 4 个核心壳文件**（`index.html`、`data.js`、`manifest.webmanifest`、`favicon.ico`，共约 330 KB），通常 1 秒内即可激活新版；其余图片与语音按内容指纹（`?h=<sha1>`）在后台 6 并发静默补齐，并在访问时按需缓存（自动迁移旧缓存里未改动的文件；对 Safari 音频 `Range` 请求先存完整 `200` 响应再切片回 `206`；全部补齐后自动清理旧缓存）。
- **切回前台自动静默刷新**：注册启用 `updateViaCache: 'none'`，并在 `visibilitychange`（60 秒节流）、`pageshow`（bfcache 恢复）与 `online` 时自动检查更新。新版接管触发 `controllerchange` 后自动刷新页面；**若孩子正在看视频、在休息页、开着弹窗录音或在大人面板中**，刷新会自动挂起，待回到首页／展厅或关掉弹窗后再无感完成。

> [!IMPORTANT]
> **iPadOS 主屏幕图标的数据隔离**：在 iPadOS 16.4 及以上系统中，Safari **「添加到主屏幕」**生成的每个桌面图标都拥有**独立的本地存储沙盒**（彼此之间、以及与 Safari 普通标签页均不互通）。**直接删除桌面图标会一并清空该图标内的探索本照片、录音、收藏、观看记录与密码**。若需重新创建图标，请先在旧图标的「大人」面板完成一次「现在备份」，或先保留旧图标不动。

<details>
<summary>本机全部 18 个存储键（IndexedDB 1 个 + localStorage 17 个）</summary>

- **IndexedDB**：`island-book-2`（`works` 对象库，照片与录音以 `ArrayBuffer` 持久化）
- **localStorage**：
  - 探索与互动：`picks-like-v1`、`island-visited-v1`、`island-helped-v1`、`island-watched-v1`、`island-opened-v1`、`island-fossil-v1`、`island-stamps-v1`、`island-events-v1`
  - 自定义与偏好：`island-custom-v1`、`island-sfx-v1`、`island-sky-v1`
  - 计时与锁屏：`island-time-v1`、`island-time-set-v1`、`island-pin-v1`
  - 备份与设备：`island-archive-url-v1`、`island-device-v1`、`island-sync-v1`

</details>

---

## 目录结构

| 路径 | 说明 |
|---|---|
| `index.html` | 单页应用主体（HTML / CSS / JS 内联，无构建、无第三方前端依赖） |
| `data.js` | 生成的数据文件（单行 `const DATA = {...};`，请勿手改） |
| `sw.js` | 生成的离线缓存与增量更新清单（318 个文件，约 8.4 MB，请勿手改） |
| `manifest.webmanifest` / `favicon.ico` | PWA 清单（`standalone`、天蓝主题 `#48d1e0`）与站点图标 |
| `tools/picks.json` | 单集视频清单（6 元组：`[bvid, category, minAge, reason, caution, orig]`） |
| `tools/extras.json` | 分 P 合集单集（`BV…-p3`）与番剧单集（`ep…`）清单 |
| `tools/verified-20261115.json` | B 站接口核验元数据缓存（供 `build_data.py` 读取） |
| `tools/kid.json` | 展厅配置、儿童标题（`kidTitles`）、系列（`series`）、点播（`requests`）、上新时间戳（`added`）、28 只小客人（`patients`）、线下小卡（`tries`）、线索（`clues`）与向导台词（`lines`） |
| `tools/build_data.py` | 汇总 `picks.json`、`extras.json`、`kid.json` 与核验缓存 → 生成 `data.js`（付费或充电专属直接报错） |
| `tools/make_audio.py` | 并发调用 `edge-tts`（`zh-CN-XiaoxiaoNeural`）生成 `audio/*.mp3`，自动跳过未变条目并清理失效音频 |
| `tools/build_sw.py` | 计算静态资源 SHA-1 短指纹并生成 `sw.js`（排除 `audio/manifest.json`） |
| `assets/` | 102 个静态资源：展厅贴纸器物（`obj-*.webp`）、小向导（`guide.webp`）、探索本／漂流瓶／罗盘、岛屿与展厅底图（`bg-*.webp`）、互动小物（`prop-*.webp`）、28 只小客人（`pt-p01`～`p28`）、自定义视频兼容横幅（`place-*.webp`）、系列逐集封面（`cv-*.webp`）、离线子集字体（`kuaile`/`wenkai`/`fredoka.woff2`）与主屏幕图标（`icon-*.png`） |
| `audio/` | 212 个预录 MP3（`t-*`、`p-*`、`place-*`、`try-*`、`line-*`）与增量构建索引 `manifest.json` |
| `update.py` | 视频健康巡检脚本（支持单集 BV、分 P 与番剧 `ep`，日常建议仅用于只读 `--check`） |
| `.github/workflows/check-videos.yml` | 每周日 02:00 UTC（北京时间 10:00）自动在 `main` 上执行只读巡检，发现下架或转付费时自动创建／更新 Issue |
| `.agents/environment.json` | 云端开发环境自动初始化配置（安装 `edge-tts` 与 `.git/hooks/pre-commit`） |
| [`docs/`](docs/) | **设计演进归档**（`2026-11-15` 初期界面方向图、产品评审笔记与 v2 预览截图） |

---

## 维护指南

1. **核实片源**：确认视频在 B 站免费可看（非充电专属、非付费、非互动视频；番剧单集检查 `pgc/player/web/playurl` 且 `is_preview != 1`），并人工确认画面与封面适合低龄儿童。
2. **写入清单**（请勿用 `update.py add` 直接改写 `data.js`，否则下次运行 `build_data.py` 会被覆盖）：
   - 单集视频：把接口核验信息写入 `tools/verified-20261115.json`，并在 `tools/picks.json` **开头插入** 6 元组。
   - 分 P 合集或番剧单集：按既有格式写入 `tools/extras.json`。
   - 儿童侧文案：在 `tools/kid.json` 补充 `kidTitles`；如需置顶并显示「上新」角标，在 `added` 写入 ISO 时间戳（如 `"2026-12-19T13:30"`）；按需补充 `series`、`requests`、`clues`；新增小客人则在 `patients` 添加条目并放入 `assets/pt-pXX.webp`。
3. **生成数据与语音**（需 Python 3 与 `pip install edge-tts`）：
   ```bash
   python3 tools/build_data.py tools/verified-20261115.json
   python3 tools/make_audio.py
   ```
4. **更新离线字库（仅当新文案含生僻／新增汉字时）**：使用 `fonttools` + `brotli` 重新生成 `assets/kuaile.woff2` 与 `assets/wenkai.woff2`（完整命令见下方折叠说明），避免个别新字回退系统默认字体。
5. **更新 Service Worker 清单**：
   ```bash
   python3 tools/build_sw.py
   ```
   （已配置 `.git/hooks/pre-commit` 时，提交前端资源会自动执行；若仅修改了 `tools/build_sw.py` 本身，请手动运行一次。）
6. **本地预览、只读巡检与上线**：
   ```bash
   python3 -m http.server 8000
   python3 update.py --check          # 可选只读巡检（海外节点奥运等版权视频可能返回 -404，请以国内网络复核）
   git push origin main               # 推送开发分支（不触发上线）
   git push origin main:live          # 确认无误后同步至 live 分支发布上线
   ```

<details>
<summary>附 1：数据字段速查（picks.json / verified JSON / extras.json）</summary>

- **`tools/picks.json` 单条格式**（6 元组）：
  ```json
  ["BV1Ra411p7Tt", "小动物医生", 5, "苏黎世动物园官方：六周大的双胞胎小雪豹第一次见兽医。", "", "Zoo Zürich"]
  ```
  依次为：`[bvid, category, minAge, reason, caution, orig]`。
- **`tools/verified-20261115.json` 单条格式**（以 `bvid` 为键，`pay`/`arc_pay`/`upower` 均须为 `false`）：
  ```json
  "BV1Ra411p7Tt": {
    "title": "【AWSL】六周大呆萌小雪豹的第一次兽医体检",
    "owner": "豹仙人Leopa-sama",
    "mid": 123456,
    "dur": 95,
    "copyright": 2,
    "pic": "http://i0.hdslb.com/bfs/archive/xxx.jpg",
    "pages": 1,
    "view": 27103,
    "pay": false,
    "arc_pay": false,
    "upower": false,
    "desc": "简介摘要"
  }
  ```
- **`tools/extras.json` 单条格式**（分 P 用 `bvid` + `page`，番剧单集用 `ep`）：
  ```json
  {
    "id": "BV1xxxxxx-p2",
    "bvid": "BV1xxxxxx",
    "page": 2,
    "title": "原始标题",
    "url": "https://www.bilibili.com/video/BV1xxxxxx?p=2",
    "channel": "UP 主名",
    "channelUrl": "https://space.bilibili.com/123456",
    "category": "山海经",
    "minAge": 6,
    "caution": "",
    "reason": "给家长的推荐理由",
    "cover": "assets/cv-xxx.webp",
    "duration": 420
  }
  ```

</details>

<details>
<summary>附 2：重新生成离线子集字体（完整命令）</summary>

依赖 `pip install fonttools brotli`，并准备开源源字体文件：`站酷快乐体`（ZCOOL KuaiLe）与 `霞鹜文楷 Lite`（LXGW WenKai Lite，`Fredoka` 仅含西文与数字一般无需重跑）：

```bash
python3 - <<'PY'
from pathlib import Path
chars = set("上新！：·—…（）《》“”‘’、，。！？0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz★☆♥")
for fn in ("index.html", "data.js", "tools/kid.json"):
    for ch in Path(fn).read_text(encoding="utf-8"):
        cp = ord(ch)
        if 0x20 <= cp <= 0x7E or 0x2000 <= cp <= 0x27BF or 0x3000 <= cp <= 0x303F or 0x4E00 <= cp <= 0x9FFF or 0xFF00 <= cp <= 0xFFEF:
            chars.add(ch)
Path("/tmp/subset_chars.txt").write_text("".join(sorted(chars)), encoding="utf-8")
print("Unique glyphs:", len(chars))
PY

pyftsubset /path/to/ZCOOLKuaiLe-Regular.ttf --text-file=/tmp/subset_chars.txt --flavor=woff2 --output-file=assets/kuaile.woff2 --layout-features='*' --no-hinting --desubroutinize
pyftsubset /path/to/LXGWWenKaiLite-Medium.ttf --text-file=/tmp/subset_chars.txt --flavor=woff2 --output-file=assets/wenkai.woff2 --layout-features='*' --no-hinting --desubroutinize
```

</details>

<details>
<summary>附 3：新电脑手动安装 pre-commit 钩子</summary>

```bash
cat <<'EOF' > .git/hooks/pre-commit
#!/bin/sh
set -eu
if [ -n "$(git diff --cached --name-only -- index.html data.js assets audio manifest.webmanifest favicon.ico)" ]; then
  python3 tools/build_sw.py
  git add sw.js
fi
EOF
chmod +x .git/hooks/pre-commit
```

</details>

---

## 鸣谢与许可

- 本项目代码采用 [MIT 许可](LICENSE)；视频清单的数据结构与巡检思路源自开源项目 [BiliPicks](https://github.com/limin112/bilipicks)（MIT，MinLiBuilds）。
- 站内离线字体子集源自 SIL Open Font License 1.1 开源字体：站酷快乐体（ZCOOL KuaiLe）、霞鹜文楷 Lite（LXGW WenKai Lite）、Fredoka。
- 本站为家庭个人科普选片页，非 B 站官方产品；所有视频与封面版权归各 UP 主及原版权方所有。
