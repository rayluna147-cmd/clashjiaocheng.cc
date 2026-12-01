---
title: "Clash macOS 使用教程：M 系列芯片与 Intel Mac 安装、权限配置与终端代理实战"
description: "Apple Silicon（M1/M2/M3/M4）与 Intel Mac 使用 Clash Verge Rev、FlClash、Clash Party、Stash 完整实战指南：解决已损坏提示、xattr 隔离清除、TUN 虚拟网卡与 AirDrop/NAS 共存配置、Zsh 终端/Git/OrbStack/Cursor 代理与休眠断网急救。"
category: "Clash 教程"
subcategory: "macOS 教程"
tags: ["macOS", "Apple Silicon", "Clash Verge Rev", "FlClash", "Stash", "TUN 模式", "Mac 教程"]
pubDate: 2026-12-01
updatedDate: 2026-12-01
order: 4
keywords:
  - "Clash macOS 教程"
  - "Mac Clash 下载"
  - "Clash Verge Rev macOS"
  - "macOS 已损坏 无法打开 xattr"
  - "Mac Clash TUN 模式 AirDrop"
  - "Mac 终端代理 zsh"
platforms: ["macOS"]
clientVersion: "macOS 12 Monterey – macOS 15 Sequoia (arm64 / x64)"
schemaType: "HowTo"
quickAnswer: "macOS 用户优先推荐安装 Clash Verge Rev：Apple Silicon（M1/M2/M3/M4）下载 aarch64.dmg，Intel Mac 下载 x64.dmg，拖入「应用程序」后若提示“已损坏”或“无法验证开发者”，在终端执行 sudo xattr -cr \"/Applications/Clash Verge.app\" 即可放行；日常上网开系统代理，写代码用终端/Docker/Cursor 建议安装服务模式并开启 TUN，同时在覆写配置里放行局域网段与 .local 域名，避免影响隔空投送（AirDrop）和局域网 NAS。"
relatedLinks:
  - title: "Clash Verge Rev 客户端详情与下载"
    href: "/clients/clash-verge-rev/"
  - title: "FlClash 跨平台客户端介绍"
    href: "/clients/flclash/"
  - title: "Clash 订阅导入与更新完整教程"
    href: "/subscription/import/"
  - title: "Clash TUN 模式与系统代理原理详解"
    href: "/config/tun-mode/"
  - title: "Clash DNS 配置与防泄漏指南"
    href: "/config/dns/"
  - title: "Clash 常见连接失败排查手册"
    href: "/troubleshooting/connection-failed/"
faqs:
  - q: "macOS 提示“Clash Verge 已损坏，无法打开，你应该将它移到废纸篓”是真的文件损坏了吗？"
    a: "不是文件损坏，也不是中毒。这是 macOS Gatekeeper 对未经过 Apple 官方公证的开源软件触发的默认隔离机制（com.apple.quarantine 扩展属性）。确认安装包来自官方 GitHub Releases 后，打开终端运行 sudo xattr -cr \"/Applications/Clash Verge.app\" 清除隔离标签，重新双击即可正常启动。"
  - q: "M1/M2/M3/M4 芯片的 Mac 不小心装了 x64（Intel）版本会怎样？"
    a: "虽然靠 Rosetta 2 转译也能勉强打开，但后台耗电和内存占用都会明显变高，而且后续安装 TUN 服务模式（Privileged Helper）时很容易因为二进制架构不匹配导致授权失败或内核无法拉起。Apple Silicon 机型务必认准文件名带 aarch64 或 arm64 的 DMG 包。"
  - q: "为什么开了系统代理后，浏览器能正常访问海外网站，终端里的 brew、git、curl 却还是龟速或超时？"
    a: "macOS 的命令行终端默认不会自动读取图形界面里的系统代理设置。解决办法有两个：最省心的是在 Clash 里安装服务模式并开启 TUN 虚拟网卡，所有终端和开发工具都会自动走规则分流；如果不想开 TUN，就在 ~/.zshrc 里配置 proxy_on / proxy_off 快捷函数，按需导出 http_proxy / https_proxy / all_proxy 环境变量。"
  - q: "开启 macOS TUN 模式后，隔空投送（AirDrop）搜不到 iPhone、局域网 NAS 打不开怎么办？"
    a: "这是因为 TUN 配合 Fake-IP 模式劫持了 .local 组播解析或把私有局域网段误塞进了虚拟网卡。解决方法是在 Clash Verge Rev 的全局扩展覆写配置中，将 tun.strict-route 设为 false，通过 route-exclude-address 放行 192.168.0.0/16、10.0.0.0/8、172.16.0.0/12、224.0.0.0/4 等内网与组播段，并在 dns.fake-ip-filter 中加入 +.local 和 +.lan，保存重载即可恢复。"
  - q: "MacBook 合盖休眠一晚上，第二天掀盖醒来发现网页全打不开了，怎么回事？"
    a: "macOS 休眠唤醒时会重建底层网络接口，如果 Clash 的 TUN 路由表或旧的长连接池没跟着刷新，就会出现“Wi-Fi 显示已连接但实际断网”的假死状态。最快恢复办法是在菜单栏把 TUN（或系统代理）关掉等两秒再重新打开；如果频繁出现，建议把客户端和内置 Mihomo 内核更新到最新版本。"
  - q: "强退或卸载 Clash 后，明明软件已经关了，为什么 Safari 和 Chrome 彻底上不了网了？"
    a: "这是典型的系统代理残留。软件异常退出时没来得及把 macOS 网络设置里的代理开关复原，系统依然把流量发往 127.0.0.1:7897。打开「系统设置 → 网络 → 当前 Wi-Fi → 详细信息 → 代理」，把 HTTP、HTTPS、SOCKS 代理全部关掉保存即可，也可以在终端执行 networksetup 命令一键清理。"
  - q: "开了 Clash 之后，连星巴克、酒店或高铁 Wi-Fi 时死活弹不出登录认证页怎么办？"
    a: "公共 Wi-Fi 的认证弹窗依赖对 captive.apple.com 等探针域名的明文劫持，开着 TUN 和 Fake-IP 时请求会被直接拦走。连接需要网页认证的公共热点时，先在菜单栏临时关掉 TUN 和系统代理，等浏览器弹出认证页输完验证码连上网，再把代理重新打开。"
  - q: "Safari 打开了 iCloud 专用代理（Private Relay），会和 Clash 冲突吗？"
    a: "会冲突。iCloud 专用代理会把 Safari 的流量强行塞进苹果的双跳中继服务器，轻则导致 Clash 规则分流失效、国内网站变慢，重则直接网页白屏或反复提示“专用代理不可用”。使用 Clash 时建议前往「系统设置 → Apple ID → iCloud → 专用代理」将其关闭。"
  - q: "在 macOS 上用 Clash Verge Rev、FlClash 和付费的 Stash，该怎么选？"
    a: "绝大多数用户直接选免费的 Clash Verge Rev，Tauri 架构内存占用低、覆写功能强、社区维护最活跃；如果你同时用 Android 手机和 Windows 电脑，希望界面统一且支持 WebDAV 同步，选 FlClash；如果你是重度苹果生态玩家、极度在意 MacBook 续航与原生 Swift 菜单栏质感，且愿意付费并配合 iOS 版 iCloud 同步，选 Stash。"
sources:
  - name: "Clash Verge Rev GitHub Releases"
    url: "https://github.com/clash-verge-rev/clash-verge-rev/releases"
  - name: "FlClash GitHub Releases"
    url: "https://github.com/chen08209/FlClash/releases"
  - name: "Mihomo 官方配置文档"
    url: "https://wiki.metacubex.one/"
  - name: "Apple 官方支持：安全地在 Mac 上打开 App"
    url: "https://support.apple.com/zh-cn/102445"
---

刚从 Windows 换到 MacBook 的朋友，十个里有八个在折腾代理软件的第一天就会被 macOS 教做人。

你以为 Mac 装软件就是双击 `.dmg`、把图标往 `Applications` 里一拖就完事了？结果刚点开 Clash，系统直接甩你一脸“**Clash Verge 已损坏，无法打开，你应该将它移到废纸篓**”。好不容易查资料用终端解了封印、导完订阅，Safari 和 Chrome 能刷油管了，切回终端准备 `brew install` 装个工具或者 `git clone` 个仓库，进度条直接卡死在 0%。再一咬牙听网上的去开了 TUN 模式，终端是通了，结果手机往电脑隔空投送（AirDrop）一张照片死活搜不到设备，家里的群晖 NAS 后台也进不去了；更离谱的是，晚上合盖睡觉，第二天掀开 MacBook，Wi-Fi 满格但全网断流……

别慌，这些坑我从当年那台发热能煎蛋的 Intel 蝴蝶键盘 MacBook Pro，一路换到现在的 Apple Silicon M 系列 Mac，全都结结实实踩过一遍。macOS 底层是类 Unix 系统，权限边界、Gatekeeper 隔离机制、网络堆栈和苹果自家全家桶的局域网发现协议，跟 Windows 完全是两套逻辑。

这篇教程不搞那种东拼西凑的“三步速成”，咱们从**选客户端、认芯片架构、破 Gatekeeper 拦截、日常菜单栏调教、TUN 与 AirDrop/NAS 共存覆写、Mac 开发者终端与工具链代理，到休眠断网/代理残留急救**，把 macOS 上用 Clash 的里里外外一次性讲透。不管你手里是刚拆封的 M4 Mac mini，还是还在服役的老款 Intel MacBook Pro，照着做一遍基本都能一步到位。

---

## 一、先别急着下载：macOS 端四大主流 Clash 客户端真实对比

动手之前先泼一盆冷水：**如果你在网上搜到的教程还在教你下载 ClashX、ClashX Pro 或者 Clash for Windows（macOS 版），直接关掉那个网页。**

这几个老牌客户端早在 2023 年底就陆续归档停更了。它们内置的老版 Clash 内核已经不支持现在机场普遍在推的 Hysteria2、VLESS Reality、TUIC 等新协议，订阅导进去轻则一堆节点不显示，重则直接报解析错误。

现在 macOS 上真正活跃维护、底层跑着现代 **Mihomo（原 Clash.Meta）** 内核的主流客户端，基本就下面这四位。我自己在主力机上都长期挂过，直接说真实体感，不吹不黑：

### 1. Clash Verge Rev（绝大多数 Mac 用户的默认首选）

如果你不想花时间纠结，直接装 **Clash Verge Rev** 就对了。

它用 Tauri + Rust 写的壳子，前端直接调用 macOS 自带的 WebKit 渲染，不像 Electron 软件那样动不动把整个 Chromium 塞进内存。日常你把主窗口关掉、只留顶部菜单栏图标常驻，后台占用也就几十到一百多 MB，M 系列 Mac 上几乎感觉不到它的存在，对风扇和续航都很友好。

我最喜欢它的三个点：
- **覆写（Merge / Script）太顺手了**：不管是给 TUN 放行局域网，还是给 Cursor、Claude 单独写几条分流规则，右键全局扩展配置改几行 YAML 就搞定，机场订阅更新也不会把你的自定义规则冲掉。
- **终端代理一键复制**：设置里点一下就能复制带当前端口的 `export` 命令，临时救急不用自己背端口号。
- **中文界面和社区维护最稳**：遇到 macOS 大版本更新（比如升级到 macOS Sequoia）出了权限兼容问题，GitHub Issues 里通常一两天就会有修复版出来。

小槽点也有：大版本跨度升级时，偶尔会遇到旧的 Service Mode（服务模式）守护进程和新款不兼容，卸载服务重装一下就能好，不算大毛病。想看详细特性和版本动态可以直接翻站内的 [Clash Verge Rev 客户端详情](/clients/clash-verge-rev/)。

### 2. FlClash（多平台统一党的省心之选）

[FlClash](/clients/flclash/) 是基于 Flutter + Mihomo 开发的，最大的卖点是**一套界面通吃 Android、Windows、macOS 和 Linux**。

如果你手机是安卓、公司发的是 Windows 笔记本、家里主力是 Mac，不想在三台设备上记三套完全不同的按钮位置，FlClash 用起来会很舒服，而且它原生带 WebDAV 配置同步，改完配置几台设备能跟着走。

但在 macOS 上的真实短板我也得直说：Flutter 的界面风格偏 Material Design，放在 macOS 桌面上总有股“安卓平板搬上电脑”的违和感；菜单栏快捷切换节点的顺手程度、以及高级脚本覆写的自由度，目前还是比 Clash Verge Rev 略逊一筹。

### 3. Clash Party（原 Mihomo Party，可视化调教友好）

Clash Party（早期叫 Mihomo Party）走的是“把复杂功能做进漂亮界面里”的路线。比如你想改 DNS 设置、调 Fake-IP 过滤列表、切覆写模板，在 Verge Rev 里可能得手敲几行 YAML，在 Clash Party 里很多选项直接给你做成了图形化开关，对怕看代码的新手非常友好。

缺点同样很直白：它是 **Electron** 架构。如果你用的是 16GB/24GB 以上内存的 MacBook Pro，其实无所谓；但如果你是 8GB 内存的入门款 MacBook Air，平时开着十几个 Chrome 标签页再加微信、飞书，把 Clash Party 的主窗口一直挂着会明显感觉内存吃紧，日常记得关掉主窗口只留后台图标。

### 4. Stash for macOS（重度苹果生态的付费真原生方案）

前面三个都是开源免费的，**Stash** 是付费闭源软件（具体授权价格以 Mac App Store 或官网实际页面为准，这里不瞎编数字）。

为什么还有不少老 Mac 玩家愿意掏钱买 Stash？核心就两个字：**原生**。它是用 Swift 原生开发的，界面、动画、菜单栏交互跟 macOS 融为一体；更关键的是它走的是苹果官方的 **Network Extension（网络扩展）** 框架接管流量，不需要像开源客户端那样去装 root 权限的 LaunchDaemon 守护进程。

带来最直观的好处有两个：一是**功耗控制极佳**，合盖休眠和唤醒的稳定性比普通 TUN 稳一截，几乎不拖累 MacBook 续航；二是对 AirDrop、随航、通用控制这类苹果全家桶特性的兼容性天然好得多，而且支持跟 iPhone/iPad 上的 Stash 通过 iCloud 同步配置。如果你预算充足、懒得折腾 YAML 覆写，又同时在用 iOS 版 Stash，它确实省心。

| 客户端名称 | 底层架构 / 内核 | 后台内存与续航体感 | 菜单栏与系统融合度 | 费用与开源 | 最适合谁 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Clash Verge Rev** | Tauri (Rust) / Mihomo | 轻快省电，待机占用低 | 优秀，快捷切节点/模式顺手 | 免费开源 (GPL-3.0) | **90% 的 Mac 新手与主力开发者** |
| **FlClash** | Flutter / Mihomo | 较轻，表现均衡 | 一般，偏跨平台风格 | 免费开源 (GPL-3.0) | Android + Windows + Mac 多端同步用户 |
| **Clash Party** | Electron / Mihomo | 主窗口开启时偏吃内存 | 良好，图形化配置丰富 | 免费开源 | 怕写 YAML、喜欢可视化调 DNS 的新手 |
| **Stash (macOS)** | 原生 Swift / 类 Clash | 极省电，休眠唤醒最稳 | 极佳，原生果味 + iCloud | 付费闭源 | 预算充足、看重续航与苹果全家桶联动 |

下面全篇我会以装机量最大、免费且可控性最高的 **Clash Verge Rev** 为主线演示，涉及底层网络、YAML 覆写和终端代理的部分，在 FlClash 和 Clash Party 上逻辑完全相通。

---

## 二、认准芯片架构：别在 M 系列 Mac 上错装 Intel 包

打开 Clash Verge Rev 的 GitHub Releases 页面，你会看到 Assets 列表里密密麻麻躺着十几个文件，千万别闭着眼睛随便点一个 `.dmg` 就下。

### 第一步：确认你的 Mac 是 Apple Silicon 还是 Intel

最简单的方法：点屏幕左上角的 **苹果图标（） → 关于本机**。
- 如果看到「芯片：Apple M1 / M2 / M3 / M4（含 Pro / Max / Ultra）」，你就是 **Apple Silicon（ARM64 架构）**。
- 如果看到「处理器：Intel Core i5 / i7 / i9」，你就是 **Intel（x86_64 架构）**。

嫌点鼠标麻烦的，打开终端（Terminal）直接敲一行：

```bash
uname -m
```

终端返回 `arm64` 就是 M 系列芯片，返回 `x86_64` 就是 Intel 芯片。

### 第二步：对号入座下载安装包

在 GitHub Releases 列表里找以 `.dmg` 结尾的文件：
- **Apple Silicon（M1 / M2 / M3 / M4）**：下载文件名包含 **`aarch64.dmg`**（部分软件叫 `arm64.dmg`）的安装包，例如 `Clash.Verge_x.x.x_aarch64.dmg`。
- **Intel Mac**：下载文件名包含 **`x64.dmg`**（或 `x86_64.dmg`）的安装包，例如 `Clash.Verge_x.x.x_x64.dmg`。

> **踩坑提醒**：千万别觉得“M 芯片有 Rosetta 2 转译，下错 `x64.dmg` 凑合也能用”。我帮好几个朋友排过障，M2 MacBook Air 误装了 x64 版本后，不仅风扇/发热量比原生版明显偏高，最要命的是后面安装 TUN 模式的后台服务时，守护进程和主程序架构打架，直接报权限异常。下错了就删干净重下，别凑合。

### 第三步：正确安装 DMG（别直接在镜像里运行！）

双击下好的 `.dmg` 文件，桌面会弹出一个安装窗口，左边是 `Clash Verge.app` 图标，右边是 `Applications`（应用程序）文件夹的快捷方式。

1. **按住左键把 `Clash Verge.app` 拖进右边的 `Applications` 文件夹里**，等复制进度条走完。
2. 切回访达（Finder），在左侧边栏的「位置」里找到刚刚挂载的 Clash Verge 虚拟磁盘，点旁边的小三角 **推出（Eject）**。
3. 从启动台（Launchpad）或者 `应用程序` 文件夹里打开它。

**为什么要强调这一步？** 很多刚用 Mac 的新手，双击 `.dmg` 后直接就双击窗口里的应用图标开始用了，根本没拖进 `Applications`。`.dmg` 挂载出来是个**只读虚拟磁盘**，你在里面直接运行软件，不仅每次重启电脑后软件就“消失”了，后面开自启、装 TUN 服务模式全都会因为路径只读而失败。

顺带提一嘴，如果你平时习惯用 Homebrew 管理全部 Mac 软件，也可以在终端里用 Cask 装：

```bash
brew install --cask clash-verge-rev
```

不过社区 Cask 配方偶尔会比 GitHub 官方 Releases 晚一两天同步，而且如果你还没翻出去，`brew` 直接拉 GitHub 上的二进制包大概率会卡死。所以**首次装机还是浏览器直接下 `.dmg` 最稳**。

---

## 三、彻底搞懂 macOS Gatekeeper：治好「已损坏」与「无法验证开发者」

把 Clash Verge 拖进 `应用程序` 后，高潮来了——你兴冲冲地双击图标，macOS 大概率会给你弹下面两种弹窗之一：

- 弹窗 A：**“无法打开 Clash Verge，因为 Apple 无法检查其是否包含恶意软件。”**（或“无法验证开发者”）
- 弹窗 B：**“Clash Verge 已损坏，无法打开。你应该将它移到废纸篓。”**

看到弹窗 B 别慌，更别听它的点“移到废纸篓”，也别傻乎乎地重新下载五遍。文件根本没坏。

### 背后的原理其实很简单

macOS 内置了一套叫 **Gatekeeper（看门人）** 的安全机制。只要你是通过浏览器（Safari、Chrome 等）或微信、Telegram 从互联网下载的文件，系统都会悄悄给它贴一张隐藏标签，学名叫**扩展属性 `com.apple.quarantine`（隔离属性）**。

当你首次双击带有这张标签的 App 时，Gatekeeper 会去查它的“身份证”：有没有付费注册的 Apple Developer ID 签名，有没有上传到苹果服务器做过 Notarization（公证）。

像 Clash Verge Rev、FlClash 这类开源免费项目，开发者都是用爱发电，不可能每年交苹果开发者年费再去走公证流程。所以 macOS 就会拦下来。尤其在 Apple Silicon 机型和较新的 macOS（Ventura / Sonoma / Sequoia）上，苹果对代码签名校验越来越严，一旦没过公证且带有隔离标签，系统干脆直接吓唬你“已损坏”。

### 方案一：终端一行命令撕掉隔离标签（最痛快，100% 管用）

按下 `Command + 空格` 呼出聚焦搜索（Spotlight），输入 `Terminal`（或中文“终端”）回车打开，把下面这行命令完整复制进去按回车：

```bash
sudo xattr -cr "/Applications/Clash Verge.app"
```

敲回车后，终端会提示你输入 `Password:`：
- **新手必看提示**：输入 Mac 开机密码时，终端屏幕上是**完全空白的，不会出现任何星号 `*` 或黑点**！别以为键盘失灵了，正常盲打完你的开机密码，直接按回车就行。
- 这行命令是什么意思？`xattr` 是操作文件扩展属性的命令，`-c` 代表 clear（清除全部扩展属性），`-r` 代表 recursive（递归处理 `.app` 应用程序包里的所有子目录和二进制文件）。说白了就是亲手把苹果贴上去的“网络下载待检疫”标签撕掉。

如果你想确认标签是不是真的清干净了，可以顺手敲一行检查一下：

```bash
xattr -l "/Applications/Clash Verge.app"
```

如果终端什么都没输出直接换行，说明隔离属性已经彻底清空。现在回到「应用程序」双击 Clash Verge，它就会丝滑打开了。

> **极少数兜底情况**：如果你用的是自己从源码编译的版本，或者某个魔改版清除 `xattr` 后依然提示签名错误，可以补执行一行本地自签名（Ad-hoc signing）：
> ```bash
> codesign --force --deep --sign - "/Applications/Clash Verge.app"
> ```
> 一般官方 GitHub Releases 的包只需要 `xattr -cr` 就足够了，不需要动 `codesign`。

### 方案二：图形界面在「隐私与安全性」里放行（不想敲命令选这个）

如果你实在不想碰黑色终端窗口，也可以纯靠点鼠标解决（适合弹窗提示“无法验证开发者”的情况；如果弹窗直接报“已损坏”，还是得老老实实用方案一的 `xattr -cr`）：

1. 先双击一次 `Clash Verge.app`，等它弹出拦截提示后，点「完成」或「取消」（**注意别手滑点成移到废纸篓**）。
2. 打开左上角苹果标 → **系统设置** → 左侧栏拉到下面点 **隐私与安全性**。
3. 右侧页面一直往下滑，找到 **安全性** 这一栏，你会看到一行小字：“已阻止使用 Clash Verge，因为来自身份不明的开发者。”
4. 点击旁边的 **仍要打开**，在弹出的验证窗口里输入开机密码或按一下 Touch ID 指纹。
5. 再点一次确认弹窗里的「仍要打开」，以后就再也不会拦你了。

顺便吐槽一下 **macOS 15 Sequoia** 的改动：以前老系统里，对着图标按住 `Control` 键右键点「打开」，就能直接在弹窗里多出一个“打开”按钮绕过 Gatekeeper。苹果在 macOS 15 里把这个快捷后门砍掉了，现在必须跑去系统设置的隐私与安全性里点，或者直接敲 `xattr -cr`。所以还是记牢那行终端命令最省事。

> **安全底线提醒**：执行 `xattr -cr` 相当于你拿管理员权限告诉系统“这软件我亲自担保”。所以**唯一前提是你确认安装包是从官方 GitHub Releases 下载的**。千万别在搜索引擎里随便找个野鸡下载站下什么“Mac 破解高速版 Clash”，然后闭着眼睛给它跑 `sudo xattr -cr`。

---

## 四、订阅导入、规则分流与 Mac 菜单栏顺手化调教

软件顺利打开后，第一件事是把界面语言切到中文（如果是英文，点左侧最下面的 `Settings` → `Verge Setting` → `Language` 选中文）。接下来把订阅接进去，顺便把几个影响日常幸福感的细节调好。

### 1. 导入订阅与“激活卡片”的经典新手坑

1. 打开你正在使用的机场后台，找到 **Clash 订阅链接**（通常叫“一键导入 Clash”或“复制 Clash 订阅地址”）。如果你还没搞清楚不同订阅格式的区别，可以先扫一眼 [Clash 订阅导入与更新完整教程](/subscription/import/)。
2. 在 Clash Verge Rev 左侧点击 **订阅（Profiles）**，把链接粘贴到顶部的输入框里，点击右侧的 **导入**。
3. **最容易漏掉的一步**：导入成功后下面会出现一张配置卡片，**一定要用鼠标单击选中这张卡片，直到卡片边框高亮变成激活状态！**

我见过太多次新手抱怨“订阅导进去了，代理也开了，怎么啥都打不开？”远程一看，他把订阅导进来了，但软件默认选中的还是上面那张空的 `Default` 配置，根本没切换到刚导入的订阅。

### 2. 顺手开启订阅自动更新

机场的节点 IP、端口或域名隔三岔五会维护更换。右键点击你刚导入的配置卡片 → **编辑信息（Edit Info）** → 找到 **更新间隔（Update Interval）**，填入 `1440`（单位是分钟，1440 就是每 24 小时自动拉一次最新节点列表）或者 `720`（每 12 小时）。这样平时完全不用手动点刷新。

### 3. 选对代理模式与节点

切到左侧的 **代理（Proxies）** 页面，顶部能看到三个模式：
- **规则（Rule）**：日常 99% 时间的唯一选择。国内网站和 App（微信、淘宝、B 站、网易云、公司内网）直接走本地宽带直连，海外网站才走代理节点。既不浪费你的机场流量，也不会拖慢国内网速。
- **全局（Global）**：所有流量不管国内外全塞进代理。只在你排查“是不是规则漏掉了某个冷门海外网站”时临时切一下。**特别提醒**：切到全局模式后，记得往下翻找到 `GLOBAL` 策略组手动选一个海外节点，很多订阅的 `GLOBAL` 默认指向 `DIRECT`（直连），切了全局等于白切。
- **直连（Direct）**：所有流量不走代理，相当于临时休眠。

测速选节点时，点击策略组右上角的闪电/测速图标。延迟数字（ms）只是做个初筛，排除掉 `Timeout`（超时）的节点后，挑延迟低、负载稳的香港、日本、新加坡或美国节点即可。如果你平时用 ChatGPT、Claude 或看 Netflix，注意不同策略组往往有单独的「AI 服务」或「流媒体」分组，把它们单独指到支持的地区节点（比如美国、日本、新加坡），日常刷网页的主分组则可以选延迟更低的香港或台湾节点。

### 4. 菜单栏体验调教（特别是刘海屏 MacBook Pro 用户）

在 Mac 上用 Clash，平时根本不需要把主窗口一直晾在桌面上，真正天天打交道的是屏幕右上角的**菜单栏图标**。

打开 Clash Verge Rev 的 **设置**：
- **系统代理**：日常浏览网页打开它就行。
- **开机自启 + 静默启动**：强烈建议同时打开。开启静默启动后，每次开机软件会悄悄缩在顶部菜单栏里干活，不会弹一个大窗口糊你脸上。
- **检查 macOS「登录项」权限**：如果你勾了开机自启，重启电脑后却发现没起来，去 **系统设置 → 通用 → 登录项与扩展**（老系统叫「登录项」），检查一下两处：
  1. 上面的「登录时打开」列表里有没有 `Clash Verge`；
  2. 下面的「允许在后台」开关里，`Clash Verge` 的开关必须是打开的。

**给刘海屏 MacBook Pro / Air 用户的额外忠告**：14 寸和 16 寸带刘海的 MacBook，菜单栏右侧空间本来就紧张。如果你在设置里打开了“菜单栏显示实时网速”，再装上输入法、蓝牙、电量、微信、Raycast、CleanShot 一堆图标，很容易直接被中间那块黑刘海给顶到看不见！建议关掉菜单栏实时网速文字，只保留一个清爽的小图标，或者配合开源免费的 **Ice**（或付费的 Bartender）折叠整理菜单栏图标。

日常切节点、切规则/全局模式、开关 TUN，直接点一下菜单栏图标在下拉菜单里就能完成，行云流水。

---

## 五、macOS TUN 模式深度实战：权限授权 + 彻底解决 AirDrop / NAS 失灵

用了一段时间系统代理后，你很快会发现它的天花板：浏览器刷网页好好的，可一旦打开终端敲 `brew`、`git`、`curl`，或者用 Cursor、Discord 语音、游戏客户端，它们压根不听系统代理的话，流量还是直连出国，要么慢成幻灯片，要么直接连不上。

这时候就该请出 **TUN 模式（虚拟网卡模式）** 了。想深挖两者底层差别的，可以顺手看站内的 [Clash TUN 模式与系统代理原理详解](/config/tun-mode/)。在 macOS 上开 TUN 不难，真正考验功力的是：**怎么在开了 TUN 之后，让苹果全家桶的隔空投送（AirDrop）、通用控制、随航，以及家里的 NAS 和局域网打印机全都不受影响。**

### 第一步：安装服务模式（Privileged Helper）并开启 TUN

macOS 出于安全考虑，普通用户权限的 App 是没资格创建虚拟网卡（`utun` 接口）并修改系统路由表的。所以必须先授权安装后台服务：

1. 打开 Clash Verge Rev → 左侧 **设置（Settings）**。
2. 找到 **服务模式（Service Mode）**，点击右侧的管理/盾牌图标，选择 **安装（Install）**。
3. 此时 macOS 会弹出系统级管理员授权框，输入你的开机密码（或按 Touch ID）授权。
4. 这一步背后是在 `/Library/LaunchDaemons/` 注册了一个高权限后台守护服务，并由系统接管。安装成功后，服务模式旁边会亮起绿色状态标识，软件可能会自动重载一次内核。
5. 回到设置页，把 **虚拟网卡模式（TUN Mode）** 开关拨亮。

验证 TUN 是否真的接管成功？打开终端输入：

```bash
ifconfig | grep -A 3 utun
```

如果在输出里看到一个带有 `198.18.0.1`（Mihomo 默认 TUN 网关地址）的 `utun` 网卡，说明虚拟网卡已经稳稳跑起来了。

> **小问题：开了 TUN 后，系统代理还要同时开着吗？**
> 原则上开了 TUN 就已经接管了绝大部分系统流量，把系统代理关掉完全可以正常工作，而且在做本地抓包（Charles / Proxyman）或运行某些老旧 Java 工具时，只开 TUN 反而更干净、少冲突。当然，如果你发现个别软件（极少数只认 HTTP 代理设置的奇葩客户端）在纯 TUN 下行为怪异，两个同时开着也没问题，日常优先推荐“只开 TUN”。

### 第二步：核心避坑——为什么一开 TUN，AirDrop 和 NAS 就废了？

这是 macOS 玩家吐槽最多的问题：TUN 一开，iPhone 给 Mac 隔空投送死活搜不到设备；iPad 随航连不上；浏览器访问公司内网 `192.168.1.100` 或者家里的群晖 `nas.local:5000` 直接转圈超时。

原因就两个：
1. **Fake-IP 劫持了局域网域名**：TUN 模式默认配合 `fake-ip` DNS 模式运行。苹果的 AirDrop、接力、随航、HomeKit 以及局域网打印机/NAS 发现，全靠 **mDNS（`.local` 域名和 `224.0.0.251` 组播）** 以及苹果的 AWDL 无线直连通道。如果 Mihomo 把 `.local` 也给解析成了一个 `198.18.x.x` 的假 IP，设备之间瞬间就“失明”了。
2. **`strict-route` 太霸道**：部分机场自带的模板或默认配置里把 `tun.strict-route` 设成了 `true`。这个参数在 macOS 上非常激进，它会把大量局域网私有段、链路本地地址（`169.254.0.0/16`）甚至组播流量强行拉进 TUN 隧道，直接把苹果的内网通信掐断。

### 第三步：直接抄作业——macOS 专用全局覆写配置（Merge YAML）

别去手动改机场订阅文件，因为订阅一更新你的修改就会被覆盖。正确做法是利用 Clash Verge Rev 的 **全局扩展覆写配置**，一劳永逸：

1. 点击左侧 **订阅（Profiles）**。
2. 在页面上方（或底部，视版本而定）找到 **全局扩展配置（Global Extend Config）**，右键点 **编辑文件**。
3. 把下面这份经过我长期在 macOS 上实测的 YAML 覆写片段粘贴进去并保存：

```yaml
# macOS 专用 TUN + 局域网 / AirDrop / NAS 友好覆写配置
tun:
  enable: true
  stack: system # macOS 上 system 栈稳定且省电，若遇特定内核版本异常可改 mixed
  dns-hijack:
    - any:53
    - tcp://any:53
  auto-route: true
  auto-detect-interface: true
  # 关键！macOS 务必设为 false，避免干扰 AirDrop、随航与多播发现
  strict-route: false
  # 彻底从 TUN 路由表中排除局域网、链路本地与组播地址段
  route-exclude-address:
    - 192.168.0.0/16
    - 10.0.0.0/8
    - 172.16.0.0/12
    - 169.254.0.0/16
    - 224.0.0.0/4
    - 255.255.255.255/32
    - fe80::/10
    - fc00::/7
    - ff00::/8

dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  # 放行苹果局域网、mDNS、公共 Wi-Fi 认证页与时间同步域名，不返回假 IP
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "+.lan"
    - "+.local"
    - "captive.apple.com"
    - "connectivitycheck.gstatic.com"
    - "msftconnecttest.com"
    - "msftncsi.com"
    - "time.*.com"
    - "time.*.apple.com"
    - "time.asia.apple.com"
    - "ntp.*.com"
    - "localhost.ptlogin2.qq.com"
    - "localhost.sec.qq.com"
    - "+.home.arpa"

# 通过 prepend-rules 在机场原有规则的最顶部插入局域网直连规则
prepend-rules:
  - DOMAIN-SUFFIX,local,DIRECT
  - DOMAIN-SUFFIX,lan,DIRECT
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,172.16.0.0/12,DIRECT,no-resolve
  - IP-CIDR,169.254.0.0/16,DIRECT,no-resolve
  - IP-CIDR,127.0.0.0/8,DIRECT,no-resolve
```

写完点保存，切回「订阅」重新点击一下你正在用的配置卡片让覆写生效（如果 TUN 已经开着，顺手把 TUN 开关关掉再打开一次，强制重建路由表）。

这份配置生效后，你可以立刻做三个测试：
1. 拿 iPhone 往 Mac 隔空投送一张照片——秒搜到、秒传完；
2. 浏览器打开家里路由器或 NAS 的内网 IP（如 `http://192.168.x.x`）——直连秒开；
3. 终端里 `ping` 一下局域网里的另一台设备——延迟回到正常的 `< 2ms`。

如果你想进一步精细化配置防 DNS 泄漏或自定义分流规则，可以继续翻看站内的 [Clash DNS 配置与防泄漏指南](/config/dns/) 和 [Clash YAML 配置文件写法教程](/config/yaml/)。

---

## 六、Mac 开发者实战全家桶：终端、Homebrew、Git、Xcode、OrbStack 与 AI CLI

很多 Mac 用户买 Mac 就是为了写代码。但 macOS 的开发环境里，各种工具对代理的“脾气”截然不同。下面把我平时开发主力机上最常用的六个场景挨个拆解清楚，照着配完基本告别 `Connection reset by peer` 和 `ETIMEDOUT`。

### 1. Zsh 终端快捷代理函数（不开 TUN 也能秒切）

有时候你就是不想开 TUN（比如正在连公司复杂的内网 VPN，怕双虚拟网卡路由打架），只想在终端临时拉个包。每次去 Clash 里点“复制环境变量”再粘贴太啰嗦了，直接在 Zsh 里写三个快捷函数，一劳永逸。

现代 macOS 默认终端都是 `zsh`，用编辑器打开配置文件：

```bash
nano ~/.zshrc
```

拉到文件最末尾，把下面这段代码贴进去（**注意把 `7897` 改成你 Clash 设置里实际显示的 Mixed Port 混合端口号**，Clash Verge Rev 默认是 `7897`，老习惯改过 `7890` 的记得对应替换）：

```bash
# ===== Clash 终端代理快捷开关 =====
export CLASH_PROXY_PORT=7897

proxy_on() {
  export http_proxy="http://127.0.0.1:${CLASH_PROXY_PORT}"
  export https_proxy="http://127.0.0.1:${CLASH_PROXY_PORT}"
  export all_proxy="socks5://127.0.0.1:${CLASH_PROXY_PORT}"
  export HTTP_PROXY="$http_proxy"
  export HTTPS_PROXY="$https_proxy"
  export ALL_PROXY="$all_proxy"
  # 极其重要！防止本地开发服务 localhost:3000 或公司内网接口被拐进代理
  export no_proxy="localhost,127.0.0.1,::1,192.168.0.0/16,10.0.0.0/8,172.16.0.0/12,.local"
  export NO_PROXY="$no_proxy"
  echo "✅ 终端代理已开启 (127.0.0.1:${CLASH_PROXY_PORT})"
}

proxy_off() {
  unset http_proxy https_proxy all_proxy HTTP_PROXY HTTPS_PROXY ALL_PROXY no_proxy NO_PROXY
  echo "⛔ 终端代理已关闭"
}

proxy_status() {
  if [ -n "$https_proxy" ]; then
    echo "当前终端代理已开启: $https_proxy"
  else
    echo "当前终端代理未开启（直连或依赖 TUN 模式）"
  fi
}
```

按 `Control + O` 回车保存，`Control + X` 退出，然后执行一次重载让配置生效：

```bash
source ~/.zshrc
```

以后需要终端走代理，敲一声 `proxy_on`；用完敲一声 `proxy_off`。顺便教你怎么一眼验真假——**千万别用 `ping google.com` 来测试 HTTP/SOCKS 代理！** 因为 `ping` 走的是 ICMP 协议，根本不走 `http_proxy` 环境变量，哪怕你代理配对了，直连 `ping` 依然超时。正确的测试命令是：

```bash
curl -I https://www.google.com
```

只要返回 `HTTP/2 200`，就说明终端代理稳稳打通了。

*(小提示：注意上面同时导出了小写 `https_proxy` 和大写 `HTTPS_PROXY`，这是因为不同语言的工具链脾气不一样——`curl` 和 `git` 认小写，部分 Python 和 Go 工具只认大写，大小写全写上最省心。)*

### 2. Homebrew 加速与“镜像源冲突”暗坑

开着 TUN 或者在终端执行完 `proxy_on` 之后，`brew update` 和 `brew install` 就能直接高速拉取官方源了。

这里有个特别容易踩的坑：**如果你之前没用代理时，在网上抄过国内高校镜像源配置**（比如在 `~/.zshrc` 里写过 `HOMEBREW_API_DOMAIN`、`HOMEBREW_BOTTLE_DOMAIN` 指向中科大或清华源），开着代理拉包时记得把那几行注释掉。不然你的请求绕了一大圈海外节点，又回国内去拉镜像站，不仅速度奇慢，还经常触发镜像站对海外 IP 的限流或 403。

### 3. Git 克隆与 SSH over HTTPS 443（专治 GitHub 22 端口超时）

开发者在 Mac 上拉代码分两种方式：

**方式 A：HTTPS 协议（`https://github.com/...`）**
如果你开了 TUN 或 `proxy_on`，直接就通。如果你想**只让 GitHub 走代理，拉公司内网 GitLab 保持直连**，可以给 Git 单独配一条精准规则：

```bash
git config --global http.https://github.com.proxy http://127.0.0.1:7897
```

以后不想用了，取消也很简单：

```bash
git config --global --unset http.https://github.com.proxy
```

**方式 B：SSH 协议（`git@github.com:...`）**
这是最容易让人抓狂的场景：明明浏览器打开 GitHub 飞快，结果终端里 `git pull` 直接报：

```text
ssh: connect to host github.com port 22: Operation timed out
```

原因在于 22 端口是 SSH 默认端口，很多公司防火墙、校园网甚至不少机场的节点都会把 22 端口直接封掉，防止有人拿节点去扫服务器爆破。

终极解法是利用 GitHub 官方提供的 **443 端口 SSH 入口（`ssh.github.com`）**，再配合 macOS 自带的 `nc`（netcat）工具让 SSH 流量乖乖走本地 SOCKS5 代理。编辑 `~/.ssh/config`（没有就新建一个）：

```ssh-config
Host github.com
  HostName ssh.github.com
  User git
  Port 443
  ProxyCommand nc -X 5 -x 127.0.0.1:7897 %h %p
```

保存后在终端敲一行测试：

```bash
ssh -T git@github.com
```

看到 `Hi 你的用户名! You've successfully authenticated...` 出现的那一刻，你会觉得整个世界都清净了。443 端口和普通 HTTPS 流量混在一起，几乎不会被任何防火墙或机场拦截。

### 4. Xcode 与 Swift Package Manager（SPM）

写 iOS / macOS 原生应用的朋友都知道，Xcode 下载模拟器运行环境（iOS Simulator Runtime）或者拉取 Swift Package 依赖时，经常卡在 `Fetching...` 一动不动。

Xcode 里的底层下载任务对 Shell 里的 `export` 环境变量基本无感。最稳妥的姿势只有两个：
- **首选**：直接开启 Clash 的 **TUN 模式**，Xcode 和 `xcodebuild` 的所有流量都会自动被虚拟网卡接管分流。
- **备选**：如果只开了系统代理没开 TUN，务必在打开系统代理之后**彻底退出（`Cmd + Q`）再重新启动 Xcode**，否则 Xcode 启动时缓存的旧网络会话不会自动切换。

### 5. OrbStack 与 Docker Desktop 拉取镜像

在 Mac 上跑容器，以前大家用 Docker Desktop，现在越来越多老司机换成了轻量省电的 **OrbStack**。

- **OrbStack**：它原生支持自动继承 macOS 的系统代理！但有个经典小坑：如果你先启动了 OrbStack，后来才打开 Clash，或者中途改了 Clash 端口，OrbStack 里的 Linux 虚拟机有时不会立刻热更新代理配置。遇到 `docker pull` 卡住时，点一下顶部菜单栏 OrbStack 图标里的 **Restart**，或者干脆开启 TUN 模式，立刻满速拉镜像。
- **Docker Desktop**：打开主界面 → 右上角齿轮 **Settings → Resources → Proxies**，打开「Manual proxy configuration」，在 HTTP 和 HTTPS Proxy 里都填上 `http://127.0.0.1:7897`（或勾选使用系统代理），点击 **Apply & restart** 即可。

### 6. Cursor、Claude Code、Codex CLI 等 AI 编程工具

现在几乎人手一套 AI 编程工具，这类工具在 Mac 上踩坑率最高，问题通常集中在两个地方：

1. **节点地区不对直接拒服**：Anthropic（Claude）、OpenAI、Cursor 对 IP 地区查得非常严，**香港节点基本全军覆没**，部分风控严的廉价机房节点也会直接弹窗提示地区不支持或账号异常。打开 Clash 的「代理」页面，看看你订阅里有没有单独的 `AI` / `OpenAI` / `ChatGPT` 策略组，把它切到**美国、日本、新加坡或台湾**的干净节点。
2. **编辑器能聊，终端 CLI 连不上**：像 Claude Code、Gemini CLI、Codex CLI 这类跑在终端里的 Node.js / Go 工具，默认不看 macOS 图形界面的系统代理。经常出现浏览器登录官网丝滑无比，一回到终端敲命令就报 `fetch failed` 或 `Connection error`。
   - **最佳实践**：写代码时直接开着 **TUN 模式**（配合前面第五节的局域网放行覆写，完全不影响 AirDrop 和本地调试），或者在启动 CLI 之前先在当前终端窗口里敲一句 `proxy_on`。

如果发现你的机场订阅里漏掉了某些新出的 AI 工具域名（比如 `cursor.com`、`anthropic.com`、`claude.ai`），可以在前面第五节的 `prepend-rules` 里顺手补几行，把它们强制指到你的美国/日本代理分组（把下面的 `AI节点组` 替换成你订阅里真实的策略组名字）：

```yaml
prepend-rules:
  - DOMAIN-SUFFIX,anthropic.com,AI节点组
  - DOMAIN-SUFFIX,claude.ai,AI节点组
  - DOMAIN-SUFFIX,cursor.sh,AI节点组
  - DOMAIN-SUFFIX,cursor.com,AI节点组
```

---

## 七、macOS 高频踩坑急救箱（断网时直接按症状对号入座）

平时用得好好的，突然哪天出幺蛾子了，别急着删软件重装，90% 都是下面这六个 macOS 经典毛病。照着症状直接抄药方就行。

### 症状 1：合盖休眠一觉醒来，Wi-Fi 满格但全网断流

**原因**：macOS 的电源管理在合盖休眠（尤其是开启了电能小憩 Power Nap 或深度睡眠）时，会挂起物理网卡；掀盖唤醒瞬间，底层网络接口重建，但 Clash 的 TUN 虚拟网卡路由表或旧的 TCP 连接池还停留在睡前状态，导致所有流量掉进黑洞。

**急救办法**：
- 点顶部菜单栏的 Clash 图标，把 **TUN 模式** 关掉，等 2 秒钟再重新打开（如果不嫌麻烦，点一下「重启内核」更彻底）。
- 平时顺手保持 Clash Verge Rev 和内置 Mihomo 内核为较新版本，近期的版本对 macOS 休眠唤醒事件的重连机制已经修补得比早期稳很多。

### 症状 2：关掉或卸载 Clash 后，Safari 和 Chrome 彻底上不了网

**原因**：经典的**系统代理残留**。比如 Mac 突然没电关机、软件闪退、或者你直接强制退出了 Clash，它没来得及把 macOS 系统网络里的代理开关复位。结果浏览器还在傻傻地把所有网页请求发往 `127.0.0.1:7897`，而 7897 端口早就关门大吉了。

**图形界面清理**：
打开 **系统设置 → 网络 → 点你正在连的 Wi-Fi（或以太网） → 详细信息 → 左侧点「代理」**，把里面的「网页代理（HTTP）」「安全网页代理（HTTPS）」「SOCKS 代理」开关全部关掉，点右下角「好」。

**终端一键急救（老司机推荐收藏）**：
如果你连的是 Wi-Fi，直接打开终端粘贴三行回车，一秒恢复：

```bash
networksetup -setwebproxystate "Wi-Fi" off
networksetup -setsecurewebproxystate "Wi-Fi" off
networksetup -setsocksfirewallproxystate "Wi-Fi" off
```

*(如果你是用网线接扩展坞，先敲 `networksetup -listallnetworkservices` 查一下你的有线网卡叫什么名字，把上面命令里的 `"Wi-Fi"` 替换掉就行。)*

### 症状 3：连星巴克、酒店、高铁 Wi-Fi 时，登录认证页死活弹不出来

**原因**：公共 Wi-Fi 的网页认证（Captive Portal）靠拦截 macOS 发出的探针请求（比如 `captive.apple.com`）来把你重定向到输手机号验证码的页面。开着 TUN + Fake-IP 时，这个探针请求直接被 Clash 拦下来了，认证页永远弹不出来。

**急救办法**：
1. 连公共热点之前，先把菜单栏里的 TUN 和系统代理临时关掉；
2. 等 macOS 自动弹出认证窗口（或者在浏览器随便访问一个非 HTTPS 的测试页）完成登录认证；
3. 确认能正常刷网页后，再把 Clash 重新打开。
4. 同时确保前面第五节的 `fake-ip-filter` 里已经加上了 `captive.apple.com`。

### 症状 4：换了节点或改了规则，某个网站依然打不开或解析到旧 IP

**原因**：macOS 系统级 DNS 缓存（`mDNSResponder`）以及浏览器自带的 DNS 缓存还没过期，依然记着之前的错误解析结果（甚至是之前留下的 Fake-IP）。

**急救办法**：
在终端执行 macOS 通杀的 DNS 缓存刷新命令：

```bash
sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder
```

如果用的是 Chrome 或 Edge，顺手在浏览器地址栏输入 `chrome://net-internals/#dns`，点一下 **Clear host cache** 按钮，再刷新网页。更多 DNS 排障思路可以看 [Clash DNS 异常排查指南](/troubleshooting/dns-issues/)。

### 症状 5：Safari 网页打不开或提示“专用代理不可用”

**原因**：你订阅了 iCloud+，并且开启了苹果自带的 **iCloud 专用代理（Private Relay）**。这玩意本质上是苹果给 Safari 做的内置双跳代理，跟 Clash 叠加在一起会产生双重代理冲突，轻则规则分流失效、国内网站绕到海外慢如蜗牛，重则直接网页白屏。

**急救办法**：
打开 **系统设置 → 点击最顶部的 Apple ID → iCloud → 专用代理**，直接关掉。如果只针对当前 Wi-Fi 排查，也可以在「网络 → Wi-Fi → 详细信息」里把 **限制 IP 地址跟踪** 关掉。

### 症状 6：所有节点一测速全红 Timeout，换机场也一样

**原因**：先别急着骂机场跑路！先看一眼屏幕右上角的系统时间准不准。现在主流的代理协议（VMess、VLESS、Trojan 以及所有基于 TLS 握手的协议）对客户端时间误差要求极其严格，一般误差超过 **60 到 90 秒**，服务器就会直接拒绝握手，表现为全部节点超时。

**急救办法**：
打开 **系统设置 → 通用 → 日期与时间**，把 **自动设置日期与时间** 打开（如果本来就开着，关掉再重开一次强制同步网络时间）。如果时间没问题依然全红，可以对照 [Clash 节点全部超时排查手册](/troubleshooting/nodes-timeout/) 逐项排查本地防火墙和订阅有效性。

### 症状 7：公司办公 VPN（Cisco AnyConnect / WireGuard / Tailscale）与 Clash 冲突

很多在公司上班或者居家远程办公的 Mac 用户，电脑上同时装了企业 VPN 和 Clash。两款软件同时抢夺系统路由表，最常见的结果就是：**连上公司 VPN 后海外网站打不开了，或者开了 Clash TUN 后公司内网 OA、Jira、代码库全进不去了。**

最稳的共存姿势就两条：
1. **办公连公司 VPN 时关掉 TUN，只留系统代理**：大部分企业 VPN（尤其是 Cisco AnyConnect、GlobalProtect）也会创建自己的 `utun` 网卡并下发高优先级路由，跟 Clash 的 TUN 同时开十有八九会互相覆盖路由表。上班连公司 VPN 时，把 Clash 切回轻量「系统代理」，浏览器照样分流，公司内网走 VPN，互不打架。
2. **在覆写里把公司内网域名和网段钉死为 `DIRECT`**：如果你连的是 Tailscale 或公司 WireGuard（分配了类似 `100.64.0.0/10` 的 CGNAT 内网段），记得把 `100.64.0.0/10` 加进第五节的 `route-exclude-address` 和 `prepend-rules` 里，并把公司内部后缀（例如 `DOMAIN-SUFFIX,corp.example.com,DIRECT`）放进直连规则顶部。

---

## 八、进阶玩法：把 Mac 变成局域网代理网关（顺手带飞 Switch / Apple TV / 手机）

如果你家里常年开着一台 Mac mini，或者平时用 MacBook 放在客厅桌子上，其实根本不需要专门买软路由，打开 Clash Verge Rev 的「允许局域网连接」就能让同一个 Wi-Fi 下的 Switch、PS5、Apple TV 或者没装代理软件的测试手机直接蹭 Mac 的分流网络。

具体操作三步搞定：
1. 在 Clash Verge Rev 的 **设置 → Clash 设置** 中，打开 **允许局域网连接（Allow LAN）**，记下当前的混合端口（默认 `7897`）。
2. 查看 Mac 的局域网 IP：按住键盘 `Option` 键点击顶部菜单栏的 Wi-Fi 图标，就能直接看到 `IP 地址`（例如 `192.168.31.88`），或者在终端敲 `ipconfig getifaddr en0` 获取。
3. 在手机、Switch 或 PS5 的当前 Wi-Fi 高级设置里，把代理改成 **手动（Manual）**，服务器填你 Mac 的局域网 IP（如 `192.168.31.88`），端口填 `7897` 保存即可。

**两个小提醒**：
- 如果你开启了 macOS 自带的防火墙（系统设置 → 网络 → 防火墙），记得在防火墙选项里把 `Clash Verge` 和内置内核设为「允许传入连接」，否则局域网其他设备的请求会被 Mac 防火墙直接挡在门外。
- 在咖啡馆、机场、酒店连公共 Wi-Fi 时，**务必随手把「允许局域网连接」关掉**，别让同一热点下的陌生人白嫖你的机场流量。

---

## 九、强迫症专属：如何把 Clash 从 Mac 上彻底卸载干净？

哪天你想换客户端，或者重装排错，**千万别直接把 `Clash Verge.app` 拖进废纸篓就完事**。如果你装过 TUN 服务模式或者开过系统代理，直接删 App 很容易留下系统代理残留和孤儿后台服务。

最干净的卸载顺序就四步：

1. **先关开关**：打开 Clash Verge Rev，把「TUN 模式」和「系统代理」全部关闭。
2. **卸载服务模式**：在「设置 → 服务模式」里点击管理图标，选择 **卸载（Uninstall）**，输密码移除 `/Library/LaunchDaemons/` 里的后台守护进程。
3. **删除本体**：彻底退出软件（菜单栏右键 → 退出，或 `Cmd + Q`），打开「应用程序」把 `Clash Verge.app` 移到废纸篓。
4. **按需清理配置残留**：如果你打算彻底清空重来（注意这会删掉你保存的订阅和覆写规则，重装前想保留配置的请跳过这步），在终端执行：

```bash
rm -rf "$HOME/Library/Application Support/io.github.clash-verge-rev.clash-verge-rev"
rm -rf "$HOME/Library/Caches/io.github.clash-verge-rev.clash-verge-rev"
```

这样删完，你的 macOS 干干净净，连一点日志和 plist 残留都不会留。

---

## 写在最后：一份给 Mac 用户的 10 秒速查清单

折腾完上面这一整套，以后你在 Mac 上用 Clash 基本就是“无感运行”的状态了。临走前把最核心的五条经验浓缩成速查表，哪天换新 MacBook 照着过一遍就行：

1. **下对包**：M1/M2/M3/M4 认准 `aarch64.dmg`，Intel 认准 `x64.dmg`，拖进「应用程序」再运行。
2. **破拦截**：遇到“已损坏”别慌，确认官方包后终端敲 `sudo xattr -cr "/Applications/Clash Verge.app"` 秒解。
3. **调顺手**：导入订阅后记得**单击卡片激活**，打开「规则模式 + 开机自启 + 静默启动」，刘海屏机器别在菜单栏开网速文字。
4. **玩转 TUN**：开发刚需直接装服务模式开 TUN，但一定要把第五节的 `strict-route: false` + 局域网放行 + `fake-ip-filter` 写进全局覆写，AirDrop 和 NAS 照样丝滑。
5. **留后路**：在 `~/.zshrc` 里备一套 `proxy_on / proxy_off`，再把清理系统代理残留和刷新 DNS 的两条终端命令存进备忘录，以后无论怎么折腾都不怕断网。
