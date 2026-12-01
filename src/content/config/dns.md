---
title: "Clash DNS 配置原理：Fake-IP、Redir-Host 与防污染实战"
description: "彻底讲透 Clash / Mihomo 的 DNS 工作机制：拆解国内 CDN 绕路与海外 DNS 污染根源，深度对比 Fake-IP（198.18.0.0/16）与 Redir-Host 原理及延迟，逐项解析 default-nameserver、respect-rules、proxy-server-nameserver 与 fake-ip-filter，附生产级覆写 YAML 与防泄漏验证方法。"
category: "订阅配置"
subcategory: "DNS 配置"
tags: ["DNS", "Fake-IP", "Redir-Host", "防泄漏", "Mihomo", "DNS 污染"]
pubDate: 2026-12-01
updatedDate: 2026-12-01
order: 3
keywords: ["Clash DNS 配置", "Clash Fake-IP", "DNS 污染解决", "Mihomo DNS 配置", "respect-rules", "fake-ip-filter", "DNS 泄漏检测"]
platforms: ["Windows", "macOS", "Linux", "OpenWrt"]
quickAnswer: "在 Clash / Mihomo 中，DNS 模块的核心目标是让国内域名通过国内加密 DNS（DoH/DoT）就近拿到最优 CDN IP，同时杜绝海外域名在本地明文查询引发污染或泄漏。Fake-IP 模式通过立即返回 198.18.0.0/16 虚拟占位 IP 并交由远端节点解析，实现极低首包延迟与天然防泄漏，是目前桌面 TUN 与软路由的主流首选。"
relatedLinks:
  - title: "技术百科：DNS 是什么？"
    href: "/wiki/dns/"
  - title: "Clash TUN 模式与系统代理有什么区别？"
    href: "/config/tun-mode/"
  - title: "Clash YAML 配置基础知识"
    href: "/config/yaml/"
  - title: "Clash DNS 异常与无法解析排查指南"
    href: "/troubleshooting/dns-issues/"
faqs:
  - q: "为什么开了 Fake-IP 后，在命令行 ping google.com 返回的是 198.18.x.x，而且延迟不到 1ms？"
    a: "这是完全正常的现象。198.18.0.0/15 是 RFC 2544 保留的基准测试网段，Mihomo 用它作为域名占位符，0 毫秒响应本地 ping 并不代表节点真实延迟。真正建立 TCP/UDP 连接时，内核会把该虚拟 IP 还原成原始域名并交由远程代理节点解析连接。"
  - q: "开了 Clash 代理后，为什么国内的 B 站、淘宝或者下载软件反而变慢了？"
    a: "除了误开全局模式之外，最常见的原因就是 DNS 分流没做好——把国内域名发给了海外 DNS（比如 Google 8.8.8.8 或 Cloudflare 1.1.1.1）去解析，导致国内网站给你分配了海外或跨省的高延迟 CDN 节点。用 nameserver-policy 把国内域名交给阿里/腾讯 DoH 就近解析即可解决。"
  - q: "为什么配置里加了 respect-rules: true 之后，整个代理直接瘫痪连不上网？"
    a: "十有八九是因为你漏配了 proxy-server-nameserver。开启 respect-rules: true 后，DNS 查询本身也会走代理规则；如果不单独指定 proxy-server-nameserver 用国内 DNS 去解析你的机场节点域名，就会陷入“连节点前需要查 DNS -> 查 DNS 又要走节点”的死锁。"
  - q: "default-nameserver 和 nameserver 有什么区别？为什么前者只能填 IP？"
    a: "default-nameserver 是专门用来解析 nameserver 里填写的 DoH/DoT 服务器自身域名（比如 doh.pub、dns.alidns.com）的“引导 DNS”。如果 default-nameserver 也填域名，系统就会陷入先有鸡还是先有蛋的死循环，所以它必须填纯 IP（如 223.5.5.5、119.29.29.29）。"
  - q: "为什么明明配好了 Fake-IP，去 ipleak.net 测试还是看到了国内运营商的 DNS？"
    a: "排查两个头号元凶：第一，Chrome 或 Edge 浏览器默认可能开启了「使用安全 DNS（DoH）」，导致浏览器绕过系统和 Clash 自己发了加密查询，去浏览器隐私设置里关掉即可；第二，检查是否开启了 IPv6，如果本机有原生 IPv6 但 Clash 没接管 IPv6 DNS，就会从 IPv6 通道漏出去。"
  - q: "开启 Fake-IP 后，Windows 任务栏右下角网络图标老是显示“无 Internet 访问”小地球怎么办？"
    a: "Windows 系统是通过定期向 msftconnecttest.com 和 msftncsi.com 发起请求来判断有没有联网的。把 +.msftconnecttest.com 和 +.msftncsi.com 加入 dns.fake-ip-filter 放行真实 IP 解析，小地球就会恢复成正常的联网图标。"
  - q: "重启 Clash 内核或者切换订阅后，浏览器里原本开着的网页偶尔打不开、刷新几次才好，是 Fake-IP 的锅吗？"
    a: "是的，因为重启内核后内存里的 Fake-IP 映射表被清空了，浏览器缓存里还留着旧的 198.18.x.x 映射。只要在配置里加上 profile: { store-fake-ip: true }，内核就会把映射表持久化存到本地缓存文件里，重启之后无缝衔接。"
  - q: "什么情况下应该放弃 Fake-IP，改用 Redir-Host 模式？"
    a: "绝大多数桌面用户和软路由都优先用 Fake-IP。只有当你在跑某些极其挑剔真实 IP 的专业网络诊断工具、特殊的企业内网客户端、或者不想维护 fake-ip-filter 且对延迟不敏感时，才考虑切到 Redir-Host，同时要配合完善的国内/海外分流策略防污染。"
sources:
  - name: "Mihomo DNS 官方配置文档"
    url: "https://wiki.metacubex.one/config/dns/"
  - name: "RFC 2544 基准测试保留网段说明"
    url: "https://datatracker.ietf.org/doc/html/rfc2544"
---

折腾代理工具时间长了，你会发现一个挺有意思的现象：很多用户花大价钱买了不错的机场，面板测速清一色 30ms、40ms，可真正用起来总觉得浑身别扭——打开海外网页前总要白屏愣神两三秒才突然刷出来；明明开了规则分流，看个 B 站或者刷淘宝反而转圈加载；更离谱的是，去隐私检测网站跑个测试，页面上赫然躺着自己本地电信或联通的宽带运营商 IP。

如果你也有过类似的体感，别急着骂机场或者换节点，**八成是你的 DNS 配置没调顺**。

在纯浏览器+系统代理的时代，浏览器会把域名原封不动丢给代理节点，DNS 模块的存在感确实很低；但只要你打开了 [TUN 模式](/config/tun-mode/)，或者在家里挂了 OpenWrt 软路由，DNS 就是整套网络分流系统的咽喉。如果你对域名解析的基本概念还比较模糊，可以先花两分钟看一眼 [DNS 技术百科](/wiki/dns/)；下面咱们直接切入实战，把代理环境里的 DNS 污染、CDN 绕路、Fake-IP 与 Redir-Host 底层原理、Mihomo 核心字段以及怎么动手抓包验证防泄漏，一次讲透。

---

## 一、为什么代理环境 DNS 配不好，就会翻车？

普通上网环境里，DNS 只需要干一件事：把你输入的网址翻译成一个 IP 地址。但在代理分流环境下，DNS 干的其实是两份互相拧巴的活，稍微配歪一点，立马就会掉进下面两个经典大坑里。

### 大坑 1：海外域名在本地明文查询，惨遭 DNS 污染与泄漏

当你访问一个海外网站时，如果系统通过传统的 UDP 53 端口把明文域名查询发给了本地运营商 DNS（甚至哪怕你手动填了 `8.8.8.8`，只要还是走本地宽带明文 UDP 53 端口发出去），数据包在半路上就会被直接拦截并抢答，返回一个风马牛不相及的假 IP（这就是 **DNS 污染 / 劫持**）。

更麻烦的是，哪怕你最终流量走的是代理节点，只要你的电脑在发起连接前先在本地明文查了一次海外域名的 IP，运营商侧就已经记录下了你的解析意图——这就是俗称的 **DNS 泄漏（DNS Leak）**。如果你是在用一些对地区和隐私环境极其敏感的海外服务（比如部分 AI 平台、跨境电商店铺后台、海外金融账户），DNS 泄漏往往会直接触发风控弹窗。

### 大坑 2：国内域名发给了海外 DNS，引发“国内 CDN 绕路”

很多新手被 DNS 污染坑怕了，心想：“那我干脆一刀切，把所有 DNS 全改成 Google 的 `8.8.8.8` 或者 Cloudflare 的 `1.1.1.1`，再全走代理发出去不就绝对干净了吗？”

听起来很机智，实际用起来直接灾难现场。

国内的 B 站、淘宝、抖音、微信、Steam 国区下载服务器，全都在全国各地铺了密密麻麻的 **CDN 边缘节点**。当你用国内 DNS（比如阿里 `223.5.5.5` 或腾讯 `119.29.29.29`）去查 `bilibili.com` 时，DNS 服务器知道你在“江苏电信”或“广东联通”，就会精准给你分配一台就在你省内、延迟只有 10ms 的同网段 CDN 节点 IP。

可一旦你把 `bilibili.com` 拿去问美国或新加坡的海外 DNS，海外 DNS 只看到请求来自海外代理节点，压根不知道你在国内哪个省，于是客客气气给你返回了一个**新加坡、香港或者国内跨运营商的高延迟边缘 IP**。哪怕你的 `rules` 里明明写了 `bilibili.com` 走 `DIRECT` 直连，你的电脑也得顶着本地宽带跨洋去连一台新加坡的 B 站服务器——千兆宽带硬生生看成了 480P 卡顿幻灯片！

所以，代理环境里配 DNS 的终极目标其实就一句话，记牢了绝对不会迷路：
> **国内域名交给国内加密 DNS（DoH / DoT）就近拿最优 CDN IP；海外域名绝不在本地裸奔查询，直接交给代理节点远端（或走代理通道的海外加密 DNS）解析。**

---

## 二、核心机制对决：Fake-IP（`198.18.0.0/16`）vs Redir-Host

看懂上面那个矛盾之后，再来看 Clash / Mihomo 提供的两种增强 DNS 模式——`fake-ip` 和 `redir-host`，你就能瞬间明白设计师当年为什么要折腾出 `198.18.x.x` 这么个“假 IP”机制了。

### 1. `fake-ip` 模式到底是怎么跑的？

假设你现在开了 TUN 模式和 `enhanced-mode: fake-ip`，在浏览器敲下 `https://github.com` 按回车，后台在几毫秒内发生了下面五步：

1. **浏览器问 IP**：浏览器向系统发起 DNS 请求：“请问 `github.com` 的 IP 是多少？”请求被 Mihomo 内置 DNS 拦截下来。
2. **0 毫秒发“虚拟号牌”**：Mihomo **压根不联网去查真实 IP**，直接从 `198.18.0.0/16` 这个专门预留给测试用的保留网段里随手挑一个空闲 IP（比如 `198.18.0.23`）塞回给浏览器，同时在自己内存的小本本里记上一行：`198.18.0.23 <==> github.com`。
3. **浏览器发起连接**：浏览器拿到 `198.18.0.23` 后欢天喜地地发起 TCP 握手，数据包被路由表拐进 TUN 虚拟网卡。
4. **内核按号牌还原域名**：Mihomo 在虚拟网卡入口一看：“哟，目标 IP 是 `198.18.0.23`，查一下内存小本本，原来你想去 `github.com`！”
5. **分流决定去哪解析**：
   - 跑一遍你的 `rules` 分流规则，命中了代理策略组。Mihomo **直接把域名 `github.com` 加密塞进代理隧道发给海外节点**，让海外节点在当地直接解析并连接！你的本地网络从头到尾连一次海外 DNS 都没查过，**0 本地延迟 + 0 污染 + 0 泄漏**。
   - 如果刚才访问的是 `taobao.com`，规则命中了 `DIRECT` 直连，Mihomo 这时候才去问你配好的国内加密 DNS 拿到真实的国内最优 CDN IP，然后直接走本地宽带连出去。

### 2. `redir-host` 模式是怎么跑的？

`redir-host` 的思路比较传统：浏览器问 `github.com` 时，Mihomo **必须先老老实实联网向配置的 DNS 服务器查询出真实的 IP**（为了防污染，还得同时查国内外 DNS、比对 GeoIP 判断结果干不干净），拿到真实 IP 后先在内存记下 `真实 IP <==> github.com`，再返回给浏览器。浏览器拿到真实 IP 发起连接，进入 TUN 网卡后再反查域名去匹配规则。

### 3. 全维度实战对比

| 对比维度 | `fake-ip`（现代桌面与软路由首选） | `redir-host`（传统兼容模式） |
| :--- | :--- | :--- |
| **首包响应延迟** | **极低**（本地 0ms 立即返回占位 IP，海外解析由远端节点一步到位） | **较高**（浏览器发包前必须先苦等一次完整的真实 DNS 联网查询） |
| **防 DNS 泄漏与污染** | **天然拉满**（海外域名根本不在本地发起真实解析） | 依赖复杂的 `fallback` 过滤规则，配不好极易泄漏或拿到污染 IP |
| **配置维护难度** | 清爽直观，只需维护一份 `fake-ip-filter` 排除少数特殊域名 | 需要仔细调教国内外 DNS 组和 `fallback-filter`，容错率低 |
| **`ping` / `nslookup` 表现** | 返回 `198.18.x.x`，ping 延迟 <1ms（仅代表本地内核响应） | 返回真实公网 IP，ping 延迟反映本地直连延迟 |
| **特殊软件兼容性** | 极少数需要真实 IP 的场景（STUN、P2P、局域网发现、校时）需加白名单 | 拿到的是真实 IP，对网络诊断工具和冷门软件兼容性略好 |
| **内核重启后的小瑕疵** | 重启内核会清空内存映射，需配 `store-fake-ip: true` 持久化防断连 | 不存在占位 IP 过期问题 |

结论非常明确：**2026 年的今天，无论你是 Windows/macOS 跑 Clash Verge Rev 开 TUN，还是家里跑 OpenWrt 软路由，无脑首选 `fake-ip` 模式**。它省掉的那几十上百毫秒的 DNS 往返时间，在刷网页加载几十个第三方资源时叠加起来，体感就是肉眼可见的“秒开”和“跟手”。

---

## 三、Mihomo `dns` 核心字段逐项详解（不再盲抄配置）

网上流传着很多五花八门的 Clash DNS 配置，动辄贴七八十行，里面塞了一堆早就被淘汰的老写法或者互相打架的字段。咱们把 Mihomo 里真正起决定作用的六个核心字段逐个拆明白，以后你自己看任何配置一眼就能分辨好坏。

### 1. `default-nameserver`（引导 DNS——只能填纯 IP！）

这是新手误解最深的字段，名字叫“默认 DNS”，很多人以为平时上网全靠它解析。**大错特错！**

当你把主 `nameserver` 写成加密的 DoH 地址，比如 `https://doh.pub/dns-query` 或 `https://dns.alidns.com/dns-query` 时，电脑压根不知道 `doh.pub` 的 IP 是多少，总得先找个人问一下吧？`default-nameserver` 干的**唯一一件事**，就是把你配置里写着的那些 DoH / DoT 服务器自身的域名翻译成 IP。

正因如此，**`default-nameserver` 里面绝对只能填纯 IP 地址**（比如 `223.5.5.5`、`119.29.29.29`），千万别往里塞域名，不然内核直接原地死循环报错。

### 2. `proxy-server-nameserver`（代理节点域名专用 DNS）

翻开你的机场订阅文件看看 `proxies:` 区块，99% 的节点 `server:` 字段填的都不是纯 IP，而是类似 `hk01.example-airport.com` 这样的中转域名。

Mihomo 启动后要去连这个节点，必须先把节点域名解析成真实 IP。以前老内核没有单独区分，节点解析混在普通 `nameserver` 里；现在 Mihomo 专门拆出了 `proxy-server-nameserver` 字段。把它设为稳定可靠的国内加密 DNS（比如腾讯 DoH 和阿里 DoH），就能保证**哪怕你把业务 DNS 全部改成走代理通道，节点自身依然能稳稳解析出来，永不死锁**。

### 3. `nameserver` 与 `nameserver-policy`（精准按域名分流 DNS）

- **`nameserver`**：主力 DNS 列表，凡是没被 `nameserver-policy` 单独点名的域名，都会发到这里解析。
- **`nameserver-policy`**：现代 Mihomo 最优雅的分流利器！你可以直接在这里按域名后缀或 `geosite` 标签指定“谁归谁管”。

比如这样写：
```yaml
  nameserver-policy:
    "geosite:cn,private":
      - https://doh.pub/dns-query
      - https://dns.alidns.com/dns-query
    "geosite:geolocation-!cn":
      - https://dns.google/dns-query
      - https://cloudflare-dns.com/dns-query
```
意思一目了然：明确属于国内网站和内网的域名，直接走腾讯、阿里 DoH 就近拿国内 CDN；明确属于海外的域名，走 Google / Cloudflare DoH（配合下面的 `respect-rules: true` 走代理通道出去）。再也不用像几年前那样去折腾绕脑子的 `fallback` + `fallback-filter` 猜谜游戏了。

### 4. `respect-rules: true`（让 DNS 请求也听分流规则指挥）

这是 Mihomo 非常硬核的一个开关。默认情况下（`false`），Mihomo 发往 `nameserver` 的 DNS 查询全部走本地直连。可问题来了——在国内宽带环境下，你直接连 `https://dns.google/dns-query` 和 `https://cloudflare-dns.com/dns-query` 基本都是超时连不上的！

把 `respect-rules` 设为 `true` 之后，Mihomo 在向 `dns.google` 发查询时，会先拿 `dns.google` 去跑一遍你的 `rules` 分流规则，发现它属于海外域名，于是**自动通过你的代理节点把这条加密 DNS 查询发出去**；而向 `doh.pub` 发查询时命中国内直连，直接走本地宽带发出去！

**血泪避坑提示**：只要你把 `respect-rules` 改成了 `true`，**必须、一定、千万要同时配置 `proxy-server-nameserver`**！否则连代理节点域名时触发 `respect-rules`，会出现鸡生蛋蛋生鸡的无限死循环，整机直接断网。

### 5. `fake-ip-filter`（Fake-IP 白名单豁免）

虽然 `fake-ip` 好用，但现实世界里总有那么几类域名必须拿到真实 IP 才能正常工作，把它们塞进 `fake-ip-filter` 里，Mihomo 遇到它们就会自动绕开 `198.18.x.x`、老老实实返回真实解析结果：

- **局域网与本地发现**：`*.lan`、`*.local`、`*.localhost`（保障 AirDrop、mDNS、局域网打印机和内网 NAS 域名正常访问）。
- **系统时间同步（NTP）**：`time.*.com`、`ntp.*.com`、`*.ntp.org.cn`（防止系统校时不准，前面提过系统时间差超过 90 秒会导致 VMess/VLESS/TLS 全线连不上）。
- **操作系统联网状态检测**：`+.msftconnecttest.com`、`+.msftncsi.com`（解决 Windows 任务栏老是误报“无 Internet 访问”小地球）。
- **特定国内软件与登录回调**：`localhost.ptlogin2.qq.com`（QQ 快捷登录网页一键授权必须用真实本地回环）、`+.stun.*.*`（语音通话和联机游戏 P2P 打洞）。
- **你自己的公司内网私有域名**：比如 `*.corp.mycompany.com`。

### 6. `ipv6: false` 与 `use-system-hosts: true`

- **`dns.ipv6: false`**：除非你非常清楚自己整套宽带、路由器和机场节点都完美支持 IPv6 双栈，否则我强烈建议在 `dns` 模块里把 `ipv6` 设为 `false`。很多家庭宽带虽然分了 IPv6 地址，但海外 IPv6 路由绕路极严重或者根本不通，开了 `dns.ipv6: true` 会让软件优先去试连超时卡死的 AAAA 记录，网页白白卡顿好几秒。
- **`use-system-hosts: true`**：如果你是程序员，平时喜欢在 Windows 的 `C:\Windows\System32\drivers\etc\hosts` 或 macOS/Linux 的 `/etc/hosts` 里手动绑测试环境域名，务必加上这一行，否则 Mihomo 的内置 DNS 会直接无视你的系统 `hosts` 文件。

---

## 四、一份拿来就能用的生产级 Mihomo DNS 覆写 YAML 模板

下面这份模板是我自己在 Windows / macOS 桌面端和家里软路由上长期稳定运行的版本，兼顾了**国内 CDN 就近极速、海外零污染防泄漏、代理节点永不死锁、以及常见系统与局域网兼容性**。

你可以直接把它粘贴到 Clash Verge Rev 的 **「订阅 -> 全局扩展配置（Merge）」** 里使用（怎么打开 Merge 覆写如果不熟，回顾第一篇 [Clash YAML 配置与 Merge 实战](/config/yaml/)）：

```yaml
# ==========================================================
# Mihomo 生产级防污染 / 防绕路 DNS 覆写模板（Fake-IP）
# 适用：Clash Verge Rev 全局扩展配置（Merge）或独立配置
# ==========================================================

# 持久化 Fake-IP 映射表，防止重启内核后已打开网页瞬间断连
profile:
  store-selected: true
  store-fake-ip: true

dns:
  enable: true
  prefer-h3: false
  use-hosts: true
  use-system-hosts: true
  # 允许代理环境下的 DNS 查询遵循 rules 分流规则（务必搭配 proxy-server-nameserver）
  respect-rules: true
  listen: 0.0.0.0:1053
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  fake-ip-filter-mode: blacklist

  # 1. 引导 DNS：仅用于解析下方 DoH 服务器自身域名，必须为纯 IP
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29

  # 2. 机场节点域名专用 DNS：与业务解析彻底隔离，防 respect-rules 死锁
  proxy-server-nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query

  # 3. 兜底主力 DNS（未命中下方策略时使用）
  nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query

  # 4. 按域名精准分流 DNS（需内置 geosite.dat，Verge Rev 默认自带）
  nameserver-policy:
    "geosite:cn,private":
      - https://doh.pub/dns-query
      - https://dns.alidns.com/dns-query
    "geosite:geolocation-!cn":
      - https://dns.google/dns-query
      - https://cloudflare-dns.com/dns-query

  # 5. Fake-IP 排除名单（这些域名返回真实 IP，保障校时、局域网与联网检测）
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "*.localhost"
    - "localhost.ptlogin2.qq.com"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
    - "time.*.com"
    - "time.*.gov"
    - "time.*.edu.cn"
    - "time.*.apple.com"
    - "ntp.*.com"
    - "*.ntp.org.cn"
    - "+.pool.ntp.org"
    - "+.stun.*.*"
    - "+.stun.*.*.*"
    - "+.stun.*.*.*.*"
    - "stun.l.google.com"
    - "+.market.xiaomi.com"
    # 如果有公司内网私有域名，取消下面注释并替换
    # - "*.corp.mycompany.com"
```

**贴心小提示**：如果你的机场订阅非常老旧，规则里没放 `dns.google` 或 `cloudflare-dns.com` 走代理，可以在同一个 Merge 文件的 `prepend-rules` 里顺手补两条：
```yaml
prepend-rules:
  - DOMAIN,dns.google,节点选择
  - DOMAIN,cloudflare-dns.com,节点选择
```
（记得把 `节点选择` 换成你当前订阅里真实的代理组名），这样就能确保 `respect-rules: true` 100% 把海外 DoH 查询稳稳送进代理隧道。

---

## 五、老玩家才懂的三个 DNS 进阶暗坑

很多朋友照着模板配完，平时上网已经飞快了，但偶尔还是会遇到一些反直觉的小毛病。下面这三个进阶细节，网上的入门教程几乎不会提，但真正折腾久了迟早都会撞上。

### 暗坑 1：开了 Fake-IP，为什么 `GEOIP,CN,DIRECT` 还是会触发真实 DNS 解析？

不少人的理解是：“只要开了 `fake-ip`，海外域名就绝对不会在本地解析。”——**这句话只对了一半。**

如果你的规则在前面通过域名规则（比如 `DOMAIN-SUFFIX` 或 `RULE-SET`）直接命中了代理策略组，内核确实压根不需要查它的真实 IP，直接把域名扔给远端节点就完事了。

但假设今天你访问了一个极其冷门的新海外小站 `new-startup.io`，它既不在你的代理域名列表里，也不在国内域名列表里。请求一路顺着 `rules` 往下滑，最终撞上了倒数第二行的 `GEOIP,CN,DIRECT`！这时候 Mihomo 犯难了：“我手里只有个域名，怎么知道它的 IP 在不在中国大陆？”于是内核**被迫停下来，在本地向你的 DNS 模块发起一次真实的域名解析**，拿到 IP 去查 GeoIP 数据库，确认不是国内 IP 后，才放行给最后一行的 `MATCH,节点选择`。

看明白这个过程，你就瞬间懂了为什么我们在上面的模板里，明明已经开了 `fake-ip`，却依然费心配置了 `nameserver-policy` 和 `respect-rules: true`：就是为了给这种“掉进 `GEOIP` 兜底环节的冷门域名”加上最后一道双保险，防止它在这一步裸奔发往国内 DNS 引发泄漏或拿到污染 IP。

### 暗坑 2：DoH、DoT 和 DoQ（`prefer-h3`）到底选哪种协议更稳？

Mihomo 支持的加密 DNS 协议五花八门，常见的有：
- **DoH（DNS over HTTPS）**：`https://doh.pub/dns-query`，走标准 HTTPS 443 端口，伪装性最好、穿透企业防火墙能力最强，也是最推荐的主力协议。
- **DoT（DNS over TLS）**：`tls://dot.pub:853`，独立 853 端口，握手开销比 DoH 略小，但在部分公司内网或校园网里 853 端口经常被直接封杀。
- **DoQ / DoH3（基于 QUIC / HTTP3）**：在配置里把 `prefer-h3` 设为 `true` 就会优先尝试 HTTP/3。

很多新手喜欢把 `prefer-h3` 改成 `true` 觉得“新协议肯定更快”。但在国内实际宽带环境下，三大运营商对 UDP（尤其是跨省和出海 UDP）的 QoS 限速与随机丢包非常普遍，开着 `prefer-h3: true` 经常出现前十分钟飞快、晚高峰突然间歇性解析超时三秒的怪病。老老实实保持 `prefer-h3: false`，用基于 TCP 的标准 DoH，才是真正省心稳妥的方案。

### 暗坑 3：改完 DNS 配置立刻去测，为什么感觉完全没变化？

这简直是群里每周都要上演一遍的“灵异事件”：明明按教程改好了 YAML、也关掉了浏览器安全 DNS，结果打开网页或者去测泄漏，出来的还是旧结果！

原因特别朴素：**操作系统和浏览器为了提速，都自带了一层本地 DNS 缓存**。你刚刚访问过的域名，系统在几分钟到几小时内压根不会再去问 Clash，直接从缓存里把旧 IP 拿出来用了。

每次调完 DNS 配置或者切换 `fake-ip` / `redir-host` 模式后，养成顺手清一次缓存的好习惯：

- **Windows（PowerShell / CMD）**：
  ```powershell
  ipconfig /flushdns
  ```
- **macOS（终端）**：
  ```bash
  sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder
  ```
- **Chrome / Edge 浏览器内部缓存**：地址栏直接输入 `chrome://net-internals/#dns`（Edge 输入 `edge://net-internals/#dns`），点一下页面上的 **「Clear host cache」**，再切到旁边的 Sockets 标签点一下 **「Flush socket pools」**，刷新网页立竿见影。

### 暗坑 4：软路由玩家用 AdGuardHome + Clash 套娃时，谁放前面？

不少在家里玩 OpenWrt 软路由的朋友，喜欢同时挂上 AdGuardHome 去广告再配合 OpenClash / Mihomo 分流，结果经常配成死循环或者把国内 CDN 全整废了。老玩家的稳妥拓扑顺序只有两条路：
- **最推荐（AdGuardHome 在前，Mihomo 在后）**：局域网设备把 DNS 指向 AdGuardHome（53 端口），AdGuardHome 先干掉广告域名，剩下的合法域名全部转发给 Mihomo 的 DNS 监听端口（比如 `127.0.0.1:1053`）。这样广告统计能精准看到局域网里每台设备的真实内网 IP，而且不会破坏 Mihomo 的 Fake-IP 映射表。
- **千万别把 Mihomo 的上游设回 AdGuardHome 再让 AdGuardHome 指回 Mihomo**：一旦形成闭环，路由器 CPU 五秒内直接飙到 100%，全屋立刻断网。另外在 AdGuardHome 里给国内域名做分流时，记得关闭“乐观缓存”里可能冲突的旧记录，或者干脆让 AdGuardHome 只管去广告，解析分流全权交给 Mihomo 负责，省心十倍。

---

## 六、实操验真：如何用命令行、抓包与在线工具验证有没有 DNS 泄漏？

配置贴进去、清完缓存生效之后，千万别凭玄学感觉“好像变快了”，老玩家的习惯一定是**亲自验一遍真伪**。下面这套验证流程，花两分钟就能把你的 DNS 健康度摸得一清二楚。

### 第一步：命令行测 `nslookup` / `dig` 与 `curl`，确认 Fake-IP 接管生效

打开你的终端（Windows 打开 PowerShell，macOS/Linux 打开 Terminal），依次敲下面几条命令：

```bash
# 1. 测试海外域名：应该立刻返回 198.18.x.x
nslookup www.google.com

# 2. 测试在 fake-ip-filter 里的白名单域名：应该返回真实公网 IP
nslookup time.windows.com

# 3. 用 curl -v 观察真实连接握手细节（看 Trying 后面的 IP）
curl -I -v https://www.google.com --max-time 5
```

如果你看到 `www.google.com` 返回了类似 `198.18.0.12` 的虚拟地址，且 `curl -v` 显示 `Trying 198.18.0.12:443...` 后迅速完成 TLS 握手返回 `200 OK` 或 `301`，说明 Mihomo 的 Fake-IP 已经牢牢接管了系统 DNS 并成功交由远端节点解析；同时 `time.windows.com` 返回的是正常的真实公网 IP（不是 `198.18.x.x`），说明你的 `fake-ip-filter` 也在正常工作。

macOS 用户还可以额外敲一条 `scutil --dns | head -n 25`，确认当前主解析器已经指向了 `198.18.0.2`；如果想进一步抓包排查系统底层到底有没有流氓进程偷偷往物理网卡发明文 53 端口包，在 macOS 或 Linux 终端里直接跑一句：

```bash
sudo tcpdump -i any -n port 53
```

跑着这条命令，同时在浏览器里疯狂打开几个海外网站。正常情况下，如果 TUN 的 `dns-hijack` 和 `fake-ip` 工作完美，你应该**完全看不到**发往运营商 IP（比如 `114.114.114.114` 或宽带拨号分配的本地 DNS）关于 `google.com`、`openai.com` 的明文请求包。一旦抓包界面里刷出了海外域名的明文 53 端口外发记录，就说明有程序绕过了劫持，需要重点检查 TUN 路由或网卡设置。

### 第二步：在客户端面板里抓“偷跑包”和核对国内 CDN

打开 Clash Verge Rev 左侧的 **「连接（Connections）」** 页面：
1. **查国内 CDN 有没有绕路**：打开 B 站随便点开一个视频，在连接列表里搜索 `bilivideo` 或 `bilibili`，点开详情看看它匹配到的规则是不是 `DIRECT`，以及目标 IP 归属地是不是你本地或邻近省份的国内运营商 IP。如果是新加坡或香港 IP，说明国内域名被错误地交给海外 DNS 解析了。
2. **查有没有程序绕过 DNS 劫持**：在连接面板搜索 `:53`，看看有没有什么流氓软件在偷偷往运营商 IP 或明文 `8.8.8.8:53` 发直连数据包。如果有，检查你的 TUN 模式里有没有开启 `dns-hijack: ["any:53", "tcp://any:53"]`。

### 第三步：在线 DNS 泄漏检测网站终极体检

打开浏览器，访问下面任意一个老牌权威检测站：
- `https://ipleak.net/`（最直观，同时测出口 IP、DNS 和 WebRTC）
- `https://browserleaks.com/dns`
- `https://www.dnsleaktest.com/`（点 **Extended test** 深度测试）

**重点来了——很多新手看检测结果容易自己吓自己，我教你正确判读：**

- **合格表现**：在 `DNS Address` 一栏里，列出来的全是**你当前代理节点所在国家/地区的海外 DNS**（比如 Google Public DNS、Cloudflare、或者你节点落地机房的 ISP DNS），**绝不出现任何中国大陆运营商（China Telecom / China Unicom / China Mobile）或你本地省市的名字**。这就证明海外域名零泄漏！
- **翻车表现（发生了真实泄漏）**：检测结果里明晃晃地出现了 `China Telecom`、`China Unicom`、`AliDNS` 或 `DNSPod`。

如果真测出泄漏了，别慌，90% 都是下面这两个罪魁祸首之一：

1. **浏览器自带的“安全 DNS（DoH）”在捣乱**：Chrome 和 Edge 经常在后台默认开启了「使用安全 DNS」，它会直接绕过操作系统的 DNS 设置和 Clash，自己拿 HTTPS 发去查阿里/腾讯 DoH！
   - **关闭方法（Chrome / Edge）**：打开浏览器设置 -> **隐私和安全** -> **安全** -> 往下滑找到 **「使用安全 DNS」** -> **直接关闭这个开关**。关完刷新 `ipleak.net` 再测，运营商 DNS 瞬间消失！
2. **系统 IPv6 漏网**：如果你家里宽带下发了原生 IPv6 地址，而你的代理配置里关了 IPv6 或者节点不支持 IPv6，部分系统和浏览器会偷偷通过 IPv6 DNS 把解析请求漏出去。可以在电脑网络适配器里临时取消勾选「Internet 协议版本 6 (TCP/IPv6)」，或者在 Mihomo 配置里把 `tun.route-exclude-address` 外的 IPv6 做好接管与拦截。

---

## 七、遇到诡异解析报错？这样顺藤摸瓜

把这一篇连同前面两篇 [YAML 配置基础](/config/yaml/) 和 [TUN 模式原理与共存](/config/tun-mode/) 串起来看，整套 Clash / Mihomo 客户端从上到下的底层脉络你就全打通了：

- **规则决定了流量去哪**（`yaml.md`）
- **TUN 决定了哪些软件的流量能被抓进来**（`tun-mode.md`）
- **DNS 决定了抓进来的流量能不能又快又干净地找到目的地**（本篇）

万一实际折腾过程中还是遇到了比如“微信图片刷不出来”、“特定公司内网域名解析不到”、“退出客户端后全网断连”这类偏门故障，可以直接去翻专项排错手册 [Clash DNS 异常与无法解析排查指南](/troubleshooting/dns-issues/)，照着报错症状对号入座就能快速搞定。
