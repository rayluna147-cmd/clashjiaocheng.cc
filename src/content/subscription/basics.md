---
title: "Clash 订阅是什么？订阅格式、兼容性与防泄漏指南"
description: "全面解释 Clash 订阅链接的本质：YAML 配置文件包含哪些信息、为什么不同客户端对订阅格式有兼容性差异，以及订阅链接的安全保管方法。"
category: "订阅配置"
subcategory: "订阅基础知识"
tags: ["Clash 订阅", "YAML", "订阅格式", "安全"]
pubDate: 2026-12-01
updatedDate: 2026-12-01
order: 3
keywords: ["Clash 订阅是什么", "机场订阅", "订阅格式兼容"]
platforms: ["Windows", "macOS", "Android", "iOS"]
quickAnswer: "Clash 订阅本质上是一个托管在 HTTPS 服务器上的动态 YAML 配置文件 URL。客户端向该 URL 发送请求后，会下载包含节点列表（proxies）、策略组（proxy-groups）和分流规则（rules）的完整配置，并在 HTTP 响应头中附带剩余流量与到期时间。"
relatedLinks:
  - title: "Clash YAML 配置基础知识"
    href: "/config/yaml/"
  - title: "Clash 订阅导入教程"
    href: "/subscription/import/"
  - title: "Clash 机场推荐与选择指南"
    href: "/recommend/"
faqs:
  - q: "为什么同一条链接在 Clash Verge Rev 里能用，但在旧版 Clash for Windows 里报错？"
    a: "现代机场广泛使用 VLESS Reality、Hysteria2 或 TUIC 等新协议，只有 Mihomo（Clash.Meta）内核能解析这些字段。旧版原版 Clash 内核遇到未知字段会直接解析失败。"
sources:
  - name: "MetaCubeX 文档中心"
    url: "https://wiki.metacubex.one/"
---

## 一、订阅链接里面到底有什么？

当你把一条类似 `https://example.com/api/v1/client/subscribe?token=xxxx` 的链接粘贴进 Clash 客户端时，客户端实际上做了两件事：

1. **下载配置正文（YAML 文本）**：里面写明了所有代理服务器的地址、端口、加密方式、密码/UUID，以及策略组与域名分流规则。
2. **读取流量响应头（`subscription-userinfo`）**：机场服务器会在 HTTP Header 中返回已用上传流量、已用下载流量、总流量与到期时间戳，客户端据此在卡片上画出进度条。

---

## 二、为什么会出现订阅格式不兼容？

不同代理客户端支持的配置格式各不相同：

| 订阅类型 | 典型内容格式 | 适配客户端 |
| :--- | :--- | :--- |
| **Clash / Mihomo 订阅** | 标准 YAML 配置文件 | Clash Verge Rev、FlClash、CMFA、Clash Party、OpenClash、Stash |
| **Base64 通用订阅** | Base64 编码的节点 URI 列表 | Shadowrocket、v2rayN 等 |
| **Sing-box JSON 订阅** | JSON 配置结构 | Sing-box 系客户端 |

现在大多数主流机场都支持 **按客户端 User-Agent 自动识别**：同一个订阅链接，用 Clash Verge Rev 请求就返回 Mihomo YAML，用小火箭请求就返回通用节点列表。如果遇到只提供 Base64 链接的老旧机场，才需要使用受信任的订阅转换服务。

---

## 三、订阅链接安全保管 3 原则

1. **绝不公开暴露完整 URL**：包含 Token 的订阅链接等同于你的账户凭证。
2. **慎用来路不明的在线订阅转换网站**：第三方转换后端在拉取你的订阅时能看到完整节点与 Token；尽量优先使用机场原生 Clash 订阅或自建转换后端。
3. **怀疑泄露立刻重置**：几乎所有机场面板都提供「重置订阅链接」按钮，点击后旧链接立即作废。
