# 小小探索岛

爸爸为 7 岁孩子手选的儿童科普与音乐探索岛（无构建、无第三方前端依赖、单页 PWA，基于 B 站官方嵌入播放器）。

**在线访问**：https://madkyotiger.github.io/little-explorer/  
（GitHub Pages 部署自 `live` 分支；`main` 为开发与自动巡检分支，推送 `main` 不会上线；`v2` 为早期归档分支。）

---

## 设计理念

- **零算法、100% 手选**：没有信息流、没有推荐连播，每条视频都经 B 站接口核验免费可看并由家长人工复核封面。
- **有世界和角色，不做账本式游戏化**：不做积分、打卡连胜、完成率进度条或解锁徽章，也不对分类上锁；游戏感来自场景、器物、每日来客与探索本里“她自己做出来的东西”。
- **面向低龄、语音优先**：采用明亮活泼的「晴空魔法探索岛」水彩绘本风与离线子集化可爱字体（站酷快乐体、霞鹜文楷 Lite、Fredoka，SIL OFL），弱化阅读门槛；全站标题、小卡、展厅欢迎语与小向导指引均配有 **212 条**预录自然中文语音（`zh-CN-XiaoxiaoNeural`，原速原调），随处可点黄色喇叭收听。

---

## 8 大展厅与内容一览

当前共收录 **131 条**视频（`tools/picks.json` 单集 92 条 + `tools/extras.json` 分 P/番剧单集 39 条）、**28 只**每日轮换小客人、**24 张**线下“我想试试”小卡（每展厅 3 张）与 **37 条**播完线索纸条：

| 展厅名称 | 内部 `category` / `id` | 数量 | 展厅视觉与互动 | 内容亮点 |
|---|---|---:|---|---|
| **动物医院** | `小动物医生` / `vet` | 13 | 蜜桃奶油无缝软木照片墙、彩色图钉/波点胶带 | 宠物医生日常、动物园兽医、小雪豹体检、熊猫量血压、给河马刷牙 |
| **动物园** | `动物世界` / `zoo` | 12 | 蜜桃奶油无缝软木照片墙、彩色图钉/波点胶带 | 小熊猫与浣熊、鸭嘴兽、变色龙、水豚、水獭、猫咪、企鹅、深海发光生物、海豚（TED-Ed） |
| **微观世界** | `细菌和病毒` / `lab` | 18 | 人鱼蓝培养皿、可戳破彩色肥皂泡泡 | 细菌与病毒科普、噬菌体、酸奶益生菌、蛀牙、创可贴、霉菌、4K 草履虫、显微镜微观世界、神奇校车 |
| **恐龙谷** | `恐龙和古生物` / `dino` | 11 | 暖桃杏色砂岩峡谷 | 霸王龙、羽王龙、蛮龙、贝贝龙、邓氏鱼、化石形成、地球 46 亿年、寒武纪与古生物餐厅 |
| **游泳湾** | `游泳` / `swim` | 11 | 阳光水彩泳池、小黄鸭、点水面起波纹 | 奥运游泳与花样游泳夺冠、漂浮原理、蛙泳/自由泳换气、仰漂站立、下水前热身 |
| **舞台** | `爵士舞` / `stage` | 22 | 玫紫梦幻剧场、彩虹串灯、星星打拍器、多排均衡金色挂绳 | 街头钢琴即兴/合奏/斗琴、少儿爵士舞与齐舞展演、芭蕾足尖与转圈科普 |
| **云上山海** | `山海经` / `myth` | 26 | 朝霞蜜桃青绿长卷、红流苏“上次看到”书签 | 《给孩子的山海经》（20）、《经典老动画》（5）、《山海经奇》（1） |
| **英语小剧场** | `英文动画` / `english` | 18 | 星空靛蓝露天电影、彩色 35mm 胶片带、系列筛选标签 | 《彼得兔的故事》（8）、《海底小纵队》（6）、《神奇校车》（4） |

> 注：为兼容已有数据与家长面板保存的自定义视频，`舞台` 的内部 `category` 键保持为 `爵士舞`，实际内容已涵盖街头钢琴即兴/合奏与少儿爵士舞。

---

## 核心功能

- **全岛氛围与互动彩蛋**：首页随真实时间在晨光、日光、晚霞、星空夜灯间柔和切换（也可点左上角 `天光` 手动切换）；内置 Web Audio 合成拟音与彩纸星尘特效（点草地随机开小花并弹五声音阶、点云朵掉小心心、点小黄鸭转圈嘎嘎叫、碰蕨叶飞出七只彩蝶、点铅笔画彩虹星星）。
- **高清语音小向导**：左下角近景透明贴纸小向导（桌面/iPad 横屏从底边立体探出并置于夜间天光遮罩之上；手机竖屏为阳光金圆探头徽章），点击即可轮播预录好的 10 条自然中文指引（`audio/line-guide0.mp3`～`line-guide9.mp3`，不再回退到生硬的浏览器机器朗读）。
- **今日来客（草莓粉火漆信）**：每天 1 只小动物探头趴在系金丝带的草莓粉信封上（28 只轮换，约四周不重复，已修复 `pt-p01`～`pt-p14` 原图白色毛发半透明镂空）；点 3 下（`敲 → 咚 → 开`）拆信听它提问，对应视频就是答案，看完可直接录回信并盖“已回信”章。
- **挖化石 & 转转看**：沙滩边放置每日砂岩化石（`<canvas>` 刷土刮刮乐，带彩纸庆祝）与彩色指针罗盘“转转看”（随机抽 1 个未看/有趣视频并朗读标题）；不做也没损失。
- **我想试试**：每个展厅底部有一张锯齿邮票入口，随机抽一张线下小卡（共 24 张），做到后可拍照存进探索本，不能用来换看视频时长。
- **双页硬壳探索本**：左页为贴和纸胶带的拍立得照片（支持放大查看、对应小卡与手动盖树叶/爪印/星星火漆章），右页为带波形动画的录音磁带与“我想知道”漂流瓶（最长 1 分钟），底部为收藏小胶片；删除作品采用站内温柔确认弹层。
- **上新置顶、轻“已看”痕迹与线索纸条**：
  - 在 `tools/kid.json` 的 `added` 中标注日期的视频会自动排在非系列展厅最前面（家长面板添加的 `custom` 视频始终排在最最前面），未看前显示「上新」角标，看完后自动消失。
  - 展厅标题旁仅显示总条数，播完视频仅留轻量 `看过啦` / `上次看到` 标记。
  - 在 `tools/kid.json` 的 `requests` 或家长面板填写“点播”问题的视频会在展厅顶部显示为“爸爸为你找到啦”火漆特快明信片。
  - 播完遮罩最多展示 1 张“顺藤摸瓜”线索纸条（来自 `clues` 或同系列下一集），绝不自动连播。
- **观看时间与萤火虫休息页**：
  - 默认每段 **30 分钟**（宽限 `GRACE = 180` 秒）、休息 **10 分钟**，周一至周五每天 **30 分钟**、周末每天 **90 分钟**；正在看的视频不半路打断。
  - 播放页用黄铜沙漏进度条（轻点可切换精确剩余分钟数）；休息页用呼吸光晕与逐颗点亮的小萤火虫替代焦虑倒计时（全天用完切为晚安草地）。
  - 随时可点首页右上角 **`歇一歇`** 进入 1 分钟 5 颗萤火虫的放松小憩（不锁定视频）。
- **防跳到 B 站**：
  - iPad／电脑桌面版播放器启用 `sandbox`（不给 `allow-popups`），点标题、头像、画面均不会弹出 B 站；手机版播放器加 `sandbox` 会黑屏，因此手机端未加。
  - 播放页底部 **`给大人看（来源与外链）`** 默认折叠，其中的 B 站外链需**长按 1.5 秒**才会显示。
  - 视频快结束时自动弹出自绘“看完啦”遮罩盖住推荐，并在 **20 秒**后移除播放器 `iframe`。
- **大人控制面板**（首页右上角锁图标 **`大人`**，路由 `#grownup`）：
  - 首次进入设置 4 位密码（存 `island-pin-v1`），离开即重新上锁，采用与孩子画面隔离的系统设置风格。
  - 支持调整观看时长、今日加 15 分钟／结束休息；手动增删各展厅自定义视频（支持 B 站 URL、BV 号、`?p=` 分 P 和番剧 `ep` 号，b23.tv 短链接需先展开；封面使用 `assets/place-*.webp`，标题使用系统 `speechSynthesis` 原调中文语音兜底）。
  - **档案备份（可选，默认关闭）**：填写家里电脑的私人 Tailscale HTTPS 地址（存 `island-archive-url-v1`，绝不写死在公开仓库代码里）。开启后按**单向上传**把照片、录音、探索本状态与精简观看记录同步到家里电脑（接口：`POST /api/work`、`POST /api/state`、`GET /api/ping`）；孩子在探索本删掉的作品服务端不会删除；**目前不支持从备份服务器自动拉回恢复**。
  - **给爸爸的记录**：一键导出或复制匿名使用摘要 JSON（不含密码、照片和录音文件）。
  - **检查更新**：手动触发 `ServiceWorkerRegistration.update()` 并刷新到新版。

---

## 离线缓存、自动更新与 iPad 使用说明

- **核心壳秒级安装**：`sw.js`（由 `tools/build_sw.py` 生成）在 `install` 阶段**仅阻塞下载 4 个核心壳文件**（`index.html`、`data.js`、`manifest.webmanifest`、`favicon.ico`，共约 330 KB），通常 1 秒内即可激活新版；其余图片和语音按内容指纹（`?h=<sha1>`）在后台 6 并发静默补齐，并在访问时按需缓存（自动迁移旧缓存中未改动的文件；对 Safari 音频 `Range` 请求先缓存完整 `200` 再切片返回 `206`；全部补齐后自动清理旧缓存）。
- **切回前台自动更新**：注册使用 `updateViaCache: 'none'`；在 `visibilitychange`（60 秒节流）、`pageshow`（bfcache 恢复）与 `online` 时自动检查更新。新版本激活触发 `controllerchange` 后会自动刷新；**若孩子正在看视频、在休息页、开着弹窗录音或在大人面板中**，会延后到返回首页/展厅或关掉弹窗后再静默刷新，绝不打断。
- **iPadOS 主屏幕图标隔离提醒**：
  - 在 iPadOS 16.4+ 中，Safari **「添加到主屏幕」**创建的每个桌面图标都是**独立的本地存储沙盒**（彼此及与 Safari 标签页隔离）。
  - **直接删除桌面图标会清空该图标内的探索本照片、录音、收藏、已看记录与密码**。如需重新添加图标（例如从不含 `manifest.webmanifest` 的老版本升级），请先在旧图标里完成「现在备份」或先保留旧图标不动，再在 Safari 打开正式站重新「添加到主屏幕」。

<details>
<summary>全部 18 个本地存储键（IndexedDB 1 个 + localStorage 17 个）</summary>

- **IndexedDB**：`island-book-2`（照片与录音以 `ArrayBuffer` 存储，兼容 iPad Safari 刷新后读取）
- **localStorage**：
  - 内容与互动：`picks-like-v1`、`island-visited-v1`、`island-helped-v1`、`island-watched-v1`、`island-opened-v1`、`island-fossil-v1`、`island-stamps-v1`、`island-events-v1`
  - 自定义与偏好：`island-custom-v1`、`island-sfx-v1`、`island-sky-v1`
  - 计时与锁屏：`island-time-v1`、`island-time-set-v1`、`island-pin-v1`
  - 备份与设备：`island-archive-url-v1`、`island-device-v1`、`island-sync-v1`

</details>

---

## 目录结构

| 路径 | 作用 |
|---|---|
| `index.html` | 完整单页应用（HTML / CSS / JS 内联，无构建、无依赖） |
| `data.js` | 生成的数据文件（单行 `const DATA = {...};`，请勿手改） |
| `sw.js` | 生成的 Service Worker 离线缓存清单（318 个文件，约 8.4 MB，请勿手改） |
| `manifest.webmanifest` / `favicon.ico` | PWA 清单（`standalone`、天蓝主题 `#48d1e0`）与站点图标 |
| `tools/picks.json` | 单集视频清单（6 元组：`[bvid, category, minAge, reason, caution, orig]`） |
| `tools/extras.json` | 分 P 合集单集（`BV…-p3`）与番剧单集（`ep…`），字段为前端直接格式 |
| `tools/verified-20261115.json` | B 站接口核验元数据缓存（供 `build_data.py` 读取） |
| `tools/kid.json` | 展厅定义、儿童标题（`kidTitles`）、系列（`series`）、点播（`requests`）、上新排序时间戳（`added`）、28 只小客人（`patients`）、线下小卡（`tries`）、线索（`clues`）、向导台词（`lines`，含 `guide0`～`guide9`） |
| `tools/build_data.py` | 汇总 `picks.json`、`extras.json`、`kid.json` 与核验 JSON → 生成 `data.js`（付费/充电专属直接报错） |
| `tools/make_audio.py` | 并发调用 `edge-tts`（`zh-CN-XiaoxiaoNeural`，`+0%` / `+0Hz`）生成 `audio/*.mp3`（跳过未变项，自动清理已删项） |
| `tools/build_sw.py` | 计算文件 SHA-1 短指纹并生成 `sw.js`（排除 `audio/manifest.json`） |
| `assets/` | 102 个静态素材：8 件展厅贴纸器物（`obj-*.webp`）、小向导（`guide.webp`）、探索本/漂流瓶/罗盘、岛屿与展厅底图（`bg-*.webp`）、互动小物（`prop-*.webp`，其中 `prop-teacup.webp` 暂未启用）、28 只小客人（`pt-p01`～`p28`）、自定义视频兼容横幅（`place-*.webp`）、系列逐集封面（`cv-*.webp`）、离线子集字体（`kuaile`/`wenkai`/`fredoka.woff2`）、PWA 图标（`icon-180`/`192`/`512.png`） |
| `audio/` | 212 个预录 MP3（`t-*`、`p-*`、`place-*`、`try-*`、`line-*`）与指纹索引 `manifest.json` |
| `update.py` | 视频健康巡检脚本（支持单集 BV、分 P 与番剧 `ep`，建议仅用于只读 `--check`） |
| `.github/workflows/check-videos.yml` | 每周日 02:00 UTC（北京时间 10:00）在 `main` 上运行 `python3 update.py --check --fail-on-issue`，异常时自动创建/评论 Issue |
| `.agents/environment.json` | 云端开发环境自动初始化脚本（安装 `edge-tts` 与 `.git/hooks/pre-commit` 钩子） |
| `docs/` | **历史归档**（`2026-11-15` 初期界面方向图、设计评审笔记与 v2 预览截图，非当前线上界面） |

---

## 维护：加视频 / 加小客人 / 发布

1. **核实片源**：确认 B 站免费可看，非充电专属、非付费、非互动视频；番剧单集检查 `pgc/player/web/playurl` 且 `is_preview != 1`，并目视确认封面适合低龄儿童。
2. **更新清单**（**不要**用 `update.py add` 直接改 `data.js`，否则下次跑 `build_data.py` 会覆盖）：
   - 单集视频写入 `tools/verified-20261115.json` 并在 `tools/picks.json` **开头插入** 6 元组。
   - 分 P 合集或番剧单集写入 `tools/extras.json`。
   - 在 `tools/kid.json` 中补充 `kidTitles`；如需置顶并显示「上新」角标，在 `added` 中写入 ISO 时间戳（如 `"2026-12-19T13:30"`）；按需补充 `series`、`requests`、`clues`；新增小客人则在 `patients` 加条目并放入 `assets/pt-pXX.webp`。
3. **生成数据与语音**（需 Python 3 与 `pip install edge-tts`）：
   ```bash
   python3 tools/build_data.py tools/verified-20261115.json
   python3 tools/make_audio.py
   ```
4. **如新增标题包含新汉字，重新子集化离线字体**（需 `pip install fonttools brotli` 及站酷快乐体 / 霞鹜文楷 Lite 源 TTF，否则新字会回退系统字体）：
   ```bash
   pyftsubset <source.ttf> --text-file=chars.txt --flavor=woff2 --output-file=assets/kuaile.woff2 --layout-features='*' --no-hinting --desubroutinize
   pyftsubset <wenkai.ttf> --text-file=chars.txt --flavor=woff2 --output-file=assets/wenkai.woff2 --layout-features='*' --no-hinting --desubroutinize
   ```
5. **更新 Service Worker**：
   ```bash
   python3 tools/build_sw.py
   ```
   （如已安装 `.git/hooks/pre-commit`，提交 `index.html`、`data.js`、`assets`、`audio`、`manifest.webmanifest`、`favicon.ico` 时会自动重算；**若仅修改了 `tools/build_sw.py` 本身，请手动运行一次**。）
6. **本地预览、巡检与发布**：
   ```bash
   python3 -m http.server 8000
   python3 update.py --check          # 可选只读巡检（海外节点奥运等版权视频可能误报 -404，请以国内网络复核）
   git push origin main               # 推开发分支（不上线）
   git push origin main:live          # 确认无误后发布到 GitHub Pages 正式站
   ```

<details>
<summary>新电脑手动安装 pre-commit 钩子</summary>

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

- 代码基于 MIT 许可（详见 [LICENSE](LICENSE)）；视频清单维护方式源自开源项目 [BiliPicks](https://github.com/limin112/bilipicks)（MIT，MinLiBuilds）。
- 离线字体采用 SIL OFL 1.1 开源字体：站酷快乐体、霞鹜文楷 Lite、Fredoka。
- 本站不是 B 站官方产品，所有视频与封面版权归各 UP 主及原版权方所有。
