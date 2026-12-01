---
title: "网络延迟、抖动、丢包率与带宽的区别：看懂节点测速指标"
description: "一文分清网络延迟（ms）、抖动（Jitter）、丢包率（Packet Loss）与下载带宽（Mbps）的实际含义，不再被单一测速数字误导。"
category: "技术百科"
subcategory: "网络延迟"
tags: ["网络延迟", "丢包率", "带宽", "测速指标"]
pubDate: 2026-12-01
updatedDate: 2026-12-01
order: 4
schemaType: "DefinedTerm"
keywords: ["网络延迟是什么", "丢包率是什么", "带宽和下载速度的区别"]
quickAnswer: "延迟（ms）衡量数据包往返耗时，决定网页响应和游戏跟手度；丢包率（%）衡量中途丢失的数据包比例，直接导致卡顿断流；带宽（Mbps）衡量管道宽度，决定下载与 4K 视频吞吐上限（100 Mbps ≈ 12.5 MB/s）。三者互相独立，低延迟不等于高带宽。"
relatedLinks:
  - title: "Clash 节点全部超时排查"
    href: "/troubleshooting/nodes-timeout/"
  - title: "2026 年机场稳定性选择指南"
    href: "/recommend/stability/"
faqs:
  - q: "为什么宽带写着 100Mbps，但实际下载文件只有 12MB/s？"
    a: "因为单位不同：带宽使用小写 b（bit，比特），下载速度常用大写 B（Byte，字节）。1 Byte = 8 bits，所以 100 Mbps 理论峰值约为 100 ÷ 8 = 12.5 MB/s。"
sources:
  - name: "IETF 网络性能度量基础参考"
    url: "https://datatracker.ietf.org/"
---

## 四大核心网络指标对照表

| 指标 | 常用单位 | 通俗类比 | 对日常体验的核心影响 |
| :--- | :--- | :--- | :--- |
| **延迟（Latency / RTT）** | `ms`（毫秒） | 快递发出去到签收回来的单趟时间 | 决定打开网页首屏快慢、SSH 敲命令跟手度、游戏 ping |
| **抖动（Jitter）** | `ms`（毫秒） | 每次快递到达时间的波动幅度 | 抖动大时语音会忽断忽续、视频会议卡顿 |
| **丢包率（Packet Loss）** | `%`（百分比） | 运送途中丢失包裹的比例 | 超过 1%–2% 就会触发大量 TCP 重传，体感明显变慢甚至断流 |
| **带宽（Bandwidth）** | `Mbps` / `Gbps` | 高速公路的车道数量 | 决定大文件下载、4K/8K 流媒体同时播放的吞吐上限 |

## 在 Clash 中如何正确解读测速？

Clash 客户端里的节点延迟测试（URL-Test）通常通过代理访问一次 `204` 空白响应并计时。它适合用来判断**节点是否存活以及响应快慢**，但不能代替晚高峰大流量吞吐测试。
