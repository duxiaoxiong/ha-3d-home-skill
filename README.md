# HA 3D Home Skill

让 AI 帮你把自己的家做成一个可以点的 Home Assistant 户型。没有 NAS、没有装修图，或者还没决定要不要装 Home Assistant，都可以从手头的设备开始。

[国内设备接入索引](skills/ha-3d-home/references/china.md) · [界面与场景示例](skills/ha-3d-home/references/interaction.md) · [主机和屏幕怎么选](skills/ha-3d-home/references/hardware.md) · [Skill 入口](skills/ha-3d-home/SKILL.md)

![虚构两室的离线演示：可旋转户型、选房间和切换模拟灯](examples/day.png)

## 先试，再决定怎么做

下载仓库 ZIP 后解压，用浏览器打开 [examples/preview.html](examples/preview.html)。示例自带渲染库，不用登录或启动服务器。试着横拖旋转，点进书房，再切夜景，点开顶灯。点击「离家」能先看到哪些灯会关、哪些设备会跳过。全程只改变模拟数据。

## 让 Agent 接手

将 `skills/ha-3d-home` 整个文件夹放进支持 Agent Skills 的工具的技能目录。Codex 默认是 `~/.codex/skills/ha-3d-home/`，新开会话就能使用。也可以把仓库交给能读文件的 Agent，请它从 `skills/ha-3d-home/SKILL.md` 开始。

> 用 $ha-3d-home 帮我规划自家的三维面板。我有一台旧平板，平时用米家，想在出门前看到哪里还亮着灯。还没有户型图。

> 已经在用 HA。帮我看一下我家这台扫地机能不能在图里显示位置。先查我这个型号，不确定的地方请标出来。

Agent 可以根据户型图、小区公开资料、手绘或口述画轮廓，再用手机照片或视频校准家具。已经接入 HA 的设备可沿用；尚未接入的，按 App、地区和型号查方案。索引里的项目是调研入口，欢迎补充或纠正。

## 自己动手

只需 Python 3.9+。从仓库根目录运行，示例路径指向仓库以外的新目录：

```sh
python3 skills/ha-3d-home/scripts/home.py init "../my-home"
```

打开 `../my-home/preview.html`。按[数据格式](skills/ha-3d-home/references/model.md)修改私人目录内的 `home.json`，再生成：

```sh
python3 skills/ha-3d-home/scripts/home.py build "../my-home"
```

接入 HA 时，仅将 `public/room-atlas.js` 放到 HA 配置目录的 `www`。把 `card.yaml` 用在需要登录的仪表盘中。真实卡片打开 HA 原生设备详情；回家和离家按钮只在离线示例中出现。详见[接入](skills/ha-3d-home/references/devices.md)和[部署回退](skills/ha-3d-home/references/release.md)。

![离线夜景演示：离家前确认，保留路由器并跳过离线阅读灯](examples/night.png)

## 一起维护国内接入表

从一个实际需求出发，例如“这个型号的空调能不能回读当前温度”。提交 Issue 或 PR 时写明 **品牌与公开型号、地区和 App、HA 与集成版本、来源链接、核对日期、能读什么、能控制什么、还有哪些未知**。注明是文档信息还是实测。不要上传真实户型、设备标识、账号凭证、家庭照片或完整诊断包。

[找图与拍摄](skills/ha-3d-home/references/survey.md) · [安装主机](skills/ha-3d-home/references/hosts.md) · [浏览器与实机验证](skills/ha-3d-home/references/verify.md) · [常见弯路](skills/ha-3d-home/references/lessons.md)

本仓库附带 [Three.js](https://github.com/mrdoob/three.js) 0.160.1 的精简构建，MIT 许可与原作者声明随 [three-lite.js](skills/ha-3d-home/assets/three-lite.js) 和离线示例保留。
