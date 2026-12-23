# HA 3D Home · 可编辑模板

解压后直接用桌面浏览器打开 `preview.html`。此时设备全是模拟的。把整个文件夹放在自己的私有工作区，用编辑器或 AI 助手修改 `home.json`。保留 `card.js` 与 `scripts`。

可以这样告诉助手：

> 请参考 model.md，用我提供的户型图替换示例里的房间和家具。先让我确认入户方向，再按照片摆放物品。保持离线模拟，等我提供设备映射再接入 Home Assistant。

## 重新生成

在这个文件夹里打开终端。使用 Python 3.9+，Windows 可把 `python3` 换成 `py -3`。模板已经初始化过，不需要再运行 init。

```sh
python3 scripts/home.py check .
python3 scripts/home.py build .
```

刷新 `preview.html` 查看效果。需要接入 HA 时，阅读 [设备接入](devices.md) 和 [部署说明](release.md)。仅将 `public/room-atlas.js` 放入 HA 的 www，`card.yaml` 用在登录后的仪表盘。保留自家户型、配置和预览在私人目录。

[在线试用](https://duxiaoxiong.github.io/ha-3d-home-skill/) · [项目与源码](https://github.com/duxiaoxiong/ha-3d-home-skill)
