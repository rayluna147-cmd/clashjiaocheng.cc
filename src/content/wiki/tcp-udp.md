---
title: "TCP 与 UDP 有什么区别？为什么游戏、语音与 HTTP/3 需要 UDP"
description: "清晰对比传输层核心协议 TCP 与 UDP 的连接机制、可靠性与延迟特性，并说明在 Clash 代理与节点选型中为何需要关注 UDP 支持。"
category: "技术百科"
subcategory: "网络基础"
tags: ["TCP", "UDP", "QUIC", "网络基础"]
pubDate: 2026-12-01
updatedDate: 2026-12-01
order: 5
schemaType: "DefinedTerm"
keywords: ["TCP 与 UDP 区别", "UDP 代理", "Clash UDP"]
quickAnswer: "TCP 是面向连接、保证按序可靠送达的传输协议，广泛用于网页浏览、文件下载与邮箱；UDP 是无连接、开销极低、不强制重传的传输协议，广泛用于实时音视频通话、在线游戏、DNS 查询以及现代 HTTP/3（QUIC）传输。"
relatedLinks:
  - title: "Clash TUN 模式与系统代理区别"
    href: "/config/tun-mode/"
  - title: "主流代理协议基础原理"
    href: "/wiki/proxy-protocols/"
faqs:
  - q: "在 Clash 里为什么开启了系统代理，部分语音或联机游戏还是连不上？"
    a: "系统 HTTP 代理主要转发 TCP 流量，不支持原生 UDP 转发。需要使用支持 UDP 转发的节点，并在客户端开启 TUN 模式来接管 UDP 数据包。"
sources:
  - name: "RFC 9293 (TCP) & RFC 768 (UDP)"
    url: "https://datatracker.ietf.org/"
---

## TCP vs UDP 核心特性对照

| 特性 | TCP（传输控制协议） | UDP（用户数据报协议） |
| :--- | :--- | :--- |
| **连接方式** | 面向连接（三次握手建立连接） | 无连接（直接发送数据报） |
| **可靠性** | 确认应答、丢包重传、按序交付 | 尽力而为，不保证顺序与重传（由上层应用如 QUIC 自行控制） |
| **首部开销** | 20 字节起，控制开销较大 | 仅 8 字节，极轻量低延迟 |
| **典型应用** | HTTP/1.1、HTTP/2、SSH、文件传输 | 在线游戏、Discord/Zoom 语音、YouTube HTTP/3 (QUIC)、Hysteria2 |

## 为什么现代代理越来越重视 UDP？

1. 越来越多主流网站（Google、YouTube、Cloudflare 托管站点）已默认启用基于 UDP 的 **HTTP/3（QUIC）**；
2. 现代高丢包抗压协议如 **Hysteria2** 与 **TUIC** 本身就运行在 UDP QUIC 之上，在跨海高丢包弱网环境下能保持更高吞吐。
