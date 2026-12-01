---
title: "Clash DNS 异常排查：国内变慢、局域网打不开与 Fake-IP 冲突修复"
description: "彻底解决开启 Clash 后国内网站加载变慢、NAS/路由器后台/公司内网/AirDrop 打不开、浏览器安全 DNS 抢解析、ping 返回 198.18.x.x 误判及全平台 DNS 缓存刷新问题。"
category: "故障排查"
subcategory: "DNS 异常"
tags: ["DNS 异常", "Fake-IP", "局域网", "国内变慢", "DoH", "故障排查"]
pubDate: 2026-12-01
updatedDate: 2026-12-01
author: "Clash 教程网编辑部"
order: 4
schemaType: "HowTo"
keywords: ["Clash DNS 异常", "Clash 局域网打不开", "Clash 国内网站变慢", "fake-ip-filter 配置", "198.18.0.1"]
platforms: ["Windows", "macOS", "Linux", "Android", "OpenWrt"]
quickAnswer: "开启 Clash 后国内网站变慢，九成是因为海外 DNS 被写进了主 nameserver，导致国内网站被分配到海外 CDN 绕路；局域网 NAS、路由器、公司内网或 AirDrop 打不开，则是 Fake-IP 劫持了私有域名或规则未放行局域网网段。通过 Clash Verge Rev 全局覆写配置国内 DoH、补齐 fake-ip-filter 与 prepend-rules，关掉浏览器独立安全 DNS，再清一次 Clash 长连接与系统 DNS 缓存即可根治。"
relatedLinks:
  - title: "Clash DNS 配置原理深度解析"
    href: "/config/dns/"
  - title: "Clash TUN 模式与系统代理详解"
    href: "/config/tun-mode/"
  - title: "Windows 安装与使用 Clash 完整教程"
    href: "/guide/windows-guide/"
  - title: "macOS 安装与使用 Clash 完整教程"
    href: "/guide/macos-guide/"
  - title: "技术百科：DNS 是什么？"
    href: "/wiki/dns/"
faqs:
  - q: "浏览器开了「安全 DNS（DoH）」会影响 Clash 分流吗？"
    a: "影响非常大。Chrome、Edge、Firefox 自带的独立安全 DNS 会绕过系统 DNS 设置，直接通过 HTTPS 向外部服务器解析域名，导致 Clash 拿不到原始域名、只能看到一堆裸 IP，域名分流规则瞬间失效。使用 Clash 时强烈建议关闭浏览器独立 DoH，把 DNS 解析统一交给 Clash 接管。"
  - q: "为什么开了 TUN 模式后，ping google.com 返回的是 198.18.0.x 且延迟小于 1ms？"
    a: "这是 Clash Fake-IP 模式正常工作的标志，绝不是电脑中毒或被劫持。198.18.0.0/15 是国际保留测试网段，Clash 用它做本地占位映射来消除 DNS 延迟和污染。因为 ping 包在本机虚拟网卡就直接被 Clash 应答了，所以显示的 <1ms 只是本机回环延迟，不能代表真实节点速度。"
  - q: "开了 Clash 后油管 4K 秒开，但淘宝、B站、微信图片加载特别慢是怎么回事？"
    a: "典型国内 CDN 绕路现象。先确认客户端工作在 Rule（规则）模式而不是 Global（全局）模式；如果已经在 Rule 模式，检查配置里的 dns.nameserver 是不是塞进了 8.8.8.8 或 1.1.1.1 等海外 DNS。把国内低延迟 DoH（如阿里 dns.alidns.com 和腾讯 doh.pub）放回默认 nameserver 即可恢复满速。"
  - q: "家里群晖 NAS 和路由器后台（192.168.1.1）一开 TUN 就打不开怎么修？"
    a: "两步解决：第一，把 *.lan、*.local、router.asus.com 等局域网私有域名后缀加入 dns.fake-ip-filter；第二，在覆写配置的 prepend-rules 顶部放行 IP-CIDR,192.168.0.0/16,DIRECT、IP-CIDR,10.0.0.0/8,DIRECT 和 GEOIP,LAN,DIRECT，最后关闭 Clash 全部已有连接。"
  - q: "公司内网域名加了 fake-ip-filter 还是打不开，提示找不到服务器怎么办？"
    a: "只加 fake-ip-filter 只能阻止 Clash 发假 IP，但如果 Clash 拿着公司内网域名（比如 oa.corp.internal）去问阿里 DNS（223.5.5.5），公网 DNS 依然不认识你家公司内网。必须在 dns.nameserver-policy 里把公司内网后缀专门指回公司内网 DNS（如 system 或公司内网 DNS IP）。"
  - q: "明明已经把 DNS 和 fake-ip-filter 覆写改对了，为什么刷新网页还是没变化？"
    a: "因为旧缓存还在作祟。必须完整做完三步：在 Clash 的「连接」页面点「关闭全部」断开陈年长连接；在终端运行系统刷新 DNS 缓存命令（Windows 用 ipconfig /flushdns，macOS 用 dscacheutil 与 killall mDNSResponder）；最后清一下 Chrome/Edge 的 chrome://net-internals/#dns 和 Socket 池。"
  - q: "什么时候需要放弃 Fake-IP，切回 redir-host 模式？"
    a: "95% 的日常场景用 Fake-IP 体验更好、速度更快。只有当你运行极少数强校验真实公网 IP 的网游反作弊系统、部分老旧企业 VPN 客户端冲突、或者在软路由上做透明代理且某些物联网设备彻底不兼容 198.18.x.x 段时，才需要考虑切换回 redir-host。"
  - q: "macOS 开启 Clash TUN 后，AirDrop 传文件找不到人或一直卡在「等待中」怎么办？"
    a: "AirDrop 依赖局域网 mDNS（.local）和苹果私有发现协议。除了在 fake-ip-filter 中放行 +.local、+.apple.com 相关服务域名外，还要确保规则顶部放行了 fe80::/10（IPv6 链路本地地址）和 169.254.0.0/16，并在系统设置中确认没有开启 iCloud 专用代理干扰。"
sources:
  - name: "MetaCubeX / Mihomo DNS 配置参考"
    url: "https://wiki.metacubex.one/config/dns/"
  - name: "RFC 2544 保留地址段说明（198.18.0.0/15）"
    url: "https://datatracker.ietf.org/doc/html/rfc2544"
---

混代理圈子久了，老玩家们之间流传着一句大实话：**折腾 Clash，前期三成精力在挑机场和节点，后期七成精力全在跟 DNS 斗智斗勇。**

这话真不是夸张。你肯定遇到过下面这几种极其让人抓狂的灵异现场：

- 明明连着高速专线，油管 4K 拖动进度条都秒播，结果切回淘宝、B站、小红书或者微信传个图，圈圈转得比拨号上网还慢；
- 刚打开 TUN 模式想让终端和游戏走代理，一转身发现家里的群晖 NAS 连不上了、路由器后台 `192.168.1.1` 打不开了、公司内网 OA 系统全线失联，连用 Mac 给 iPhone 隔空投送（AirDrop）传张照片都死活搜不到设备；
- 随手打开终端敲了句 `ping google.com`，屏幕赫然蹦出一串 `198.18.0.15`，延迟还显示 `<1ms`，吓得以为电脑被木马劫持了；
- 好不容易照着网上教程改了一通配置，刷新网页一看，毛病居然纹丝不动，气得差点直接把软件卸载了。

别急着砸键盘，这些看似毫不相干的怪毛病，扒开底裤看几乎全是同一类问题——**DNS 解析分流错位、Fake-IP 虚拟映射冲突，以及陈年缓存没清干净**。今天我就把这几个最磨人的 DNS 坑挨个拆透，再给你几套能直接复制粘贴的现成配置和命令，一次修到位。

---

## 一、为什么开了 Clash 后，国内网站反而变慢？（CDN 绕路机制与根治）

先聊最让人困惑的一个现象：我明明开的是 `Rule`（规则模式），在 Clash 的「连接」日志里亲眼看到 `bilibili.com` 和 `taobao.com` 走的是 `DIRECT`（直连），凭什么一开 Clash，国内网站加载图片和视频就比关掉时慢一大截？

要搞明白这事，得先理解国内大厂的 **CDN 就近调度机制**。

淘宝、B站、抖音、腾讯视频、Steam 国区下载服务器，为了让你打开网页秒加载，在全国每个省市、电信联通移动三大运营商机房里都铺了成千上万台边缘缓存服务器（CDN）。这就好比你在杭州买快递，系统一看你的收货地址是杭州电信，立刻从杭州本地仓发货，半小时送到你家门口——延迟 10 毫秒，轻松跑满千兆宽带。

那你开启 Clash 之后，是谁把你的“收货地址”给填错了？**就是 DNS 服务器！**

CDN 判断你在哪儿，靠的不是你的真实身份证，而是**向它发起 DNS 查询的那台 DNS 服务器的归属地**（或 EDNS Client Subnet 信息）。很多机场下发的默认配置写得比较粗糙，或者有些朋友在网上抄了一套所谓的“绝对防 DNS 泄漏终极配置”，把 `8.8.8.8`（Google）、`1.1.1.1`（Cloudflare）这种纯海外 DNS 直接写进了 Clash 的主解析器 `dns.nameserver` 里。

灾难就这么发生了：

1. 你在杭州电信的家里打开 B 站视频，电脑把 `upos-sz-mirrorcos.bilivideo.com` 交给 Clash 解析；
2. Clash 拿着这个国内域名，一头扎进海外的 `8.8.8.8` 去问 IP；
3. 美国或香港机房里的 `8.8.8.8` 压根不知道你在杭州电信，它以为请求是从海外发出来的，于是大手一挥，给你返回了一个**香港、新加坡甚至美国西海岸的 B 站海外 CDN 节点 IP**；
4. 接着 Clash 的分流规则生效了，一看“哦，`bilivideo.com` 是国内域名，走 `DIRECT` 直连！”；
5. **最讽刺的画面出现了**：你的电脑老老实实用国内家宽，跨越太平洋去**裸连**一台远在美国的 B 站海外 CDN 服务器！直连海外本来就丢包高、延迟炸，视频不卡成 PPT 才怪。

除了 DNS 配错，还有一个经常被忽略的低级原因：顺手把主界面的代理模式切到了 **`Global`（全局模式）** 忘了切回来，导致国内所有网站全绕去香港/日本节点兜了一圈再回来，速度自然掉一大截。

### 怎么彻底治好国内网站变慢？

第一步，先瞄一眼 Clash 主界面，确认处于 **`Rule`（规则模式）**。

第二步，给 Mihomo（Clash Meta）内核配一套科学的分流 DNS 架构。核心原则只有一句话：**国内域名老老实实交给国内低延迟 DoH（阿里/腾讯）解析，拿到你家门口的运营商 CDN；海外域名或代理流量再交给海外 DoH 或直接走远程节点解析，绝不互相串台。**

如果你用的是 Clash Verge Rev，不需要去改机场原始订阅（因为下次更新订阅会被覆盖），直接新建一个**全局扩展配置（Merge）**把下面这段标准的 DNS 配置覆写进去即可（具体怎么绑定覆写，下文第二部分会连同局域网配置一起给出完整模板）：

```yaml
dns:
  enable: true
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  # 专门用来解析下方 DoH 域名本身的纯 IP 国内 DNS，千万别填域名
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  # 专门解析机场节点服务器域名，避免节点域名被污染或绕路
  proxy-server-nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  # 默认主解析器：优先国内高速 DoH，保证淘宝/B站/微信精准命中本地 CDN
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  # 开启按分流规则决定 DNS：直连域名走 nameserver，代理域名远程解析，彻底杜绝泄露与绕路
  respect-rules: true
```

这里多嘴夸一句新版 Mihomo 内核里的 **`respect-rules: true`**（搭配 `proxy-server-nameserver`），简直是近两年最省心的特性：只要分流规则判定这个域名走代理，流量直接丢给海外节点去远端解析，本地压根不操心；判定走直连的国内域名，稳稳走阿里/腾讯 DoH，既拿得到最快的本地 CDN，又不会产生海外域名 DNS 泄漏。想深入了解这套机制的底层字段，可以移步站内的 [Clash DNS 配置原理深度解析](/config/dns/)。

---

## 二、局域网 NAS、路由器后台、公司内网、打印机、AirDrop 打不开怎么修？

如果说国内变慢只是“难受”，那开了 TUN 模式之后局域网集体失联，就是实打实的“耽误干活”。

为什么一开 TUN 模式，浏览器输 `192.168.1.1`、`nas.local`、`oa.company.internal` 就直接转圈报错，甚至苹果的 AirDrop 和局域网打印机全找不到人了？背后藏着三个并列元凶：

1. **元凶一：Fake-IP 一刀切劫持了私有域名**。在 Fake-IP 模式下，只要操作系统发起任何域名查询，Clash 都会抢先塞给你一个 `198.18.x.x` 的假 IP。你访问华硕路由器 `router.asus.com`、群晖 `synology.local` 或者公司内网域名时，浏览器拿到的根本不是你家路由器的 `192.168.1.1`，而是一个 `198.18.0.23`！流量一头扎进 Clash 虚拟网卡，Clash 再拿这个内网域名去问公网阿里 DNS，公网 DNS 一脸懵逼：“谁认识你家 `nas.local` 啊？”直接甩你一个找不到服务器。
2. **元凶二：局域网私有网段与广播流量被规则误杀**。AirDrop 依赖 IPv6 链路本地地址（`fe80::/10`）和 mDNS 组播（`.local`）；局域网打印机和 HomeKit 智能家居依赖 Bonjour 发现；NAS 和路由器用的是 `192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12` 这些私有网段。如果机场给的分流规则写得太草率，没把 `GEOIP,LAN,DIRECT` 和私有 IP 段放在最前面，甚至在前面写了宽泛的拦截或代理规则，内网包全被劫走，瞬间失联。
3. **元凶三：公司内网需要走公司专属 DNS**。这一条坑过无数上班族！很多人乖乖把 `*.corp.example` 加进了 `fake-ip-filter`，结果还是打不开公司 OA。原因很简单：`fake-ip-filter` 只是告诉 Clash“别给它发假 IP，去查真实 IP 吧”，但如果 Clash 拿着公司内网域名跑去问 `223.5.5.5`，阿里 DNS 照样不认识你们公司内网！必须把公司内网后缀指回公司内网的 DNS 服务器（或者填 `system` 跟随系统 DHCP 分配的内网 DNS）。

### 直接抄作业：Clash Verge Rev 全局覆写 YAML（彻底打通内网与国内 CDN）

下面这份完整的 Merge 覆写配置，我自己在 Windows、macOS 和公司内网环境里实测跑了很久，**把国内 CDN 优化、常见路由器/NAS/AirDrop/打印机/游戏平台 `fake-ip-filter`、公司内网指定解析，以及局域网网段顶部强制放行 `prepend-rules` 全部打包好了**。

**在 Clash Verge Rev 中的安装步骤**：
1. 打开 Clash Verge Rev，切到左侧 **「订阅（Profiles）」** 页面；
2. 点击顶部或右侧的 **「全局扩展配置（Merge）」**（如果找不到，在订阅页右上角点「新建」→ 类型选 `Merge`，然后右键你的机场订阅 →「编辑信息」→ 关联这个扩展配置；或者直接编辑默认的全局扩展配置，所有订阅自动生效）；
3. 把下面整段 YAML 复制粘贴进去，按你自己的公司内网域名微调一下注释标出的那两行，保存即可：

```yaml
dns:
  enable: true
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  proxy-server-nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  respect-rules: true

  # 【关键 1】公司内网域名专属 DNS 策略：按需把下方 *.corp.example 改成你公司内网后缀
  # 填 system 表示交给系统当前网卡（DHCP 获取的公司内网 DNS）解析，也可以直接填公司 DNS IP 如 10.0.0.53
  nameserver-policy:
    "+.lan": system
    "+.local": system
    "+.internal": system
    "+.corp.example": system

  # 【关键 2】Fake-IP 过滤白名单：命中列表的域名返回真实 IP，绝不发 198.18.x.x
  fake-ip-filter:
    # 局域网通用后缀、路由器、NAS、AirDrop、打印机 mDNS
    - "*.lan"
    - "*.local"
    - "*.localdomain"
    - "*.home.arpa"
    - "*.internal"
    - "*.corp.example"          # ← 换成你的公司内网域名后缀，没有可留着不影响
    - "router.asus.com"
    - "miwifi.com"
    - "tplogin.cn"
    - "melogin.cn"
    - "falogin.cn"
    - "instant.arubanetworks.com"
    - "setmeup.arubanetworks.com"
    # 系统时间同步（NTP）与网络连通性检测（防 Windows/macOS 提示“无 Internet 访问”）
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
    - "time.*.com"
    - "time.*.gov"
    - "time.*.edu.cn"
    - "time.*.apple.com"
    - "ntp.*.com"
    - "*.ntp.org.cn"
    - "+.pool.ntp.org"
    # 苹果 AirDrop / iCloud 局域网发现 / 推送服务
    - "localhost.ptlogin2.qq.com"
    - "localhost.sec.qq.com"
    - "+.srv.nintendo.net"
    - "+.stun.playstation.net"
    - "xbox.*.microsoft.com"
    - "+.xboxlive.com"
    - "+.battlenet.com.cn"
    - "+.wotgame.cn"
    - "+.wggames.cn"
    - "+.wowsgame.cn"
    - "+.wugame.cn"
    - "stun.*.*"
    - "stun.*.*.*"
    - "+.stun.*.*"
    - "+.stun.*.*.*"
    - "+.stun.*.*.*.*"

# 【关键 3】在所有机场规则最顶部强行插入局域网直连规则，优先级最高
prepend-rules:
  - DOMAIN-SUFFIX,lan,DIRECT
  - DOMAIN-SUFFIX,local,DIRECT
  - DOMAIN-SUFFIX,internal,DIRECT
  - DOMAIN-SUFFIX,corp.example,DIRECT    # ← 换成你的公司内网域名后缀
  - IP-CIDR,127.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,172.16.0.0/12,DIRECT,no-resolve
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,169.254.0.0/16,DIRECT,no-resolve
  - IP-CIDR6,::1/128,DIRECT,no-resolve
  - IP-CIDR6,fc00::/7,DIRECT,no-resolve
  - IP-CIDR6,fe80::/10,DIRECT,no-resolve
  - GEOIP,LAN,DIRECT,no-resolve
```

注意看上面 `IP-CIDR` 规则末尾都带了一个 **`,no-resolve`** 参数，老玩家都知道这个细节有多重要：加上它，Clash 遇到域名流量时不会为了匹配这条 IP 规则而额外触发一次多余的本地 DNS 解析，既提速又能防止规则匹配阶段发生 DNS 泄漏。关于 TUN 模式与虚拟网卡路由接管的更多原理，可以搭配阅读 [Clash TUN 模式与系统代理详解](/config/tun-mode/)。

---

## 三、浏览器独立「安全 DNS（DoH）」与 Clash 抢解析的关闭方法

我帮人远程看电脑时，经常遇到一种特别邪门的情况：Clash 里的 DNS 和分流规则配得跟教科书一样标准，结果一打开 Chrome 或 Edge，规则还是不生效——打开 Clash 的「连接」面板一看，满屏幕全是裸 IP（比如 `142.250.x.x:443`），压根看不到 `google.com` 或 `github.com` 这种域名！

不用猜了，**99% 是浏览器自带的「安全 DNS（DNS over HTTPS，简称 DoH）」在暗中跟 Clash 抢解析权！**

现在的 Chrome、Edge、Firefox 为了“保护隐私”，经常会默认或者静默开启独立的浏览器级 DoH。开启之后，浏览器压根不走操作系统和 Clash 的 DNS 通道，而是自己偷偷封装成 HTTPS 加密包，直接发往 Google、Cloudflare 或运营商的 DoH 服务器拿回真实 IP。

这会造成什么后果？
- Clash 截获连接时，手里只有浏览器已经解析好的一个裸 IP，完全不知道你访问的是哪个域名；
- 所有基于 `DOMAIN`、`DOMAIN-SUFFIX`、`DOMAIN-KEYWORD` 的精细分流规则全部抓瞎；
- 浏览器拿到的可能是被污染的 IP，或者海外 CDN 的 IP，导致明明规则写了直连却打不开，写了代理却直连超时。

所以，**只要你电脑上长期开着 Clash，强烈建议把所有浏览器的独立安全 DNS 统统关掉，让 DNS 解析权唯一归 Clash 管辖。** 下面直接给你四大主流浏览器的精确关闭路径：

### 1. Google Chrome
1. 在地址栏直接输入并回车：`chrome://settings/security`
2. 往下滑动到「高级」区域，找到 **「使用安全 DNS（Use secure DNS）」**；
3. 直接把右侧的蓝色开关 **关闭**（如果公司策略强制无法关闭，至少确保选的是「使用您当前的服务提供商」而不是自定义 Google/Cloudflare）。

### 2. Microsoft Edge
1. 在地址栏直接输入并回车：`edge://settings/privacy`
2. 往下拉找到 **「安全性」** 板块；
3. 找到 **「使用安全的 DNS 指定如何查找网站的网络地址」**，把开关彻底 **关闭**。

### 3. Mozilla Firefox（火狐）
1. 在地址栏输入并回车：`about:preferences#privacy`
2. 一路滑到页面最底部，找到 **「基于 HTTPS 的 DNS（DNS over HTTPS）」**；
3. 直接点选最下面的 **「关闭（Off）」**，让 Firefox 乖乖跟随系统与 Clash 的 DNS 解析。

### 4. Safari（macOS / iOS）
Safari 本身没有独立的 DoH 开关，它默认老老实实走系统 DNS，这一点比 Chrome 省心。但苹果生态里藏着另一个专门跟 Clash 打架的功能——**iCloud 专用代理（Private Relay）**。
- 在 macOS 上打开 `系统设置 → 点击顶部你的 Apple ID → iCloud → 专用代理`，把它 **关闭**；
- 在 Safari 设置的「隐私」里，如果遇到某些局域网后台或特定站点异常，也可以测试把「隐藏 IP 地址」临时关掉对比。

> **顺手排一个 Chrome/Edge 隐藏暗坑（QUIC / HTTP3）**：有些机场节点对 UDP 转发支持不好，而 Chrome 和 Edge 默认开启了基于 UDP 的 QUIC（HTTP/3）协议。如果你发现开了 Clash 后，网页文字能秒开，但油管封面图、推特图片经常加载一半卡死，可以在地址栏打开 `chrome://flags/#enable-quic`（Edge 用 `edge://flags/#enable-quic`），把 `Experimental QUIC protocol` 从 `Default` 改成 **`Disabled`**，点右下角重启浏览器，往往立竿见影。

---

## 四、为什么 `ping google.com` 返回 `198.18.x.x`？彻底讲透 Fake-IP 正常现象与误判

几乎每一个刚开启 Clash TUN 模式的新手，都会经历一次“心脏骤停”的瞬间：

开完代理，想验证一下到底通没通，顺手打开命令行敲了一句 `ping google.com`。结果屏幕哗哗刷出一排回显：

```text
正在 Ping google.com [198.18.0.15] 具有 32 字节的数据:
来自 198.18.0.15 的回复: 字节=32 时间<1ms TTL=64
来自 198.18.0.15 的回复: 字节=32 时间<1ms TTL=64
```

新手看到这行字，脑子里通常立刻冒出两个极端念头：
- 念头 A：“完了！`198.18.0.15` 是什么鬼 IP？根本不是谷歌的啊，我电脑是不是中病毒被 DNS 劫持了？”
- 念头 B：“卧槽！Ping 谷歌居然不到 1 毫秒！我买到神仙机场了，光速专线啊！”

其实两个念头全猜错了——**这既不是中毒，也不是光速专线，而是 Clash 的 Fake-IP 模式正在极其健康地工作。**

我用最通俗的话把背后的原理给你讲透：

1. **`198.18.0.0/15` 是国际互联网标准（RFC 2544）专门划出来做网络设备基准测试的保留网段**，全世界没有任何一台公网服务器会使用这个段的 IP，绝对不会跟真实网站撞车。
2. 当你的浏览器或终端问系统：“`google.com` 的 IP 是多少？”时，如果是传统的真实解析模式，系统得老老实实等 DNS 服务器漂洋过海查回来，这一等就是几十甚至上百毫秒，还容易撞上运营商 DNS 污染。
3. 而开启 **Fake-IP** 后，Clash 干脆耍了个聪明：它不等远程查询，**在 0.1 毫秒内瞬间从 `198.18.x.x` 池子里随便抓一个假 IP（比如 `198.18.0.15`）塞给你**，同时在 Clash 自己的内存小本本里记一笔：“`198.18.0.15` 对应的就是 `google.com`”。
4. 等你的浏览器拿着 `198.18.0.15` 真正发起 HTTPS 连接时，数据包流进 Clash 虚拟网卡，Clash 翻一眼小本本：“哦，原来你想去 `google.com` 啊！规则说走日本节点，走你！”然后直接把域名 `google.com` 发给远端日本节点去解析并建立连接。

你看懂这套流程，就瞬间明白**为什么 `ping google.com` 显示 `<1ms` 是彻头彻尾的“假延迟”**了：

因为 `ping` 发出的 ICMP 探测包压根就没出过你家大门！包刚走到你电脑本机的 Clash 虚拟网卡，Clash 直接在本机就替它回了个包，你测出来的只是**数据包从你键盘走到本机内存再走回来的耗时**，当然永远是 `<1ms`，哪怕你此刻把家里网线拔了，`ping` 它照样 `<1ms`！

### 那开了 Fake-IP 之后，怎么才能测出真实的节点延迟和连通性？

记住两条铁律：
- **千万别用系统自带的 `ping` 命令去测被 Fake-IP 接管的域名**。
- 真想测节点真实延迟，直接去 Clash Verge Rev 的 **「代理（Proxies）」** 页面点击节点右侧的测速按钮（它的原理是真刀真枪通过节点去请求 `http://www.gstatic.com/generate_204` 并计算真实往返耗时）；或者在终端用 `curl` 测真实的 HTTP 握手总时间：

```bash
# Windows PowerShell / macOS / Linux 通用，测真实访问 Google 的总耗时（秒）
curl -o /dev/null -s -w "HTTP状态码: %{http_code} | 总耗时: %{time_total}s\n" https://www.google.com
```

只有 `curl` 吐出 `HTTP状态码: 200` 且显示真实耗时（比如 `0.38s`），才代表代理链路真正畅通。

顺便回答一个大家常问的问题：**既然 Fake-IP 会让 `ping` 变假，那我要不要切回 `redir-host` 模式？**
我的建议是：**95% 的人老老实实用 `fake-ip` 就对了**。`fake-ip` 速度快、零污染、对规则分流最友好，唯一的小脾气就是需要把局域网域名加进 `fake-ip-filter`（上面我已经把现成配置给你了）。只有当你遇到极少数实在搞不定的特殊场景——比如某款强制校验真实公网 IP 的网游反作弊引擎、某些顽固的企业 SSL VPN 客户端、或者软路由透明代理下老旧物联网设备彻底罢工——再考虑切回 `redir-host`。

---

## 五、改完配置死活不生效？全平台刷新 DNS 缓存与清长连接实操

这是排查 DNS 问题时最容易让人心态崩盘的“最后一公里”：

你严格照着上面的步骤，把 `nameserver` 改成了国内 DoH，把 `fake-ip-filter` 和 `prepend-rules` 也加进了覆写配置，甚至连浏览器安全 DNS 都关了，结果切回网页一按 F5——**淘宝还是慢，NAS 还是打不开！**

先别怀疑自己配置写错了。**绝大多数时候，你的新配置其实已经生效了，拖后腿的是操作系统、浏览器和 Clash 内核里死赖着不走的“陈年旧缓存”！**

因为现代网络为了省电提速，每一层都会死死缓存之前的解析结果和 TCP/QUIC 长连接。你不手动把旧缓存掀翻，系统就会一直拿着半小时前记下的那个错误 IP（或者 `198.18.x.x`）反复硬撞南墙。

每次修改完 DNS 配置、覆写规则或者切换 `fake-ip` 后，**务必完整执行下面这套“清缓存三板斧”**：

### 第一板斧：清空 Clash 内核里的全部已有长连接（最重要、最容易忘！）

很多时候你改完规则，浏览器跟目标服务器之间其实还维持着一条没断开的 HTTP/2 或 WebSocket 长连接，只要这条旧连接不断，它永远不会重新走你的新规则。

- 打开 Clash Verge Rev（或其他 Clash 客户端）；
- 点击左侧菜单的 **「连接（Connections）」**；
- 直接点右上角的 **「关闭全部（Close All）」**（红色垃圾桶或叉号图标）。

点完之后，所有陈旧连接瞬间被强制切断，接下来的每一次请求都会乖乖重新走一遍你刚改好的新 DNS 和新规则。

### 第二板斧：刷新操作系统底层 DNS 缓存（全平台命令直接复制）

根据你用的设备，照抄下面对应的命令执行：

#### Windows（Win10 / Win11）
按下 `Win + X`，选择「终端（管理员）」或「PowerShell（管理员）」，输入以下命令回车：

```powershell
ipconfig /flushdns
```

看到屏幕提示 `已成功刷新 DNS 解析缓存` 就成了。如果你想顺手检查一下某个域名现在到底被解析成了真 IP 还是 `198.18.x.x`，可以紧接着敲一句 `nslookup baidu.com` 或 `ipconfig /displaydns | findstr "你要查的域名"` 验证。更多 Windows 系统代理与网卡细节，也可以参考 [Windows 完整使用教程](/guide/windows-guide/)。

#### macOS（Intel / Apple Silicon M1–M4 通用）
打开「终端（Terminal）」，完整复制下面这行命令粘贴回车：

```bash
sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder
```

敲完回车后会提示输入你的 Mac 开机密码（输入时屏幕上不会显示任何星号或光标移动，这是 macOS 的安全保护，盲打完直接回车就行）。执行完没有任何报错输出，就说明 DNS 缓存已经彻底清空。配合 macOS 的日常网络配置细节可看 [macOS 完整使用教程](/guide/macos-guide/)。

#### Linux（Ubuntu / Debian / Arch / Fedora 等主流发行版）
现在绝大多数现代 Linux 桌面和服务器都使用 `systemd-resolved` 管理 DNS，打开终端运行：

```bash
sudo resolvectl flush-caches
```

如果你用的是比较老的 Ubuntu 20.04 及更早版本，换成：

```bash
sudo systemd-resolve --flush-caches
```

如果系统里装的是 `dnsmasq` 或 `nscd` 服务，则重启对应服务即可：

```bash
sudo systemctl restart dnsmasq
```

#### Android 手机
安卓系统没有给普通用户开放终端清缓存命令，但有两个极其好用的土办法：
1. **最省事**：下拉手机控制中心，打开 **「飞行模式」**，心里默数 5 秒钟再关掉飞行模式，系统网卡会彻底重置并清空底层 DNS 缓存；
2. **针对 Chrome 浏览器**：在手机 Chrome 地址栏输入 `chrome://net-internals/#dns`，点一下 **`Clear host cache`**。

### 第三板斧：清空浏览器自带的 DNS 缓存与 Socket 连接池

很多人清完了系统缓存，却忘了 Chrome 和 Edge 自己肚子里还藏着一套独立的内部缓存！

1. 在 Chrome 或 Edge 地址栏输入：`chrome://net-internals/#dns`（Edge 同样兼容这个地址），点击页面上的 **`Clear host cache`** 按钮；
2. 紧接着点左侧菜单的 **`Sockets`**（或直接访问 `chrome://net-internals/#sockets`），依次点击 **`Close idle sockets`** 和 **`Flush socket pools`**；
3. 回到刚才打不开的网页，按 **`Ctrl + F5`**（macOS 按 `Cmd + Shift + R`）强制无缓存刷新。

做完这三板斧，你会发现原本死活打不开的群晖 NAS 后台瞬间秒进，国内视频网站也瞬间拉满本地宽带速度。

---

## 写在最后：一套通用的 Clash DNS 排障心法

其实把 DNS 的门道摸熟了之后，以后不管你换什么客户端、换什么操作系统，只要再遇到“开了代理反而不如不开快”或者“内网怪毛病”，脑子里直接过一遍下面这四句话，五分钟内准能定位病灶：

1. **国内慢查 `nameserver`**：确认处于 `Rule` 模式，主 `nameserver` 必须用阿里/腾讯国内 DoH，别把 `8.8.8.8` 硬塞进去坑自己走海外 CDN。
2. **内网挂查 `fake-ip-filter` 与 `prepend-rules`**：私有域名进过滤名单，公司内网域名进 `nameserver-policy` 指回 `system`，私有 IP 段放规则最顶上并带 `no-resolve`。
3. **分流瞎查浏览器 DoH**：进 Chrome / Edge / Firefox 设置把独立「安全 DNS」统统关掉，别让浏览器绕过 Clash 偷偷解析。
4. **改完无效清三层**：Clash 关全部连接 → 终端刷系统 DNS 缓存 → 浏览器清 `net-internals` 缓存与 Socket 池；至于 `ping` 出 `198.18.x.x`，淡定笑笑就行，那是 Fake-IP 正在给你卖力干活呢。
