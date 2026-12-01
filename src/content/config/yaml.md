---
title: "Clash YAML 配置基础知识：看懂 proxies、proxy-groups 与 rules"
description: "零门槛吃透 Clash / Mihomo YAML 配置文件：逐行拆解基础端口、DNS、节点（proxies）、策略组（proxy-groups）与分流规则（rules），附四大策略组实战搭配、Verge Rev Merge 覆写模板与语法报错排雷。"
category: "订阅配置"
subcategory: "YAML 配置"
tags: ["YAML", "配置文件", "策略组", "分流规则", "Mihomo", "Clash Verge Rev"]
pubDate: 2026-12-01
updatedDate: 2026-12-01
featured: true
order: 1
keywords: ["Clash YAML 配置", "Clash 配置文件教程", "Clash 规则语法", "Mihomo 配置", "Clash Verge Rev 覆写", "prepend-rules"]
platforms: ["Windows", "macOS", "Linux", "OpenWrt"]
quickAnswer: "一份标准的 Clash / Mihomo YAML 配置文件由五大核心区块构成：基础端口与运行参数（mixed-port / mode）、DNS 模块（dns）、节点定义（proxies）、策略组（proxy-groups）和分流规则（rules）。规则严格按自顶向下首次命中即止的顺序执行，末尾由 MATCH 兜底；自定义规则切忌直接改机场订阅源文件，应通过 Clash Verge Rev 的全局扩展配置（Merge）使用 prepend-rules 注入。"
relatedLinks:
  - title: "Clash TUN 模式与系统代理有什么区别？"
    href: "/config/tun-mode/"
  - title: "Clash DNS 配置原理：Fake-IP、Redir-Host 与防污染实战"
    href: "/config/dns/"
  - title: "Windows 安装与配置 Clash Verge Rev 完整教程"
    href: "/guide/windows-guide/"
  - title: "Clash 内核报错与配置语法异常排查"
    href: "/troubleshooting/client-core-errors/"
faqs:
  - q: "修改机场订阅的 YAML 文件后，下次更新订阅会被覆盖吗？"
    a: "一定会。机场下发的订阅文件本质上是远程拉取的只读快照，只要你点了一次“更新订阅”或触发了定时自动更新，本地直接改过的所有规则、策略组都会被远程文件原样覆盖。正确做法是在 Clash Verge Rev 里用「全局扩展配置（Merge）」或单订阅覆写脚本注入修改。"
  - q: "为什么自己手写 YAML 后客户端一保存就报缩进或语法错误？"
    a: "九成以上是因为混用了 Tab 制表符和空格，或者漏掉了冒号后面的英文半角空格，再不然就是输入法没切英文打出了全角逗号或全角冒号。YAML 强制要求使用纯空格缩进（通常 2 格），绝对不能出现 Tab。"
  - q: "策略组里的 url-test 和 fallback 到底选哪个更稳？"
    a: "如果你手头是一堆水平差不多的普通节点，想省心让内核自动挑延迟最低的，用 url-test 并加上 tolerance: 50 或 80 防止频繁切节点；如果你明确有 1 到 2 个极稳的主力节点，只想在主力挂掉时才切到备用节点，就用 fallback。"
  - q: "为什么我的规则里加了某个域名走代理，实际访问还是走了直连？"
    a: "Clash 规则是从上往下匹配、命中第一条就立刻停止的。请检查你加的规则是不是写在了 GEOIP,CN,DIRECT 或某个更宽泛的直连规则下面，或者检查客户端当前是不是错选了“直连（Direct）”模式。自定义规则建议全部放在 rules 最顶部。"
  - q: "规则末尾的 no-resolve 是干什么用的？什么时候必须加？"
    a: "no-resolve 只用于 IP 类规则（如 IP-CIDR、IP-CIDR6、GEOIP）。加上它之后，如果请求的目标本身是域名，Clash 就会直接跳过这条 IP 规则，不再触发额外的本地 DNS 解析；只有当请求本身就是纯 IP 时才匹配。局域网 IP 段和常见 IP-CIDR 规则建议都加上 no-resolve，能明显减少延迟和 DNS 泄漏。"
  - q: "append-rules 追加的规则为什么常常不生效？"
    a: "因为机场原订阅的 rules 最后一行几乎都有一个 MATCH 兜底规则。append-rules 是把你的规则拼在原列表最末尾，排在了 MATCH 后面，流量走到 MATCH 就已经被拦截走了，根本轮不到你追加的规则。想让自定义规则优先命中，务必使用 prepend-rules 插到最前面。"
  - q: "为什么用 PROCESS-NAME 按软件进程分流在我的电脑上完全没反应？"
    a: "常见原因有两个：一是配置文件里没把 find-process-mode 设为 strict 或 always（设为 off 时内核不会查进程名）；二是进程名写错了——Windows 必须带 .exe 后缀且注意大小写习惯（如 qbittorrent.exe），macOS 和 Linux 则是无后缀的二进制进程名。另外部分套壳软件真正发请求的其实是子进程名。"
  - q: "把 allow-lan 改成 true 给局域网设备共享代理安全吗？"
    a: "在家里自己的路由器内网下开启 allow-lan: true 配合代理端口给手机、PS5 或 Switch 用没问题；但如果你连的是公司内网、学校校园网或者咖啡厅公共 Wi-Fi，千万别裸奔开 allow-lan，否则同网段任何人都能扫到你的 7897 端口蹭你的机场流量，真要开就必须配合 authentication 设置账号密码。"
sources:
  - name: "Mihomo 官方配置参考文档"
    url: "https://wiki.metacubex.one/config/"
  - name: "Clash Verge Rev 覆写配置说明"
    url: "https://www.clashverge.dev/"
---

第一次点开机场订阅生成的 YAML 文件时，十个人里有九个都会头皮发麻——动辄三五千行，满屏英文和密密麻麻的域名、IP 段，滑轮滚半天都见不到底。我当年刚从老版 SS 转到 Clash 的时候，看着那坨配置也是两眼一抹黑，生怕多删一个空格整个代理就瘫痪。

其实完全不用被几千行的体量吓住。把一份复杂的机场配置文件扒开外衣看骨架，里面 90% 的篇幅不过是几十个节点参数和几千条重复格式的规则列表。真正决定整套 Clash / Mihomo 内核怎么听你指挥的，翻来覆去就**五大核心区块**。今天我就按自己折腾了七年软路由和桌面客户端的实战经验，把这五大区块逐行拆碎讲透，顺便把老玩家都在用的策略组嵌套、Merge 覆写模板以及那些气死人的 YAML 语法坑一次性给你排干净。

---

## 一、先看全貌：逐行拆解 Mihomo YAML 五大核心区块

在讲细节之前，先看一份去掉了废话、但五脏俱全的最小可用 Mihomo YAML 配置骨架。把下面这几十行看明白，再去打开任何几千行的机场配置，你一眼就能定位到自己想找的东西：

```yaml
# ==========================================
# 1. 基础端口与全局运行参数
# ==========================================
mixed-port: 7897
allow-lan: false
bind-address: "*"
mode: rule
log-level: info
ipv6: false
unified-delay: true
tcp-concurrent: true
find-process-mode: strict
external-controller: 127.0.0.1:9097
secret: ""

# ==========================================
# 2. DNS 模块（负责域名解析与防污染）
# ==========================================
dns:
  enable: true
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query

# ==========================================
# 3. 代理节点定义（你的流量出口池）
# ==========================================
proxies:
  - name: "HK-IEPL-01"
    type: ss
    server: hk01.example.invalid
    port: 443
    cipher: aes-128-gcm
    password: "your-password-here"
    udp: true

  - name: "JP-BGP-01"
    type: vmess
    server: jp01.example.invalid
    port: 8443
    uuid: "00000000-0000-0000-0000-000000000000"
    alterId: 0
    cipher: auto
    tls: true
    udp: true

# ==========================================
# 4. 策略组（给节点分组和定调度逻辑）
# ==========================================
proxy-groups:
  - name: "节点选择"
    type: select
    proxies:
      - "自动测速"
      - "HK-IEPL-01"
      - "JP-BGP-01"
      - DIRECT

  - name: "自动测速"
    type: url-test
    proxies:
      - "HK-IEPL-01"
      - "JP-BGP-01"
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    tolerance: 50

# ==========================================
# 5. 分流规则（决定每个请求去哪）
# ==========================================
rules:
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - DOMAIN-SUFFIX,openai.com,节点选择
  - DOMAIN-SUFFIX,cn,DIRECT
  - GEOIP,CN,DIRECT
  - MATCH,节点选择
```

看着是不是清爽多了？接下来我们把这五个区块里最关键、最容易踩坑的参数一个个拎出来聊。

### 区块 1：基础端口与全局运行参数

这部分写在文件最顶部，管的是 Clash 内核自己的运行姿态：

- **`mixed-port: 7897`**：强烈建议只用 `mixed-port`（混合端口），它能在一个端口上同时接收 HTTP 和 SOCKS5 两种代理协议，省得像早年配置那样分别写 `port: 7890` 和 `socks-port: 7891`。老玩家可能习惯了以前 Clash for Windows 的 `7890`，而目前主流的 Clash Verge Rev 默认改成了 `7897`，你在命令行配 `http_proxy` 或给浏览器插件填端口时，记得先看一眼客户端设置里的实际端口号，别闭着眼睛写 `7890` 导致连不上。
- **`allow-lan: false`**：是否允许局域网里的其他设备（比如你的手机、iPad、Switch 或 PS5）通过这台电脑的局域网 IP 走代理。在家里自己用可以改成 `true`；但在公司内网、学校宿舍或者咖啡厅公共 Wi-Fi 下，**千万别顺手改成 `true` 还不设密码**。以前就有朋友在公司开了 `allow-lan: true`，结果被人端口扫描扫出来，一个周末给刷掉上百 G 流量。如果真要在公共局域网共享，一定配合 `authentication: ["user:strongpass"]` 加上鉴权。
- **`mode: rule`**：运行模式，一共三个值：
  - `rule`（规则模式）：日常 99% 的时间都用它，国内直连、海外走代理。
  - `global`（全局模式）：所有流量无脑丢给名为 `GLOBAL` 的策略组。很多人以为开全局就是“所有流量走代理”，其实你还得去面板里确认 `GLOBAL` 选的是代理节点而不是 `DIRECT`。
  - `direct`（直连模式）：相当于临时把代理功能架空，全部走本地宽带。
- **`log-level: info`**：日志级别，从详到略依次是 `debug`、`info`、`warning`、`error`、`silent`。平时用 `info` 或 `warning` 就够了；只有在排查“某条规则怎么没生效”或“DNS 到底发给谁了”的时候，才临时切到 `debug`，查完记得改回来，不然日志刷屏既占磁盘又拖慢界面。
- **`unified-delay: true`**：Mihomo 非常实用的一个开关。开启后，面板测速不再只算握手前的纯 TCP 延迟，而是把节点连到测试目标 URL 的真实往返耗时算进去，排除掉“中转机 ping 值 20ms 但落地机早就堵死”的假低延迟。
- **`tcp-concurrent: true`**：当一个域名解析出多个 IP 时，内核同时并发发起 TCP 连接，谁先通就用谁，网页打开的跟手度会明显提升。
- **`find-process-mode: strict`**：决定内核是否去查每个连接是由电脑上哪个进程发出来的。如果你打算用 `PROCESS-NAME` 按软件分流（比如让下载工具强制直连），这个参数必须保持 `strict` 或 `always`；如果是在 OpenWrt 软路由上跑，路由器压根看不到你电脑里的进程名，设为 `off` 反而省 CPU。
- **`external-controller` 与 `secret`**：给 Web 控制台（比如 Metacubexd、Yacd）或者 Clash Verge Rev 图形界面连内核用的 API 地址和密钥。桌面客户端会自动接管这部分，一般不需要手动去动；但在 Linux 服务器或软路由上部署时，如果把 `127.0.0.1:9090` 改成了 `0.0.0.0:9090` 方便外部管理，**务必把 `secret` 设复杂一点**，不然别人直接网页打开你的控制面板就能把你节点信息看光。

### 区块 2：DNS 模块（`dns`）

DNS 区块负责把你输入的域名翻译成 IP 地址。在只开系统代理时，浏览器会把域名直接交给代理节点去解析，DNS 模块的存在感没那么强；但**一旦你开启了 [TUN 模式](/config/tun-mode/)，或者在软路由上做透明代理，DNS 模块就是整套系统的命门**。没启用 `dns.enable: true`，或者国内域名和海外域名解析混在一起，轻则打开淘宝、B 站给你分配到新加坡 CDN 卡成幻灯片，重则直接全网断连。

因为 DNS 的水比较深，涉及 `fake-ip`、`redir-host`、`respect-rules` 和防泄漏验证，这篇文章里我们先认个脸熟，完整的生产级 DNS 调教直接看下一篇专门的 [Clash DNS 配置原理与防污染实战](/config/dns/)。

### 区块 3：节点定义（`proxies`）与外部节点池（`proxy-providers`）

`proxies` 下面挂的就是一个个具体的代理服务器。不管是 Shadowsocks（`ss`）、VMess（`vmess`）、VLESS（`vless`）、Trojan（`trojan`）还是近两年流行的 Hysteria2（`hysteria2`）、TUIC（`tuic`），每个节点至少包含：

- `name`：节点名字，整份配置里**绝对不能重名**，否则内核直接报错罢工。
- `type`：协议类型。想了解这些协议底层区别的，可以顺手翻一下 [代理协议百科](/wiki/proxy-protocols/)。
- `server` 和 `port`：服务器域名/IP 和端口。
- `udp: true`：要不要开启 UDP 转发。如果你打联机游戏、用 Telegram 语音、或者刷 YouTube 想走 QUIC（HTTP/3），这个字段必须为 `true`（当然前提是机场服务端本身也支持 UDP）。
- `skip-cert-verify`：是否跳过 TLS 证书校验。不少小机场为了省事用自签证书，订阅里会带 `skip-cert-verify: true`。如果是正规大厂或自建节点，尽量保持 `false`，跳过证书校验在公共网络下存在中间人攻击风险。

另外提一句进阶玩家更喜欢的写法：`proxy-providers`（代理集合）。传统写法是把几十上百个节点全硬编码塞进 `proxies` 里，文件又臭又长；而 `proxy-providers` 允许你在配置里直接填机场的订阅链接，让 Mihomo 内核自己定时拉取、缓存，再在策略组里用 `use:` 引用过来。自己同时买了两三家机场想合并到一个配置里用的时候，`proxy-providers` 简直是救星。

### 区块 4 与区块 5：`proxy-groups` 和 `rules`

如果把 `proxies` 比作停在车库里的几十辆车，那 `proxy-groups` 就是调度中心——它决定“去香港办事派哪几辆车轮班”、“主力车抛锚了谁顶上”；而 `rules` 就是门口的保安大爷，手里拿着花名册，每来一个数据包就从第一行往下核对，看清楚是去哪的，然后一挥手：“你走直连”、“你去 AI 专用车队”、“广告商直接拒之门外”。

这两块是平时改配置、做自定义分流打交道最多的地方，下面我们单独拉出两大章来深挖。

---

## 二、四大策略组类型（`proxy-groups`）实战搭配与避坑

很多新手装完客户端，从来只点一个主策略组，要么手动一个个点节点试，要么无脑挂在机场自带的“自动选择”上。结果就是用着 ChatGPT 突然弹出 `Something went wrong`，或者看 Netflix 看到一半提示“你正在使用代理”。问题往往不在机场，而在策略组的类型没选对、参数没调好。

Mihomo 里最常用的策略组类型就四种，先看总览：

| 策略组类型（`type`） | 核心调度机制 | 延迟测速 | 典型适用场景 | 常见踩坑点 |
| :--- | :--- | :--- | :--- | :--- |
| **`select`** | 完全听人话，你点哪个节点或子策略组就固定走哪个 | 不自动切换 | 总入口、AI 专用组、流媒体解锁组、银行/支付业务组 | 手动选的节点挂了不会自己切，需要人工换 |
| **`url-test`** | 定时向指定 URL 测速，自动切到延迟最低的可用节点 | 定时全量测速 | 日常刷网页、看油管、查资料，追求“忘掉代理存在”的省心体验 | 不设 `tolerance` 容差会导致节点频繁横跳，掉登录态 |
| **`fallback`** | 按列表顺序从上往下测连通性，**只用排在最前面的可用节点** | 定时连通性检测 | 手里有 1~2 个极稳主力节点，仅在主力宕机时无缝切到备用节点 | 列表顺序就是优先级，别把慢节点放第一行 |
| **`load-balance`** | 把多个请求按哈希或轮询分散到组内多个节点同时发出 | 定时剔除死节点 | 多线程大文件下载、爬虫、高并发请求 | 用了 `round-robin` 轮询导致出口 IP 秒变，触发账号风控 |

### 1. `select`：人肉总控台，也是嵌套架构的门面

`select` 最简单，但也是整套配置里最重要的“外壳”。老玩家一般不会把几十个节点直接平铺在主策略组里，而是让主 `select` 组去套几个子策略组——比如把 `自动测速`、`故障转移`、`香港组`、`日本组`、`美国组` 放进主 `select` 里。平时挂在 `自动测速` 上省心，哪天需要特定地区的 IP，点一下切到对应地区组就行。

在 Mihomo 内核里，写地区分组早就不必手动把几十个香港节点名字一个个抄进 `proxies` 列表了，直接用 `include-all: true` 配合正则表达式 `filter` 动态筛选，机场不管怎么增删改节点名，分组永远自动跟进：

```yaml
  - name: "香港节点"
    type: url-test
    include-all: true
    filter: "(?i)港|HK|Hong Kong"
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    tolerance: 50
```

### 2. `url-test`：一定要加 `tolerance`，不然爽不到五分钟就疯

`url-test` 是大家用得最多的自动测速组，但机场默认生成的配置经常漏掉一个极其关键的参数：**`tolerance`（容差，单位毫秒）**。

假设你组里有香港 01 和香港 02 两个节点，每 300 秒测一次速。这次测出来香港 01 是 42ms、香港 02 是 45ms，内核选了 01；五分钟后网络微微抖动，01 变成 48ms、02 变成 44ms。如果你没设 `tolerance`，内核就会傻乎乎地为了区区 4ms 的差距把你切到 02！

肉眼压根感觉不出 4ms 区别，但对面的网站服务器可看得一清二楚——你的出口 IP 每五分钟变一次，ChatGPT、Claude、PayPal 甚至某些论坛立马判定异常，轻则让你反复过 Cloudflare 人机验证，重则直接踢出登录。

加上 `tolerance: 50`（甚至 `80` 或 `100`）之后，逻辑就变聪明了：**只要新节点没有比当前节点快出 50ms 以上，内核就按兵不动，继续稳稳用当前节点**。只有当前节点明显变慢或者彻底超时了，才会触发切换。另外还可以加上 `lazy: true`，意思是如果这个策略组最近压根没流量经过，就别在后台瞎测速，省电又省机场的探针请求。

### 3. `fallback`：被严重低估的“主力+备胎”神器

很多人分不清 `url-test` 和 `fallback`。说白了，`url-test` 是“唯快不破”，谁延迟低就换谁；而 `fallback` 是“论资排辈”，只要排在第一位的节点还能通（能在规定时间内返回 204 状态码），哪怕排第二的节点延迟比它低 100ms，内核也绝不换。

这在实战里太好用了。比如你给 Claude / OpenAI 单独建一个策略组，手里有两个纯净度很高的美国或新加坡住宅/原生节点做主力，后面跟三个普通节点兜底。用 `fallback` 把主力排最前面，平时 IP 纹丝不动、极度稳定；万一哪天半夜主力节点维护断了，内核自动切到第二顺位，你写代码、调 API 压根不会中断，等主力恢复后又自动切回去。

### 4. `load-balance`：别乱用 `round-robin`

负载均衡（`load-balance`）有两个策略选项：
- `strategy: round-robin`（轮询）：第一个请求走节点 A，第二个请求走节点 B，第三个走节点 C……除了纯多线程下载或者爬公开静态数据，**日常上网绝对别开轮询**，打开一个网页加载几十个资源居然来自十几个不同国家的 IP，几乎所有带风控的网站都会把你按异常流量拦下来。
- `strategy: consistent-hashing`（一致性哈希）：按目标顶级域名（eTLD+1）做哈希计算，保证访问同一个网站的请求始终落到同一个节点上，访问不同网站才分散到不同节点。真想体验多节点分担带宽，必须用 `consistent-hashing`。

### 一份可直接抄作业的“嵌套策略组”实战模板

下面这套分组逻辑是我自己在桌面端和软路由上跑了好几年的经典架构，用到了 Mihomo 的 `include-all` 和正则 `filter`，直接适配绝大多数中文机场的节点命名规范：

```yaml
proxy-groups:
  # 1. 总入口：日常手动切换大方向
  - name: "节点选择"
    type: select
    proxies:
      - "自动测速"
      - "主力故障转移"
      - "香港节点"
      - "日本节点"
      - "新加坡节点"
      - "美国节点"
      - DIRECT

  # 2. AI 专用组：强烈建议避开香港/大陆节点，固定洁净地区
  - name: "AI 专用"
    type: select
    proxies:
      - "美国节点"
      - "日本节点"
      - "新加坡节点"
      - "主力故障转移"

  # 3. 省心自动测速（排除低倍率或特殊提示节点）
  - name: "自动测速"
    type: url-test
    include-all: true
    exclude-filter: "(?i)剩余|到期|官网|重置|流量|过期|维护"
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    tolerance: 80
    lazy: true

  # 4. 故障转移：按机场原顺序优先走前面节点，挂了才切
  - name: "主力故障转移"
    type: fallback
    include-all: true
    exclude-filter: "(?i)剩余|到期|官网|重置|流量|过期|维护"
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    lazy: true

  # 5. 地区正则分组
  - name: "香港节点"
    type: url-test
    include-all: true
    filter: "(?i)港|HK|Hong Kong"
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    tolerance: 50
    lazy: true

  - name: "日本节点"
    type: url-test
    include-all: true
    filter: "(?i)日|JP|Japan|东京|大阪"
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    tolerance: 50
    lazy: true

  - name: "新加坡节点"
    type: url-test
    include-all: true
    filter: "(?i)新|狮城|SG|Singapore"
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    tolerance: 50
    lazy: true

  - name: "美国节点"
    type: url-test
    include-all: true
    filter: "(?i)美|US|United States|洛杉矶|圣何塞|硅谷"
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    tolerance: 80
    lazy: true
```

注意看里面的 `exclude-filter`，机场经常会在节点列表最上面塞两条假节点用来显示“剩余流量：120GB”、“到期时间：2026-12-31”，把它们过滤掉，测速日志里就不会整天报那两条假节点连接超时了。

---

## 三、分流规则（`rules`）匹配优先级与常用语法大全

写不好 `rules`，代理用起来就是一场灾难：要么国内网盘和微信传图全绕了一圈香港节点把机场流量烧光，要么想上的海外网站死活打不开。

理解 `rules` 只需要死记一条铁律：**从第一行往下逐条核对，一旦命中立刻停止并执行对应动作，后面的规则看都不会再看一眼；如果从头到尾一条都没命中，就交给最后一行的 `MATCH` 兜底。**

所以规则的排放顺序极其讲究。标准的老玩家排兵布阵顺序是：

1. **高优先级个人特例**（比如公司内网域名直连、某下载进程直连、强制某站点走指定组）
2. **去广告 / 拦截规则**（指向 `REJECT`）
3. **局域网与保留 IP 段直连**（必须加 `no-resolve`）
4. **精准业务分流域名**（AI、流媒体、GitHub、Telegram 等）
5. **国内域名直连**（`.cn` 以及国内主流域名集合）
6. **IP 与 GEOIP 兜底判断**（`GEOIP,CN,DIRECT` 等，放域名规则之后）
7. **`MATCH` 终极兜底**（永远在最后一行）

### 常用规则语法逐个拆解

#### 1. `DOMAIN`（精确域名匹配）
只匹配一字不差的完整域名。
```yaml
- DOMAIN,api.openai.com,AI 专用
```
这条规则只会管 `api.openai.com`，如果你访问的是 `chatgpt.com` 或者 `cdn.openai.com`，它完全不管。适合用来给某个大网站底下的单个子域名开特例（比如整个公司域名走直连，唯独某个海外文档子域名走代理）。

#### 2. `DOMAIN-SUFFIX`（域名后缀匹配）
日常用得最多、最稳妥的规则。它会匹配该域名本身以及它名下的所有多级子域名。
```yaml
- DOMAIN-SUFFIX,anthropic.com,AI 专用
- DOMAIN-SUFFIX,claude.ai,AI 专用
- DOMAIN-SUFFIX,bilibili.com,DIRECT
```
写成 `DOMAIN-SUFFIX,claude.ai,AI 专用`，无论是 `claude.ai` 还是 `www.claude.ai`、`api.claude.ai` 都会稳稳命中。注意前面**不要**加点号（不要写成 `.claude.ai`）。

#### 3. `DOMAIN-KEYWORD`（域名关键词匹配）
只要域名里包含这串字符就命中。
```yaml
- DOMAIN-KEYWORD,github,节点选择
```
用起来很爽，但也最容易误杀。我早年偷懒写过一条 `DOMAIN-KEYWORD,google,节点选择`，结果后来发现国内好几个带 `google` 字样的镜像站、字体库甚至某些统计域名全被拉去绕了一圈海外。除非你非常确定这个关键词独一无二，否则能用 `DOMAIN-SUFFIX` 就别用 `DOMAIN-KEYWORD`。

#### 4. `IP-CIDR` / `IP-CIDR6` 与灵魂参数 `no-resolve`
用来匹配具体的 IP 地址或 CIDR 网段：
```yaml
- IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
- IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
- IP-CIDR,172.16.0.0/12,DIRECT,no-resolve
- IP-CIDR,91.108.56.0/22,节点选择,no-resolve
```
**重点来了：尾巴上那个 `,no-resolve` 千万别随手删掉！**

如果不加 `no-resolve`，会发生一件很蠢的事：当你在浏览器输入 `www.google.com` 时，规则从上往下匹配，还没走到后面的 `DOMAIN-SUFFIX,google.com`，半路先撞上了一条没加 `no-resolve` 的 `IP-CIDR,192.168.0.0/16,DIRECT`。内核为了判断 `www.google.com` 是不是属于 `192.168.0.0/16`，不得不停下来强行在本地发起一次 DNS 解析去拿它的 IP！这不仅平白多了一次 DNS 查询延迟，而且如果你 DNS 没配好，海外域名就会在本地直接触发 DNS 泄漏或拿到被污染的假 IP。

加上 `no-resolve` 之后，内核一看：“哦，进来的请求是个域名不是纯 IP，这条规则标了不解析，直接跳过！”只有当请求本身就是一个纯 IP（比如你在浏览器直接输 `192.168.1.1` 进路由器后台，或者 Telegram 客户端直接连服务器 IP）时，它才会生效。

#### 5. `PROCESS-NAME`（按本地软件进程名分流）
桌面端玩家的大杀器。比如你想让 PT/BT 下载工具永远直连，防止不小心用机场流量把几百 G 电影拖下来直接欠费，或者想让某个国产软件老老实实走本地宽带：
```yaml
# Windows 下必须带 .exe 后缀
- PROCESS-NAME,qbittorrent.exe,DIRECT
- PROCESS-NAME,WeChat.exe,DIRECT
- PROCESS-NAME,Thunder.exe,DIRECT

# macOS / Linux 下不带后缀
- PROCESS-NAME,Transmission,DIRECT
- PROCESS-NAME,aria2c,DIRECT
```
踩坑提醒：第一，前面说过的 `find-process-mode` 不能是 `off`；第二，在系统代理模式下，如果某个软件压根不走系统代理，规则也拦不到它，配合 [TUN 模式](/config/tun-mode/) 才能实现真正的全进程精准接管；第三，很多 Electron 套壳软件或者游戏启动器，真正联网的并不是主程序名，你可以在 Clash Verge Rev 的“连接（Connections）”面板里实时看到真实的 `Process` 字段，照抄里面的名字最准。

#### 6. `GEOIP`（按 IP 地理位置分流）
最常见的两行：
```yaml
- GEOIP,LAN,DIRECT,no-resolve
- GEOIP,CN,DIRECT
```
注意看 `GEOIP,CN,DIRECT` 这里**通常不加 `no-resolve`**，为什么？因为它的使命就是在前面所有域名规则都没命中的时候，充当最后一道“国内网站识别网”——内核会把没命中的未知域名做一次解析，查一下它的 IP 在不在国内 IP 库（`Country.mmdb` 或 `geoip.dat`）里，在就直连，不在就流向最后的 `MATCH`。正因如此，`GEOIP,CN,DIRECT` **一定要放在所有需要走代理的域名规则之后**，否则海外域名还没来得及按域名分流就被提前拉去本地解析了。

#### 7. `RULE-SET`（规则集合：现代 Mihomo 的标准玩法）
以前老配置动辄五千行，全是把几千条国内域名、广告域名直接粘贴在 `rules` 里，每次维护都像在翻电话簿。现在 Mihomo 早就全面支持 `rule-providers` + `RULE-SET`，尤其是 Mihomo 专有的 **`mrs` 二进制格式**，加载速度极快、内存占用极低：

```yaml
rule-providers:
  private_domain:
    type: http
    behavior: domain
    format: mrs
    url: "https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/private.mrs"
    path: ./ruleset/private_domain.mrs
    interval: 86400

  cn_domain:
    type: http
    behavior: domain
    format: mrs
    url: "https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/cn.mrs"
    path: ./ruleset/cn_domain.mrs
    interval: 86400

  ai_domain:
    type: http
    behavior: domain
    format: mrs
    url: "https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/category-ai-!cn.mrs"
    path: ./ruleset/ai_domain.mrs
    interval: 86400

rules:
  - RULE-SET,private_domain,DIRECT
  - RULE-SET,ai_domain,AI 专用
  - RULE-SET,cn_domain,DIRECT
  - GEOIP,LAN,DIRECT,no-resolve
  - GEOIP,CN,DIRECT
  - MATCH,节点选择
```
你看，原本几千行规则，现在十几行就搞定了，还支持每天（`86400` 秒）自动后台更新。

#### 8. `MATCH`（兜底规则）与三个内置出站
最后一行必须是 `MATCH`。这里顺带分清两种常见分流流派：
- **白名单模式（推荐绝大多数人用）**：前面放国内域名、`GEOIP,CN,DIRECT`，最后用 `MATCH,节点选择`。意思是“明确的国内流量直连，其余所有不认识的新海外网站默认走代理”。好处是遇到任何冷门海外新站直接能打开，不用手动加规则。
- **黑名单模式**：前面放海外常见域名走代理，最后用 `MATCH,DIRECT`。意思是“只有名单上的海外站走代理，其余默认直连”。好处是省流量、绝不误伤小众国内站，缺点是遇到新出的海外工具站经常得手动补规则。

除了指向策略组，规则动作还可以直接写三个内置关键字：
- `DIRECT`：直接走本地网络，不经过任何代理节点。
- `REJECT`：直接拒绝连接并返回断开信号，常用来屏蔽广告和追踪域名。
- `REJECT-DROP`：直接静默丢包，不给客户端回任何包，适合拦某些死缠烂打疯狂重试的统计接口（注意别用来拦正常网页主域名，不然浏览器会一直转圈直到超时）。

---

## 四、血泪教训：为什么绝对不要直接改机场源文件？Verge Rev 全局扩展配置（Merge）实战

讲到这里，很多朋友已经摩拳擦掌，准备打开 Clash Verge Rev 的“订阅”页面，对着自己的机场订阅右键点“编辑文件”，把刚才学的规则直接塞进去了。

**停！千万别这么干！**

这是我当年踩过最憋屈的坑之一。辛辛苦苦在机场订阅文件里手搓了三十多条公司内网直连规则、PT 下载进程直连规则，还精细调好了 AI 策略组，舒舒服服用了半个月。结果某天机场发公告说换了新落地机，我顺手点了一下“更新订阅”——三秒钟后，远程新文件拉下来把本地文件盖得严严实实，我那几十条规则连渣都没剩，公司内网当场失联。

正确的姿势是什么？**把机场订阅当成“只读底图”，所有你自己的个性化修改，全部用 Clash Verge Rev 自带的「全局扩展配置（Merge）」或者单订阅覆写（Merge / Script）叠加在上面。**

这样不管机场以后怎么更新节点、换域名，你点“更新订阅”拉下来的只是底图，你的个人覆写层纹丝不动，每次加载时 Verge Rev 会自动把两者合并成一份最终配置喂给 Mihomo 内核。

### Verge Rev 全局扩展配置（Merge）怎么打开？

如果你还没装好客户端，可以先按 [Windows 安装与配置指南](/guide/windows-guide/) 或 [macOS 安装与配置指南](/guide/macos-guide/) 把环境搭好。打开 Clash Verge Rev 后：
1. 点击左侧边栏的 **「订阅（Profiles）」**。
2. 界面顶部或下方区域找到 **「全局扩展配置（Merge）」**（如果你想只针对某一家机场生效，也可以在那个订阅卡片上右键 ->「编辑覆写」）。
3. 点击编辑，把下面的 YAML 模板按需修改后粘贴进去，保存并重新激活当前订阅即可生效。

### 一份拿来就能用的 Merge 实战模板

Clash Verge Rev 的 Merge 语法非常贴心，专门提供了 `prepend-*`（插到原列表最前面）和 `append-*`（拼到原列表最后面）这几个魔法字段：

```yaml
# ========================================================
# Clash Verge Rev 全局扩展配置（Merge）实战模板
# 说明：不会破坏原机场节点，更新订阅后依然永久保留
# ========================================================

# 1. 覆写基础参数（直接覆盖原订阅同名字段）
unified-delay: true
tcp-concurrent: true
find-process-mode: strict

# 2. 在原规则最顶部插入自定义规则（优先级最高，推荐！）
# 注意：策略组名称必须与你当前机场订阅里真实存在的名称完全一致！
# 如果你的机场主策略组叫 "Proxy" 或 "🚀 节点选择"，请把下面的 "节点选择" 替换掉
prepend-rules:
  # --- 局域网与公司内网强制直连 ---
  - DOMAIN-SUFFIX,corp.mycompany.local,DIRECT
  - DOMAIN-SUFFIX,internal.example.com,DIRECT
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,172.16.0.0/12,DIRECT,no-resolve
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve

  # --- 下载工具与国产办公软件强制直连，防烧机场流量 ---
  - PROCESS-NAME,qbittorrent.exe,DIRECT
  - PROCESS-NAME,Thunder.exe,DIRECT
  - PROCESS-NAME,BaiduNetdisk.exe,DIRECT
  - PROCESS-NAME,WeChat.exe,DIRECT

  # --- 指定关键服务强制走代理（按需改成你订阅里对应的组名） ---
  - DOMAIN-SUFFIX,openai.com,节点选择
  - DOMAIN-SUFFIX,chatgpt.com,节点选择
  - DOMAIN-SUFFIX,anthropic.com,节点选择
  - DOMAIN-SUFFIX,claude.ai,节点选择
  - DOMAIN-SUFFIX,github.com,节点选择

  # --- 屏蔽烦人的追踪或弹窗域名 ---
  - DOMAIN-SUFFIX,ads.example-tracker.invalid,REJECT

# 3. 如果你手里有自建节点，也可以用 prepend-proxies 塞进机场配置里
# prepend-proxies:
#   - name: "自建-US-主力"
#     type: vless
#     server: my-vps.example.invalid
#     port: 443
#     uuid: "00000000-0000-0000-0000-000000000000"
#     tls: true
#     udp: true

# 4. 顺手补齐防冲突的 TUN 排除网段（可选）
tun:
  route-exclude-address:
    - 192.168.0.0/16
    - 10.0.0.0/8
    - 172.16.0.0/12
```

这里有两个新手极其容易栽跟头的细节，我必须大声提醒两遍：

第一，**自定义规则请优先用 `prepend-rules`，尽量别用 `append-rules`**。刚才 FAQ 里也提了，机场原配置 `rules` 最后一行 99.9% 都是 `MATCH,xxx`。如果你用 `append-rules`，你的规则会被贴在 `MATCH` 屁股后面，变成永远执行不到的死代码。只有你明确知道原配置没有 `MATCH` 时，才用 `append-rules`。

第二，**策略组名字必须一字不差（包括 Emoji 和空格）**。很多机场喜欢把主策略组起名叫 `🚀 节点选择`、`🔰 Proxy` 或 `🐟 漏网之鱼`，如果你在 Merge 里直接写 `节点选择`（少了前面那个小火箭和空格），保存时内核立刻就会报 `rule ... proxy not found` 拒绝启动。最好的办法是先点开订阅的“编辑文件”看一眼 `proxy-groups` 里的精确 `name`，复制过来粘贴，绝不会错。

---

## 五、YAML 语法排雷：新手最常撞上的 6 个报错与排查方法

YAML 这门配置语言，看着像人类自然语言一样好读，但真上手写的时候脾气贼倔，少一个空格或者多一个符号，内核二话不说就给你甩出一屏红字。下面这六个坑，是我帮群友和读者排错时出现频率最高的 Top 6，遇到报错先照着这六条核对：

### 坑 1：混用了 Tab 制表符和空格
这是头号杀手。你在记事本或者某些编辑器里习惯性按了一下键盘左上角的 `Tab` 键缩进，肉眼看过去跟 2 个或 4 个空格对齐得一模一样，但 YAML 规范明文禁止用 Tab 做缩进。保存后通常会看到类似报错：
```text
yaml: line 42: found character that cannot start any token
```
**解法**：永远用空格缩进（建议统一 2 个空格）。如果用 VS Code 编辑，右下角确认是 `Spaces: 2`，或者直接在 Verge Rev 自带的编辑器里写（它默认把 Tab 转成空格）。

### 坑 2：冒号后面漏空格，或者混入中文全角标点
YAML 里键值对的冒号后面**必须跟至少一个英文半角空格**，而且规则里的逗号也必须是英文半角逗号：
```yaml
# 错误写法（冒号后没空格 / 用了中文全角逗号）
mixed-port:7897
- DOMAIN-SUFFIX，openai.com，节点选择

# 正确写法
mixed-port: 7897
- DOMAIN-SUFFIX,openai.com,节点选择
```
尤其是输完中文策略组名（比如“节点选择”）后，顺手没切英文输入法就敲逗号，在屏幕小字号下 `,` 和 `，` 看着几乎一样，能把人找崩溃。

### 坑 3：节点名、密码或正则里含特殊字符却没加引号
`:`、`#`、`[`、`]`、`{`、`}`、`*`、`&`、`!`、`@` 在 YAML 里全是语法保留字符。比如密码写成 `password: abc#12345`，解析器会把 `#12345` 当注释直接砍掉，实际密码变成 `abc`；通配符 `*.lan` 不加引号也会报错。**凡是密码、含特殊符号/Emoji 的节点名、通配符域名和正则，一律用英文双引号 `""` 包起来**。

### 坑 4：引用了不存在的策略组名或节点名
报错常见 `proxy group[节点选择]: proxy[自动选择] not found` 或 `target not found`。YAML 严格区分大小写与空格（比如 `"AI 专用"` 和 `"AI专用"` 就是两个名字），用 `Ctrl+F` 核对定义处与引用处是否一字不差。

### 坑 5：同级 Key 重复定义导致静默覆盖
同级下不小心写了两个 `rules:` 或两遍 `prepend-rules:`，后一块会直接覆盖前一块，且不一定报错，排查规则不生效时记得全局搜一下同名 Key。

### 坑 6：列表横杠 `-` 后漏空格或缩进错位
数组项必须是 `- `（减号加空格），且同级列表竖向严格对齐：
```yaml
# 正确写法
nameserver:
  - https://doh.pub/dns-query
  - https://dns.alidns.com/dns-query
```

**排错小习惯**：内核报错指到第 58 行但你看着没错时，**往上看第 56、57 行**，往往是上一行漏引号或缩进错位牵连下来的。更底层的内核崩溃可参考 [Clash 内核报错与配置异常排查](/troubleshooting/client-core-errors/)。

---

## 六、看懂 YAML 之后，下一步该折腾什么？

把这五大区块、四种策略组、规则优先级和 Merge 覆写吃透，日常遇到某站点打不开或某软件不走代理，自己花半分钟在 Merge 里加两行规则就能搞定。接下来建议顺着这两篇继续深入：
1. **让命令行（Git / npm / Claude Code）和联机游戏全自动分流**：看 [Clash TUN 模式与系统代理有什么区别？](/config/tun-mode/)。
2. **解决开代理后国内变慢、搞懂 `198.18.x.x` 与防 DNS 泄漏**：看 [Clash DNS 配置原理：Fake-IP、Redir-Host 与防污染实战](/config/dns/)。
