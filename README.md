# HA 3D Home Skill

**[在线试用](https://duxiaoxiong.github.io/ha-3d-home-skill/)** · [下载 Skill](https://duxiaoxiong.github.io/ha-3d-home-skill/ha-3d-home.zip) · [下载可编辑模板](https://duxiaoxiong.github.io/ha-3d-home-skill/ha-3d-home-template.zip)

让 AI 帮你把自己的家做成一个可以点的 Home Assistant 户型。没有 NAS、没有装修图，或者还没决定要不要装 Home Assistant，都可以从手头的设备开始。

[国内设备接入索引](skills/ha-3d-home/references/china.md) · [界面与场景示例](skills/ha-3d-home/references/interaction.md) · [主机和屏幕怎么选](skills/ha-3d-home/references/hardware.md) · [Skill 入口](skills/ha-3d-home/SKILL.md)

![三维全屋空间：八区示范户型与快捷场景](examples/day.png)

## 先试，再决定怎么做

打开[在线样板房](https://duxiaoxiong.github.io/ha-3d-home-skill/)即可操作，不需要登录或安装 Home Assistant。试用页的「下载」菜单还提供单文件离线演示，保存后用浏览器打开即可。

示例和 Skill 生成的项目使用同一套 Lit + Three.js 卡片。虚构住宅包含 **8 个空间、520 个部件、40 个设备与功能入口**。在地图上横拖旋转，挡住视线的前墙会淡出。右上角可切换俯视、日夜和模型主题（原版、积木、日式原木、粘土手办）。

- **客厅 → 电视**：镜头在原户型里推进，右侧打开遥控器。点“查看户型”或返回，可以恢复房间视角。
- **厨房 → 冰箱或洗碗机**：查看温区、程序和耗材提醒。阳台能看到洗衣进度和晾衣架升降。
- **全屋 → 观影、回家、晚安、一键离家**：观察灯光、窗帘、环境设备联动。离家会先列出关闭项和需要保持运行的家电。

![电视原位特写与遥控器](examples/tv.png)

| 手机夜景 | 冰箱温区 | 洗衣进度 |
|---|---|---|
| ![手机夜景](examples/phone.png) | ![冰箱](examples/fridge.png) | ![洗衣机](examples/washer.png) |

[积木主题](examples/brick.png) · [离家预检](examples/away.png)

## 让 Agent 接手

解压 [Skill 安装包](https://duxiaoxiong.github.io/ha-3d-home-skill/ha-3d-home.zip)，将 `ha-3d-home` 整个文件夹放进支持 Agent Skills 的工具的技能目录。Codex 默认是 `~/.codex/skills/ha-3d-home/`，新开会话就能使用。也可以把仓库交给能读文件的 Agent，请它从 `skills/ha-3d-home/SKILL.md` 开始。

> 用 $ha-3d-home 帮我规划自家的三维面板。我有一台旧平板，平时用米家，想在出门前看到哪里还亮着灯。还没有户型图。

> 已经在用 HA。帮我看一下我家这台扫地机能不能在图里显示位置。先查我这个型号，不确定的地方请标出来。

Agent 可以根据户型图、小区公开资料、手绘或口述画轮廓，再用手机照片或视频校准家具。已经接入 HA 的设备可沿用；尚未接入的，按 App、地区和型号查方案。索引里的项目是调研入口，欢迎补充或纠正。

## 自己动手

只需 Python 3.9+。下载[可编辑模板](https://duxiaoxiong.github.io/ha-3d-home-skill/ha-3d-home-template.zip)后，可直接改 `home.json`，按压缩包内的 README 在模板目录执行 `python3 scripts/home.py build .`。

如果使用完整仓库，从仓库根目录运行以下命令，路径指向仓库以外的新目录：

```sh
python3 skills/ha-3d-home/scripts/home.py init "../my-home"
```

打开 `../my-home/preview.html`。按[数据格式](skills/ha-3d-home/references/model.md)修改私人目录内的 `home.json`，再生成：

```sh
python3 skills/ha-3d-home/scripts/home.py build "../my-home"
```

接入 HA 时，仅将 `public/room-atlas.js` 放到 HA 配置目录的 `www`。把 `card.yaml` 用在需要登录的仪表盘中。真实卡片可直接操作已绑定的设备，聚合家电面板需要配置辅助实体。全屋场景与跨房间批控须映射自己的 HA 脚本，未绑定时禁用。详见[接入](skills/ha-3d-home/references/devices.md)和[部署回退](skills/ha-3d-home/references/release.md)。

![离线夜景演示：暖光与渐变磨砂面板](examples/night.png)

## 一起维护国内接入表

从一个实际需求出发，例如“这个型号的空调能不能回读当前温度”。提交 Issue 或 PR 时写明 **品牌与公开型号、地区和 App、HA 与集成版本、来源链接、核对日期、能读什么、能控制什么、还有哪些未知**。注明是文档信息还是实测。不要上传真实户型、设备标识、账号凭证、家庭照片或完整诊断包。

[找图与拍摄](skills/ha-3d-home/references/survey.md) · [安装主机](skills/ha-3d-home/references/hosts.md) · [浏览器与实机验证](skills/ha-3d-home/references/verify.md) · [常见弯路](skills/ha-3d-home/references/lessons.md)

## 修改前端

[renderer](renderer) 包含可编辑源码。普通用户直接使用随包生成的静态脚本即可。开发者可以使用 Node.js 22.12+ 和 npm：

```sh
npm --prefix renderer ci
npm --prefix renderer run build
```

构建会更新 `skills/ha-3d-home/assets/card.js`。新建项目会带上它；原有项目请先备份并合并自定义修改，再更新私人目录的 `card.js` 并运行 Python 构建。旧版的简易卡片和配置需要一起升级。示范户型由 [sample.py](renderer/sample.py) 创建，重新运行会覆盖仓库内的示例 `home.json`，不会读取你家的资料。

线上试用页由 [site/build.py](site/build.py) 从已提交的示例生成。维护者可在干净的仓库根目录运行 `python3 site/build.py ../ha-3d-site`，核对生成的五个文件（包括 `.nojekyll`），将它们发布至 `gh-pages` 分支根目录。

内置 Three.js 与 Lit 依赖的许可和原作者声明保留在 [打包脚本](skills/ha-3d-home/assets/card.js) 及离线示例开头。
