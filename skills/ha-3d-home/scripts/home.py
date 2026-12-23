"""Create a private project; only public/room-atlas.js belongs in HA www."""
import argparse
import hashlib
import json
import math
from pathlib import Path
import platform
import re
import shutil
import sys

ASSETS = Path(__file__).resolve().parent.parent / "assets"


def require(ok, why):
    if not ok:
        raise ValueError(why)


def numbers(values, n, where):
    require(isinstance(values, list) and len(values) == n and
            all(type(x) in (float, int) and math.isfinite(x) for x in values),
            f"{where}: 需要 {n} 个有限数值，单位 mm")
    return values


def label(s, where):
    require(isinstance(s, str) and s.strip(), f"{where}: 缺少名称")


def color(s, where):
    require(isinstance(s, str) and re.fullmatch('#[a-fA-F0-9]{6}', s), f"{where}: 颜色须为 #rrggbb")


def validate(p):
    require(isinstance(p, dict) and set(p) == {"height", "rooms", "walls", "boxes", "devices"},
            "home.json 顶层只保留 height, rooms, walls, boxes, devices")
    H, = numbers([p["height"]], 1, "净高")
    require(1000 <= H <= 20000, "检查净高单位，2.7 米写 2700")
    for k in ("rooms", "walls", "boxes", "devices"):
        require(isinstance(p[k], list), f"{k} 应为列表")
    rooms, entities = {}, set()
    require(p["rooms"], "至少需要一间房")
    for i, r in enumerate(p["rooms"]):
        key = f"rooms[{i}]"
        name = r["id"]
        require(isinstance(name, str) and re.fullmatch('[a-z][a-z0-9_-]*', name)
                and name not in rooms, f"{key}: 房间 id 须唯一且以英文小写开头")
        label(r["label"], key)
        color(r["color"], key)
        x, z, w, d = numbers(r["rect"], 4, key)
        require(w > 0 and d > 0, f"{key}: 宽深必须大于零")
        for other, (l, t, a, b) in rooms.items():
            require(x+w <= l or x >= l+a or z+d <= t or z >= t+b,
                    f"{key}: 和 {other} 重叠，请按地面分区")
        rooms[name] = x, z, w, d
    for i, wall in enumerate(p["walls"]):
        key = f"walls[{i}]"
        require(len(wall) in (4, 6), f"{key}: [x,z,X,Z] 或再加 [底高,高度]")
        x, z, X, Z, y, h = numbers(wall + ([0, H] if len(wall)==4 else []), 6, key)
        require((x == X) != (z == Z) and y >= 0 and h > 0 and y+h <= H,
                f"{key}: 墙须水平或竖直、有长度且不超过净高")
    for i, box in enumerate(p["boxes"]):
        key = f"boxes[{i}]"
        require(len(box) == 8, f"{key}: [名称,中心x,中心z,底高,宽,深,高,颜色]")
        label(box[0], key)
        color(box[-1], key)
        x, z, y, w, d, h = numbers(box[1:-1], 6, key)
        require(min(w, d, h)>0 and y>=0 and y+h<=H, f"{key}: 检查尺寸和底高")
        require(any(l<=x<=l+a and t<=z<=t+b for l,t,a,b in rooms.values()), f"{key}: 中心在户型外")
    for i, dev in enumerate(p["devices"]):
        key = f"devices[{i}]"
        label(dev["label"], key)
        label(dev["kind"], key)
        require(dev["room"] in rooms, f"{key}: 未知房间")
        l, t, a, b = rooms[dev["room"]]
        x,z,y = numbers(dev["at"], 3, key)
        require(l<=x<=l+a and t<=z<=t+b and 0<=y<=H, f"{key}: 锚点超出房间")
        e = dev["entity"]
        if e is not None:
            require(isinstance(e,str) and re.fullmatch(r"[a-z_][a-z0-9_]*\.[a-z0-9_]+",e),
                    f"{key}: 填实际 entity_id 或 null")
            require(e not in entities, f"{key}: 实体重复绑定")
            entities.add(e)
        require(isinstance(dev.get("demo",""), str), f"{key}: demo 使用字符串")
    print(f"{len(rooms)} 间，{len(p['devices'])} 个设备，其中 {len(entities)} 个填有实体 ID（未联网核验）")


def build(root, p):
    js = ("(()=>{\n" + (ASSETS/"three-lite.js").read_text(encoding="utf8") + "\n" +
          (root/"card.js").read_text(encoding="utf8") + "\n})();\n")
    require("</script" not in js.lower(), "脚本包含 HTML 结束标签，请改写")
    public = root/"public"
    public.mkdir(exist_ok=True)
    (public/"room-atlas.js").write_text(js, encoding="utf8")
    # A private offline preview never needs the actual HA entity identifiers.
    mock = {**p, "devices":[{**d, "entity":None} for d in p["devices"]]}
    data = json.dumps(mock, ensure_ascii=False, allow_nan=False).replace("<",r"\u003c")
    html = """<!doctype html><html lang="zh-CN"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>家的空间 · 离线模拟</title><style>body{margin:0;background:#f6f5f1}
room-atlas-card{max-width:1080px;margin:4vh auto}</style><body><script>"""
    html += js + "\nconst card=document.createElement('room-atlas-card');card.offline=true;\n"
    html += "card.setConfig({plan:"+data+"});document.body.append(card)</script></body></html>"
    (root/"preview.html").write_text(html, encoding="utf8")
    private = {**p, "devices":[{k:v for k,v in d.items() if k!='demo'} for d in p["devices"]]}
    # JSON flow collections are valid YAML; quote strings such as on/off.
    lines = ["type: custom:room-atlas-card","plan:",f"  height: {p['height']}"]
    for k in ("rooms","walls","boxes","devices"):
        lines.append(f"  {k}:" + ("" if p[k] else " []"))
        lines.extend("    - "+json.dumps(o, ensure_ascii=False, allow_nan=False) for o in private[k])
    (root/"card.yaml").write_text("\n".join(lines)+"\n",encoding="utf8")
    version = hashlib.sha256((public/"room-atlas.js").read_bytes()).hexdigest()[:12]
    print("离线模拟:", (root/"preview.html").resolve())
    print("HA 私有卡片: card.yaml；仅发布 public/room-atlas.js，模块 URL: /local/room-atlas.js?v="+version)


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("action", choices=["doctor","init","check","build"])
    ap.add_argument("project",nargs="?",type=Path)
    args=ap.parse_args()
    if args.action=="doctor":
        print(platform.system(),platform.machine(),"Python",platform.python_version())
        for tool in ("node","npm","docker"):
            print(tool, "找到命令" if shutil.which(tool) else "未找到（起步包不依赖）")
        return
    root=args.project
    require(root is not None,"请指定私有项目目录")
    if args.action=="init":
        require(not root.exists(),"该目录已存在。续做请用 check 或 build，新建请换目录名")
        root.mkdir(parents=True,mode=0o700)
        for name in ("home.json","card.js","progress.md"):
            shutil.copyfile(ASSETS/name,root/name)
    p=json.loads((root/"home.json").read_text(encoding="utf8"))
    validate(p)
    if args.action!="check":
        build(root,p)


if __name__=="__main__":
    try:
        main()
    except (ValueError, TypeError, KeyError, OSError, OverflowError) as exc:
        sys.exit(f"未完成，请检查项目文件：{exc}")
