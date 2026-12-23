"""Build only the public trial and downloads, outside the repository."""
from pathlib import Path
import argparse
import json
import subprocess
import sys
import tempfile
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / "skills/ha-3d-home"
SKILL_FILES = [
    "SKILL.md", "agents/openai.yaml", "scripts/home.py",
    "assets/card.js", "assets/home.json", "assets/progress.md",
    *("references/" + name + ".md" for name in
      "china devices hardware hosts intake interaction lessons model release survey verify".split())
]


def archive(target, prefix, entries):
    with ZipFile(target, "w") as out:
        for name, data in entries.items():
            item = ZipInfo(prefix + "/" + name)
            item.external_attr = 0o100644 << 16
            out.writestr(item, data, compress_type=ZIP_DEFLATED)


def build(dest):
    if dest == ROOT or ROOT in dest.parents or dest.exists():
        raise SystemExit("请选择仓库以外的新目录。")
    # Package the tracked sample from a clean checkout, never a user's project.
    paths = ["skills/ha-3d-home/" + f for f in SKILL_FILES] + [
        "examples/preview.html", "site/index.html", "site/template.md"]
    subprocess.run(["git", "ls-files", "--error-unmatch", "--", *paths],
                   cwd=ROOT, check=True, stdout=subprocess.DEVNULL)
    subprocess.run(["git", "diff", "--exit-code", "--quiet", "HEAD", "--", *paths],
                   cwd=ROOT, check=True)
    if any((ROOT/path).is_symlink() for path in paths):
        raise SystemExit("发布文件不能是符号链接。")
    files = {name: (SKILL/name).read_bytes() for name in SKILL_FILES}
    plan = json.loads(files["assets/home.json"])
    if plan.get("scripts") or any(d.get("entity") or d.get("aux") or d.get("mapTransform")
                                  for d in plan["devices"]):
        raise SystemExit("示例中存在实体、场景或地图绑定，已停止。")
    with tempfile.TemporaryDirectory() as tmp:
        demo = Path(tmp) / "sample"
        subprocess.run([sys.executable, str(SKILL / "scripts/home.py"), "init", str(demo)], check=True)
        preview = (demo / "preview.html").read_bytes()
        if preview != (ROOT / "examples/preview.html").read_bytes():
            raise SystemExit("示例与生成结果不一致，请先同步 examples/preview.html。")
        template = {name: (demo/name).read_bytes() for name in
                    ["home.json", "card.js", "progress.md", "preview.html"]}
    template["scripts/home.py"] = files["scripts/home.py"]
    template["README.md"] = (ROOT / "site/template.md").read_bytes()
    for name in SKILL_FILES:
        if name.startswith("references/"):
            template[name.split("/")[-1]] = files[name]
    dest.mkdir(parents=True)
    (dest / ".nojekyll").touch()
    (dest / "index.html").write_bytes((ROOT / "site/index.html").read_bytes())
    (dest / "preview.html").write_bytes(preview)
    archive(dest / "ha-3d-home.zip", "ha-3d-home", files)
    archive(dest / "ha-3d-home-template.zip", "ha-3d-home-template", template)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("destination", type=Path)
    build(parser.parse_args().destination.resolve())
