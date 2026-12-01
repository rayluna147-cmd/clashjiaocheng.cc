---
title: "Clash DNS 配置原理：Fake-IP、Redir-Host 与防污染实战说明"
description: "用通俗语言讲透 Clash / Mihomo 中的 DNS 机制：为什么会出现 DNS 污染与泄漏，Fake-IP 与 Redir-Host 各自的优缺点，以及安全可用的 Mihomo DNS 配置思路。"
category: "订阅配置"
subcategory: "DNS 配置"
tags: ["DNS", "Fake-IP", "Redir-Host", "防泄漏", "Mihomo"]
pubDate: 2026-12-01
updatedDate: 2026-12-01
order: 3
keywords: ["Clash DNS 配置", "Clash Fake-IP", "DNS 污染解决"]
platforms: ["Windows", "macOS", "Linux", "OpenWrt"]
quickAnswer: "在 Clash 中，Fake-IP 模式通过给域名立即返回一个 198.18.0.0/16 保留段虚拟 IP 来消除本地 DNS 查询延迟并防止 DNS 污染，是桌面 TUN 与软路由的主流选择；Redir-Host 则先完成真实 DNS 解析再路由，兼容性略高但延迟稍大。"
relatedLinks:
  - title: "技术百科：DNS 是什么？"
    href: "/wiki/dns/"
  - title: "Clash TUN 模式详解"
    href: "/config/tun-mode/"
  - title: "Clash DNS 异常排查"
    href: "/troubleshooting/dns-issues/"
faqs:
  - q: "为什么开了 Fake-IP 后，在命令行 ping google.com 返回的是 198.18.x.x？"
    a: "这是完全正常的现象！198.18.0.0/15 是 RFC 2544 保留的基准测试网段，Clash 用它作为域名占位符，后续内核会自动把发往该虚拟 IP 的连接还原为真实域名并交由远程代理节点解析。"
sources:
  - name: "Mihomo DNS 官方配置文档"
    url: "https://wiki.metacubex.one/config/dns/"
---

## 一、为什么代理环境特别重视 DNS？

如果你访问一个海外域名时，本地网络先通过未加密的运营商 53 端口去查 IP，可能面临两个问题：
1. **DNS 污染（劫持）**：返回错误或不可达的 IP，导致连接失败。
2. **国内 CDN 绕路**：如果把国内域名错误地发给海外 DNS 解析，淘宝或 B 站可能给你分配海外节点 IP，导致看视频卡顿。

Clash 内置 DNS 模块的核心目标只有一句话：**国内域名交给国内加密 DNS（DoH/DoT）就近解析，海外域名交给代理节点远端解析**。

---

## 二、Fake-IP 与 Redir-Host 对比

| 模式 | 工作方式 | 优点 | 注意事项 |
| :--- | :--- | :--- | :--- |
| **`fake-ip`（主流推荐）** | 立即返回一个 `198.18.x.x` 虚拟 IP，由内核记录映射并在远端解析 | **极低首包延迟**、彻底杜绝海外域名本地 DNS 泄漏 | 极少数需要真实 IP 的应用（如部分 STUN / P2P / 局域网发现）需加入 `fake-ip-filter` |
| **`redir-host`** | 先通过配置的 DNS 解析出真实 IP，再根据规则决定直连或代理 | 拿到的是真实 IP，对特殊网络工具兼容性高 | 多一次本地/远端 DNS 往返，配置不当易受污染 |

---

## 三、推荐的 Mihomo 精简 DNS 配置结构

```yaml
dns:
  enable: true
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "time.*.com"
    - "ntp.*.com"
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query
```

- `default-nameserver`：只用来解析 `doh.pub`、`dns.alidns.com` 这类 DoH 服务器本身的域名，必须填纯 IP 地址。
- `fake-ip-filter`：把局域网与 NTP 时间同步域名排除出 Fake-IP，确保系统校时与局域网访问正常。
