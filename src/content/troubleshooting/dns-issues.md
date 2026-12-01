---
title: "Clash DNS 异常排查：国内变慢、局域网打不开与 Fake-IP 冲突修复"
description: "解决 Clash 开启后国内网站变慢、NAS/路由器后台打不开、DNS 泄漏及 Fake-IP 导致的特殊应用连接异常。"
category: "故障排查"
subcategory: "DNS 异常"
tags: ["DNS 异常", "Fake-IP", "局域网", "故障排查"]
pubDate: 2026-12-01
updatedDate: 2026-12-01
order: 4
keywords: ["Clash DNS 异常", "Clash 局域网打不开", "Clash 国内网站变慢"]
platforms: ["Windows", "macOS", "Linux", "OpenWrt"]
quickAnswer: "开启 Clash 后如果国内网站变慢，检查是否把海外 DNS 写进了默认 nameserver 导致国内 CDN 绕路；如果局域网 NAS 或路由器域名无法访问，将其后缀加入 fake-ip-filter 并在规则顶部放行局域网网段即可。"
relatedLinks:
  - title: "Clash DNS 配置原理"
    href: "/config/dns/"
  - title: "Clash TUN 模式与系统代理详解"
    href: "/config/tun-mode/"
  - title: "技术百科：DNS 是什么？"
    href: "/wiki/dns/"
faqs:
  - q: "浏览器开了「安全 DNS（DoH）」会影响 Clash 分流吗？"
    a: "可能会。Chrome/Edge 自带的海外 DoH 可能绕过系统代理或触发直连/代理判断偏差。使用 Clash 时，通常建议关闭浏览器独立 DoH，交由 Clash 统一管理 DNS 解析。"
sources:
  - name: "Mihomo DNS 配置参考"
    url: "https://wiki.metacubex.one/config/dns/"
---

## 三类高频 DNS 问题速修

### 1. 国内网站图片加载慢、视频卡顿
- **原因**：国内域名被海外 DNS 解析，返回了海外边缘 CDN IP。
- **解决**：确保 `dns.nameserver` 优先配置国内低延迟 DoH（如 `https://doh.pub/dns-query` 与 `https://dns.alidns.com/dns-query`），同时保持客户端在 `Rule` 模式。

### 2. 开启 TUN 后打不开路由器、NAS 或公司内网域名
- **原因**：内网私有域名被 Fake-IP 接管返回了 `198.18.x.x` 虚拟 IP。
- **解决**：在覆写配置的 `dns.fake-ip-filter` 中加入内网后缀（如 `"*.lan"`、`"*.local"`、`"*.corp.example"`），并在 `rules` 靠前位置确保局域网私有 IP 段（`192.168.0.0/16`、`10.0.0.0/8`）走 `DIRECT`。

### 3. 修改配置后旧解析结果仍未刷新
- Windows 终端执行 `ipconfig /flushdns`；
- macOS 终端执行 `sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder`；
- 同时在 Clash 客户端的「连接」页点击关闭全部已有连接，让新规则立即生效。
