# 选设备：先看它负责什么

**主机跑 HA，屏幕画户型，家电提供状态和动作。** 三者可以分开，也可以一台电脑兼任。用户要是在已有平板上转模型时卡顿，先用另一台电脑打开同一个页面比较。两边读取设备状态都及时，只有平板掉帧，优先简化模型或换显示方式。

|用户在意什么|可以先用什么|决定是否添置设备的依据|
|---|---|---|
|试试效果，不花钱|手头电脑制作，手机或平板打开预览|离线模型不需要 HA、NAS 或专用显卡|
|长期运行、少维护|已有 HA 继续用；新购可考虑 Green，闲置树莓派或 x86 小主机也可装 HA OS|比较整机、存储、电源成本和维护意愿，别只看裸板价格|
|已有家庭服务器|Mac、Windows、NAS、Linux 的虚拟机或受支持的容器|看能否常开、是否支持所需的网关发现和 USB 接入|
|玄关常亮、点按房间|旧 Android 平板、iPad、带浏览器的触摸屏，或小电脑接触控显示器|现场试唤醒、触控、供电、浏览器和看清字的距离；弱终端可用固定机位|
|自由旋转、漫游、设备近景|电脑、手机或平板上跑实时 3D|用一间接近目标细节的房间试转动和缩放，再考虑优化或换屏|
|只想看状态|复用现有灯、窗帘、空调、温湿度、门窗、人体或漏水传感器等|优先复用已接入 HA 的实体；看实际支持的动作，需要时再补网关|

## 公开证据 · 2026-12-23 整理

[HA Analytics](https://analytics.home-assistant.io/) 的[公开数据](https://analytics.home-assistant.io/data.json)在 2026-12-22 UTC 快照中，773,800 个活跃上报实例里 HA OS 占 79.1%，Container 类别占 18.3%。另按 `current.operating_system.boards` 的 509,927 条板型记录求占比：

|板型或运行环境|记录数|占板型样本|
|---|---:|---:|
|虚拟机（ova）|164,066|32.2%|
|树莓派 3、4、5 合计|138,657|27.2%|
|通用 x86-64|103,208|20.2%|
|Home Assistant Green|81,785|16.0%|

按[官方统计口径](https://www.home-assistant.io/integrations/analytics/)，用户自愿上报，板型仅取 HA OS 中有此记录的样本。虚拟机不透露物理宿主，x86 也不能直接算成迷你主机。没有可靠的 3D 专属主机或屏幕市场占比。

**确实用于 3D 的主机案例**：有人在[群晖 NAS 虚拟机](https://community.home-assistant.io/t/your-home-digital-twin-interactive-floor-3d-plan/301549/161)上安装 Floor3D，也有人用 [HA Blue（Odroid N2+）](https://community.home-assistant.io/t/your-home-digital-twin-interactive-floor-3d-plan/301549/571)配手机。另一位用户用[树莓派 5 运行 HA OS，Mac 上打开 NeonPlan](https://github.com/Mastershort/neonplan3d/issues/1469)。这些来自用户的安装与故障记录，能核实搭配，不能据此给硬件性能排名。

- **真实使用反馈**：[三星 A8 用户](https://community.home-assistant.io/t/your-home-digital-twin-interactive-floor-3d-plan/301549/447)能加载实时模型，但一次加载全屋体验差；[另一位用户](https://community.home-assistant.io/t/your-home-digital-twin-interactive-floor-3d-plan/301549/522)报告同一 GLB 在桌面顺畅、iOS 卡顿。[旧 Fire HD 8 用户](https://www.reddit.com/r/homeassistant/comments/102oyqo/comment/j2x9jbp/)在玄关用的是渲染底图叠加灯光图片。均为个人经验，按目标设备试用比照抄型号可靠。
- **可选实现**：想直接在 HA 里画可看 [NeonPlan](https://github.com/Mastershort/neonplan3d)；已有模型可参考 [Floor3D](https://github.com/adizanni/floor3d-card)；也可用技能自带样例做自定义卡片。[Snapshot Card](https://community.home-assistant.io/t/1029203) 从模型生成可点击静态图，适合和实时 3D 共用一套布局；[SVG 户型](https://github.com/ExperienceLovelace/ha-floorplan)适合只要状态与点击的场景。项目宣称支持不等于某个型号的实测结果。
- **设备怎么选**：门窗对应开闭、灯对应亮度、空调对应模式、窗帘对应开度，最容易映射到户型；摄像头、媒体、能耗、扫地机按用户需要扩展。具体品牌能否用，先核实 [HA 集成](https://www.home-assistant.io/integrations/)里实际暴露的实体。房间录入也可用支持的扫描设备，如 [Vulpo 的 LiDAR 扫描](https://community.home-assistant.io/t/1024311)；普通手机拍照、录像同样可用于人工校准。
