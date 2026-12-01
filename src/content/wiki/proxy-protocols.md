---
title: "代理协议基础原理：Shadowsocks、Trojan、VMess、VLESS 与 Hysteria2 对比"
description: "系统拆解 Shadowsocks（AEAD/2022）、VMess、Trojan、VLESS Reality、Hysteria2/TUIC 与 WireGuard 六大代理协议的底层传输、CPU 开销与抗干扰特征，破除“新协议一定比老协议快”的选型迷思，说明如何用 Mihomo 客户端一套通吃全部协议。"
category: "技术百科"
subcategory: "代理协议"
tags: ["代理协议", "Shadowsocks", "Trojan", "VMess", "VLESS", "Hysteria2", "WireGuard"]
pubDate: 2026-12-01
updatedDate: 2026-12-01
featured: true
order: 6
schemaType: "DefinedTerm"
keywords: ["代理协议原理", "Shadowsocks Trojan 区别", "Hysteria2 VLESS", "VLESS Reality 原理", "Mihomo 支持协议"]
quickAnswer: "Shadowsocks（含 SS-2022）极简低开销，是专线与国内中转机场的常见主力；Trojan 与 VLESS（配合 XTLS Vision / Reality）把流量伪装成标准 HTTPS（TLS 1.3），在公网直连环境下抗干扰能力极强；Hysteria2 与 TUIC 基于 UDP QUIC，能在高丢包跨海弱网中强行拉回速度，但受运营商 UDP QoS 影响；WireGuard 适合内网组网与链式落地。普通用户无需为协议折腾多套软件，换用内置 Mihomo 内核的现代客户端即可全部通吃。"
relatedLinks:
  - title: "Mihomo 内核详解"
    href: "/clients/mihomo/"
  - title: "什么是 Clash？核心概念入门"
    href: "/guide/what-is-clash/"
  - title: "Clash YAML 配置基础"
    href: "/config/yaml/"
  - title: "TCP 与 UDP 有什么区别"
    href: "/wiki/tcp-udp/"
  - title: "IPLC 与 IEPL 专线介绍"
    href: "/wiki/iplc-iepl/"
  - title: "客户端内核报错与协议不兼容排查"
    href: "/troubleshooting/client-core-errors/"
faqs:
  - q: "普通用户需要为了 Hysteria2 或 VLESS Reality 专门更换不同的客户端吗？"
    a: "不需要。只要告别早已停更的老版 Clash 原版内核，换用内置 Mihomo（原 Clash.Meta）内核的现代客户端——如桌面端的 Clash Verge Rev、FlClash、Clash Party，安卓端的 CMFA、FlClash，一套软件就能原生通吃 SS、VMess、Trojan、VLESS Reality、Hysteria2、TUIC 和 WireGuard。"
  - q: "为什么有些价格不便宜的专线机场，还在用看起来很“古老”的 Shadowsocks 协议？"
    a: "因为决定速度和稳定性的首先是底层线路，其次才是协议。在经过国内中转或 IPLC/IEPL 跨境专线的架构里，跨海段本身不经过拥堵的公网检测出口，不需要层层套壳伪装。此时 Shadowsocks 协议头极小、CPU 占用极低、无多余握手延迟的优势反而能发挥到极致。"
  - q: "Hysteria2 是不是一定比 Trojan 和 VLESS 更快？"
    a: "不一定。在晚高峰丢包严重的普通海外公网线路上，Hysteria2 凭借基于 UDP 的暴力发包与 QUIC 特性，确实经常能把速度拉高好几倍；但如果你当地的宽带运营商在晚高峰对 UDP 实施严厉的 QoS 限速，Hysteria2 反而会掉速甚至断流，此时跑在 TCP 上的 Trojan 或 VLESS 往往更稳。"
  - q: "为什么我手里的 VMess 节点突然全部连不上，但其他协议正常？"
    a: "VMess 协议在认证机制上强依赖客户端与服务端的时间同步。只要你电脑或手机的系统时间与标准网络时间误差超过 90 秒，服务端就会直接拒绝所有 VMess 连接。第一时间去系统设置里开启“自动同步网络时间”，很多时候就能立刻恢复。"
  - q: "VLESS Reality 里的 Reality 到底厉害在哪里？"
    a: "传统的 Trojan 或 VLESS+TLS 需要你自己买域名、配置 SSL 证书并搭建伪装网站，一旦配置不当就容易暴露特征。Reality 允许服务端直接“借用”海外大厂真实网站的 TLS 1.3 握手特征，不需要自己买域名和证书，能有效消除中间人探测特征，是公网直连场景下的主流优选。"
  - q: "我导入机场订阅后，Clash 提示不支持某种协议或直接报错，怎么回事？"
    a: "十有八九是因为你还在使用已经停更的老版本客户端（比如旧版 Clash for Windows 或原版 Clash 内核）。老内核不支持 Shadowsocks-2022、VLESS Reality、Hysteria2 和 TUIC 等现代协议。直接升级到搭载最新 Mihomo 内核的客户端即可彻底解决。"
  - q: "WireGuard 速度那么快，为什么很少见机场直接把 WireGuard 当主力节点卖？"
    a: "WireGuard 设计初衷是高效简洁的企业/内网 VPN，而非对抗深度流量识别。它的 UDP 握手包头特征非常明显，在跨海公网直连环境下极易被识别阻断或被运营商 UDP QoS 限速。它更适合用来做软路由内网穿透、回家连 NAS，或者作为底层落地链式出口（如 Cloudflare WARP）。"
sources:
  - name: "Mihomo 官方文档：支持的出站代理协议列表"
    url: "https://wiki.metacubex.one/config/proxies/"
  - name: "Hysteria2 官方协议架构说明"
    url: "https://v2.hysteria.network/zh/"
  - name: "Xray-core XTLS / REALITY 技术白皮书与文档"
    url: "https://xtls.github.io/"
---

打开机场的节点列表，或者点开某个技术群的聊天记录，新手最容易被满屏的英文缩写砸晕：`SS`、`SS-2022`、`VMess`、`Trojan`、`VLESS Reality`、`Hysteria2`、`TUIC`、`WireGuard`……

更让人纠结的是，网上关于这些协议的说法天天打架：有人说“2026 年还用 Shadowsocks 就是上古遗老，早该淘汰了”；也有人把 Hysteria2 吹成“无视晚高峰的终极神协议”；还有人听风就是雨，为了体验某个新协议，硬是在电脑里同时装了三个代理客户端，结果端口冲突、系统代理互相覆盖，折腾半天连百度都打不开了。

作为一个从早期 Shadowsocks、V2Ray 一路折腾到如今 Mihomo 和 sing-box 的老玩家，我可以很负责任地告诉你：**代理协议圈里没有绝对的“新王吊打旧王”，只有“什么路况开什么车”。** 今天我们就把这六大主流协议的底层脾气、真实优缺点和适用场景一次性扒透，看完这篇，你以后再看节点名称就能做到心里门儿清。

---

## 一、十年演进脉络：代理协议是怎么一步步变成今天这样的？

想理解为什么市面上会冒出这么多协议，得先看懂过去十多年“代理协议”和“网络流量识别技术”之间猫鼠游戏的四个阶段：

1. **第一代：明文裸奔与传统 VPN 时代（HTTP / SOCKS5 / OpenVPN / PPTP）**
   早年网络环境单纯，代理协议只管转发不管隐藏。HTTP 和 SOCKS5 基本是明文传输，沿途设备一眼就能看穿你在访问什么；而 OpenVPN、IPsec、L2TP 等传统企业 VPN 虽然有加密，但握手包指纹极其固定，在复杂公网环境下很容易被直接识别阻断。
2. **第二代：全加密“装乱码”时代（早期 Shadowsocks / VMess）**
   为了绕过明文检测，新一代协议的思路很直接：**把所有流量彻底加密成一团毫无规律的高熵随机字节流**。早些年这招极其管用，但随着流量统计分析、长度特征识别和主动探测（Active Probing）技术成熟，“看起来完全不像任何常见互联网协议的随机乱码”反而成了最扎眼的靶子。
3. **第三代：伪装成标准 HTTPS 时代（Trojan / VLESS + TLS / Reality）**
   既然装成乱码容易被盯上，那干脆反其道而行之：**直接把自己伪装成全世界互联网上占比最高、绝对不可能被一刀切屏蔽的标准 HTTPS（TLS 1.3）网页流量**！混进每天数以亿计的正常加密网页请求里，你中有我、我中有你，这就是 Trojan 和 VLESS 的核心哲学。
4. **第四代：UDP QUIC 弱网抗压时代（Hysteria2 / TUIC）**
   解决完“隐蔽性”之后，大家又撞上了物理墙——国内晚高峰跨海公网丢包动辄 3%–10%，任何跑在 TCP 上的协议（不管你伪装得多像 HTTPS）只要遇到丢包就会触发 TCP 拥塞降速，慢成蜗牛。于是新一代协议干脆把战场搬到了 **UDP + QUIC** 上，配合更激进的拥塞控制算法，硬扛跨海高丢包。

有了这条时间线打底，下面看具体协议就完全不会乱了。

---

## 二、六大主流代理协议全景对比与逐一拆解

先放一张硬核速查表，把六个主角的核心家底摆在桌面上：

| 协议名称 | 底层传输 | 加密与伪装方式 | CPU / 内存开销 | 抗干扰特征 | 最佳适用场景 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Shadowsocks (AEAD / 2022)** | TCP / UDP | 轻量对称加密（AES-GCM / ChaCha20 / Blake3） | **极低** | 公网裸奔较弱，无 TLS 外壳 | **IPLC/IEPL 专线、国内中转入口**、低性能路由器 |
| **VMess** | TCP / WS / gRPC | 动态时间戳认证 + 多种传输层套壳 | 偏高（易出现双重加密） | 配合 WS+TLS 尚可，纯 TCP 较弱 | 老旧节点兼容、套 Cloudflare CDN 救急 |
| **Trojan** | TLS over TCP | 标准 TLS 1.3 加密 + 443 端口真实网站回落 | 中等 | **强**（需自备域名与证书） | 兼顾稳定与伪装的主流机场与自建直连 |
| **VLESS (+ XTLS / Reality)** | TCP / XTLS / gRPC | 去冗余加密；Reality 借用大厂真实 TLS 指纹 | 低–中 | **极强**（消除证书与嵌套特征） | 公网直连高抗干扰需求、技术流自建首选 |
| **Hysteria2 / TUIC** | **UDP (QUIC)** | QUIC 原生 TLS 1.3 + 混淆/伪装 HTTP/3 | 中–偏高（UDP 高频发包） | 强（但易受运营商 UDP QoS 影响） | **跨海高丢包普通公网晚高峰提速** |
| **WireGuard** | **UDP** | Noise 协议框架，Linux 内核态原生转发 | **极低** | 较弱（握手指纹固定，易遭 QoS） | 内网穿透、软路由组网、Cloudflare WARP 落地 |

接下来，我们把每个协议拆开聊点干货，包括它们各自的看家本领和老玩家踩过的坑。

### 1. Shadowsocks（AEAD / Shadowsocks-2022）：绝不是过时货，而是专线之王

很多人一看到节点写着 `SS`，下意识就觉得“哎呀怎么还是十年前的老古董”。其实今天的 Shadowsocks 早就不是十年前的流加密版本了：
- 早期的 `rc4-md5`、`aes-256-cfb` 因为存在加密缺陷和重放漏洞，早就被主流生态淘汰。
- 现在广泛使用的是 **AEAD 系列**（`aes-128-gcm`、`aes-256-gcm`、`chacha20-ietf-poly1305`），以及更现代的 **Shadowsocks-2022**（如 `2022-blake3-aes-128-gcm`）。SS-2022 彻底修复了历史遗留的重放攻击隐患，优化了数据包长度填充，并原生强化了 UDP 转发与抗探测能力。

**为什么它至今依然活跃在大量中高端机场里？**
因为它在**效率上几乎没有对手**。Shadowsocks 的协议头精简到了极致，不需要每次建连都像 HTTPS 那样跑繁琐的 TLS 证书校验，在支持 AES-NI 硬件指令集的现代 CPU 甚至百元级 ARM 软路由上，跑满几百兆带宽 CPU 占用率几乎纹丝不动。

当然它的短板也很明确：如果在普通公网环境下直接从国内裸连海外 VPS，纯随机全加密流量的统计特征很容易被识别阻断。但一旦把它放到**国内中转机 + IPLC/IEPL 跨境专线**的架构里，跨海段本身走的是运营商企业级内网通道（详见 [IPLC 与 IEPL 专线介绍](/wiki/iplc-iepl/)），根本不需要多此一举套三层伪装，此时轻量、低延迟、低成本的 Shadowsocks 反而成了最香的选择。

### 2. VMess：功勋卓著的元老，但身上背着历史包袱

VMess 是当年 V2Ray（Project V）横空出世时的核心原创协议。在那个年代，它带来了极高的可扩展性——可以跑在纯 TCP 上，也可以套一层 WebSocket（WS）+ TLS 伪装成网页长连接，甚至直接挂在 Cloudflare CDN 后面，让已经无法直连的海外服务器起死回生。

但以 2026 年的眼光回头看，VMess 的两个缺点已经很明显：
1. **性能冗余**：VMess 协议本身自带一套完整加密认证，如果你外层又套了 `WebSocket + TLS` 来伪装，就变成了“TLS 加密里面套着 VMess 加密，VMess 加密里面还套着你访问网页的 HTTPS 加密”——足足三层套娃，服务器和手机端 CPU 白白发热，延迟也会多出一截。
2. **极其著名的“90 秒时间坑”**：VMess 为了防重放，校验逻辑严格绑定了当前 Unix 时间戳。只要你电脑或手机的本地系统时间跟标准 UTC 时间差了超过 **90 秒**，服务端二话不说直接掐断连接，而且客户端往往只报一个莫名其妙的超时或连接关闭！如果你哪天发现别的节点都好好的，唯独 VMess 节点全军覆没，先别急着骂机场，去系统设置里点一下“立即同步时间”，十有八九秒好（更多常见断连排查可看 [Clash 节点连接失败排查指南](/troubleshooting/connection-failed/)）。

目前绝大多数新部署的节点已经逐渐从 VMess 迁移到了更轻量的 VLESS 或 Trojan，VMess 更多是出于兼容老客户端或套 CDN 场景而保留。

### 3. Trojan：把“藏木于林”玩明白的常青树

Trojan（特洛伊木马）的设计思路堪称优雅的教科书。它的作者想明白了一件事：**既然全世界的网站都在用 `443` 端口跑 HTTPS（TLS），那我就让代理服务器直接变成一个真正的 HTTPS 网站！**

它的工作逻辑极其干脆：
- 你在海外服务器买个域名、配好标准 SSL 证书，把 Trojan 服务端挂在 `443` 端口上，背后顺便接一个真实的 Nginx 网页服务器（哪怕只放一个静态博客或开源模板）。
- 当你的 Clash 客户端来连接时，先完成一次**货真价实的标准 TLS 1.3 握手**，然后在加密隧道里的第一行悄悄塞进你的密码哈希。服务端校验密码对上了，立马放行转发代理流量。
- 当网络里的主动探测程序或者好奇的路人，直接用浏览器或探测工具去敲这个 `443` 端口时，因为拿不出密码，Trojan 服务端不会报错也不会冷冰冰断开，而是瞬间把请求**回落（Fallback）**给背后的 Nginx，大方地展示出一个正常的 HTTPS 网站。

从外人视角看，这台服务器就是一个普普通通的海外个人博客。Trojan 因此兼具了**高伪装度、结构简洁、性能优于 VMess、客户端生态极度成熟**四大优点，至今仍是市面上大量一线机场和自建用户的稳健主力。唯一的遗憾是，当你通过 Trojan 访问 HTTPS 网站时，依然存在一定程度的 **TLS-in-TLS（加密套加密）** 嵌套特征，且部署时需要维护域名和证书续签。

### 4. VLESS（+ XTLS Vision / Reality）：公网直连的抗干扰天花板

为了甩掉 VMess 的冗余加密包袱，同时解决 Trojan 依然存在的 TLS 嵌套特征与自建证书门槛，社区推出了 **VLESS**。

VLESS 本身极度纯粹——**它干脆去掉了协议自身的加密层**，只做轻量级 UUID 身份验证和流量封装，把加密工作 100% 交给外层传输协议。真正让 VLESS 封神的，是它背后的两大黄金搭档：

- **XTLS-Vision**：专门用来消除“TLS 里套 TLS”的特征。当它发现代理隧道里跑的是普通 HTTPS 网页流量时，会智能调整数据包填充与转发模式，既抹平了长度和时序指纹，又大幅减少了重复加解密带来的 CPU 消耗。
- **Reality（划时代的无证书伪装）**：这是目前公网直连环境里最硬核的技术突破之一。以前自建 Trojan/VLESS+TLS，你得自己买域名、配置 Acme 证书，哪怕一切正常，一个冷门新注册的域名天天有国内 IP 往上面传几十个 G 的流量，本身就显得很可疑。而 **Reality 直接省掉了买域名和签证书的步骤**——你可以在配置里填一个海外知名大厂真实支持 TLS 1.3 的域名作为伪装目标（SNI）。当你的合法客户端带上服务端公钥来握手时，直接无缝建立代理通道；当任何探测者来扫描你服务器 IP 的 443 端口时，你的服务器会直接把人家的探测流量原样转发给大厂官网，探测者拿到的证书、页面、响应特征全都是大厂本尊的！

所以如果你是自己买海外 VPS 走公网直连，**VLESS + XTLS-Vision + Reality** 基本就是目前综合抗干扰和性能的顶尖答案。唯一的门槛就是配置字段比 SS/Trojan 复杂不少，而且老旧客户端完全不支持。

### 5. Hysteria2 与 TUIC：跨海高丢包弱网的“物理外挂”

前面四个协议（SS、VMess、Trojan、VLESS）在绝大多数情况下都是跑在 **TCP** 上的。只要跑在 TCP 上，就逃不掉我们在 [网络延迟、抖动、丢包率与带宽的区别](/wiki/latency-packet-loss/) 里算过的那笔残酷账：**晚高峰跨海公网只要丢包率达到 3%–5%，传统 TCP 速度就会直接断崖式暴跌。**

**Hysteria2** 和 **TUIC** 就是专门为了打破这个僵局而生的——它们彻底抛弃 TCP，直接构建在基于 **UDP 的 QUIC 协议**之上：

- **Hysteria2 的杀手锏：Brutal 拥塞控制**。传统 TCP 是个老实人，一发现丢包就吓得把发送速度砍半；Hysteria2 走的是“硬汉路线”——你在客户端填好自己宽带的上下行速率（比如 `up: 50 Mbps`、`down: 200 Mbps`），它就认准这个目标速率持续发包，中途丢了多少包就立刻按比例补发冗余包，绝不轻易退让！在一条晚高峰丢包 8%、普通 TCP 协议只能跑 1 Mbps 的廉价欧美公网线路上，换上 Hysteria2 往往能硬生生把速度拉回 50–100 Mbps，直接让垃圾线路起死回生。此外，Hysteria2 还支持伪装成标准 HTTP/3 网站，并可选配 Salamander 混淆。
- **TUIC 的特点**：同样基于 QUIC，支持极速 0-RTT 握手和原生 UDP 报文直转（非常适合同时兼顾网页和游戏），但默认多采用相对温和的 BBR 拥塞控制算法，对公网带宽更友好。

**但老玩家必须给你提个醒：Hysteria2 不是万能药，它有两大现实克星：**
1. **国内部分运营商的晚高峰 UDP QoS 限速**：正如我们在 [TCP 与 UDP 的区别](/wiki/tcp-udp/) 里详细分析的，如果你所在省市的宽带运营商在晚高峰对 UDP 实施严厉限速甚至阻断，Hysteria2 再暴力也发不出去包，表现反而会瞬间被 TCP 协议反杀。
2. **额外的流量损耗**：高丢包环境下为了强行维持高速，Hysteria2 会产生更多重传包，如果你买的是按量计费且单价较贵的流量包，长期在重度丢包线路上暴力跑 Hysteria2，消耗的流量统计会比正常文件体积多出一小截。

### 6. WireGuard：极客最爱的内核级 VPN，但别拿来公网硬刚

最后顺带聊聊很多软路由和 VPS 玩家经常问的 **WireGuard**。它被直接合并进了 Linux 官方内核，代码极其精简干净，跑在 UDP 上，加解密性能几乎能榨干千兆网卡，手机在 Wi-Fi 和 5G 之间切换时无缝漫游不断连。

但要分清它的定位：**WireGuard 是极其优秀的 VPN 组网协议，却不是为对抗复杂公网审查设计的代理协议。** 它的 UDP 握手包结构非常固定，没有伪装层，直接从国内连海外 WireGuard 服务器不仅容易被识别拦截，还极易撞上运营商 UDP 限速。在 Clash / Mihomo 生态里，WireGuard 最经典、最实用的玩法不是拿来当跨海直连主力，而是：
- 用来连回自己家里的软路由访问内网 NAS；
- 或者在 Mihomo 里把 **Cloudflare WARP**（底层正是 WireGuard）配成链式代理（`dialer-proxy`）的出口落地节点，用来给普通机场节点换一个干净的 IP 解锁流媒体或 AI 服务。

---

## 三、破除最大迷思：协议与线路，到底谁决定你的网速？

聊完六个协议，我最想帮你打破的一个常见误区就是——**“新协议一定比老协议快，贵协议一定比便宜协议稳”。**

把这件事放到现实交通里，一秒就透彻了：
- **底层线路**（普通 163 骨干网、CN2 GIA、CMI、BGP 多线、IPLC/IEPL 跨境专线）相当于**你跑的是乡间烂泥路还是双向八车道封闭高速**（关于线路差异可以延伸阅读 [BGP 线路基础](/wiki/bgp/) 和 [IPLC/IEPL 专线介绍](/wiki/iplc-iepl/)）。
- **节点带宽与负载**相当于**高速上堵不堵车、有没有几千个人跟你挤同一条车道**。
- **代理协议**只是**你开的是轻便跑车（SS）、贴了隐身膜的轿车（Trojan/VLESS），还是底盘加高硬冲烂路的越野车（Hysteria2）**。

现实中我见过太多反差极大的真实对比：
- **在顶级的沪日、粤港专线节点上**：路况笔直、晚高峰 0 丢包，这时候开一辆极致轻量的 **Shadowsocks** 或 **Trojan**，油门一踩就起飞，延迟稳在 30–50ms，根本用不着什么复杂套壳。
- **在一条晚高峰丢包 6% 的普通美国公网线路上**：路况全是坑洼，开 Shadowsocks 还没出村就被拦下了，开 Trojan 走 TCP 也会被丢包颠得只能跑 1 Mbps；此时换上底盘强硬的 **Hysteria2**（前提是本地没被 UDP QoS），确实能硬冲过去把 4K 视频拉流畅。
- **如果一个机场本身严重超售，100 Mbps 的小水管塞了 2000 个人同时看剧**：不管它后台写的是 VLESS Reality 还是 Hysteria2，晚高峰一样卡成幻灯片——因为车道已经被彻底堵死了，换神仙协议也变不出带宽来。

所以以后挑服务或者自己折腾节点时，别一上来就只看协议名字盲目崇拜，**先看线路架构和晚高峰实测丢包，再看协议搭得合不合理**。

---

## 四、进阶扫盲：节点配置里常见的 WS、gRPC、uTLS 与 Mux 都是啥？

很多朋友把订阅转成 YAML 打开一看，除了协议名字之外，还经常碰到 `ws`、`grpc`、`client-fingerprint`、`smux` 这些附加字段。搞懂它们，你就能看透一条节点的“完整包装方式”，排查问题时也能少走很多弯路：

1. **WebSocket（`network: ws`）与 HTTPUpgrade**：
   - 原本是网页用来做实时聊天室、股票行情推送的长连接协议。把 VMess、VLESS 或 Trojan 塞进 WebSocket 里再套一层 TLS，流量看起来就像一个普通网页在跟服务器保持长连接。
   - **最大价值**：几乎所有主流 CDN（尤其是 Cloudflare）都原生支持转发 WebSocket 流量。如果你的海外服务器 IP 不小心被公网阻断了，套一层 `WS + TLS + Cloudflare CDN` 就能立刻救活。代价是绕路 CDN 后延迟会明显上升，晚高峰速度也取决于 CDN 节点的拥堵程度。
2. **gRPC（`network: grpc`）**：
   - Google 开源的现代远程调用框架，底层直接跑在 HTTP/2 上。相比早年单条连接来回折腾的 WebSocket，gRPC 原生支持 HTTP/2 多路复用，能把多个并发请求塞进同一条连接里跑，同样兼容 CDN，而且在多连接并发刷网页时建连开销更小。不过因为底层还是 TCP，在高丢包公网环境下依然会受 TCP 队头阻塞拖累。
3. **uTLS 客户端指纹伪装（`client-fingerprint: chrome`）**：
   - 哪怕你用了标准的 TLS 1.3，不同的客户端库（比如 Go 语言标准库 vs Chrome 浏览器 vs Safari 浏览器）在发起 TLS 握手（ClientHello）时，携带的加密套件顺序、扩展字段排列都不一样。网络识别设备只要抓一下握手包特征，就能分辨出“这个连接是 Go 写的代理程序发起的，不是正常 Chrome 浏览器”。
   - 于是现代内核（包括 Mihomo 和 Xray）引入了 **uTLS**，在配置里写上一句 `client-fingerprint: chrome`（或 `firefox`、`safari`、`randomized`），代理客户端发出的 TLS 握手包就会一比一模拟真实浏览器的指纹，把破绽彻底堵死。
4. **多路复用（Mux / `smux`）：千万别乱开的“双刃剑”**：
   - 有些折腾党喜欢在配置里手动给所有节点强行加上 `smux: enable: true`，以为开了多路复用网速就能翻倍。老玩家劝你冷静：**如果节点本身是延迟极低的 Shadowsocks 专线，开启适度多路复用确实能减少频繁建连的开销；但如果你的节点是 VLESS Vision、Hysteria2 或者本来就跑在丢包较高的跨海公网上，强行开 TCP 多路复用反而会制造灾难性的“套娃队头阻塞”**——一条底层的 TCP 连接里塞了二十个网页标签页，只要丢了一个包，二十个标签页同时卡死！所以除非你明确知道自己在干什么，否则保持默认关闭即可。

---

## 五、需要为了不同协议装一堆软件吗？Mihomo 内核一套通吃

退回五六年前，这确实是个让人头疼的事。那时候跑 Shadowsocks 要开一个小飞机客户端，跑 VMess 要开 v2rayN，跑 Trojan 要找单独的 GUI，后来 Hysteria 刚出来时还得自己写 JSON 开个黑框命令行窗口挂在后台。几个软件互相抢 1080/7890 端口、互相改写系统代理，把无数人折腾得怀疑人生。

好消息是，**现在你完全不需要为了任何一种协议去多装第二个软件了！**

目前 Clash 生态已经全面演进到了 **Mihomo（原 Clash.Meta）内核**时代（详细前世今生可看 [Mihomo 内核详解](/clients/mihomo/) 和 [什么是 Clash](/guide/what-is-clash/)）。Mihomo 内核原生内置了对上述**全部六大主流协议**的完整支持。不管你的订阅里同时混杂了 Shadowsocks-2022、Trojan、VMess、VLESS Reality、Hysteria2、TUIC 还是 WireGuard，只要用一套现代客户端导入，全部开箱即用，还能放在同一个策略组里统一测速和按规则分流！

看一眼 Mihomo YAML 里同时写 VLESS Reality 和 Hysteria2 节点有多干净直观（完整语法可以参考 [Clash YAML 配置基础](/config/yaml/)）：

```yaml
proxies:
  # 现代 VLESS + XTLS-Vision + Reality 节点示例
  - name: "美国-公网直连-Reality"
    type: vless
    server: 198.51.100.10
    port: 443
    uuid: 11111111-2222-3333-4444-555555555555
    network: tcp
    tls: true
    udp: true
    flow: xtls-rprx-vision
    servername: www.microsoft.com
    reality-opts:
      public-key: "your-reality-public-key"
      short-id: "a1b2c3d4"
    client-fingerprint: chrome

  # 现代 Hysteria2 弱网提速节点示例
  - name: "日本-弱网加速-Hy2"
    type: hysteria2
    server: 203.0.113.20
    port: 443
    password: "your-hy2-password"
    up: "50 Mbps"
    down: "200 Mbps"
    sni: example.com
    udp: true
```

这里顺便给所有新手和老用户一个非常实在的避坑提醒：**千万不要再去第三方下载站找已经停止维护的老版 Clash for Windows（CFW）或者早期原版 Clash 内核！** 老内核早在 2023 年底就已经彻底定格，根本不认识 VLESS Reality、Shadowsocks-2022、Hysteria2 和 TUIC，导入现代订阅只会直接报 `unsupported proxy type` 或者闪退（遇到这类报错可以对照 [客户端内核报错排查](/troubleshooting/client-core-errors/) 处理）。

直接按你的设备平台选一款正在活跃更新的现代客户端即可：
- **Windows 用户**：推荐 Clash Verge Rev、FlClash 或 Clash Party，安装与上手步骤看 [Windows Clash 使用教程](/guide/windows-guide/)。
- **macOS 用户**：同样推荐 Clash Verge Rev、FlClash 或 Clash Party，配置细节看 [macOS Clash 使用教程](/guide/macos-guide/)。
- **Android 用户**：推荐 Clash Meta for Android（CMFA）或 FlClash，操作流程看 [Android Clash 使用教程](/guide/android-guide/)。
- **iOS 用户**：App Store 生态下的 Shadowrocket（小火箭）、Stash、Loon 均已完整支持以上主流新协议，选型与导入方法看 [iOS 代理客户端使用指南](/guide/ios-clients-guide/)。

把客户端内核升级到位，再把每个协议的脾气摸清楚，不管以后订阅列表里冒出 `SS-2022`、`Trojan`、`Reality` 还是 `Hy2`，你都能一眼看穿背后的门道，按自己的真实网络环境挑出最稳、最顺手的那一条。
