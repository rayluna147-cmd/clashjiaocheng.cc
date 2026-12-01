---
title: "Clash Windows 使用教程：Clash Verge Rev 安装、TUN 服务模式、开发者代理与全坑排查"
description: "Windows 10 / 11 使用 Clash 深度实战指南：涵盖 x64/ARM64 安装包选择、纯英文路径与 Defender 放行、Clash Verge Rev/FlClash/Clash Party 真实对比、订阅导入激活、Service Mode 服务模式与 TUN 虚拟网卡、UWP 回环解除、终端/Git/WSL2/Docker 代理配置及常见断网急救。"
category: "Clash 教程"
subcategory: "Windows 教程"
tags: ["Windows", "Clash Verge Rev", "FlClash", "Clash Party", "Clash Windows", "TUN 模式", "WSL2 代理"]
pubDate: 2026-12-01
updatedDate: 2026-12-01
featured: true
order: 3
keywords: ["Clash Windows 教程", "Clash Windows 下载", "Clash Verge Rev Windows", "Windows TUN 模式", "Clash 服务模式", "WSL2 Clash 代理"]
platforms: ["Windows"]
clientVersion: "Windows 10 / 11 (x64 / ARM64)"
schemaType: "HowTo"
quickAnswer: "Windows 10/11 日常首选 Clash Verge Rev：确认系统为 x64 后从 GitHub Releases 下载 x64-setup.exe，安装到纯英文路径并放行 Windows Defender；导入订阅后务必单击卡片激活，在「规则」模式下测速选节点并开启「系统代理」。需要让命令行、游戏、UWP 应用或开发工具走代理时，在设置中安装服务模式（Service Mode）再开启 TUN 模式即可。"
relatedLinks:
  - title: "Clash Verge Rev 客户端详情"
    href: "/clients/clash-verge-rev/"
  - title: "Clash Party 桌面客户端"
    href: "/clients/clash-party/"
  - title: "Clash 订阅导入教程"
    href: "/subscription/import/"
  - title: "Clash 无法连接排查"
    href: "/troubleshooting/connection-failed/"
faqs:
  - q: "Windows Defender 或 SmartScreen 提示拦截、报毒怎么办？"
    a: "绝大多数开源代理软件没有购买昂贵的商业 EV 代码签名证书，加上内置的 Mihomo 内核涉及网络代理和虚拟网卡操作，极易触发 Windows SmartScreen 或杀毒软件的启发式误报。只要确认是从官方 GitHub Releases 下载的，SmartScreen 弹窗点「更多信息 → 仍要运行」即可；如果内核被误删，去 Windows 安全中心的「保护历史记录」还原，并把安装目录加入排除项。"
  - q: "退出 Clash 或者电脑异常重启后，所有浏览器都打不开网页了怎么办？"
    a: "这是 Windows 上最经典的残留坑：程序非正常退出导致系统代理没来得及自动关闭，浏览器还在往已经停掉的 127.0.0.1:7897 端口发请求，常见报错是 ERR_PROXY_CONNECTION_FAILED。打开 Windows「设置 → 网络和 Internet → 代理」，把手动代理里的「使用代理服务器」关掉并保存，网页立刻恢复。"
  - q: "为什么我导入了订阅，也开了系统代理，但节点列表是空的或者连不上？"
    a: "九成新手都踩过这个坑：点「导入」只是把配置文件下载到了本地，并没有自动启用。你必须回到「订阅」页面，用鼠标左键点一下刚导入的那张订阅卡片，让它高亮显示处于激活状态，再去「代理」页面就能看到节点了。"
  - q: "Clash Verge Rev 点不开「TUN 模式」，提示需要管理员权限或服务模式怎么办？"
    a: "Windows 创建虚拟网卡和接管系统路由表需要最高系统权限。不要每次都手动右键管理员运行，正确做法是在「设置 → Clash 设置」里找到「服务模式（Service Mode）」，点右侧的小盾牌安装后台系统服务。安装成功后盾牌或状态变绿，再打开 TUN 模式就能正常生效，而且不影响开机自启。"
  - q: "开了 TUN 模式之后，还需要同时开「系统代理」吗？"
    a: "日常建议二选一，开了 TUN 模式就可以把「系统代理」关掉。TUN 已经在网卡底层接管了所有符合规则的流量，再叠一层系统代理不但多余，有时还会让本地抓包工具（如 Fiddler、Charles）或部分软件出现流量回环。只有当你遇到极少数顽固软件在 TUN 下分流异常时，才需要临时配合测试。"
  - q: "开启代理后浏览器正常，但微软商店、OneDrive、Xbox 应用一直转圈打不开？"
    a: "Windows 10/11 的 UWP 应用默认运行在沙盒里，系统禁止它们访问 127.0.0.1 本地回环代理端口。最省事的解法是直接开启 TUN 模式（不走 127.0.0.1 端口，天然绕过限制）；如果不想开 TUN，就在客户端里打开自带的 UWP 回环豁免工具，勾选 Microsoft Store、OneDrive 等应用后保存。"
  - q: "为什么安装服务模式（Service Mode）老是提示失败？"
    a: "按顺序排查三件事：第一，是不是把软件装在了带中文字符的路径，或者放进了 OneDrive 同步目录里；第二，360、火绒、Windows Defender 是否拦截了服务程序注册；第三，之前装过旧版或同类客户端留下残余服务，先用管理员权限打开 PowerShell 执行 sc delete 清理旧服务，重启电脑后再重新点击安装。"
  - q: "WSL2 里的 Ubuntu 怎么走 Windows 宿主机上的 Clash 代理？"
    a: "如果你用的是 Windows 11 22H2 及以上版本，强烈推荐在用户目录创建 .wslconfig 文件并开启 networkingMode=mirrored（镜像网络模式）和 autoProxy=true，重启 WSL 后子系统直接共享宿主机的 127.0.0.1 和 TUN 网卡，几乎零配置。老版本 Win10 走传统 NAT 模式，则需要在 Clash 里打开「允许局域网连接」，放行防火墙端口，再把 WSL 内的 http_proxy 指向宿主机网关 IP。"
  - q: "Clash Verge Rev、FlClash 和 Clash Party 在 Windows 上该怎么选？"
    a: "三款底层都是 Mihomo 内核，节点兼容性完全一样。追求轻量稳定、内存占用低、社区插件和覆写资料最多，选 Clash Verge Rev；想要界面极简、跟安卓手机端长得一模一样，选 FlClash；习惯老版 Clash for Windows 交互逻辑、想要自带丰富可视化的覆写和同步功能，选 Clash Party（原 Mihomo Party）。"
  - q: "开着 Clash 上网，为什么连公司 VPN 或者校园网客户端会直接断网？"
    a: "因为 VPN 客户端和 Clash 的 TUN 模式都会创建虚拟网卡并抢夺系统默认路由，校园网客户端（如锐捷、Dr.COM）更会直接检测多网卡并强制踢下线。使用校园网时切忌开 TUN 模式，只开「系统代理」即可；用公司 VPN 时也建议关掉 TUN，把公司内网域名和网段加入系统代理的绕过列表（Bypass）。"
sources:
  - name: "Clash Verge Rev GitHub Releases"
    url: "https://github.com/clash-verge-rev/clash-verge-rev/releases"
  - name: "FlClash GitHub Releases"
    url: "https://github.com/chen08209/FlClash/releases"
  - name: "Clash Party (Mihomo Party) GitHub Releases"
    url: "https://github.com/mihomo-party-org/clash-party/releases"
  - name: "Mihomo 官方文档"
    url: "https://wiki.metacubex.one/"
---

实话实说，在 Windows、macOS、Android、iOS 这几个主流平台里，**Windows 反而是折腾 Clash 踩坑最多的地方**。

这不是因为 Windows 上的 Clash 客户端写得烂，恰恰相反，Windows 上的桌面客户端功能最全。真正让人头大的，是 Windows 自己攒了二十多年的历史包袱：系统代理靠注册表控制，软件一闪退就给你留个“全网断联”的烂摊子；UAC 权限管得死死的，普通模式开不了虚拟网卡；微软商店那帮 UWP 应用被关在回环沙盒里死活不走代理；Windows Defender 隔三差五还手痒，一声不吭就把你的 `mihomo.exe` 内核当病毒给扬了；更别提开发者电脑里还躺着 PowerShell、CMD、Git、WSL2、Docker Desktop 这一堆各自为政的“大爷”，谁也不服谁。

我自己从早年的 Clash for Windows 一路用到现在的 Clash Verge Rev、FlClash 和 Clash Party，帮朋友远程修过的 Windows 代理故障没有一百也有八十。这篇文章不整那些虚头巴脑的概念，我就按**「选包安装避坑 → 三款主流客户端怎么挑 → 零基础完整配置 → 服务模式与 TUN 实战 → 开发者全家桶走代理 → Windows 断网急救箱」**这条线，把你在 Win10 / Win11 上能撞见的坑一次性给你摊开讲透。

---

## 一、下载前先搞定三件事：架构、版本与路径避坑

很多人出问题，压根不是后面配置错了，而是第一步下载安装就已经埋了雷。花两分钟把下面三件事核对清楚，后面能少走一半弯路。

### 1. x64 还是 ARM64？三秒钟查清你的电脑架构

打开 [Clash Verge Rev 官方 Releases](https://github.com/clash-verge-rev/clash-verge-rev/releases) 页面，往下翻到 `Assets` 文件列表，你会看到一堆名字长得很像的安装包。对于 Windows 用户，你只需要盯紧文件名里的架构后缀：

- **`Clash.Verge_x.x.x_x64-setup.exe`**（99% 的人选这个）：只要你用的是常规 Intel 酷睿/奔腾/至强，或者 AMD 锐龙/速龙处理器，装的是 64 位 Windows 10 或 Windows 11，无脑下 `x64`。
- **`Clash.Verge_x.x.x_arm64-setup.exe`**：只有极少数用高通骁龙芯片的 Windows 笔记本（比如 Surface Pro X、部分骁龙 X Elite 轻薄本）才下这个。
- **看到 `x86` 或 `ia32` 直接跳过**：那是给十几年前 32 位老古董系统准备的，现在的新内核基本也不再重点照顾了。

如果你实在拿不准自己电脑是什么架构，按快捷键 `Win + R`，输入 `cmd` 回车，在黑框里敲下面这行命令：

```cmd
echo %PROCESSOR_ARCHITECTURE%
```

- 屏幕上返回 **`AMD64`** → 下 **`x64`** 版本。（别奇怪，哪怕你买的是 Intel 电脑，Windows 这里也统一显示 `AMD64`，这是当年 AMD 先搞出 x86-64 指令集留下的历史叫法。）
- 屏幕上返回 **`ARM64`** → 下 **`arm64`** 版本。

### 2. 安装版（`setup.exe`）vs 便携版（`portable.zip`）怎么选？

页面里除了 `.exe` 安装包，通常还会提供一个带 `portable` 字样的 `.zip` 压缩包。两者的区别很实在：

- **安装版（`x64-setup.exe`）**：普通用户和绝大多数人的首选。安装程序会自动检查你电脑有没有装 Microsoft Edge WebView2 运行时，顺手把开始菜单快捷方式、开机自启项、服务模式路径都理得明明白白。以后出新版本，直接双击新版安装包覆盖安装就行，你原来的订阅和规则全都在，不会丢。
- **便携版（`portable.zip`）**：解压出来就能直接双击运行，所有配置文件都会存放在解压目录下的 `.config` 或 `config` 文件夹里，不往 C 盘用户目录乱写东西。适合习惯把软件装在 U 盘里随身带、或者有严重 C 盘洁癖的进阶玩家。

> **便携版两个常见暗坑**：第一，千万别把便携版解压到 `C:\Program Files\` 这种系统保护目录里，普通权限下软件根本写不进配置文件，你改完设置一重启全还原；第二，如果以后要开 TUN 虚拟网卡，便携版注册 Windows 系统服务后，千万别随便把整个文件夹剪切挪到别的盘，一挪位置服务就找不到可执行文件，直接罢工。

### 3. 纯英文路径铁律，以及“中文用户名”暗坑

不管你用安装版还是便携版，安装路径请死守一条底线：**从盘符到文件夹名字，全部用纯英文，尽量不要带中文、空格和奇奇怪怪的符号。**

默认装在 `C:\Program Files\Clash Verge`（或者你自己建个 `D:\Tools\ClashVerge`）都没问题。别顺手建个 `D:\科学上网工具\魔法软件\` 往里一塞——Mihomo 内核本身、外部 GeoIP/GeoSite 数据库读取、以及后面要装的 Service Mode 系统服务，在 Windows 复杂的编码转换下，碰到中文路径随时可能报 `file not found` 或者干脆服务起不来，排查起来能把人折磨疯。

还有一个更隐蔽的坑：**Windows 中文用户名**。

很多人买来新笔记本，开机向导一步步点下来，顺手把电脑用户名起成了“张三”或者“我的电脑”，结果用户目录变成了 `C:\Users\张三\`。而安装版的 Clash Verge Rev 默认会把订阅配置和内核数据存在：

```text
C:\Users\你的用户名\AppData\Roaming\io.github.clash-verge-rev.clash-verge-rev
```

绝大多数情况下这也没啥事，但如果你发现自己装完软件死活导入不了订阅、服务模式死活装不上，或者加载自定义覆写脚本报编码错，八成就是这个中文用户名惹的祸。最干脆的解法有两个：要么直接换用**便携版**扔到 `D:\ClashVerge` 这种纯英文目录里跑；要么在 Clash Verge Rev 里改用自定义便携数据目录，彻底避开带中文的 `AppData` 路径。

### 4. Windows Defender / SmartScreen 误报放行实操

下载完 `setup.exe` 双击安装，Windows 10/11 大概率会立刻糊你一脸蓝色的弹窗：**“Windows 已保护你的电脑 —— Microsoft Defender SmartScreen 阻止了无法识别的应用启动”**，而且下面只有一个“不运行”按钮，看起来特别吓人。

别慌，这不代表你下了病毒。微软的 SmartScreen 机制很现实：开源开发者没花每年几千美元去买商业 EV 代码签名证书，新发布的版本下载量还没攒够，系统就会默认弹窗吓唬你。只要你确认文件是从**官方 GitHub Releases** 下载的（核对清楚仓库名，别去百度搜那些挂羊头卖狗肉的“中文官网”），直接点正文里的**「更多信息」**，下面就会多出一个**「仍要运行」**按钮，点它就能正常进入安装界面。

装完之后，为了防止 Windows Defender 哪天抽风把核心程序 `verge-mihomo.exe` 当木马给悄悄删了，我强烈建议你花 30 秒加个白名单：

1. 打开「Windows 安全中心」（点开始菜单直接搜就行）。
2. 点左侧 **「病毒和威胁防护」** → 在“病毒和威胁防护设置”下面点 **「管理设置」**。
3. 往下拉找到 **「排除项」** → 点 **「添加或删除排除项」** → 点 **「添加排除项」** → 选 **「文件夹」**。
4. 把你的 Clash 安装目录（比如 `C:\Program Files\Clash Verge`）加进去；顺手把配置数据目录（`%APPDATA%\io.github.clash-verge-rev.clash-verge-rev`）也加进去。

如果你电脑里装了 360 安全卫士、腾讯电脑管家、火绒或者迈克菲，同理去它们的“信任区/白名单”里把这两个目录加上。尤其是 360 和迈克菲，拦截起来连个招呼都不打，经常把新手坑得怀疑人生。

---

## 二、Windows 三款主流 Clash 客户端真实手感对比

先说一句题外话：如果你电脑里现在还躺着那个经典的猫咪图标 **Clash for Windows（CFW）**，早点卸载换新吧。CFW 早在 2023 年底就彻底归档停更了，它内置的老 Clash 内核不仅不支持 Hysteria2、VLESS Reality、TUIC 这些现在主流机场都在用的新协议，还存在不少早就没人修的安全漏洞。

现在 Windows 上真正好用、持续维护且全面基于 **Mihomo（原 Clash.Meta）** 内核的，主要是下面这三款。我都长期在主力机上跑过，直接说真实手感，不吹不黑：

| 对比维度 | Clash Verge Rev | FlClash | Clash Party（原 Mihomo Party） |
| :--- | :--- | :--- | :--- |
| **底层内核** | Mihomo（Clash.Meta） | Mihomo（Clash.Meta） | Mihomo（Clash.Meta） |
| **界面框架** | Tauri (Rust + WebView2) | Flutter | Electron |
| **安装包与内存占用** | 轻量，常驻内存很省 | 较轻，流畅度不错 | 偏大，Electron 传统艺能 |
| **默认混合端口** | `7897` | `7890` | `7890` |
| **界面风格与上手难度** | 偏极客但布局规整，中文完善 | 极简清爽，与手机端高度统一 | 现代卡片风，对老 CFW 用户极友好 |
| **进阶功能（覆写/同步）** | 极强，脚本/Merge 资料最全 | 够用，偏重开箱即用 | 极强，内置覆写模板与 WebDAV 直观 |
| **Windows 常见小毛病** | 极少数精简版系统缺 WebView2 白屏 | 个别老显卡/高分屏缩放偶有字虚 | 低配 8G 内存老本子常开略吃资源 |

### 1. Clash Verge Rev：综合实力最稳的“六边形战士”

如果你问我 Windows 上首推哪一款，我还是会先推 [Clash Verge Rev](/clients/clash-verge-rev/)。它用 Rust + Tauri 写的壳子，常驻后台内存占用比 Electron 软件低一大截，开着一整天几乎感觉不到它的存在。

它的最大优势是**生态太成熟了**：网上的分流规则、JavaScript 覆写脚本、排错教程，十篇里有七篇都是拿 Clash Verge Rev 当示范的。而且它对 Windows 服务模式（Service Mode）和 TUN 模式的封装已经打磨得很顺手。唯一要注意的小点是，如果你装的是那种被大神删得七零八落的“极限精简版 Win10”，可能把系统自带的 Edge WebView2 运行时给删了，导致双击软件打开一片白屏——去微软官网补装一个 *Microsoft Edge WebView2 Runtime* 就能秒好。

### 2. FlClash：多端统一、零学习成本的极简派

FlClash 是用 Flutter 写的，最大的爽点在于**跨平台长得几乎一模一样**。如果你安卓手机上也在用 FlClash，电脑上装一个，按钮在哪、怎么选节点、怎么开 TUN，连找都不用找，顺手得不行。界面干干净净，没有一堆花里胡哨的开关吓唬新手。

缺点也很明显：如果你是个喜欢折腾复杂覆写脚本、深度定制 DNS 规则的老玩家，FlClash 的可玩性不如 Verge Rev 和 Clash Party；另外在部分开了 125% 或 150% 缩放的 Windows 笔记本上，Flutter 渲染中文细体字偶尔会显得有点发虚，看习惯了倒也无所谓。

### 3. Clash Party（原 Mihomo Party）：老 CFW 玩家的无缝平替

[Clash Party](/clients/clash-party/) 之前叫 Mihomo Party，后来改了名。它的界面是三款里最精致、最像现代商业软件的，而且**很多交互细节直接照顾了从 Clash for Windows 迁移过来的老玩家**——比如默认端口依然是大家背得滚瓜烂熟的 `7890`，内置了很好用的“覆写”管理、子存储、WebDAV 云端同步，甚至切换内核版本、看实时连接流量图都非常直观。

唯一的槽点就是它基于 Electron，安装包比 Verge Rev 大，后台内存占用也高一些。不过现在主流电脑动辄 16G、32G 内存，其实完全无感；只有还在用 8G 内存轻薄本且习惯同时开几十个 Chrome 标签页的朋友，才需要稍微在意一下。

**一句话总结怎么选**：不想纠结直接上 **Clash Verge Rev**；喜欢极简清爽、想跟安卓端保持一致选 **FlClash**；电脑内存够大、喜欢高颜值和开箱即用的可视化高级功能选 **Clash Party**。下面的实操步骤我们以装机量最大的 **Clash Verge Rev** 为例，另外两款的逻辑其实一模一样，举一反三就行。

---

## 三、从零上手：Clash Verge Rev 完整配置流程

软件装好双击打开，跟着下面五步走，五分钟内就能跑通。

### 第一步：汉化与开机静默自启

刚装好的软件如果显示英文，别急着找汉化补丁，它原生就带简体中文：

1. 点左侧边栏最下面的 **「Settings（设置）」**。
2. 在 **「Verge Setting（软件设置）」** 区域里，找到 **「Language」**，下拉选 **「中文」**，界面立刻全变中文。
3. 顺手在这个区域把下面两个开关按需打开：
   - **「开机自启（Auto Launch）」**：电脑一开机自动拉起 Clash，省得每次重启还要手动点图标。
   - **「静默启动（Silent Start）」**：**强烈建议勾上！** 如果不勾它，每次开机进桌面，Clash 都会弹窗怼你脸上；勾上之后，它就安安静静缩在右下角系统托盘里干活，清爽得很。

### 第二步：导入订阅，并且千万别忘了“点一下激活”

1. 去你购买的机场后台，找到 **「一键导入 Clash」** 或 **「复制 Clash 订阅链接」**。建议优先复制链接手动粘贴，比网页唤起客户端稳得多（详细步骤也可以参考本站的 [Clash 订阅导入教程](/subscription/import/)）。
2. 回到 Clash Verge Rev，点左侧 **「订阅（Profiles）」**。
3. 把刚才复制的 `https://...` 订阅链接粘贴到最顶部的输入框里，点右边的 **「导入」** 按钮。
4. 等几秒钟提示导入成功，下面会多出一张带机场名字和流量进度条的卡片。

> **新手第一高频踩坑点**：导入成功之后，软件**并不会自动切换到你刚导入的订阅**！你必须用鼠标左键**单击一下这张新卡片**，看到它的边框变亮、或者右上角出现已选中的标识，内核才会真正加载这份配置。如果你漏了这一步，后面去代理页面看到的就是空空如也。

如果点击“导入”一直转圈或者报 `fetch failed` / `timeout`，别急着骂软件，九成是这两个原因：一是机场的默认订阅域名在本地网络被干扰了，去机场后台换个备用订阅链接试试，或者在输入框旁边的设置里勾选“使用系统代理/通过代理更新”（前提是你手里有别的临时梯子）；二是复制链接时不小心前后多带了空格或换行符，把链接粘到记事本里检查一遍再导。

### 第三步：选对代理模式并测速挑节点

点左侧 **「代理（Proxies）」**，页面顶部会看到三个模式标签：**规则（Rule）**、**全局（Global）**、**直连（Direct）**。

- **规则（Rule）**（日常 99% 的时间用这个）：国内网站（微信、淘宝、B 站、网银、公司内网）直接走你本地宽带，不绕远路也不费机场流量；海外网站（Google、YouTube、GitHub、ChatGPT）自动走代理节点。
- **全局（Global）**：不管国内国外，所有流量一股脑全扔给节点。不仅刷淘宝、看国内视频会变慢甚至触发风控，还白白烧你的机场流量。只有遇到某个冷门海外小站没被分流规则收录、死活打不开时，才临时切一下全局应急。
- **直连（Direct）**：相当于不走代理，所有流量直接走本地网络。

切到 **「规则」** 后，在下面的节点分组里（通常叫 `Proxy`、`节点选择` 或机场自定义的名字），点一下分组右上角的 **延迟测试图标（小闪电或信号图标）**，过几秒钟每个节点后面就会冒出绿色、黄色或红色的毫秒数。

这里顺手纠正一个误区：**Clash 里的测速数字不是下载网速，也不是 ICMP Ping 值**，而是客户端通过节点去请求一个测试网址（默认多为 `http://www.gstatic.com/generate_204`）所花的 HTTP 往返耗时。所以：

- 显示 `Timeout`（超时）说明这个节点大概率当前连不上，或者测试地址被阻断了，换一个。
- 绿色（比如 80ms~200ms）一般优先选，香港、台湾、日本、新加坡这些近距离节点延迟通常最低；美国、欧洲节点物理距离摆在那，延迟 200ms~350ms 都很正常，不是坏了。
- 选节点不要只看延迟，还得看场景：用 ChatGPT、Claude、Gemini 这类 AI 工具，香港节点大概率会被官方直接拒之门外，老老实实选日本、新加坡、台湾或美国节点；看 Netflix、Disney+ 流媒体则要选标有解锁或实测能看的地区节点。

### 第四步：开启系统代理与认清托盘图标状态

选好节点后，回到左侧 **「设置」**，打开 **「系统代理（System Proxy）」** 开关。此时打开 Chrome 或 Edge 访问一下 Google 或 GitHub，正常的话就已经丝滑打开了。

为了以后用着顺手，有两个 Windows 托盘小技巧强烈建议你做一下：

1. **把托盘图标拖出来常驻**：Windows 11 默认会把新装软件的托盘图标藏在任务栏右下角那个向上的小箭头 `^` 里面。你点开 `^`，按住 Clash 的图标直接往外拖到任务栏显眼的位置放手（或者在任务栏设置 → 其他系统托盘图标里把 Clash Verge 打开）。这样你一眼就能扫到代理有没有开，不用每次点开主界面确认。
2. **善用右键菜单**：平时根本不需要把 Clash 大窗口点开。直接**右键点任务栏上的 Clash 托盘图标**，就能一键开关「系统代理」、开关「TUN 模式」、切换「规则/全局/直连」，甚至直接展开节点列表秒切节点，比切窗口快多了。
3. **认准图标状态变化**：Clash Verge Rev 的托盘图标会根据状态变色或带角标（通常关闭时偏灰/默认色，开启系统代理或 TUN 后图标颜色会变亮或高亮标识，不同主题略有差异，开一次关一次自己看一眼就记住）。

### 第五步：记死你的本地混合端口

在「设置 → Clash 设置」里，找到 **「端口设置（Port）」**，看一下里面的 **混合端口（Mixed Port）** 是多少：

- **Clash Verge Rev** 默认是 **`7897`**。
- **Clash Party / FlClash / 老版 CFW** 默认是 **`7890`**。

之所以叫“混合端口”，是因为这一个端口同时支持 HTTP 代理和 SOCKS5 代理，省得你记两个端口。把这个数字记在脑子里，后面配置 Git、终端、VS Code、Cursor、Docker 全都指着它。

---

## 四、Windows 服务模式（Service Mode）与 TUN 虚拟网卡深度实战

如果你平时只用浏览器查查资料、看看视频，上面的「系统代理」已经够用了。但只要你开始用命令行、玩 Steam 联机游戏、用 Telegram/Discord 客户端、或者在微软商店下软件，很快就会发现一个让人抓狂的现象：**明明开了系统代理，浏览器飞快，但命令行里 `git clone` 依然卡死，游戏联机照样掉线，微软商店转圈半天打不开。**

### 1. 为什么“系统代理”管不住所有软件？

讲穿了其实特别简单。Windows 的「系统代理」压根不是什么强制接管机制，它本质上只是在系统注册表 `HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Internet Settings` 里写了一行字，告诉大家：“嘿，本地 `127.0.0.1:7897` 有个代理服务器，你们看着用啊。”

Chrome、Edge、微信 PC 版这类比较“乖”的软件，启动时会主动去读这条注册表，把流量交给 Clash。但 Windows 生态里还有一大堆“刺头”——比如 PowerShell、CMD、Git、Python pip、大部分游戏客户端、部分 Electron/Java 写的专业软件，它们压根懒得读 Windows 系统代理设置，直接往你物理网卡发包，流量完全绕开了 Clash。

这时候就轮到 **TUN 模式** 出场了。开启 TUN 模式后，Mihomo 内核会在 Windows 的“网络连接”里凭空变出一张虚拟网卡（通常叫 `Meta` 或 `Mihomo`），并在系统路由表里把默认流量引导到这张虚拟网卡上。这样一来，不管什么软件、听不听系统代理的话，只要它想联网，数据包在离开电脑前都会被虚拟网卡一把兜住，先送进 Clash 核心按规则分流，国内的照常直连，国外的送去节点。

### 2. 为什么普通权限开不了 TUN？正确安装 Service Mode

很多新手直接去点「TUN 模式」开关，发现要么点不动，要么弹提示说权限不够。

这是因为在 Windows 里，创建虚拟网卡驱动（Wintun）和修改系统底层路由表属于高危操作，必须要有**管理员或 SYSTEM 级别权限**。有些人图省事，每次右键 Clash 图标选“以管理员身份运行”，虽然也能开 TUN，但副作用很大：第一，Windows 为了安全不允许高权限程序静默开机自启（UAC 会拦住）；第二，管理员权限运行的窗口在 Windows 里有 UIPI 隔离，你想把本地 YAML 文件直接拖进窗口里都拖不进去。

正经的、优雅的解法，是安装 **服务模式（Service Mode）**。它的原理是往 Windows 系统里注册一个常驻后台的 `Clash Verge Service` 系统服务，这个服务以最高的 `SYSTEM` 权限在后台默默跑着，专门帮普通权限的前端界面去拉起 Mihomo 内核和创建 TUN 网卡。

操作步骤非常直白：

1. 进入 Clash Verge Rev 左侧 **「设置」** → 找到 **「Clash 设置」** 区域。
2. 找到 **「服务模式（Service Mode）」** 这一行，点击右侧的 **盾牌图标（或安装按钮）**。
3. Windows 会弹出 UAC 用户账户控制确认框（屏幕变暗问你是否允许此应用对设备进行更改），点 **「是」**。
4. 等两三秒，软件会自动重启内核，看到服务模式旁边变成 **绿色高亮/已安装状态**，就成了。
5. 现在再去打开下面的 **「TUN 模式」** 开关，打开瞬间可能会感觉到网络轻微闪烁 1 秒钟（系统正在挂载虚拟网卡），随后就能丝滑生效。

> **小提醒**：开了 TUN 模式之后，我个人建议顺手把「系统代理」关掉。虽然同时开着在大多数时候也没太大毛病，但有些本地抓包工具（Fiddler、Charles）或者特定软件在“系统代理 + TUN”双重接管下容易出现莫名其妙的超时或流量循环。单开 TUN 模式其实是最干净的状态。

### 3. 服务模式安装失败怎么排查？

如果你点那个小盾牌，等了半天却弹出报错，或者状态死活不变绿，按下面四步查，基本一查一个准：

1. **检查安装路径有没有中文，或者是不是装在了 OneDrive 文件夹里**：桌面、文档目录如果开了 OneDrive 云同步，系统服务去读文件时经常被锁死。挪到纯英文的普通本地目录（如 `C:\Program Files\Clash Verge`）重装。
2. **检查杀毒软件拦截记录**：360、火绒、Defender 最喜欢在安装服务的那一瞬间弹窗拦截，如果你没注意或者点了默认阻止，服务就注册失败了。去安全软件的拦截日志里放行 `clash-verge-service.exe`。
3. **清理残留的旧服务**：如果你以前装过老版本、或者装过其他魔改版，旧服务没卸载干净会占着名字或 IPC 管道。右键开始菜单选 **「终端（管理员）」**（Win10 选 PowerShell 管理员），输入下面命令查看有没有残留服务：

```powershell
Get-Service *verge*
```

如果看到有残留且状态异常，先停掉再删掉，然后重启电脑重新在软件里点安装：

```powershell
Stop-Service -Name "clash_verge_service" -Force
sc.exe delete clash_verge_service
```

4. **检查系统自带的 DNS Client / 网络依赖服务是否被精简**：极少数魔改 Ghost 系统会精简掉 Windows 底层网络组件导致 Wintun 驱动加载失败，这种情况建议去 Clash 日志页面（左侧「日志」）切到 `Info` 或 `Debug` 级别，看具体报什么错再对症下药。

### 4. 开启代理后，UWP 应用（微软商店 / OneDrive / Xbox）回环解除（Loopback）

Windows 10 和 Windows 11 里，凡是从 Microsoft Store 下载的软件（包括微软商店本身、OneDrive、Xbox 应用、Windows 自带天气、Copilot、部分新版 Outlook）都属于 UWP（现代应用）。微软给它们套了一层叫 `AppContainer` 的安全沙盒，**默认禁止它们访问本机的 `127.0.0.1` 回环地址**。

所以你会撞见一个很魔幻的画面：你只开了「系统代理」，浏览器刷 YouTube 4K 毫无压力，但点开微软商店却死活加载不出来，报错 `0x80072EFD`，Xbox 登录框转到天荒地老。

解决这个沙盒限制有两个办法：

- **最省事的办法**：直接按上面讲的装好服务模式并**开启 TUN 模式**。因为 TUN 是靠虚拟网卡接管流量，压根不走 `127.0.0.1:7897` 回环端口，UWP 应用天然就能正常联网，一个都不用手动勾选。
- **如果不想开 TUN，只用系统代理**：那就需要做 **UWP 回环解除（Loopback Exemption）**。
  - 在 Clash Verge Rev 的「设置 → Clash 设置」里（或者早年常用的独立小工具 `EnableLoopback`），找到 **「UWP 工具 / 打开 UWP 工具」**，点开后会列出你电脑里所有的微软商店应用。
  - 勾选你需要走代理的应用（比如 `Microsoft Store`、`Xbox`、`OneDrive`，或者干脆点全选 `All`），然后一定要点左上角的 **「Save Changes（保存更改）」** 才生效。
  - 喜欢用命令行的朋友，也可以用管理员身份打开 PowerShell，查看当前已豁免列表或手动给特定包放行：

```powershell
# 查看当前已经解除回环限制的 UWP 应用
CheckNetIsolation LoopbackExempt -s

# 清空所有豁免（如果之前乱勾了一堆想重置）
CheckNetIsolation LoopbackExempt -c
```

---

## 五、Windows 开发者专项：终端、Git、IDE、WSL2 与 Docker 全家桶配置

如果你是程序员、科研党或者平时经常敲命令折腾开源项目，这一节建议直接收藏。

先说一个前提：**开了 TUN 模式确实能省掉下面一半的手动配置**。但在实际工作里，很多时候你连着公司内网不方便开全局 TUN，或者你只希望让某一个终端窗口临时走一下代理，这时候手动配环境变量和工具专属代理就比开 TUN 更精准、更稳。

> **端口提醒**：下面所有命令统一以 Clash Verge Rev 默认端口 **`7897`** 示范。如果你用的是 Clash Party、FlClash 或自己改过端口，请把命令里的 `7897` 替换成你实际看到的混合端口号（比如 `7890`）。

### 1. PowerShell 与 CMD 终端代理

#### PowerShell（Win11 默认终端）

在当前打开的 PowerShell 窗口里临时开启代理（关掉窗口自动失效，最安全）：

```powershell
$env:HTTP_PROXY="http://127.0.0.1:7897"
$env:HTTPS_PROXY="http://127.0.0.1:7897"
$env:ALL_PROXY="socks5://127.0.0.1:7897"
```

想在当前窗口取消代理：

```powershell
Remove-Item Env:HTTP_PROXY -ErrorAction SilentlyContinue
Remove-Item Env:HTTPS_PROXY -ErrorAction SilentlyContinue
Remove-Item Env:ALL_PROXY -ErrorAction SilentlyContinue
```

验证通没通？注意在 PowerShell 里 `curl` 默认是 `Invoke-WebRequest` 的别名，直接用 `curl.exe` 测最靠谱：

```powershell
curl.exe -I https://www.google.com
```

看到返回 `HTTP/1.1 200 OK` 或者 `HTTP/2 200` 就妥了。

**老司机提效私藏技巧**：每次敲这三行太反人类了。你可以把它们写成两个快捷命令放进 PowerShell 配置文件里。先在 PowerShell 里输入 `notepad $PROFILE`（如果提示文件不存在点“是”新建），把下面这段贴进去保存：

```powershell
function proxy_on {
    $env:HTTP_PROXY = "http://127.0.0.1:7897"
    $env:HTTPS_PROXY = "http://127.0.0.1:7897"
    $env:ALL_PROXY = "socks5://127.0.0.1:7897"
    Write-Host "已开启终端代理 -> 127.0.0.1:7897" -ForegroundColor Green
}

function proxy_off {
    Remove-Item Env:HTTP_PROXY -ErrorAction SilentlyContinue
    Remove-Item Env:HTTPS_PROXY -ErrorAction SilentlyContinue
    Remove-Item Env:ALL_PROXY -ErrorAction SilentlyContinue
    Write-Host "已关闭终端代理" -ForegroundColor Yellow
}
```

重新开一个 PowerShell 窗口，以后想让终端走代理就敲 `proxy_on`，用完敲 `proxy_off`，爽得飞起。

#### CMD（传统命令提示符）

CMD 的语法和 PowerShell 不一样，**千万不要加双引号**！CMD 会把双引号当成代理地址的一部分直接报错：

```cmd
set http_proxy=http://127.0.0.1:7897
set https_proxy=http://127.0.0.1:7897
```

取消也很简单，等号后面留空就行：

```cmd
set http_proxy=
set https_proxy=
```

> **血泪避坑**：千万不要去 Windows「系统属性 → 环境变量」里把 `HTTP_PROXY` 和 `HTTPS_PROXY` 写死成全局永久变量！我见过太多新手这么干，结果哪天没开 Clash，电脑里所有命令行工具、本地开发脚手架、甚至连接 `localhost` 的接口全都在报代理连接失败，查半天想不起来是半年前自己写的环境变量。

### 2. Git 走代理（HTTPS 与 SSH 双协议）

拉取 GitHub 代码最常见的报错就是 `Failed to connect to github.com port 443 after 21000 ms: Timed out`。

**如果你习惯用 HTTPS 方式克隆（`https://github.com/...`）**：

我不建议一刀切配成全局代理（那样拉公司内网 GitLab 或 Gitee 反而会被代理绕糊涂），最优雅的写法是**只针对 `github.com` 走代理**：

```bash
git config --global http.https://github.com.proxy http://127.0.0.1:7897
git config --global https.https://github.com.proxy http://127.0.0.1:7897
```

如果你确实需要所有 Git 请求都走代理，那就用全局命令：

```bash
git config --global http.proxy http://127.0.0.1:7897
git config --global https.proxy http://127.0.0.1:7897
```

以后不想用了，随时取消：

```bash
git config --global --unset http.https://github.com.proxy
git config --global --unset https.https://github.com.proxy
git config --global --unset http.proxy
git config --global --unset https.proxy
```

**如果你习惯用 SSH 方式克隆（`git@github.com:...`）**：

`git config` 里的 http 代理对 SSH 协议完全无效！你需要改 SSH 配置文件。打开 `C:\Users\<你的用户名>\.ssh\config`（没有就新建一个无后缀的 `config` 文件），写入下面这段（这里利用了 Git for Windows 自带的 `connect.exe`，不用额外装软件）：

```text
Host github.com
  HostName ssh.github.com
  User git
  Port 443
  ProxyCommand "C:/Program Files/Git/mingw64/bin/connect.exe" -S 127.0.0.1:7897 %h %p
```

注意核对一下你电脑里 `Git` 的实际安装路径，如果你的 Git 装在 D 盘，把路径改成对应的即可。改完跑一下 `ssh -T git@github.com`，看到 `Hi xxx! You've successfully authenticated` 就稳了。

### 3. npm / pnpm / yarn 与 Python pip

前端和 Python 开发者平时装依赖，优先国内镜像源固然快，但有些包同步慢或者需要从 GitHub Releases 下二进制文件（比如 Electron、Node-gyp、Playwright、PyTorch 某些组件），就必须走代理：

- **npm**：
  ```bash
  npm config set proxy http://127.0.0.1:7897
  npm config set https-proxy http://127.0.0.1:7897
  # 取消命令
  npm config delete proxy
  npm config delete https-proxy
  ```
- **Python pip**：最推荐按需临时加 `--proxy` 参数，不污染全局配置：
  ```bash
  pip install requests --proxy=http://127.0.0.1:7897
  ```
  如果用了上面写的 `proxy_on` 终端函数，`pip` 也会自动读取 `HTTPS_PROXY` 环境变量，省得每次加参数。顺便提一句，如果 `pip` 报 `Missing dependencies for SOCKS support`，那是因为环境变量里设了 `ALL_PROXY=socks5://...` 而当前 Python 环境没装 `PySocks`，把 `ALL_PROXY` 去掉只留 `HTTP_PROXY` 和 `HTTPS_PROXY` 就能解决。

### 4. VS Code 与 Cursor（AI 编程防断流必看）

- **VS Code**：按 `Ctrl + ,` 打开设置，顶部搜 `http.proxy`，在 `Http: Proxy` 框里填入 `http://127.0.0.1:7897`。一般只要开了系统代理，VS Code 默认会自动继承，但有时候装插件市场还是转圈，手动填一遍端口最稳。
- **Cursor**：用 Cursor 写代码时，除了上面一样填好 `http.proxy`，**还有一个必踩大坑**：很多人明明代理通着，Chat 或 Composer 对话却一直报错 `Connection failed` 或无限转圈。这是因为 Cursor 后端默认走 HTTP/2，而部分代理链路或节点的 HTTP/2 复用极易断流。解法很简单：在 Cursor 设置里搜 `http2`，把 **「Disable HTTP/2（`cursor.general.disableHttp2`）」** 勾上，重启 Cursor，世界立刻清净。

### 5. WSL2 走宿主机 Clash 代理（Win11 与 Win10 分开说）

WSL2 是 Windows 开发者踩坑的重灾区，因为早期 WSL2 跑在独立的虚拟网卡（NAT 模式）里，在 WSL2 里填 `127.0.0.1` 指的是 Linux 子系统自己，根本连不到 Windows 上的 Clash。

#### 方案 A：Windows 11 22H2 及以上版本——直接开「镜像网络模式」（强烈推荐）

微软在 Win11 里终于把这事理顺了。按下面三步操作，以后再也不用折腾宿主 IP 和防火墙：

1. 打开 `C:\Users\<你的用户名>\.wslconfig`（没有就新建，注意前面有个点，且没有 `.txt` 后缀）。
2. 写入以下内容并保存：

```ini
[wsl2]
networkingMode=mirrored
dnsTunneling=true
autoProxy=true
```

3. 在 PowerShell 里彻底关掉 WSL 再重新打开：

```powershell
wsl --shutdown
```

重新进入 Ubuntu 终端后，如果宿主机开着系统代理，WSL2 会通过 `autoProxy=true` 自动同步代理环境变量；而且在 `mirrored` 镜像网络模式下，WSL2 里的 `127.0.0.1` 和 Windows 宿主机是互通的，宿主机开着 TUN 模式，WSL2 里 `apt update`、`curl`、`git` 基本直接无缝通网。

#### 方案 B：Windows 10 或传统 NAT 模式

Win10 用不了镜像网络，老老实实按传统路子走：

1. 在 Clash Verge Rev 的「设置 → Clash 设置」里，打开 **「允许局域网连接（Allow LAN）」**。
2. 放行 Windows 防火墙（否则 Windows 会把来自 WSL 虚拟网卡的请求当成外部入侵给挡掉）。用管理员身份打开 PowerShell，放行 WSL 接口或直接给 `verge-mihomo.exe` 放行入站规则：

```powershell
New-NetFirewallRule -DisplayName "WSL Clash Proxy" -Direction Inbound -InterfaceAlias "vEthernet (WSL*)" -Action Allow
```

3. 进 WSL2 终端，获取宿主机网关 IP 并设给环境变量：

```bash
export HOST_IP=$(ip route show | grep -i default | awk '{ print $3}')
export http_proxy="http://${HOST_IP}:7897"
export https_proxy="http://${HOST_IP}:7897"
```

把这三行做成 alias 放进 `~/.bashrc` 或 `~/.zshrc` 里，随时调用就行。

### 6. Docker Desktop 拉取镜像代理

国内拉 Docker Hub 镜像现在基本离不开代理。Docker Desktop 跑在自己的虚拟环境里，光改 PowerShell 环境变量是没用的，得去软件里配：

1. 打开 Docker Desktop → 点右上角齿轮进入 **Settings**。
2. 左侧选 **Resources → Proxies**。
3. 打开 **Manual proxy configuration** 开关。
4. 在 `Web Server (HTTP)` 和 `Secure Web Server (HTTPS)` 两栏都填上 `http://127.0.0.1:7897`（新版 Docker Desktop 会自动把它映射成宿主机代理，旧版如果不行再换成 `http://host.docker.internal:7897` 并确保 Clash 开启了允许局域网连接）。
5. 下面的 `Bypass proxy settings for these hosts & domains` 填上 `localhost,127.0.0.1,.local`。
6. 点击 **Apply & restart**，重启完再 `docker pull`，速度直接起飞。

---

## 六、Windows 特有大坑急救箱（出事直接对照查）

折腾久了，再稳的系统也难免遇到突发状况。下面这五个故障，几乎覆盖了 Windows 上 90% 的“突然上不了网”现场，建议直接照着排。

### 急救 1：关了 Clash 或电脑异常重启后，全网断联

**典型症状**：右下角 Wi-Fi 图标明明显示“已连接”，微信甚至还能收发消息，但打开 Chrome / Edge 无论输百度还是 Google，全部打不开，页面提示 **`ERR_PROXY_CONNECTION_FAILED`** 或“无法连接到代理服务器”。

**病因**：你刚才是不是直接任务管理器杀进程了、电脑蓝屏重启了、或者没正常点退出直接关机了？Clash 没来得及执行清理动作，Windows 的系统代理开关还卡在“开启”状态，指向已经关掉的 `127.0.0.1:7897`。

**10 秒急救法**：

- **Windows 11**：按 `Win + I` 打开设置 → 左侧 **「网络和 Internet」** → **「代理」** → 找到「手动设置代理」里的 **「使用代理服务器」** → 点右边的 **「编辑」** → 把开关拨到 **关闭** → 点 **「保存」**。
- **Windows 10**：按 `Win + I` 打开设置 → **「网络和 Internet」** → 左侧 **「代理」** → 在「手动设置代理」下面直接把 **「使用代理服务器」** 关掉。
- **命令行一键急救**（懒得找菜单直接打开 PowerShell 敲这两行）：

```powershell
Set-ItemProperty -Path 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings' -Name ProxyEnable -Value 0
```

改完立刻刷新浏览器，网页秒开。

### 急救 2：所有节点测速全红 / `Timeout`，但手机连同一个 Wi-Fi 却好好的

**典型症状**：订阅刚刚更新过，手机上用同一个订阅丝滑看视频，唯独这台 Windows 电脑所有节点全超时，换规则换全局都不好使。

**病因**：**系统时间不同步！** 装了 Windows + Ubuntu/macOS 双系统的电脑、或者主板 CMOS 电池快没电的老台式机，最容易出现系统时间差了几分钟甚至差了 8 小时。现在的 VMess、Trojan、VLESS 等主流代理协议为了防止重放攻击，对客户端和服务器之间的时间误差卡得极死，只要相差超过 **90 秒**，服务器直接把你拒之门外。

**急救法**：

1. 右键点任务栏右下角的时间 → 选 **「调整日期和时间」**。
2. 确认 **「自动设置时间」** 和 **「自动设置时区」** 都是开启状态（时区应为 `(UTC+08:00) 北京，重庆，香港特别行政区，乌鲁木齐`）。
3. 点击 **「立即同步」** 按钮。
4. 如果点同步一直报错超时（微软默认的 `time.windows.com` 在国内偶尔抽风），打开控制面板 → 日期和时间 → Internet 时间 → 更改设置，把服务器换成 **`ntp.aliyun.com`** 或 **`ntp.ntsc.ac.cn`** 再点立即更新。时间一准，节点瞬间全绿。

### 急救 3：装了 SwitchyOmega（ZeroOmega）插件，端口打架导致死循环

**典型症状**：代理软件明明开着，测速全绿，Edge 浏览器能正常打开 Google，唯独 Chrome 打不开任何网页，或者国外网站全挂。

**病因**：以前用 v2rayN（端口 `10808`）或老版 CFW（端口 `7890`）的时候，你在 Chrome 里装了 Proxy SwitchyOmega 插件并把代理指向了旧端口。现在换成了 Clash Verge Rev（默认端口 `7897`），浏览器代理权还被插件死死攥在手里，所有请求全往那个早就没人监听的旧端口里撞，自然打不开。

**急救法**：点开 Chrome 右上角的 SwitchyOmega 图标，直接切到 **「[系统代理]」**，或者既然你已经在用 Clash 的规则分流了，干脆去扩展管理里把 SwitchyOmega 停用卸载，少一层代理接管少一堆破事。如果确实需要靠插件针对特定域名做分流，请进插件选项把代理服务器的端口老老实实改成 `7897`（与 Clash 混合端口保持一致）并点“应用选项”。

### 急救 4：与公司 VPN（EasyConnect / AnyConnect）或校园网锐捷冲突

**典型症状**：一连公司的 EasyConnect、Cisco AnyConnect、GlobalProtect 或 WireGuard，Clash 就断网；或者开着 Clash 去连大学校园网（锐捷、Dr.COM、深澜客户端），直接弹窗警告“检测到多网卡/代理软件”并强制把你踢下线。

**病因**：公司 VPN 和 Clash 的 TUN 模式干的是同一件事——抢着创建虚拟网卡并改写系统路由表，俩人打架必然死一个。校园网客户端更狠，它会实时扫描你电脑里的所有网卡，只要看到多余的虚拟网卡（比如 TUN 建出来的 `Meta` 网卡）就当你在开热点共享网络，直接封号断网。

**急救法**：

- **校园网用户铁律**：只要宿舍或教学楼要用客户端拨号认证，**坚决不要开 TUN 模式**！卸载掉服务模式或者确保 TUN 处于关闭状态，日常只开「系统代理」，校园网客户端基本不会管你。
- **公司 VPN 共存思路**：同样先关掉 Clash 的 TUN 模式，只开「系统代理」。然后去 Clash Verge Rev 的「设置 → 系统代理 → 系统代理设置（点击旁边的齿轮）」，把公司内网域名和内网网段（比如 `*.company.com`、`10.*`、`172.16.*`）加进 **「绕过列表（Bypass）」** 里。这样你访问公司 OA、内网代码库时直接走 VPN 隧道，查海外资料走 Clash，两边井水不犯河水。如果遇到连系统代理也拦截的极端严苛公司 VPN，那就只能老老实实二选一，用完一个关掉再开另一个。

### 急救 5：昨天还好好的，今天启动报错 `core not found` 或开关点不动

**典型症状**：电脑放了一夜，第二天打开 Clash Verge Rev，发现内核版本显示空白或未知，日志里报找不到 `verge-mihomo.exe`，不管怎么点系统代理开关都没反应。

**病因**：99% 是 Windows Defender 或者你电脑里的第三方杀毒软件在后台静默扫描时，把 Mihomo 内核程序当成木马给隔离或删掉了。

**恢复步骤**：

1. 打开「Windows 安全中心」→ **「病毒和威胁防护」** → 点击 **「保护历史记录」**。
2. 在列表里找到最近一条带 `verge-mihomo.exe`（或 `mihomo.exe`、`Clash` 字样）的拦截记录，点开它，右下角「操作」选择 **「还原」**。
3. 还原之后，立刻按本文第一节的方法把 Clash 安装目录加入**排除项（白名单）**，不然明天它还会再删一遍。
4. 如果保护历史记录里找不到了（被彻底清理了），别慌，直接重新双击一遍官方的 `x64-setup.exe` 安装包覆盖安装。你的订阅链接、节点选择和覆写规则都存在 `%APPDATA%` 目录里，覆盖安装不会抹掉任何配置，装完加好白名单就能原地复活。

（如果排查完以上五项依然无法连接，可以对照这篇更全面的 [Clash 无法连接排查指南](/troubleshooting/connection-failed/) 逐层检查订阅有效期与 DNS 配置。）

---

## 七、日常用得更顺手的三个小习惯

最后聊三个我自己攒下来的日常小习惯，照着做能省心不少：

1. **给订阅设一个合理的自动更新间隔**：在「订阅」页面右键你的订阅卡片 → 编辑信息 → 把「更新间隔」设成 `1440` 分钟（也就是 24 小时自动更新一次）。别设得太频繁（比如几分钟刷一次），有些机场后台防爬虫机制严格，刷太勤容易触发临时限流。
2. **别手痒去追内核的 Alpha 测试版**：Clash Verge Rev 的「设置 → Clash 设置 → Clash 内核」里可以看到切换内核和升级按钮。日常用稳定版（Release）就非常稳了，除非你明确遇到了某个已知 Bug 需要升级修复，否则别没事切去 Alpha 尝鲜，省得新版本引入奇奇怪怪的断流问题。
3. **重装系统或换新电脑前，提前备份配置**：如果你辛辛苦苦写了不少自定义分流规则或覆写脚本，换电脑前直接点「设置 → 杂项设置 → 打开配置目录」，把整个文件夹打包拷走，或者直接在软件里绑定一个免费的 WebDAV 网盘（比如坚果云）做云端一键备份与恢复。下次重装 Windows，点一下恢复，三分钟所有习惯全回来。

Windows 上折腾 Clash，说难其实不难，难的是那几个系统级机制平时没人给你把底层逻辑讲明白。把架构路径、服务模式、UWP 回环、开发者端口和注册表急救这几块摸透了，以后不管你换 Win11 哪个大版本，还是在 Verge Rev、FlClash、Clash Party 之间来回切换，心里就全都有底了。
