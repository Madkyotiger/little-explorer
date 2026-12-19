"""汇总 tools/picks.json、tools/extras.json、tools/kid.json 与 B 站核验 JSON，生成单行 data.js。

用法：python3 tools/build_data.py tools/verified-20261115.json
说明：遇到付费（pay）或充电专属（upower）视频会直接报错中断；会自动合并 kidTitles、
      series、requests、added（上新排序时间戳）、patients、tries、lines 与 clues。
"""
import json,sys
from pathlib import Path
here=Path(__file__).resolve().parent
picks=json.load(open(here/"picks.json"))
ver=json.load(open(sys.argv[1]))
cats=["小动物医生","动物世界","细菌和病毒","恐龙和古生物","游泳","爵士舞","山海经","英文动画"]
vids=[];ch={}
for bv,cat,age,reason,caution,orig in picks:
    v=ver[bv]
    assert not v["upower"] and not v["pay"], bv
    pic=v["pic"].replace("http://","https://")+"@672w_378h_1c.webp"
    d={"id":bv,"title":v["title"].strip(),"url":"https://www.bilibili.com/video/"+bv,"channel":v["owner"],"channelUrl":f"https://space.bilibili.com/{v['mid']}","category":cat,"minAge":age,"caution":caution,"reason":reason,"cover":pic,"duration":v["dur"]}
    if orig: d["orig"]=orig
    vids.append(d); ch[v["owner"]]=d["channelUrl"]
# extras.json：分P视频和番剧单集（已在生成时核过免费可看），字段直接是网页用的格式
for o in json.load(open(here/"extras.json",encoding="utf-8")):
    o=dict(o); o.pop("kt",None); vids.append(o); ch[o["channel"]]=o["channelUrl"]
import datetime
kid=json.load(open(here/"kid.json",encoding="utf-8"))
ids={v["id"] for v in vids}
series=kid.get("series",{})
requests=kid.get("requests",{})
added=kid.get("added",{})
for v in vids:
    v["kidTitle"]=kid["kidTitles"][v["id"]]
    if v["id"] in series: v["series"]=series[v["id"]]
    if v["id"] in requests and requests[v["id"]]: v["request"]=requests[v["id"]]
    if v["id"] in added and added[v["id"]]: v["added"]=added[v["id"]]
for pt in kid["patients"]:
    assert pt["video"] in ids, pt
clues=kid.get("clues",{})
for src_id,c in clues.items():
    assert src_id in ids and c["to"] in ids, (src_id,c)
assert [pl["cat"] for pl in kid["places"]]==cats
data={"site":{"curator":"爸爸","audience":"7 岁","timezone":"Asia/Shanghai"},"categories":cats,"videos":vids,"channels":ch,
      "places":kid["places"],"patients":kid["patients"],"tries":kid["tries"],"lines":kid["lines"],"clues":clues,"built":datetime.date.today().isoformat()}
out=here.parent/"data.js"
out.write_text("// 自动生成，请勿手改：python3 tools/build_data.py tools/verified-20261115.json（只读巡检：python3 update.py --check）\n// 基于 BiliPicks（MIT，github.com/limin112/bilipicks）。DATA 必须保持在单独一行。\nconst DATA = "+json.dumps(data,ensure_ascii=False)+";\n",encoding="utf-8")
print(len(vids),"videos ->",out)
