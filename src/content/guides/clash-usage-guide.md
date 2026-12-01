---
title: "Clash 使用教程：从零基础安装到规则分流与 TUN 模式进阶"
description: "完整的 Clash 中文使用教程：覆盖客户端选择、订阅导入、节点测速、规则模式与全局模式区别、系统代理与 TUN 虚拟网卡开启方法。"
category: "Clash 教程"
subcategory: "完整使用指南"
tags: ["Clash 使用教程", "规则模式", "TUN 模式", "系统代理"]
pubDate: 2026-12-01
updatedDate: 2026-12-01
featured: true
order: 2
keywords: ["Clash 使用教程", "Clash 教程", "Clash 配置", "Clash 怎么用"]
platforms: ["Windows", "macOS", "Android", "Linux"]
clientVersion: "Mihomo 内核生态（Verge Rev / FlClash）"
schemaType: "HowTo"
quickAnswer: "使用 Clash 只需 5 步：① 安装内置 Mihomo 内核的客户端（电脑推荐 Clash Verge Rev，安卓推荐 FlClash）；② 在「订阅」页粘贴并导入机场 Clash 订阅链接；③ 选中已导入的配置；④ 在「代理」页将模式设为 Rule（规则）并选定低延迟节点；⑤ 开启「系统代理」（终端/游戏额外开启 TUN 模式）。"
relatedLinks:
  - title: "Clash Verge Rev 详情与安装指南"
    href: "/clients/clash-verge-rev/"
  - title: "Clash 订阅导入教程"
    href: "/subscription/import/"
  - title: "Clash TUN 模式与系统代理区别"
    href: "/config/tun-mode/"
  - title: "Clash 无法连接排查指南"
    href: "/troubleshooting/connection-failed/"
faqs:
  - q: "日常使用应该选规则模式（Rule）还是全局模式（Global）？"
    a: "95% 的日常场景应选择规则模式（Rule）。规则模式会自动让国内网站直连、海外网站走代理，既快又省流量；仅在排查某网站是否被规则漏判时，才临时切到全局模式测试。"
  - q: "节点延迟测试显示数字越小就一定越快吗？"
    a: "不一定。测速数字（ms）反映的是单次 HTTP 握手延迟（响应快慢），不直接等于下载带宽。选节点时应结合延迟数值与实际晚高峰视频/网页打开体验综合判断。"
sources:
  - name: "Clash Verge Rev 文档与 Releases"
    url: "https://github.com/clash-verge-rev/clash-verge-rev"
  - name: "FlClash 官方仓库"
    url: "https://github.com/chen08209/FlClash"
---

## 一、准备工作清单

在开始配置前，请确认你已具备以下两项条件：

1. **已安装现代 Clash 图形客户端**：桌面端优先使用 [Clash Verge Rev](/clients/clash-verge-rev/)，安卓手机优先使用 [FlClash](/clients/flclash/)。
2. **拥有一份有效的 Clash 订阅链接**：通常以 `https://` 开头，能在机场后台的「一键导入 Clash」或「复制 Clash 订阅」处获取。

---

## 二、核心使用流程（以 Clash Verge Rev 为例）

### 第 1 步：导入并激活订阅配置

1. 打开软件，点击左侧导航栏的 **「订阅（Profiles）」**。
2. 将复制好的 Clash 订阅链接粘贴到顶部输入框，点击右侧 **「导入（Import）」**。
3. 等待几秒后下方会出现配置卡片。**务必单击该卡片使其高亮选中**（如果只导入不选中，内核仍处于空配置状态）。

> 如果导入时出现报错或超时，请先关闭其他正在运行的代理工具，或参考 [Clash 订阅导入失败排查](/troubleshooting/subscription-update-failed/)。

### 第 2 步：选择代理模式与节点

点击左侧 **「代理（Proxies）」**，页面顶部通常会看到三种模式：

| 代理模式 | 英文名 | 流量走向 | 适用场景 |
| :--- | :--- | :--- | :--- |
| **规则模式（推荐）** | `Rule` | 按配置文件规则分流：国内直连、海外走代理 | 日常浏览、办公、AI 工具、流媒体 |
| **全局模式** | `Global` | 所有流量强制走 `GLOBAL` 策略组指定节点 | 临时排查规则漏判、测试单个节点出口 |
| **直连模式** | `Direct` | 所有流量不经代理直接连接 | 临时关闭分流但保留客户端运行 |

在 `Rule` 模式下，找到主策略组（通常叫「节点选择」「Proxy」或机场自定义名称），点击右上角的小闪电图标进行**延迟测试**，选择一个有绿色/黄色延迟数值且地区符合需求的节点（例如访问 ChatGPT 通常优先选日本、新加坡、美国节点，避开受限地区）。

### 第 3 步：开启系统代理（System Proxy）

1. 点击左侧 **「设置（Settings）」**（或首页快捷面板）。
2. 打开 **「系统代理（System Proxy）」** 开关。
3. 此时 Chrome、Edge、Safari 等主流浏览器已经可以按规则正常分流。

### 第 4 步：按需开启 TUN 模式（虚拟网卡）

部分命令行工具（如 `git`、`curl`、`npm`）、桌面客户端或联机游戏默认不读取操作系统的 HTTP 代理设置。如果你发现浏览器能通但终端/某些软件连不上：

- 在设置中先安装并启用 **服务模式（Service Mode）**；
- 再打开 **「TUN 模式」** 开关，由虚拟网卡在更底层接管系统流量。

想深入了解两者的底层机制与耗电差异，请阅读 [Clash TUN 模式与系统代理详解](/config/tun-mode/)。

---

## 三、进阶实用习惯（让体验更稳）

1. **设置定时自动更新订阅**：右键配置卡片 → 编辑信息 → 将更新间隔设为 `24` 小时，避免机场节点 IP 变更后手动失联。
2. **开启开机自启与静默启动**：减少每次开机后忘记开代理的困扰。
3. **养成查看连接日志的习惯**：在「连接（Connections）」页面可以实时看到每个域名命中了哪条规则、走了直连还是哪个节点，这是排查“为什么某网站打不开”最快的方法。
4. **准备第二份备用订阅**：Clash 支持同时保存多个配置卡片，主力维护时一键点击即可切换到不限时备用订阅。
