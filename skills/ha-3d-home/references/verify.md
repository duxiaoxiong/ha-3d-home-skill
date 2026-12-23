# 用手头的浏览器验收

不要为验收强制安装某个浏览器、插件或代理。按环境和用户偏好任选现有浏览器接口、普通 Chrome/Edge CDP、Playwright、WebDriver、开发者工具、手动实机；已有操作规则优先。只用自己打开的测试页。登录由用户本人完成，证据留在私有目录。

## 没有自动化时，把下列动作分轮发给用户

1. “用浏览器打开我给的 preview.html。看到‘离线模拟’和房间名后，点进一个房间，再点全屋。请告诉我进门左右和阳台的位置对不对。”若手机文件管理器只显示文本，在电脑浏览器打开。需要本机 HTTP 时，在仅含示例的目录用 `python3 -m http.server 8765 --bind 127.0.0.1`，访问 `http://127.0.0.1:8765/preview.html`；用完 Ctrl+C。这个地址只能本机用。
2. “左右拖动画面，点俯视、复位，再点一盏模拟灯。试试竖屏和横屏，底部按钮都能点到吗？”无硬件加速时应有平面图和设备列表。要看遮挡时只需用户提供局部画面或文字现象。
3. “如果试的是灯，打开 HA 里的试用页，看刚才那盏灯。先在原 App 切一次，再从卡片打开详情试一次，确认灯本身有反应，最后恢复原状。”只在获准试灯时这样做。只读设备可对照现场读数。记录哪个方向失败。没有回报就写“待用户实测”，不要代填。

## 有自动化时

- 浏览器工具：打开目标页 → 读取结构 → 按文字或作用域定位 → 操作 → 等可观察结果。例：起步包房名在地图和导航各有一个，限定 `nav`；设备在 `footer`。遇到 Shadow DOM 先找 `room-atlas-card` 再取 `shadowRoot`。画布内容要看实际渲染，DOM 有 canvas 不等于有画面。
- 普通 Chromium CDP：可以用现有客户端。需要启动调试浏览器时用**独立临时配置目录**，不占用户主配置；只监听回环，端口先查空闲。示例（按系统换浏览器可执行文件和目录）：

```sh
google-chrome --remote-debugging-address=127.0.0.1 --remote-debugging-port=9222 --user-data-dir=/临时目录/独立测试配置
```

  在这个浏览器打开离线页，检查 `http://127.0.0.1:9222/json/list`，仅选择 URL 对应的 page。用 CDP 客户端接该页的 webSocketDebuggerUrl，按需调用 `Runtime.evaluate`、`Emulation.setDeviceMetricsOverride`、`Page.captureScreenshot`。结束时清除尺寸覆盖，退出该测试实例。不要共享调试端口、抓取账号或输出会话数据。也可直接在该页开发者工具控制台运行下列只读检查：

```js
const host = document.querySelector('room-atlas-card')
const root = host.shadowRoot
console.table([...root.querySelectorAll('nav button,footer button')].map(b => ({
  label: b.textContent, visible: !!b.getClientRects().length,
  disabled: b.disabled, selected: b.getAttribute('aria-pressed')
})))
```

- 已有 Playwright 与 Chromium，可直接在能解析 playwright 的目录新建 `check.mjs`，执行 `node check.mjs "实际路径/preview.html"`。下面只操作虚构初始样例，换户型后改成目标名称。没有 Playwright 就走上面任一路线。

```js
import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
const browser=await chromium.launch()
try {
  const page=await browser.newPage({viewport:{width:360,height:740}})
  page.setDefaultTimeout(8000)
  await page.goto(pathToFileURL(process.argv[2]).href)
  await page.getByText(/离线模拟/).waitFor()
  await page.locator('nav').getByText('客厅',{exact:true}).click()
  const devices=page.locator('footer')
  await devices.getByText(/顶灯/).waitFor({state:'hidden'})
  await devices.getByText('主灯 · 已开').click()
  await devices.getByText('主灯 · 已关').waitFor()
  await page.getByRole('button',{name:'复位'}).click()
  await devices.getByText('顶灯 · 已关').waitFor()
  console.log('离线选房、切灯和返回通过')
} finally { await browser.close() }
```

## 放行证据

|场合|应当观察到|失败时先查|
|---|---|---|
|离线首屏|图有内容、房间方向正确、无外网依赖|文件打开方式、控制台首个错误、WebGL 降级|
|窄屏、平板横竖、桌面|可旋转、返回，房名不互盖，列表可达，退出详情还在原房间|视口尺寸、安全区、手势抢占、标签遮挡|
|模拟异常|关、未知、不可用、恢复分别呈现；无 WebGL 仍可选房|数据缺失处理、2D 坐标、监听器清理|
|原生与面板|同一个实体、实物、回传一致；移动镜头不发命令|实体映射、原生详情事件、集成|
|进阶功能已启用|切主题保留视角；推镜中断恢复；风扇和灯独立；批量预检保护对象|状态耦合、动画取消、保护名单|
|真实发布|新客户端取新资源、旧页仍可用、备份可找|缓存版本、资源类型、旧配置被覆盖|

按实际执行记录浏览器版本、宽高、动作、预期/结果与未测项。手机尺寸模拟不能代替真机的触控、GPU、局域网访问或设备回传。
