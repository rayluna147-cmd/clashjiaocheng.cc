---
title: "代理协议基础原理：Shadowsocks、Trojan、VMess、VLESS 与 Hysteria2 对比"
description: "系统梳理 Clash / Mihomo 生态支持的常见代理协议差异，帮助用户理解机场节点标注的 SS、Trojan、VMess、VLESS Reality 与 Hysteria2 代表什么。"
category: "技术百科"
subcategory: "代理协议"
tags: ["代理协议", "Shadowsocks", "Trojan", "VLESS", "Hysteria2"]
pubDate: 2026-12-01
updatedDate: 2026-12-01
featured: true
order: 6
schemaType: "DefinedTerm"
keywords: ["代理协议原理", "Shadowsocks Trojan 区别", "Hysteria2 VLESS"]
quickAnswer: "Shadowsocks 以轻量低开销著称，常见于专线中转机场；Trojan 与 VLESS（配合 TLS/Reality）将流量伪装为标准 HTTPS 特征，抗干扰能力强；Hysteria2 与 TUIC 基于 UDP QUIC，在跨海高丢包公网环境下具有更强的速度恢复能力。现代 Mihomo 内核已原生支持以上全部协议。"
relatedLinks:
  - title: "Mihomo 内核详解"
    href: "/clients/mihomo/"
  - title: "Clash YAML 配置基础"
    href: "/config/yaml/"
  - title: "IPLC 与 IEPL 专线介绍"
    href: "/wiki/iplc-iepl/"
faqs:
  - q: "普通用户需要为了某个协议专门更换客户端吗？"
    a: "不需要。只要使用内置 Mihomo 内核的现代客户端（Clash Verge Rev、FlClash、CMFA、Clash Party），即可一套软件通吃 SS、Trojan、VMess、VLESS Reality 与 Hysteria2。"
sources:
  - name: "Mihomo 支持的出站协议列表"
    url: "https://wiki.metacubex.one/config/proxies/"
---

## 主流协议核心特性一览

| 协议名称 | 底层传输 | 核心特点 | 常见应用场景 |
| :--- | :--- | :--- | :--- |
| **Shadowsocks (AEAD / 2022)** | TCP / UDP | 极简轻量、CPU 占用极低、协议开销小 | 配合国内中转或 IPLC/IEPL 专线使用 |
| **Trojan** | TLS over TCP | 模拟标准 HTTPS 网站流量，支持回落页面 | 兼顾稳定与伪装的主流机场 |
| **VMess** | TCP / WS / gRPC | V2Ray 早期核心协议，支持多传输层与动态加密 | 传统多协议兼容场景（注意需同步系统时间） |
| **VLESS (+ Reality)** | TCP / XTLS / gRPC | 去除冗余加密，配合 Reality 消除证书特征 | 公网直连、高抗封锁需求 |
| **Hysteria2 / TUIC** | UDP (QUIC) | 主动拥塞控制，在高延迟/高丢包链路中提速显著 | 晚高峰公网弱网加速（部分运营商对 UDP 限速时体验会打折） |

## 选型小贴士

协议本身只是传输封装工具，决定日常速度与稳定性的往往是**线路质量 + 带宽余量 + 节点负载**。在专线环境下，轻量的 Shadowsocks 同样可以跑出极低延迟与满速体验。
