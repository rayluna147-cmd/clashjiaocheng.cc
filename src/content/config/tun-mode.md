---
title: "Clash TUN 模式与系统代理有什么区别？原理、权限与共存实战指南"
description: "彻底讲透 Clash 系统代理（System Proxy）与 TUN 虚拟网卡模式的底层原理区别，对比 UDP、游戏、终端与耗电差异，详解 Windows/macOS 权限配置、Mihomo tun 关键参数以及与公司 VPN、AirDrop、NAS、WSL2 和平共处的 YAML 实战方案。"
category: "订阅配置"
subcategory: "高级配置"
tags: ["TUN 模式", "系统代理", "虚拟网卡", "Mihomo", "WSL2", "公司 VPN"]
pubDate: 2026-12-01
updatedDate: 2026-12-01
featured: true
order: 2
keywords: ["Clash TUN 模式", "Clash 系统代理", "TUN 模式原理", "Mihomo tun 配置", "Clash Verge Rev 服务模式", "TUN 模式 WSL2"]
platforms: ["Windows", "macOS", "Linux"]
quickAnswer: "系统代理工作在应用层（HTTP/SOCKS5），只对主动读取系统代理设置的软件（如浏览器）生效，轻量省电；TUN 模式在操作系统网络层创建虚拟网卡并接管路由表，能接管几乎全部 TCP/UDP/ICMP 流量（包括命令行工具、联机游戏和不遵循系统代理的桌面软件），但需要服务模式/管理员权限，且需配合 route-exclude-address 避开局域网、公司 VPN 和 WSL2 网段。"
relatedLinks:
  - title: "Clash YAML 配置基础知识：看懂 proxies、proxy-groups 与 rules"
    href: "/config/yaml/"
  - title: "Clash DNS 配置原理：Fake-IP、Redir-Host 与防污染实战"
    href: "/config/dns/"
  - title: "Windows 安装与配置 Clash Verge Rev 完整教程"
    href: "/guide/windows-guide/"
  - title: "macOS 安装与配置 Clash Verge Rev 完整教程"
    href: "/guide/macos-guide/"
  - title: "Clash 无法连接与断网排查指南"
    href: "/troubleshooting/connection-failed/"
faqs:
  - q: "开启 TUN 模式后还需要同时打开系统代理吗？"
    a: "一般不需要，甚至建议关掉系统代理。TUN 已经把整机流量在网卡层接管了，同时开系统代理可能导致部分软件先把流量发给 7897 代理端口、再经过环境变量检测触发奇怪的 SSL 或回环报错。只有极少数显式要求读取系统 HTTP 代理变量的特殊工具才按需开启。"
  - q: "为什么开启 TUN 模式后，国内网站和 B 站反而变慢了？"
    a: "大概率有两个原因：一是你不小心切到了全局（Global）模式，导致国内流量全绕海外节点走了一圈；二是你的 DNS 配置没做好分流，TUN 接管 DNS 后把国内域名拿去问了海外 DNS，拿到了海外 CDN IP。切回 Rule 规则模式并检查 DNS 配置即可恢复满速。"
  - q: "Clash Verge Rev 里打开 TUN 开关直接灰掉或者提示权限不足怎么办？"
    a: "创建虚拟网卡和修改系统路由表需要系统级提权。请先在 Clash Verge Rev 的「设置 -> 系统设置」里安装服务模式（Service Mode），等图标变成绿色后再去拨动 TUN 开关。不要每次靠右键管理员运行凑合，服务模式开机自启最稳。"
  - q: "TUN 模式下的 stack 选 system、gvisor 还是 mixed？"
    a: "直接选 mixed（也是目前 Mihomo 的默认推荐）。mixed 会把 TCP 流量交给系统自带协议栈保证高吞吐和低延迟，把 UDP 流量交给 gVisor 用户态协议栈保证兼容性和稳定性。只有遇到极少数老系统或特殊网卡驱动蓝屏/断流时，才改用纯 gvisor。"
  - q: "开了 TUN 模式之后，公司 VPN（EasyConnect / AnyConnect）连不上或者内网打不开怎么解决？"
    a: "两个软件同时改系统路由表会直接打架。温和一点的企业 VPN 可以把公司内网网段写进 tun.route-exclude-address，把公司内网域名加入 fake-ip-filter 和直连规则；如果遇到强制接管全局路由的霸道客户端，最稳妥的做法是连公司 VPN 时关掉 TUN，只留系统代理。"
  - q: "macOS 开启 TUN 模式后，AirDrop 传文件找不到设备或者一直转圈怎么办？"
    a: "AirDrop 依赖局域网 mDNS 多播和本地链路直连。请确认 tun 里的 strict-route 设为 false，并把 192.168.0.0/16、169.254.0.0/16、224.0.0.0/4 等局域网与多播网段加入 route-exclude-address，同时在 dns.fake-ip-filter 里放行 *.local。"
  - q: "Windows 下开了 TUN 模式，WSL2 里直接断网无法 apt update 怎么破？"
    a: "如果你是 Windows 11，最爽的终极解法是在用户目录的 .wslconfig 里开启 networkingMode=mirrored（镜像网络模式）和 dnsTunneling=true，WSL2 会直接复用宿主机网络和 TUN，丝滑无比。如果只能用旧版 NAT 模式，需把 WSL2 的 172.16.0.0/12 网段加入 route-exclude-address 并关闭 strict-route。"
  - q: "开启 TUN 模式真的会让笔记本特别耗电吗？"
    a: "确实会比纯系统代理略微增加一点 CPU 唤醒和电量消耗，因为你电脑上包括国内视频、局域网通信在内的所有数据包都要先过一遍 Mihomo 虚拟网卡再转发出去。不过把局域网网段排除出 TUN 之后，日常办公的额外耗电其实非常有限；如果你出门在外只用浏览器查资料、想榨干最后一点续航，临时切回系统代理就行。"
sources:
  - name: "Mihomo TUN 入站官方配置文档"
    url: "https://wiki.metacubex.one/config/inbound/tun/"
  - name: "Microsoft WSL 网络配置官方文档"
    url: "https://learn.microsoft.com/en-us/windows/wsl/networking"
---

新手用 Clash 的时候，大概率都遇到过一个特别分裂的场景：打开 Chrome 刷 YouTube 4K 秒开、查资料丝滑得很，结果切到终端敲一句 `git clone https://github.com/...` 直接卡在 0% 直到超时；或者打开 Steam 联机游戏、Telegram 语音通话、某个独立的 AI 桌面客户端，死活连不上服务器，一看 Clash 面板里的“连接”列表，压根连条记录都没抓到。

这时候你去群里问，十有八九会有老玩家丢给你一句：“把 TUN 模式打开就行了。”

你听话点开了 TUN 模式，终端和游戏果然瞬间通了——可还没高兴十分钟，新麻烦又冒出来了：公司的办公 VPN 断了、Mac 的 AirDrop 死活传不了照片、家里 NAS 的后台打不开了，或者 Windows 里的 WSL2 直接失联。

说白了，**系统代理和 TUN 模式根本不是“初级版”和“高级版”的关系，而是工作在操作系统完全不同网络层级上的两种接管机制**。不把底层原理搞明白，你永远不知道什么时候该开哪个，更不知道出了冲突该从哪下手。今天我就用尽量不掉书袋的大白话，把这两者的区别、权限坑、Mihomo 核心参数以及实战共存方案一次讲透。

---

## 一、底层原理解析：应用层“劝导” vs 网卡层“接管”

想彻底分清系统代理和 TUN 模式，不用去背枯燥的 OSI 七层模型，打个生活中的比方你就秒懂了。

### 1. 系统代理（System Proxy）：贴在门口的“君子协定”

当你在 Clash Verge Rev 里打开 **「系统代理」** 开关时，客户端其实只干了一件非常轻量的小事：它在 Windows 的注册表（`Internet Settings`）或者 macOS 的「系统设置 -> 网络 -> 代理」里，写进了一行地址，比如 `127.0.0.1:7897`。

这相当于在小区大门口贴了张告示：“各位住户注意，今天出门统一先去 7897 号门卫室登记，由门卫决定你是直接出门还是坐专车走。”

问题在于，**这张告示没有任何强制力，全靠各个软件自觉遵守**。

- **听话的乖孩子**：Chrome、Edge、Safari、Firefox（开启跟随系统代理后），以及部分规范开发的桌面应用，启动时会主动去读操作系统的代理设置，老老实实把请求发给 `127.0.0.1:7897`。
- **不看告示的刺头**：Windows PowerShell / CMD、macOS 终端里的 `git`、`curl`、`npm`、`pip`、`go get`、`brew`、`Claude Code` 等命令行工具，绝大多数 PC 端联机游戏、游戏加速器、Docker、UWP 商店应用，以及很多用 C++/Rust 写的独立桌面软件，压根就不去读系统的 HTTP 代理设置！它们发出的网络包直接奔着物理网卡就冲出去了，连 Clash 的边都没沾到。

当然，对于终端工具，你也可以手动敲环境变量 `export http_proxy=http://127.0.0.1:7897` 来哄它们走代理；但工具一多，今天给 Git 配、明天给 Python 配、后天给 Docker 配，换台电脑或者改个端口全得重来，折腾久了谁都烦。

### 2. TUN 虚拟网卡模式（TUN Mode）：直接把小区唯一出口改道

TUN（Tunnel，隧道）模式就彻底不跟软件废话了。它直接在操作系统内核的网络层（L3/IP 层）里，**凭空插进一张虚拟网卡**——在 Windows 上通常由 `wintun` 驱动创建一块叫 `Meta` 的网卡，在 macOS 和 Linux 上则是创建一个 `utun` 虚拟网络接口。

紧接着，Mihomo 内核会自动修改你电脑的**系统默认路由表**，把原本指向物理网卡（Wi-Fi 或有线网口）的默认出口，全部改指到这张虚拟网卡上。

这就相当于把小区原来的大门直接锁死，所有车辆无论大车小车、不管司机认不认字，只要想出小区，物理路径上就必须先拐进 Clash 这张虚拟网卡里。数据包进来之后，Mihomo 在内部把它解开，还原成 TCP 或 UDP 连接（L4 传输层），对照你的 [YAML 分流规则](/config/yaml/) 和 [DNS 映射表](/config/dns/) 判断目的地：

- 命中直连规则？立刻通过电脑真实的物理网卡直接发给家里路由器。
- 命中代理规则？加密打包，经由物理网卡发往你的海外代理节点。

正因为接管发生在操作系统底层网卡处，所以不管上层是终端命令行、联机游戏、虚拟机还是某个压根没写代理功能的冷门软件，**只要它还走操作系统的 TCP/IP 协议栈，就逃不出 TUN 模式的手掌心**。

---

## 二、全方位对比：UDP、游戏、终端、耗电与兼容性

为了让你一眼判断自己到底该开哪个，我把两者在实际使用中的核心差异整理成了下面这张实战对比表：

| 对比维度 | 系统代理（System Proxy） | TUN 虚拟网卡模式（TUN Mode） |
| :--- | :--- | :--- |
| **工作层级** | 应用层（HTTP / SOCKS5 代理协议） | 网络层 / 传输层（虚拟网卡 + 路由表接管） |
| **流量接管范围** | 仅限主动遵循系统代理的软件（以浏览器为主） | 几乎全部系统应用：终端 CLI、游戏、Telegram、UWP、各类桌面客户端 |
| **UDP 协议支持** | 很差（HTTP 代理天生不支持 UDP，仅部分软件手动填 SOCKS5 才勉强支持） | **完整原生支持 UDP**（适合联机游戏、语音通话、HTTP/3 QUIC） |
| **ICMP（Ping）表现** | 完全不接管，`ping` 命令永远走本地直连 | 完整接管（配合 Fake-IP 时 `ping` 会返回 `198.18.x.x` 毫秒级本地响应） |
| **系统权限需求** | 普通用户权限即可，零门槛 | 必须提权（Windows 需服务模式/管理员，macOS 需 Privileged Helper） |
| **CPU 与续航影响** | 极低，只有走代理的软件流量经过内核 | 略高，电脑上所有进出外网的数据包都要先过一遍虚拟网卡 |
| **对 DNS 模块的依赖** | 较低（浏览器直接把域名发给代理端口，由远端解析） | **强依赖**（必须开启 `dns.enable: true`，否则域名规则无法正常工作） |
| **与公司 VPN / 局域网兼容性** | 极佳，基本不会破坏局域网访问或企业 VPN 路由 | 容易产生路由冲突，需要配置 `route-exclude-address` 排除内网段 |

### 真实场景怎么选？老玩家的实用建议

- **轻度办公 / 出门在外用笔记本抠续航**：只开 **系统代理** 就够了。平时也就用 Chrome 查查资料、刷刷网页、聊聊天，系统代理最轻快，还不怕跟公司的考勤软件、内网打印或者咖啡厅的 Captive Portal（登录认证弹窗页）打架。
- **程序员 / 开发者 / 重度 AI 玩家**：**常驻 TUN 模式**。日常要跑 `git`、`npm`、`pnpm`、`pip`、`docker`、`brew`、`Claude Code`、`Cursor` 各种底层工具，开了 TUN 之后彻底告别满世界配环境变量的噩梦。
- **PC 联机游戏 / 语音开黑**：必须开 **TUN 模式**，并且确认节点配置里开了 `udp: true`（同时你用的机场节点本身得支持 UDP 转发，关于 TCP 和 UDP 的区别可以参考 [TCP 与 UDP 协议百科](/wiki/tcp-udp/)）。

**顺手破除一个常见误区：开了 TUN 模式后，还要不要把「系统代理」也一起勾上？**

我的建议是：**关掉系统代理，只留 TUN**。很多人觉得“两个都开双保险更稳”，其实恰恰相反。当两个开关同时亮起时，浏览器等软件会先走系统代理把包塞进 `7897` 端口，而其他软件走 TUN 虚拟网卡，不仅连接面板里看着乱糟糟的，某些 Node.js 或 Python 脚本一旦检测到系统环境变量里挂了 HTTP 代理，反而会因为证书校验或协议不兼容直接报错。除非你遇到某款极其奇葩的软件（或者公司内部工具）非要读系统 HTTP 代理不可，否则开 TUN 就安心把系统代理关掉。

---

## 三、权限配置实战：Windows Service Mode 与 macOS Privileged Helper

很多新手刚装好 Clash Verge Rev，兴冲冲去点 TUN 模式开关，结果发现按钮是灰的，或者点完弹窗报错说权限不够。别慌，这不是软件坏了，而是操作系统在保护你——要是随便一个普通权限的软件都能偷偷给电脑插虚拟网卡、改全局路由表，木马早就满天飞了。

### 1. Windows 实战：为什么一定要装 Service Mode（服务模式）？

在 Windows 上给 Clash Verge Rev 提权有两种路子：
- **野路子**：每次启动都右键图标选“以管理员身份运行”。这招能用，但特别烦人——每次开机自启都会被 Windows UAC 拦下来，或者弹个大窗让你点“是”；而且以管理员身份运行的程序，有时候拖放文件进去还会遇到权限隔离问题。
- **正统做法**：安装 **Service Mode（服务模式）**。它会在 Windows 系统后台注册一个轻量级的常驻守护服务（`clash-verge-service`），专门负责以 SYSTEM 权限帮 Mihomo 内核拉起 `wintun` 虚拟网卡和改写路由表，而前端图形界面依然保持普通用户权限运行。

**标准操作步骤（以 Clash Verge Rev 为例）：**
1. 打开 Clash Verge Rev，点左侧 **「设置（Settings）」**。
2. 在 **「系统设置」** 区块找到 **「服务模式（Service Mode）」**，点击旁边的设置/小盾牌图标，选择 **「安装（Install）」**。
3. 系统会弹出一次 UAC 管理员确认框，点「是」。几秒后客户端自动重启内核，服务模式旁边的盾牌图标变成**绿色**，说明服务已经跑起来了。
4. 这时再去把 **「TUN 模式」** 的开关拨到开启状态，顺手关掉「系统代理」。你可以按 `Win + X` 打开「网络连接」，看到多出一张名为 `Meta` 的网络适配器，就说明大功告成。

**Windows 装服务模式踩坑排查**：
- 如果点安装后一直转圈或者报权限拒绝，先看一眼电脑上有没有装火绒、360、电脑管家或某些企业终端安全软件，它们经常把注册 Windows 服务的行为当成可疑操作静默拦截，先放行再试。
- 如果你之前装过老版本 Clash Verge 或其他分支，残留的同名服务会导致新服务注册失败。可以先在界面里点「卸载」重启，或者以管理员身份打开 PowerShell 执行 `sc delete clash_verge_service`（具体名称视旧版本而定）清理干净后再装。更详细的 Windows 初始化步骤可以看 [Windows 安装与配置教程](/guide/windows-guide/)。

### 2. macOS 实战：Privileged Helper 授权与退出防断网

macOS 上的逻辑跟 Windows 如出一辙，只是权限机制换成了系统的 `launchd` 守护进程（Privileged Helper）。

1. 打开 Clash Verge Rev，进入 **「设置 -> 系统设置 -> 服务模式」**，点击安装。
2. macOS 会弹出系统密码框（或支持 Touch ID 验证），输入开机密码授权即可。
3. 图标变绿后开启 TUN 模式。你可以在终端里敲 `ifconfig | grep -A 3 utun` 看到新拉起的虚拟网卡，IP 通常是 `198.18.0.1`。

**给 macOS 玩家提个醒**：开启 TUN 模式后，Mihomo 会把你当前 Wi-Fi/以太网的系统 DNS 临时改成 `198.18.0.2`（配合接管解析）。平时关机或退出客户端时，**请务必通过菜单栏正常点「退出（Quit）」**，让内核有时间把系统 DNS 还原回去。万一哪天客户端崩溃闪退、或者你手快直接 `kill -9` 强杀了进程，发现电脑彻底打不开任何网页，别急着重启路由器——点开 macOS「系统设置 -> 网络 -> 当前 Wi-Fi -> 详细信息 -> DNS」，把里面残留的 `198.18.0.2` 删掉点好，网络立刻满血复活。更多 Mac 端细节可参考 [macOS 安装与配置教程](/guide/macos-guide/)。

### 3. 顺带一提：Linux 桌面端与手机端的 TUN 机制

如果你平时用的是 Ubuntu、Fedora 或 Arch Linux 桌面，Clash Verge Rev 同样可以通过安装 `clash-verge-service`（systemd 服务）来开 TUN；如果是自己命令行直接跑裸 Mihomo 二进制文件，又不想整天用 `sudo` 跑内核，老玩家的常规操作是给内核文件单独授予网络管理能力，而不是给完整 root 权限：

```bash
sudo setcap cap_net_admin,cap_net_bind_service=+ep /usr/local/bin/mihomo
```

至于手机端（Android 和 iOS），细心的朋友可能发现，手机上的 FlClash、Clash Meta for Android、Shadowrocket、Stash 压根没有“系统代理 vs TUN 模式”的二选一开关——因为移动端操作系统出于沙盒安全限制，不允许普通 App 随意修改全局 HTTP 代理，所有代理客户端**默认走的就是系统提供的 VPN API（本质上就是移动端版的 TUN 虚拟网卡）**。这也是为什么你在手机上开代理后，状态栏右上角一定会常驻一个小 `VPN` 图标，而且同时只能开一个代理软件（一开公司 VPN 就把代理顶掉），原理跟电脑上的 TUN 冲突一模一样。手机端具体怎么省电和做分应用代理，可以参考 [Android 安装与使用教程](/guide/android-guide/) 或 [iOS 客户端使用指南](/guide/ios-clients-guide/)。

---

## 四、Mihomo `tun` 核心参数逐项拆解

在 Clash Verge Rev 里点开 TUN 开关后，客户端会自动往运行配置里注入一套默认的 `tun:` 参数。这套默认参数对普通上网没问题，但如果你想把吞吐、延迟、游戏 NAT 类型、局域网兼容性和多网卡切换调到最顺手的状态，下面这几个核心字段你必须看懂：

```yaml
tun:
  enable: true
  stack: mixed
  auto-route: true
  auto-redirect: false
  auto-detect-interface: true
  strict-route: false
  endpoint-independent-nat: true
  dns-hijack:
    - "any:53"
    - "tcp://any:53"
  mtu: 1500
  route-exclude-address:
    - 192.168.0.0/16
    - 10.0.0.0/8
    - 172.16.0.0/12
    - 169.254.0.0/16
    - 224.0.0.0/4
    - fc00::/7
    - fe80::/10
```

咱们把里面几个最关键的参数拎出来讲透：

### 1. `stack`：协议栈选 `mixed`、`system` 还是 `gvisor`？

数据包进了虚拟网卡后，都是裸的 IP 包（三层），Mihomo 得靠一套 TCP/IP 协议栈把它们重新拼成 TCP 和 UDP 连接（四层），`stack` 决定的就是用哪套发动机：

- **`system`**：直接借用操作系统自带的网络协议栈。优点是性能极强、吞吐量拉满、内存和 CPU 占用最低；缺点是在个别 Windows 精简版系统或奇怪的网卡驱动环境下，偶尔会出现 UDP 丢包或连接卡死。
- **`gvisor`**：Google 开源的一套纯用户态网络协议栈，不挑宿主操作系统，在各种奇葩网络环境、容器或老系统里稳如老狗；缺点是高带宽满速跑下载时，CPU 占用比 `system` 明显高出一截。
- **`mixed`（强烈推荐）**：Mihomo 把上面两者的长处缝合在了一起——**TCP 流量走 `system` 栈保证高速低延迟，UDP 流量走 `gvisor` 栈保证稳定不断流**。现在 95% 的桌面和软路由场景直接无脑填 `mixed` 就行。

### 2. `auto-route`、`auto-redirect` 与 `auto-detect-interface`

- **`auto-route: true`**：让内核自动帮你改写系统路由表，把外网流量导入虚拟网卡。除非你是软路由硬核玩家打算自己写 `ip route` 策略路由，否则桌面端永远保持 `true`。
- **`auto-redirect: false`**：这个参数只对 Linux / OpenWrt 生效。在 Linux 上开启它之后，Mihomo 会直接利用内核的 `nftables` 做 TCP 透明重定向，绕开用户态 TUN 网卡的多次内存拷贝，在软路由上跑千兆宽带能大幅降低 CPU 占用。Windows 和 macOS 上保持 `false` 即可。
- **`auto-detect-interface: true`**：自动侦测你当前正在上网的真实物理网卡。对笔记本用户特别重要——比如你早上在家里连 Wi-Fi，中午去公司插上有线扩展坞，下午出门切手机热点，开启这个参数后，Mihomo 会自动跟着切换物理出口，不用每次换网络都重启客户端。

### 3. `endpoint-independent-nat` 与 `mtu`：联机游戏玩家必看

- **`endpoint-independent-nat: true`**：联机游戏玩家（特别是 Switch、PS5 通过局域网共享，或者 PC 端玩 APEX、GTA Online、怪物猎人等 P2P 联机游戏）的隐藏神器。开启后，Mihomo 会启用符合 RFC 4787 标准的端点独立 NAT（也就是常说的 Full Cone / NAT1 映射行为），只要你的机场节点本身也支持 Full Cone UDP，就能把游戏里的 NAT 类型从严格（Strict / D）改善成开放或中等（Open / A 或 B），大幅降低组队连不上队友房间的概率。日常不玩联机游戏的话，关掉也能省一点点内存。
- **`mtu: 1500`**：最大传输单元。绝大多数桌面宽带保持默认 `1500`（或者 Mihomo 默认的 `9000` 在部分系统上跑高吞吐）都没问题；但如果你在某些特殊网络（比如校园网 PPPoE 拨号、4G/5G 手机热点、或者套了多层 WireGuard 隧道）下发现“能打开纯文字网页，但图片加载一半卡死、SSH 一输长命令就卡住”，十有八九是 MTU 过大导致分片黑洞，把 `mtu` 调小到 `1400` 甚至 `1280` 往往立竿见影。

### 4. `strict-route`：防泄漏开关，也是局域网冲突常客

把 `strict-route` 设为 `true` 时，内核会更激进地收紧路由规则，防止某些“不老实”的软件绕过 TUN 网卡直接从物理网卡把包发出去（比如防隐私或 DNS 泄漏）。

但在实际桌面办公环境里，**`strict-route: true` 经常是导致局域网互访失败、AirDrop 失灵、甚至 WSL2 断网的罪魁祸首**。如果你不是在极端严苛的防泄漏测试环境下，平时日常办公、连公司内网或者家里有 NAS 的，我更建议先把它设为 `false`，配合下面要讲的 `route-exclude-address`，体验舒心十倍。

### 5. `dns-hijack`：专治不听话的硬编码 DNS

很多软件和游戏压根不用系统配置的 DNS，而是把 `8.8.8.8:53` 或 `114.114.114.114:53` 写死在代码里直接发 UDP 查询。配置了：
```yaml
  dns-hijack:
    - "any:53"
    - "tcp://any:53"
```
之后，只要有程序往**任何 IP 的 53 端口**（不管 UDP 还是 TCP）发 DNS 请求，TUN 网卡都会在半路一把薅下来，强行转交给 Mihomo 自己的内置 DNS 模块去分流解析，彻底杜绝这部分软件走歪路。

### 6. `route-exclude-address`：和平共处的免死金牌

这是整个 `tun` 模块里最值钱的参数。写进这个列表里的 IP 网段，Mihomo 在改写系统路由表时会主动绕开它们——发往这些地址的数据包压根不会进入虚拟网卡，直接由操作系统通过物理网卡（或公司 VPN 网卡）原路收发。

这带来两个巨大的好处：**第一，彻底避免路由冲突；第二，局域网传大文件（比如往 NAS 里拷 4K 电影）直接跑满物理网卡带宽，不给 Mihomo 添任何 CPU 负担。**

---

## 五、开启 TUN 后的“和平共处”实战方案（附可直接复制的 YAML）

理论讲完了，直接上大家最头疼的四个真实冲突场景，照着抄作业就能解决 99% 的麻烦。

### 场景 1：与公司办公 VPN（EasyConnect / AnyConnect / WireGuard）共存

公司 VPN 的本质往往也是一张虚拟网卡（TUN/TAP），当你同时打开 Clash TUN 和公司 VPN 时，两张虚拟网卡都在往操作系统路由表里塞默认路由和企业 DNS，谁后启动谁把谁盖掉，结果要么公司内网 OA/GitLab 进不去，要么外网全断。

**分级应对策略：**
1. **温和型 VPN（如 WireGuard、OpenVPN、拆分隧道的 Cisco AnyConnect）**：这类 VPN 只接管公司内网网段（比如 `10.x.x.x` 或 `172.16.x.x`），不抢全网默认路由。你只需要：
   - 查清楚公司内网用的 IP 段，加进 `tun.route-exclude-address`。
   - 把公司内网私有域名后缀（如 `*.corp.example.com`）加进 `dns.fake-ip-filter`（防止被 Fake-IP 返回 `198.18.x.x` 导致连不上）以及 `prepend-rules` 直连。
   - **启动顺序**：先连公司 VPN，再开 Clash TUN，通常最稳。
2. **霸道型 VPN（比如部分强制全局路由、还带进程检测的 EasyConnect / Sangfor）**：这类软件会强行清空别人写的路由、甚至锁定 DNS。别跟它硬刚，最省时间的办法是：**连公司 VPN 时关掉 Clash 的 TUN 模式，只开系统代理**；或者干脆把霸道 VPN 丢进一台轻量虚拟机/Docker 容器（如社区常用的 `docker-easyconnect`）里跑，宿主机清清爽爽用 TUN，两不耽误。

### 场景 2：macOS AirDrop、隔空播放与局域网打印机

AirDrop 的发现机制靠蓝牙握手 + 局域网 mDNS 多播（`224.0.0.251`）+ 局域网直连（`169.254.0.0/16` 或 `fe80::/10`）。如果 `strict-route` 开了或者没放行多播与本地链路网段，你的 iPhone 和 Mac 之间就会出现“能搜到头像但一直卡在正在等待”的尴尬情况。

**解法**：
- `tun.strict-route` 设为 `false`。
- `tun.route-exclude-address` 加上 `169.254.0.0/16`、`224.0.0.0/4`、`fe80::/10` 和常见的私网段。
- `dns.fake-ip-filter` 加上 `"*.local"` 和 `"*.lan"`。

### 场景 3：家庭 NAS、软路由后台与局域网 SMB 共享

家里有群晖、飞牛、Unraid 或者黑群晖的朋友，开着 TUN 往 NAS 里拷几十 G 文件时，如果没把 `192.168.0.0/16` 排除掉，所有局域网 SMB 流量都会先拐进 Mihomo 虚拟网卡走一遍 `DIRECT` 再出来，CPU 呼呼转不说，千兆/2.5G 速度还经常掉一半。

把 `192.168.0.0/16` 塞进 `route-exclude-address` 之后，局域网流量直接走物理网卡硬件转发，Mihomo 面板的“连接”列表里甚至都不会再刷出乱七八糟的内网 SMB 连接，清静又满速。

### 场景 4：Windows WSL2 开发者（必看！）

Windows 上写代码用 WSL2 的人一抓一大把，以前最经典的惨案就是：宿主机一开 Clash TUN，WSL2 里 `apt update`、`git pull` 瞬间全部失联。原因在于旧版 WSL2 默认跑在 Hyper-V 虚拟交换机的 NAT 子网里（通常是 `172.16.0.0/12` 里的某个网段），宿主机 TUN 的路由劫持把 WSL2 的回包给截胡了。

**目前最优雅的终极解法（强烈推荐 Windows 11 用户直接上）**：
Windows 11（22H2 及以上版本）的 WSL 早就支持 **镜像网络模式（Mirrored Networking）** 了！打开 `C:\Users\<你的用户名>\.wslconfig`（没有就新建一个纯文本文件），写入：

```ini
[wsl2]
networkingMode=mirrored
dnsTunneling=true
autoProxy=true
```

保存后在 PowerShell 里执行 `wsl --shutdown` 重启一下 WSL2。开启镜像模式后，WSL2 和 Windows 宿主机共享同一套网络接口和路由表，**宿主机开了 Clash TUN，WSL2 里零配置直接无缝走分流**，连 `localhost` 都是互通的，丝滑得像原生 Linux 一样！

如果你用的是 Windows 10 没法开镜像模式，只能退而求其次：在 `tun` 里把 `strict-route` 设为 `false`，把 `172.16.0.0/12` 加入 `route-exclude-address`，同时打开 `allow-lan: true`，在 WSL2 里用宿主机网卡 IP 走代理端口。

### 场景 5：商业游戏加速器（UU / 雷神 / 奇游）与 Clash TUN 共存

不少玩家平时一边挂着 Clash 刷网页、上 Discord 语音，一边还要开网易 UU 或雷神加速器打 FPS 联机游戏。如果你直接同时开着 Clash TUN 和游戏加速器（路由模式），大概率会出现游戏延迟不降反升、甚至频繁掉线重连——因为加速器的本质也是改写路由表或挂钩进程流量，游戏数据包先被加速器打包了一次，又被 Clash TUN 拐进代理节点绕了一圈，等于“套娃双重代理”。

**老玩家的正确姿势**：
- 最干净的办法是**玩游戏开加速器时，把 Clash 从 TUN 模式切回系统代理模式**（浏览器和 Discord 走系统代理，游戏进程走加速器，井水不犯河水）。
- 如果实在懒得切换、非要同时开 TUN，务必在加速器设置里把加速模式改成**“进程模式”**而不是“路由模式”，同时在 Clash 的 `prepend-rules` 顶部把游戏主程序和加速器核心进程（用 `PROCESS-NAME`）全部设为 `DIRECT` 直连，防止 Clash 去截胡加速器的隧道流量。

### 一份可直接复制的 Verge Rev 全局扩展配置（Merge）TUN 共存模板

把下面这段 YAML 贴进 Clash Verge Rev 的 **「订阅 -> 全局扩展配置（Merge）」** 里（如果你对 Merge 还不熟，可以先看上一篇 [YAML 配置与 Merge 实战](/config/yaml/)），一次性搞定 NAS、AirDrop、常见企业内网与多播排除：

```yaml
# ==========================================================
# Clash Verge Rev 全局扩展配置（Merge）：TUN 和平共处增强版
# ==========================================================
tun:
  enable: true
  stack: mixed
  auto-route: true
  auto-detect-interface: true
  strict-route: false
  dns-hijack:
    - "any:53"
    - "tcp://any:53"
  route-exclude-address:
    # 家庭局域网 / NAS / 路由器
    - 192.168.0.0/16
    # 常见企业 VPN / 校园网 / Docker 与 WSL2 NAT 网段
    - 10.0.0.0/8
    - 172.16.0.0/12
    # 本地链路与多播地址（保障 AirDrop / mDNS / 局域网发现）
    - 169.254.0.0/16
    - 224.0.0.0/4
    - 255.255.255.255/32
    # IPv6 本地链路与内网
    - fc00::/7
    - fe80::/10

dns:
  enable: true
  enhanced-mode: fake-ip
  # 将局域网、AirDrop 与公司内网域名排除出 Fake-IP
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "*.localhost"
    - "localhost.ptlogin2.qq.com"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
    # 如果有公司私有内网域名，仿照下面这行取消注释并替换
    # - "*.corp.mycompany.com"

prepend-rules:
  # 双重保险：局域网与私网 IP 直接走直连且不触发 DNS 解析
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,172.16.0.0/12,DIRECT,no-resolve
  # 如果有公司私有内网域名，仿照下面这行强制直连
  # - DOMAIN-SUFFIX,corp.mycompany.com,DIRECT
```

---

## 六、开启 TUN 后还是连不上？快速排查顺序

如果你按上面的步骤装了服务模式、开了 TUN、也贴了共存配置，结果还是打不开网页，别急着重装软件，按下面四步从里到外查，基本三分钟内就能定位问题：

1. **看 DNS 模块有没有启用**：点开当前激活订阅的配置文件，确认 `dns.enable` 是 `true`。在 TUN 模式下如果 `dns.enable` 是 `false`，内核拿不到域名信息，所有基于域名的分流规则全都会抓瞎。
2. **看连接面板有没有流量进来**：打开 Clash Verge Rev 的「连接（Connections）」页面，刷新一个网页，看看里面有没有新记录冒出来。如果一条记录都没有，说明虚拟网卡没拉起来或者路由表被别的 VPN/加速器抢走了。
3. **检查系统时间误差**：别笑，这真是高频隐形杀手。VMess、VLESS、TLS 握手对本机系统时间要求很严，误差超过 90 秒节点全线报超时。
4. **排查节点与 DNS 污染**：如果连接面板里有流量、但全是超时或国内也卡顿，建议接着排查 [Clash 无法连接与断网排错指南](/troubleshooting/connection-failed/)，以及认真读完下一篇决定 TUN 体验上限的核心文章——[Clash DNS 配置原理：Fake-IP、Redir-Host 与防污染实战](/config/dns/)。
