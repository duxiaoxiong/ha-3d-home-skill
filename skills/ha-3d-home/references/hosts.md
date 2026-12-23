# 不需要 NAS：按手头硬件落地

已决定要装 HA 时再用这份指南。只检查与所选主机有关的条件，参考 [HA 官方安装入口](https://www.home-assistant.io/installation/) 与所选平台当前要求，以下为编写时的路径。菜单有变化就按官方页面现状指引。用户只看适用的一条。

|现在有什么|推荐路径|代价和影响|
|---|---|---|
|已有能访问的 HA|沿用，先备份再加卡片|不需要第二套 HA，先核实管理权限|
|Apple 芯片 Mac，想体验|官方安装器 + UTM 虚拟机运行 HA OS|保留 macOS；占磁盘和内存，休眠、关机或退出登录会影响控制|
|Intel Mac 或不合要求的旧系统|本机先做离线版；常用可从该电脑给空闲小主机装 HA OS|本机不走 Apple 芯片安装器的虚拟机流程；专机需额外硬件|
|闲置 Windows 电脑|HA OS 虚拟机|保留原系统；主机需开机，USB 转接能力随虚拟化软件变化|
|闲置兼容迷你电脑、树莓派|在空盘装 HA OS，或选 Green 成品主机|专机稳定，写盘会清空目标盘；新购有成本|
|Linux、Proxmox 或支持虚拟化的 NAS|优先 HA OS 虚拟机|可管理 HA 应用，需分配内存、持久磁盘与局域网网络|
|已维护 Docker 的 Linux / NAS|Home Assistant Container|复用主机，自己管卷、升级、外部服务；没有 HA OS 的应用商店|

## Mac：一步一步带着做

1. 苹果菜单 → 关于本机。按[官方 macOS 指南](https://www.home-assistant.io/installation/macos/)，核对 Apple 芯片及 macOS 14.5 或更新版本。留足磁盘和内存。Intel Mac 如计划尝试第三方虚拟化，先核实当前虚拟机支持的 x86-64 HA OS 镜像、UEFI 和网卡；缺乏支持时推荐专机或继续离线。
2. 引导用户从官方页下载 Home Assistant Installer，打开 dmg，把应用拖到“应用程序”，从该目录启动。本人允许必要的本地网络访问。若发现已有 HA，先确认是否复用。
3. 选 Let’s go → Virtual machine，按引导从 UTM 官网安装 UTM，再回安装器；用户本人在系统弹窗允许安装器控制 UTM。查看配置与磁盘路径，常见默认 4 核、4 GB 内存、32 GB 磁盘，以当前页面和主机余量为准。
4. 点 Install 后等安装器显示已就绪，首次下载可能需约 20 分钟。记录虚拟机在家庭网络中的地址。若手机打不开，检查桥接网卡、实际物理接口与访客隔离；能从 Mac 访问 localhost 不代表手机也能访问。不要把 Docker Desktop 端口映射当作完整的家庭局域网发现。
5. 做下方首次启动检查，确认 Mac 醒着时有效。长期使用先测重启、自启与睡眠恢复。若想迁到常开设备，下载备份和恢复所需密钥到安全位置；新机在欢迎页恢复。切换时只让一套生产自动化运行，保留旧机可回退，重新核验网关、USB 设备和访问地址。

## Windows、专机与共享服务器

- [Windows](https://www.home-assistant.io/installation/windows/)：选已有虚拟机软件对应的磁盘，VirtualBox 用 VDI、VMware 用 VMDK、Hyper-V 用 VHDX。解压后新建 64 位虚拟机，按对应教程配置 EFI/代际和安全启动，挂载已有磁盘，桥接或外部交换机，启动到显示 IP。USB 无线协调器先核实透传支持。
- [专机](https://www.home-assistant.io/installation/dedicated/)：[小主机](https://www.home-assistant.io/installation/mini-pc/) 核实兼容架构、UEFI 和目标盘；[树莓派](https://www.home-assistant.io/installation/raspberrypi/) 核对板型、供电、存储。用官方安装器选准确型号。**写盘之前**展示目标设备、容量、会丢失的内容和备份，获得针对该盘的明确授权；不确定就停在选盘页。接有线网络、通电，等路由器出现新主机。Green 按出厂向导接网供电即可。
- [共享主机](https://www.home-assistant.io/installation/shared/)：按对应虚拟机教程导入 HA OS，桥接到网关所在局域网。Linux 容器参考[官方步骤](https://www.home-assistant.io/installation/linux/)。仅在确认没有运行中实例、端口 8123 空闲、卷为专用持久目录且用户选择容器时，才在独立目录生成下列最小 compose。按所在地改时区；Linux 原生 host 网络不再配 ports。NAS 先检查厂商是否支持 host 网络与卷权限。

```yaml
services:
  homeassistant:
    image: ghcr.io/home-assistant/home-assistant:stable
    restart: unless-stopped
    network_mode: host
    environment:
      TZ: Asia/Shanghai
    volumes:
      - ./config:/config
```

在该目录依次 `docker compose config -q`、`docker compose up -d`、`docker compose ps`，记录实际镜像版本。蓝牙、串口或其他硬件按集成文档补所需映射，先确认设备路径。不要给已有容器另起同名副本。需 HA 应用时优先选 HA OS。

## 新装后的访问与备份

同网浏览器打开 `http://homeassistant.local:8123`；不通用路由器所示主机或虚拟机 IP 加 `:8123`。先验证主机自身，再验证手机。IP 通、名称不通查 mDNS；都不通查启动进度、网络、VLAN、受控防火墙和端口。用自己的新实例创建本人管理员账户；出现已有登录页就先核对实例。设置时区、单位和位置，手机再次登录。设置 → 系统 → 备份，创建并下载可恢复副本，单独保管加密恢复信息。此时再加设备。远程访问另按需选择 HA Cloud 或可信 VPN，家庭内使用无需公网转发。
