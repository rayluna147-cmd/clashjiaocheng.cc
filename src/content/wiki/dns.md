---
title: "DNS 是什么？DoH、DoT 与代理环境下的防污染原理解析"
description: "从零理解域名系统（DNS）如何将域名翻译为 IP 地址，解释传统 UDP 53 端口的明文风险，以及 DoH、DoT 与 Clash DNS 模块如何保障解析准确。"
category: "技术百科"
subcategory: "DNS"
tags: ["DNS", "DoH", "DoT", "网络基础"]
pubDate: 2026-12-01
updatedDate: 2026-12-01
order: 3
schemaType: "DefinedTerm"
keywords: ["DNS 是什么", "DoH DoT 区别", "DNS 污染原理"]
quickAnswer: "DNS（Domain Name System，域名系统）相当于互联网的电话簿，负责把人类可读的域名（如 clashjiaocheng.cc）解析为机器通信所需的 IP 地址。传统 DNS 通过明文 UDP 53 端口传输，容易被劫持或污染；现代网络通常结合 DoH（HTTPS 加密）或 DoT（TLS 加密）提升解析安全性。"
relatedLinks:
  - title: "Clash DNS 配置实战（Fake-IP 与 Redir-Host）"
    href: "/config/dns/"
  - title: "Clash DNS 异常排查"
    href: "/troubleshooting/dns-issues/"
faqs:
  - q: "DoH 和 DoT 有什么区别？"
    a: "DoH（DNS over HTTPS）将查询封装在 443 端口的 HTTPS 流量中，伪装性好且不易被防火墙单独拦截；DoT（DNS over TLS）运行在专用 853 端口上，协议开销更纯粹但端口特征明显。"
sources:
  - name: "RFC 8484 — DNS Queries over HTTPS (DoH)"
    url: "https://datatracker.ietf.org/doc/html/rfc8484"
---

## 一、一次 DNS 解析发生了什么？

当你在浏览器输入一个网址并回车，操作系统会向配置的递归 DNS 服务器查询该域名对应的 IPv4（A 记录）或 IPv6（AAAA 记录），拿到 IP 后才会真正发起 TCP/UDP 连接。

## 二、常见加密 DNS 形式

- **DoH（DNS over HTTPS）**：格式如 `https://doh.pub/dns-query`，走标准 HTTPS 443 端口。
- **DoT（DNS over TLS）**：格式如 `tls://dns.alidns.com`，走标准 853 端口。
- **DoQ（DNS over QUIC）**：基于 UDP QUIC 的低延迟加密 DNS，Mihomo 内核已原生支持。

在 Clash 客户端中，正确区分国内加密 DNS 与远端代理解析，是同时实现「国内网站不绕路」与「海外网站不污染」的关键，详见 [Clash DNS 配置原理](/config/dns/)。
