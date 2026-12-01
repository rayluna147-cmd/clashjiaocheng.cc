---
title: "Clash 无法连接 / 开启后打不开网页怎么办？7 步急救与系统代理残留清理"
description: "开着 Clash 网页一直转圈，或者关掉 Clash 后连百度微信都断网报 ERR_PROXY_CONNECTION_FAILED？先分清两类完全不同的症状，再按 7 步标准急救流程逐项排除配置未激活、端口插件冲突、系统代理残留、TUN 模式与杀软拦截，附 Windows/macOS 一键清理命令。"
category: "故障排查"
subcategory: "Clash 无法连接"
tags: ["连接失败", "无法上网", "故障排查", "端口冲突", "ERR_PROXY_CONNECTION_FAILED", "系统代理残留"]
pubDate: 2026-12-01
updatedDate: 2026-12-01
featured: true
order: 1
keywords: ["Clash 连接失败", "Clash 无法连接", "Clash 开启后上不了网", "关闭 Clash 无法上网", "ERR_PROXY_CONNECTION_FAILED"]
platforms: ["Windows", "macOS", "Android", "Linux"]
quickAnswer: "遇到 Clash 开启后断网或关闭后全网瘫痪，先做症状分流：如果关掉软件后连百度、微信都打不开并报 ERR_PROXY_CONNECTION_FAILED，100% 是系统代理残留，直接进系统网络设置或用 PowerShell / networksetup 命令把手动代理清零即可 30 秒复活；如果是开着 Clash 网页转圈，按顺序查这 5 项：① 订阅卡片是否真正点击高亮激活；② 系统时间是否准确；③ 浏览器 SwitchyOmega 插件或其他代理工具是否抢占端口；④ 是否误开全局/直连模式；⑤ 终端和软件不走系统代理需开启 TUN 模式，同时检查杀毒软件是否误删了 Mihomo 内核。"
relatedLinks:
  - title: "Clash 节点全部超时（Timeout）怎么办？"
    href: "/troubleshooting/nodes-timeout/"
  - title: "Clash 订阅更新失败排查"
    href: "/troubleshooting/subscription-update-failed/"
  - title: "Clash DNS 异常与劫持排查"
    href: "/troubleshooting/dns-issues/"
  - title: "Clash 客户端核心启动报错排查"
    href: "/troubleshooting/client-core-errors/"
  - title: "Clash TUN 模式原理与开启指南"
    href: "/config/tun-mode/"
faqs:
  - q: "关掉 Clash 之后，连百度、B 站和微信都打不开网页了怎么办？"
    a: "这是最典型的「系统代理残留」。电脑异常关机、蓝屏或任务管理器强杀进程时，Clash 没来得及把系统代理开关复原，浏览器还在傻傻地把流量发往已经关闭的 127.0.0.1:7897 端口。Windows 进「设置 → 网络和 Internet → 代理」关闭手动代理服务器，或用管理员 PowerShell 重置注册表 ProxyEnable=0；macOS 进「系统设置 → 网络 → 代理」全部取消勾选，或用 networksetup 命令一键关闭即可恢复。"
  - q: "为什么 Chrome 能正常打开 Google，但终端 git clone、Python pip 和部分桌面软件死活连不上？"
    a: "因为浏览器默认会读取操作系统的 HTTP 代理设置，而命令行终端、Git、Windows 微软商店（UWP）和大多数游戏客户端压根不理会系统代理，直接裸连外网。解决办法有两个：一是在 Clash Verge Rev 等客户端里安装服务模式并开启 TUN 虚拟网卡，接管整机流量；二是只给当前终端窗口配置 HTTP_PROXY / HTTPS_PROXY 环境变量。"
  - q: "Clash 提示开启成功，节点测速也是绿的，但浏览器打开任何网页都报错 ERR_PROXY_CONNECTION_FAILED？"
    a: "八成是端口对不上号或者浏览器插件在捣乱。比如你以前用旧版 Clash for Windows 端口是 7890，后来换了 Clash Verge Rev 默认端口变成 7897，但 Chrome 里装的 SwitchyOmega / ZeroOmega 插件还死死锁在 7890 上。把浏览器代理插件切回「系统代理」模式或直接禁用，再把 Clash 里的系统代理开关重新开关一次即可。"
  - q: "同时开了公司 VPN（如 EasyConnect / Cisco AnyConnect）和 Clash，结果两边一起断网怎么处理？"
    a: "商业 VPN 和 Clash 都会修改系统路由表或虚拟网卡，同时开启几乎必然打架。最稳妥的做法是日常只留一个运行；如果工作必须同时挂公司内网，关掉 Clash 的 TUN 模式，只用系统代理配合精细分流规则，或者把公司内网网段写进 Clash 的 skip-proxy / tun exclude-route 列表里。"
  - q: "刚导入机场订阅，打开系统代理为什么一点反应都没有，还是打不开外网？"
    a: "新手最容易犯的一个小疏忽：只点了「导入」，忘了去「订阅 / Profiles」页面用鼠标左键点一下刚刚导入的那张配置卡片。很多客户端导入新订阅后并不会自动帮你切换过去，后台跑的还是空白默认配置，必须把目标卡片点到高亮激活状态才算生效。"
  - q: "Windows 下 Clash Verge Rev 界面能打开，但系统代理开关点了没反应，日志也是空的，怎么回事？"
    a: "通常是后台的 Mihomo 内核压根没启动起来。常见原因有两个：一是 Windows Defender、360 或火绒把安装目录下的 verge-mihomo.exe 当成风险文件静默隔离了；二是软件装在了包含中文字符或特殊符号的文件夹里导致内核启动异常。把安装目录加入杀软白名单并重装到纯英文路径（如 C:\\ClashVerge）即可解决。"
  - q: "开启全局（Global）模式后，为什么连国内淘宝和知乎都打不开了？"
    a: "全局模式会把你所有流量——无论国内还是国外——统统塞进 Global 策略组里选中的那个节点。如果你恰好选了一个已经失效的超时的节点，或者某些海外落地机本身屏蔽了国内电商和视频网站，就会出现全网瘫痪。平时上网务必把模式切回「规则（Rule）」，让国内网站直连、海外网站走代理。"
  - q: "手机端 Android / iOS 打开 Clash 或小火箭后无法联网，怎么快速排查？"
    a: "先看状态栏顶部有没有出现「VPN」小图标，如果没有说明系统 VPN 权限没拉起或被其他 VPN 抢占；如果有图标却全断，先关闭手机的「私有 DNS」设为自动，再检查是不是开了全局模式却选了失效节点，最后关掉 Wi-Fi 切 5G 流量做对照测试，看是不是本地路由器或校园网拦截。"
sources:
  - name: "Clash Verge Rev 官方文档与常见故障汇总"
    url: "https://github.com/clash-verge-rev/clash-verge-rev"
  - name: "Microsoft Windows WinHTTP 与系统代理设置文档"
    url: "https://learn.microsoft.com/en-us/windows/win32/winhttp/netsh-exe-commands"
---

每次帮朋友远程修电脑，只要听到“我开了 Clash 之后网页全打不开了”，或者更惨一点的“我把 Clash 都关了，现在连百度和微信都断网了，是不是电脑中毒了”，我基本不用看屏幕，心里就已经猜出八九不离十了。

这类故障看着吓人，其实底层逻辑特别单纯。别急着重启路由器，更别听网上那些乱七八糟的教程去重置网卡驱动或者重装系统——99% 的情况根本没那么严重。只要你先花 10 秒钟分清楚自己属于哪种症状，然后跟着下面这套我用了七八年的 7 步急救清单从上往下排，两三分钟就能把网拉回来。

---

## 先花 10 秒分流：你属于症状 A，还是症状 B？

修网络最忌讳不分青红皂白一顿乱点。先做个最简单的动作：**把你电脑上的 Clash 客户端彻底退出**（注意不是点右上角叉号最小化到托盘，而是右键任务栏托盘图标点「退出 / Quit」），然后打开浏览器访问一下 `https://www.baidu.com`。

根据结果，立刻分成两条完全不同的排障路线：

- **症状 A：关掉 Clash 后，百度、B 站、微信全都秒开；只要一打开 Clash，网页就一直转圈或者报 `ERR_CONNECTION_TIMED_OUT` / `ERR_CONNECTION_CLOSED`。**
  这说明你的宽带和电脑底层网络完全健康，病根出在 **Clash 自身配置、订阅没激活、模式选错、端口冲突或者节点挂了**。请直接从下面的「第 1 步」顺序往下排。
- **症状 B：哪怕已经把 Clash 彻底退出了，甚至重启了路由器，浏览器里连百度都打不开，Chrome / Edge 硕大一行英文报错 `ERR_PROXY_CONNECTION_FAILED`（代理服务器出现问题，或者地址有误）。**
  别慌，你电脑没中毒，宽带也没欠费。这是经典的**「系统代理残留」**——Clash 退出时没来得及把操作系统的代理开关关掉，导致浏览器还在死心眼地把所有网页请求发给已经死掉的本地端口 `127.0.0.1:7897`。**症状 B 的朋友不用看前面四步，直接滑到本文「第 5 步：彻底清理系统代理残留」**，30 秒包治百病。

### 附：浏览器 5 个高频报错代码速查（看一眼直接跳步）

如果你懒得猜，直接核对 Chrome / Edge 屏幕上那一小行灰色英文错误码，能省一半排查时间：

| 浏览器错误代码 | 底层人话翻译 | 90% 对应的直接病因与跳转步骤 |
| :--- | :--- | :--- |
| `ERR_PROXY_CONNECTION_FAILED` | 找不到本地代理端口，门关着 | Clash 已退出但系统代理残留、SwitchyOmega 插件锁死旧端口，或 Mihomo 内核压根没启动。直奔 **第 3 步 / 第 5 步 / 第 7 步**。 |
| `ERR_TUNNEL_CONNECTION_FAILED` | 连上了本地代理，但代理往外打隧道失败 | 订阅未激活、选中的节点已经挂了、流量跑干，或者系统时间误差超 90 秒。直奔 **第 1 步 / 第 2 步 / 第 4 步**。 |
| `ERR_CONNECTION_TIMED_OUT` | 请求发出去石沉大海，干等到超时 | 节点入口 IP 失效、本地宽带或公司防火墙静默丢包。先切手机 5G 热点对照，再看 [节点全部超时排查](/troubleshooting/nodes-timeout/)。 |
| `ERR_CONNECTION_RESET` | 连接刚建立就被中间设备强行掐断 | 流量没进代理直接撞墙（比如误开直连模式、规则没命中），或协议特征被阻断。检查 **第 4 步** 规则模式。 |
| `DNS_PROBE_FINISHED_NXDOMAIN` | 域名压根翻译不出 IP 地址 | 本地 DNS 抽风或 Fake-IP 缓存污染。先关代理清 DNS 缓存，再看 [Clash DNS 异常排查](/troubleshooting/dns-issues/)。 |

---

## 7 步标准急救流程（从快到慢，通常 2 分钟定位）

确认好症状后，咱们按“改起来最快、踩坑率最高”的顺序，一步一步把雷排干净。

### 第 1 步：确认订阅卡片真正「选中激活」，且没到期没跑干流量

这听起来像废话，但说实话，我至少帮二三十个新手踩过这个极其反人类的界面坑。

很多客户端（比如 Clash Verge Rev、FlClash）在你把订阅链接粘贴进去、点完「导入」之后，配置列表里确实多出了一张写着机场名字的卡片，**但软件默认并不会自动帮你切换过去**！后台引擎跑的还是软件自带的那份空白默认配置，里面一个节点都没有。你兴冲冲地打开了系统代理，流量全扎进黑洞里，网页自然打不开。

**立刻核对两件事：**
1. 点开客户端左侧的「订阅 / Profiles」页面，用**鼠标左键点一下**你刚导入的机场配置卡片，确认它周围出现了明显的**高亮边框**（或者左侧有绿色/蓝色选中竖条）。如果点完之后顶部或右下角弹出红色配置错误提示，说明订阅文件格式有问题，需要更新订阅或检查内核版本。
2. 顺眼扫一下卡片下方的**剩余流量进度条**和**到期日期**。要是显示流量已经 100% 耗尽，或者到期日已经是昨天，那就别再怀疑软件出故障了，去机场官网续费或者切备用订阅吧。

### 第 2 步：校准电脑/手机系统时间（误差超 90 秒全线静默失败）

如果配置卡片确实亮着、流量也大把，但开着代理就是死活连不上外网，第二秒就去瞄一眼屏幕角落的时钟。

现在主流的代理协议里，VMess 强制校验客户端与服务器时间差（超过 90 秒服务端直接扔包），而 Trojan、VLESS Reality、Hysteria2 走的是 TLS 加密握手，时间歪了证书校验直接报错。尤其是装了 Windows + Linux 双系统的机器、或者几年没换过主板纽扣电池的台式机，经常莫名其妙快几分钟或慢几小时。

- **Windows 10 / 11**：右键任务栏时间 →「调整日期和时间」→ 打开「自动设置时间」→ 点「立即同步」。如果点不动或者提示同步失败，右键开始菜单打开**终端（管理员）**，直接执行：

```powershell
net start w32time
w32tm /config /manualpeerlist:"ntp.aliyun.com" /syncfromflags:manual /reliable:yes /update
w32tm /resync /force
```

- **macOS**：进「系统设置」→「通用」→「日期与时间」开启自动同步，或者直接打开终端敲一行 `sudo sntp -sS time.apple.com`。

时间拉齐之后，回浏览器刷新一下页面，很多莫名其妙的断链当场就通了。

### 第 3 步：揪出抢端口的“内鬼”——多代理软件与浏览器插件冲突

电脑里装过不止一款科学上网工具或加速器的朋友，这一步命中率极高。

代理软件工作的基本原理，是在你本机开一个监听端口（比如 Clash Verge Rev 默认用 `7897`，老版 Clash for Windows 用 `7890`，v2rayN 默认 `10808/10809`），然后把系统代理指到这个端口上。一旦电脑里出现**两个老大抢同一个地盘**，网络立刻瘫痪。

重点排查三个地方：

1. **后台同时跑了其他代理或 VPN**：检查任务栏托盘和后台进程，把 v2rayN、SSR、Shadowsocks、游戏加速器（UU、雷神、迅游等）、以及公司办公 VPN（EasyConnect、Cisco AnyConnect、FortiClient）统统彻底退出。尤其是商业 VPN，它会强行篡改系统路由表，和 Clash 同时开基本必断网。
2. **浏览器装了 SwitchyOmega / ZeroOmega 等代理扩展（头号暗坑）**：
   这坑坑过无数老玩家。浏览器扩展的代理控制优先级**高于**操作系统的系统代理！假如你半年前用 Clash for Windows 的时候，在 Chrome 的 SwitchyOmega 插件里建了个情景模式，端口写死了 `127.0.0.1:7890`；今天你换了新版的 Clash Verge Rev，它的默认混合端口改成了 `7897`。结果 Clash 自己跑得欢，Chrome 却还被插件死死按着往 `7890` 端口发包，一打开网页就报 `ERR_PROXY_CONNECTION_FAILED`。
   **解法**：点开 Chrome / Edge 右上角的扩展图标，把 SwitchyOmega / ZeroOmega 切换为**「系统代理（System Proxy）」**，或者干脆先把它禁用掉，刷新网页立马见效。如果你还装了什么广告拦截增强版、免费 VPN 插件（比如各种来路不明的 Chrome 免费翻墙扩展），也一并关掉。
3. **命令行查端口是不是被别的程序霸占了**：如果你怀疑 `7897`（或你在设置里配的混合端口）被别的软件占用了，开终端一行命令就能捉贼：

Windows（PowerShell 或 CMD）：
```powershell
netstat -ano | findstr 7897
```
如果输出了一行 `LISTENING`，记下最右边那串数字（PID 进程号），再敲 `tasklist | findstr 进程号`，就能看清到底是 `verge-mihomo.exe` 在监听，还是被别的程序抢占了。

macOS / Linux（终端）：
```bash
lsof -i :7897
```
如果发现端口被占或者干脆没查到任何程序监听 `7897`，那就要跳去后面的第 7 步查内核是不是根本没启动起来。

### 第 4 步：检查代理模式别误选「全局」或「直连」，再测速换节点

点开客户端左侧的「代理 / Proxies」页面，盯住最顶部的模式切换栏：

- **规则（Rule）**：日常 99% 的时间都应该选它。国内网站直连，海外网站走代理，互不打扰。
- **直连（Direct）**：顾名思义，所有流量都不走代理。很多人不小心手滑点到这里，软件明明开着，外网就是打不开。
- **全局（Global）**：所有流量一股脑全走 `GLOBAL` 策略组里选中的那一个节点。如果你误开了全局模式，而 `GLOBAL` 里默认选中的又是 `DIRECT`（直连）或者一个刚好维护挂掉的节点，就会出现**开着软件连国内网站一起变慢甚至全挂**的诡异现象。

把模式老老实实切回 **规则（Rule）**，然后在你的主力策略组（通常叫「节点选择」「Proxy」或机场名字）里点一下测速按钮：
- 如果只有当前选中的香港节点红了，其他日本、新加坡节点是绿的，直接鼠标点一下换个绿字节点就行。
- 如果放眼望去**所有节点清一色全红显示 `Timeout`**，那说明问题已经聚焦到节点链路或订阅本身，直接移步我们专门写的深度排错手册 [Clash 节点全部超时（Timeout）怎么办？](/troubleshooting/nodes-timeout/)，按里面的 5 步根因接着修。

### 第 5 步：清理系统代理残留（彻底根治关闭 Clash 后断网 / `ERR_PROXY_CONNECTION_FAILED`）

刚才开头提到的「症状 B」——**关掉 Clash 后连百度、微信都打不开**，核心原因就是操作系统的手动代理开关卡死在了开启状态。

为什么会卡死？平时你正常点「退出」，Clash 会顺手把系统里的代理开关改回关闭；但如果你遇到了 Windows 蓝屏重启、笔记本突然没电关机、直接用任务管理器把进程强杀了，或者软件崩溃闪退，退出清理代码压根没机会执行，系统注册表里就永远留着一条 `127.0.0.1:7897` 的幽灵代理。

下面分别给出 Windows 和 macOS 的图形界面清理法，以及我更推荐的**命令行一键清零法**（图形界面偶尔会因为系统缓存点完不生效，命令行直捅底层，百发百中）。

#### Windows 10 / 11 清理实操

**方法一：图形界面（适合大多数情况）**
1. 按键盘快捷键 `Win + I` 打开 Windows「设置」。
2. 点击左侧的「网络和 Internet」→ 点进「代理（Proxy）」。
3. 先看上方「自动代理设置」里的**「使用设置脚本」**，如果开着就点编辑把它关掉。
4. 再看下方「手动代理设置」里的**「使用代理服务器」**，点「编辑」，把开关拨到**关（Off）**，顺手把下面框里的 `127.0.0.1` 和端口号清空，点击「保存」。

**方法二：PowerShell 一键核弹级清理（界面关不掉或反复反弹时必杀）**
右键点击开始菜单，选择**「终端（管理员）」**或「Windows PowerShell（管理员）」，把下面整段命令复制粘贴进去按回车：

```powershell
# 1. 关闭当前用户 IE/系统手动代理并清空地址与 PAC 脚本
$regPath = "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings"
Set-ItemProperty -Path $regPath -Name ProxyEnable -Value 0
Remove-ItemProperty -Path $regPath -Name ProxyServer -ErrorAction SilentlyContinue
Remove-ItemProperty -Path $regPath -Name AutoConfigURL -ErrorAction SilentlyContinue

# 2. 重置系统底层 WinHTTP 代理（解决微软商店、系统更新、PowerShell 断网）
netsh winhttp reset proxy

# 3. 刷新本机 DNS 缓存
ipconfig /flushdns

Write-Host "系统代理残留与 DNS 缓存已清理完毕，请刷新浏览器测试。" -ForegroundColor Green
```

敲完回车看到绿色提示，不用重启电脑，直接切回浏览器按 F5 刷新百度，十有八九瞬间满血复活。顺带一提，如果你想彻底避免以后 Windows 自动更新或异常断电留下代理残留，可以去 [Windows Clash 完整使用教程](/guide/windows-guide/) 里看看服务模式与退出习惯的最佳实践。

#### macOS 清理实操

**方法一：图形界面**
1. 点屏幕左上角苹果图标 →「系统设置」→「网络」。
2. 点进你当前正在连的网络（比如「Wi-Fi」或「以太网」）→ 点击「详细信息...」→ 左侧切到「代理」。
3. 把列表里的**「自动代理配置」「网页代理（HTTP）」「安全网页代理（HTTPS）」「SOCKS 代理」**这几个开关全部关闭，最后点右下角「好」保存。

**方法二：终端 `networksetup` 一键清理（比点菜单快十倍）**
打开 macOS「终端」，先查一下你当前网卡的准确名称（常见是 `Wi-Fi`，接了拓展坞有线网可能是 `USB 10/100/1000 LAN` 或 `Ethernet`）：

```bash
networksetup -listallnetworkservices
```

确认好名字后（下面以最常见的 `"Wi-Fi"` 为例，如果你插网线就把引号里的名字换掉），依次执行下面四行，把 HTTP、HTTPS、SOCKS、PAC 自动代理一锅端：

```bash
networksetup -setwebproxystate "Wi-Fi" off
networksetup -setsecurewebproxystate "Wi-Fi" off
networksetup -setsocksfirewallproxystate "Wi-Fi" off
networksetup -setautoproxystate "Wi-Fi" off
```

如果你还顺手想看一眼清干净了没有，敲 `scutil --proxy`，只要输出里的 `HTTPEnable`、`HTTPSEnable`、`SOCKSEnable`、`ProxyAutoConfigEnable` 全是 `0`，就说明 macOS 已经彻底干干净净了。更多 Mac 端进阶配置可以参考 [macOS Clash 使用教程](/guide/macos-guide/)。

#### 进阶隐藏坑：环境变量与 Git 里的“幽灵代理”

如果你平时写代码，清理完系统代理后发现浏览器正常了，但 `git push`、`pip install`、`npm install` 或 `curl` 依然报错 `Failed to connect to 127.0.0.1 port 7890`，那十有八九是你以前照着网上的教程，把旧端口写进了系统永久环境变量或者 Git 全局配置里，关掉 Clash 后它们还在死磕那个早已废弃的端口。

排查清理非常快：
- **Windows PowerShell 检查环境变量**：敲 `Get-ChildItem Env:*proxy*`，如果屏幕吐出 `HTTP_PROXY` 或 `HTTPS_PROXY` 指向旧端口，进「此电脑 → 属性 → 高级系统设置 → 环境变量」把它们删掉，重启终端即可。
- **清理 Git 全局残留代理**：直接在终端执行两行：

```bash
git config --global --unset http.proxy
git config --global --unset https.proxy
```

很多时候折腾半小时以为电脑网络坏了，结果就栽在这一行半年前随手写进 `.gitconfig` 的旧配置上。

### 第 6 步：浏览器能上外网，但终端、Git、游戏或 UWP 软件连不上？该开 TUN 了

排到这一步，还有一类极其高频的“半残”症状：**Chrome 和 Edge 刷 Google、看 YouTube 飞快，但打开终端 `git clone` 卡死、`pip install` 超时、微软商店转圈、Telegram 一直 `Connecting...`，或者打外服游戏死活进不去大厅**。

这压根不是 Clash 坏了，而是你只开了「系统代理」，没开「TUN 模式」。

用人话解释两者的区别：
- **系统代理（System Proxy）**：相当于你在系统里贴了张告示“外网流量请走 7897 端口”。Chrome、Edge、Safari 这些乖孩子会主动看告示走代理；但终端里的 `curl`、`git`、`npm`、`docker`，还有 Windows 微软商店（UWP 应用）、大部分端游客户端压根不看这张告示，它们头铁得很，直接裸奔连外网，自然撞墙。
- **TUN 模式（虚拟网卡）**：直接在操作系统底层插进一张虚拟网卡，接管路由表。不管应用程序愿不愿意看告示，只要它发出的网络包想出门，统统先经过 Clash 虚拟网卡按规则分流。

**按你的使用习惯选一种解法：**

1. **省心全接管（推荐绝大多数人）**：
   在 Clash Verge Rev 里，先到「设置」→「服务模式（Service Mode）」右侧点安装并授予管理员权限（安装成功后盾牌或状态会变绿），然后再把「TUN 模式」开关打开。打开后，电脑上所有软件、终端、游戏都会自动按规则分流。详细原理、DNS 配合以及防回环细节可以看看 [Clash TUN 模式配置指南](/config/tun-mode/)。
2. **开发者轻量解法（不想开 TUN，只想让当前终端走代理）**：
   写代码的朋友有时候不想整机走 TUN 影响本地 Docker 或内网开发，直接在终端里临时注入代理环境变量就行（端口以你客户端实际混合端口 `7897` 为准）：

Windows PowerShell：
```powershell
$env:HTTP_PROXY="http://127.0.0.1:7897"
$env:HTTPS_PROXY="http://127.0.0.1:7897"
```

macOS / Linux（Bash / Zsh）：
```bash
export http_proxy="http://127.0.0.1:7897"
export https_proxy="http://127.0.0.1:7897"
export all_proxy="socks5://127.0.0.1:7897"
```

注意这种环境变量只对当前这个终端窗口生效，关掉窗口自动还原，干活非常清爽。

#### 别漏了两个桌面端高频例外：UWP 回环隔离 & 软件自带代理

即使你开了系统代理甚至 TUN 模式，还有两个特别容易让人挠头的例外情况：

- **Windows 微软商店、Xbox、OneNote 等 UWP 应用断网**：Windows 出于安全沙箱机制，默认禁止 UWP 应用访问本机回环地址 `127.0.0.1`。如果你只开了系统代理没开 TUN，这些微软自带商店应用会直接显示无网络。要么直接切到 TUN 模式彻底绕开回环限制，要么在 Clash Verge Rev 的「设置」里找到 **UWP 工具（解除回环限制）**，一键把需要的微软应用勾选放行并保存。
- **Telegram / Discord 等软件自己藏着独立代理开关**：我自己就踩过这个坑——浏览器和全局网络都好好的，偏偏 Telegram 电脑版左下角一直转圈显示 `Connecting...`。点进 Telegram「设置 → 高级 → 连接类型」一看，原来半年前手动填过一个 `SOCKS5 127.0.0.1:7890`，换新客户端后端口变 `7897` 了它还在傻连旧端口。把连接类型改回「尝试通过 IPv6 连接 / 使用系统代理设置」，或者把旧 SOCKS5 删掉，一秒恢复收发消息。

### 第 7 步：检查杀毒软件是否误删了内核，以及安装路径有没有中文

如果你走到最后一步，发现客户端界面虽然打开了，但**点系统代理开关没反应、节点列表一片空白、或者日志里干干净净什么都不滚，甚至直接弹窗提示 `core failed to start` / `mihomo` 启动失败**——那大概率是后台真正干活的 Mihomo 内核进程直接胎死腹中了。

Windows 平台上，这种惨案 90% 由两个元凶造成：

1. **Windows Defender、360 安全卫士、火绒等杀软静默隔离了内核**：
   因为代理内核具备流量转发和修改系统网络配置的能力，国产杀软和 Windows Defender 隔三差五就会抽风把 `verge-mihomo.exe`（或 `mihomo.exe`、`clash-meta.exe`）当成木马给静默删掉或关进隔离区。软件外壳还活着，脑子已经没了。
   **怎么修**：
   - 打开「Windows 安全中心」→「病毒和威胁防护」→ 点「保护历史记录」，看看最近有没有拦截过 `mihomo` 相关文件，如果有就点「还原」。
   - 更彻底的做法是进「病毒和威胁防护设置」→「管理设置」→ 滑到底部点「添加或删除排除项」，把你的 Clash 安装目录（例如 `C:\Program Files\Clash Verge`）整个加进白名单，然后重新覆盖安装一次客户端。如果你装了 360 或火绒，同样去它们的信任区/白名单里把整个文件夹放行。
2. **安装路径带中文字符或奇葩空格**：
   很多朋友下载便携版解压的时候，随手扔进了 `D:\桌面\工具\科学上网\Clash\` 这种多层中文目录里。Mihomo 内核和部分服务脚本在 Windows 下调用路径时，一旦遇到中文字符编码解析出错，或者文件夹权限不够，就会默默启动失败。**老实装在纯英文短路径下**（比如 `C:\ClashVerge` 或 `D:\Tools\Clash`），能避开一大半玄学报错。

如果是遇到具体的内核报错弹窗（比如权限不足、服务安装失败、端口绑定被拒），可以顺着去读我们单独整理的 [Clash 客户端核心启动报错排查](/troubleshooting/client-core-errors/)；如果网页能连上但加载极慢、老是解析错 IP 或者打不开特定国内网站，下一步就该去查查 [Clash DNS 异常与劫持排查](/troubleshooting/dns-issues/)。

---

## 写在最后：养成三个小习惯，以后基本告别断网抓狂

折腾了这么多年代理，我觉得真正好用的排查技巧固然重要，但比事后救火更省心的，是平时顺手养成的三个防踩坑习惯：

1. **退软件走正门，别直接强杀**：要关机或者不想用代理时，先在客户端里把「系统代理」和「TUN 模式」关掉，或者右键托盘图标正常点「退出」，别养成直接任务管理器干掉进程的习惯，这样几乎永远不会碰到 `ERR_PROXY_CONNECTION_FAILED`。
2. **把 PowerShell / `networksetup` 清理命令存进备忘录**：真碰上突发断网连搜索都搜不了的时候，打开本地备忘录复制粘贴两秒钟就能自救，不用干着急。
3. **浏览器尽量少装来路不明的代理插件**：既然系统级客户端（Clash Verge Rev / FlClash）本身的分流规则就已经足够细了，Chrome/Edge 里就别再叠一层 SwitchyOmega 或者乱七八糟的免费代理扩展，减少一层中间商，就少一半莫名其妙的端口冲突。

按上面这 7 步走下来，只要你的宽带本身没欠费、机场没彻底失联，不管是开着转圈还是关掉全断，基本都能在两三分钟内自己修得明明白白。
