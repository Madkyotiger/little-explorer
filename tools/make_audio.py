"""读取 data.js 中孩子要听的标题、来客提问、展厅欢迎语、线下小卡与向导台词，并发生成 MP3 语音到 audio/。

用法：python3 tools/make_audio.py   （依赖 pip install edge-tts）
说明：使用微软晓晓自然女声（zh-CN-XiaoxiaoNeural，原速 +0%、原调 +0Hz），6 并发带自动重试；
      通过 audio/manifest.json 比对 SHA-1 短指纹，跳过未改动条目并自动清理已移除条目的旧 MP3。
"""
import asyncio, json, re, hashlib
from pathlib import Path
import edge_tts
ROOT = Path(__file__).resolve().parent.parent
AUD = ROOT / "audio"; AUD.mkdir(exist_ok=True)
DATA = json.loads(re.search(r"^const DATA = (\{.*\});$", (ROOT/"data.js").read_text(encoding="utf-8"), re.M).group(1))
VOICE, RATE, PITCH = "zh-CN-XiaoxiaoNeural", "+0%", "+0Hz"
items = {}
for v in DATA["videos"]: items[f"t-{v['id']}"] = v["kidTitle"]
for p in DATA["patients"]: items[f"p-{p['id']}"] = p["say"]
for pl in DATA["places"]:
    items[f"place-{pl['id']}"] = pl["hello"]
    for i, t in enumerate(DATA["tries"][pl["id"]]): items[f"try-{pl['id']}-{i}"] = t
for k, t in DATA["lines"].items(): items[f"line-{k}"] = t
man_p = AUD / "manifest.json"
man = json.loads(man_p.read_text(encoding="utf-8")) if man_p.exists() else {}
async def main():
    sem = asyncio.Semaphore(6)
    n = 0
    todo = []
    for k, text in items.items():
        h = hashlib.sha1(f"{VOICE}{RATE}{PITCH}{text}".encode()).hexdigest()[:12]
        f = AUD / f"{k}.mp3"
        if f.exists() and f.stat().st_size > 200 and man.get(k) == h: continue
        todo.append((k, text, h, f))
    async def gen(k, text, h, f):
        nonlocal n
        async with sem:
            for attempt in range(3):
                try:
                    await edge_tts.Communicate(text, VOICE, rate=RATE, pitch=PITCH).save(str(f))
                    if f.exists() and f.stat().st_size > 200:
                        man[k] = h; n += 1
                        return
                except Exception:
                    if attempt == 2: raise
                    await asyncio.sleep(0.8 * (attempt + 1))
    await asyncio.gather(*(gen(*t) for t in todo))
    for f in AUD.glob("*.mp3"):
        if f.stem not in items: f.unlink(); man.pop(f.stem, None)
    man_p.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{n} generated, {len(items)} total ({VOICE}, rate={RATE}, pitch={PITCH})")
asyncio.run(main())
