# 国内智能家居接入索引

资料复核：2026-12-23。这里列的是**值得查的入口**，不是型号认证名单。链接指向 HA 文档、厂商或维护者项目；“内置”指 HA Core 自带，“厂商”指厂商维护的外部项目，“社区”指第三方方案。即使没有公开 API，也可能有标准协议、网关桥接或社区适配。HACS 是分发渠道，不是厂商认证。

**查找顺序看用户现状。** 已经能在 HA 操作的先复用。否则看设备绑定的 App、国区/海外区、准确型号和用户最想要的功能。找不到可靠方案时，把这件设备先画出来，状态标成“未接入”，其他房间照常做。

## 平台、开关与照明

|品牌 / App|候选入口与链路|接之前最值得核对的事|
|---|---|---|
|小米 / 米家|厂商 [Xiaomi Home](https://github.com/XiaoMi/ha_xiaomi_home/blob/main/doc/README_zh.md) 云或兼容中枢；社区 [Xiaomi Miot](https://github.com/al-one/hass-xiaomi-miot)；旧款另查内置 [Miio](https://www.home-assistant.io/integrations/xiaomi_miio/)|大陆中枢型号、固件、设备覆盖。直接 LAN 选项不管蓝牙 Mesh 和 Zigbee。先对比一台设备，别重复导入全家。|
|绿米 / Aqara|内置 [Matter](https://www.home-assistant.io/integrations/aqara/)、[HomeKit Device](https://www.home-assistant.io/integrations/homekit_controller/)；适配的 Zigbee 子设备可走 [ZHA](https://www.home-assistant.io/integrations/zha/)|确认是直连设备还是网关桥接，网关实际暴露哪些子设备。保留原网关时不为测试而重置配对。|
|华为智慧生活|社区 [Huawei SmartHome](https://github.com/duanyudan86/ha-huawei-smarthome)，实验性、按单品适配|先查对应型号适配器；能列出设备不等于已有可用实体。把 HA 输出给智慧生活是另一方向。|
|涂鸦 / 智能生活|内置 [Tuya](https://www.home-assistant.io/integrations/tuya/) 云；社区 [Tuya Local](https://github.com/make-all/tuya-local) 局域网|先核 App 是否为 Smart Life / Tuya Smart，贴牌 App 不一定互通。本地看设备配置文件与数据点；内置不覆盖锁、遥控器平台。|
|易微联 / SONOFF|社区 [SonoffLAN](https://github.com/AlexxIT/SonoffLAN)，LAN 或云|查原厂固件与 LAN 支持，电量、功率回传和继电器通断分开验证。|
|易来 / Yeelight|内置 [Yeelight](https://www.home-assistant.io/integrations/yeelight/)，局域网|Wi-Fi 灯先看 App 中是否有局域网控制选项；Mesh 灯另查网关。|
|欧瑞博 / ORVIBO|社区 [ORVIBO HomeBridge](https://github.com/mozzie1121/orvibohomebridge)，云端推送|核对网关、设备类别及项目维护状态。HA 内置同名入口只针对特定旧插座，不能替代全屋接入。|
|LifeSmart 云起|社区 [LifeSmart](https://github.com/iKaew/hass-lifesmart-addon)，本地中枢或开放平台|区分能否直连中枢、云端是否具备开放平台权限。|
|TP-Link / Tapo / Kasa|内置 [TP-Link Smart Home](https://www.home-assistant.io/integrations/tplink/)|以支持清单与 App 为准，国内普联 App、Tapo、Kasa 不能只按品牌互认。|
|SwitchBot|内置 [SwitchBot Bluetooth](https://www.home-assistant.io/integrations/switchbot/)|先核具体蓝牙型号、HA 端蓝牙覆盖及代理距离，再决定是否需要额外网关。|

## 大家电与暖通

|品牌 / App|候选入口与链路|接之前最值得核对的事|
|---|---|---|
|海尔智家|社区 [banto6/haier](https://github.com/banto6/haier) 云，优先[官方授权页](https://github.com/banto6/haier/blob/HEAD/docs/faq.md)|与海外 hOn 分开。洗衣机、冰箱、洗碗机先找程序、剩余时间、温度等实际实体，能读不代表能远程启动。|
|美的美居 / 部分同平台家电|社区 [Midea AC LAN](https://github.com/wuwentao/midea_ac_lan/blob/HEAD/README_hans.md)，支持的型号走局域网|看品类、通信模块、账号绑定与当期授权服务。日常能本地控制不代表首次添加无需云。|
|格力 / Gree+|内置 [Gree Climate](https://www.home-assistant.io/integrations/gree/)，本地轮询|先在 Gree+ 或对应原厂 App 配网；多联机、墙控器和独立 Wi-Fi 内机分开查。|
|海信爱家|社区 [海信爱家接入记录](https://github.com/zephyr-craft/hisense-aihome-homeassistant)，云端研究线索|先辨别“爱家”和“智慧家”平台；按洗衣、烘干、洗碗等品类核可用实体。不能视为现成通用插件。|
|海信中央空调|社区 [Hisense VRF](https://github.com/buchuman/hisense_vrf)，Modbus TCP|项目面向 i-Modkit HCPC-H2M1C 网关，有海信空调不等于已有该接口。|
|奥克斯 / AC Freedom|社区 [AC Freedom](https://github.com/azadaydinli/ac_freedom)，部分模块可局域网，其他依赖云|先确认 App 和 Wi-Fi 模块，国区账号与云端兼容性待逐机核对。|
|博世 / 西门子家电|内置 [Home Connect](https://www.home-assistant.io/integrations/home_connect/)，云|境内账号、授权地区、App 与远程启动条件分别核实；仅同品牌不足以判断。|

## 清洁、影音、安防与语音

|品牌 / App|候选入口与链路|接之前最值得核对的事|
|---|---|---|
|石头 / Roborock|内置 [Roborock](https://www.home-assistant.io/integrations/roborock/)，多数扫地机本地轮询、云端回退|需要石头 App，核对账号区域与当前登录方式。只绑米家的旧款另查 Miio。地图、分区清扫、实时轨迹是三种能力。|
|科沃斯|内置 [Ecovacs](https://www.home-assistant.io/integrations/ecovacs/)，云推送|先查 DEEBOT 具体机型、账号区域和地图能力；其他清洁品类不能类推。|
|追觅 / MOVA|社区 [Dreame Vacuum](https://github.com/Tasshack/dreame-vacuum)，按型号和版本选本地或云|确认设备绑定 Dreamehome、MOVAhome 还是米家；核对安装分支的支持列表，别把开发分支能力当成稳定版。|
|云鲸|社区 [ha-narwal](https://github.com/chliny/ha-narwal) 大陆账号、云与 MQTT；[NarwalIntegration](https://github.com/sjmotew/NarwalIntegration) 特定机型可本地|区分国内商品名和海外型号。回充、区域清扫和位置回报分别查。|
|TCL / 雷鸟|社区 [TCL TV LAN](https://github.com/DusKing1/ha-tcl-tv)，国内部分 TCL+ / T-Cast 协议机型|核实固件、HA 版本和电视局域网控制。音量可用不代表关机后可唤醒或能回读播放状态。|
|海信电视|社区 [Hisense TV](https://github.com/sehaas/ha_hisense_tv)，电视内置 MQTT 和网络唤醒|先确认机型是否有该服务。国行系统与其他市场固件分别查。|
|其他电视、投影和盒子|内置 [Android TV Remote](https://www.home-assistant.io/integrations/androidtv_remote/) 或 [DLNA DMR](https://www.home-assistant.io/integrations/dlna_dmr/)|检查系统服务与投放能力。Android 内核不代表具备 Android TV Remote Service；投放不等于完整遥控。|
|博联 / Broadlink|内置 [Broadlink](https://www.home-assistant.io/integrations/broadlink/)，局域网|原设备有红外遥控但没有合适集成时可考虑。发出红外码后应显示“已发送”，无回传时保持状态未知。|
|海康威视|内置 [Hikvision](https://www.home-assistant.io/integrations/hikvision/) 或 [ONVIF](https://www.home-assistant.io/integrations/onvif/)，局域网|查 IPC / NVR 实际开放的事件、视频和本地用户权限；视频、移动事件和云台分开验证。|
|大华|标准 [ONVIF](https://www.home-assistant.io/integrations/onvif/) 或社区 [Dahua](https://github.com/rroller/dahua)|先看型号、Profile S、事件与码流支持，不能把工程机能力套给所有消费机。|
|萤石|内置 [EZVIZ](https://www.home-assistant.io/integrations/ezviz/) 用 ezvizlife.com，视频还需本地 RTSP；大陆可查[开放平台](https://open.ys7.com/)|国内账号服务区、平台权限和 RTSP 是否开放单独核实，海外登录文档不能直接套用。|
|Reolink|内置 [Reolink](https://www.home-assistant.io/integrations/reolink/)，本地|查具体摄像机、NVR 或 Hub，尤其是电池型号的接入条件。|
|小爱同学 / 天猫精灵 / 小度|社区 [巴法云](https://github.com/larry-wong/bemfa) 或 [小度桥接](https://github.com/Jackroyal/xiaodu-bridge)|方向是把选中的 **HA 实体提供给语音助手**。要把这些生态里的设备导入 HA，需另查设备本身的集成。|

## 表里没有、型号不符或项目停更时

这张表只是调研起点。Agent 可以自行查新方案，优先核对 [HA 集成目录](https://www.home-assistant.io/integrations/)、厂商说明、[Matter](https://www.home-assistant.io/integrations/matter/)、[HomeKit Device](https://www.home-assistant.io/integrations/homekit_controller/)、[Zigbee2MQTT 型号库](https://www.zigbee2mqtt.io/supported-devices/)，再看维护者仓库的发布、已知问题和近期相同固件的反馈。试搜“品牌 + 型号 + HA / Home Assistant + App 名 / 国区”，只使用公开产品标识。

例：用户说“家里有台扫地机，想在图上看它在哪”。先问绑定哪个 App；找到对应机型后，看实体能否给出坐标或地图。只有清扫状态就显示“清扫中”，别凭空画移动轨迹。另一个方向是让用户从现有 App 控制 HA，不能把两种需求混为一谈。

新增记录沿用表格，附核对日期和原始链接。写清 **产品/地区、集成维护方、依赖、能读、能控、还不知道什么**。只有文档就标“文档所列”，有实机证据再写型号和版本。遇到项目撤回、服务失效或不再维护，把旧结论改成候选或暂缓。缺接口时可改用厂商提供的桥接、独立传感器、红外或仅展示；不用共享账号、导出登录凭证或提交家庭配置。
