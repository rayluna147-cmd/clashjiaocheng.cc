---
title: "Clash 订阅更新教程：手动刷新与自动定时同步设置"
description: "详解为什么 Clash 节点会突然全红，以及如何在 Clash Verge Rev、FlClash 与安卓客户端中正确手动更新和设置定时自动更新订阅。"
category: "订阅配置"
subcategory: "订阅更新"
tags: ["订阅更新", "自动同步", "节点维护"]
pubDate: 2026-12-01
updatedDate: 2026-12-01
order: 2
keywords: ["Clash 订阅更新", "Clash 自动更新订阅", "节点维护更新"]
platforms: ["Windows", "macOS", "Android", "Linux"]
quickAnswer: "当机场更换中转入口 IP、调整端口或新增节点时，本地旧配置会失效。在客户端「订阅 / Profiles」卡片上点击刷新图标即可手动更新；建议同时在配置属性中将自动更新间隔设为 24 小时（1440 分钟）。"
relatedLinks:
  - title: "Clash 订阅更新失败怎么办？"
    href: "/troubleshooting/subscription-update-failed/"
  - title: "Clash 订阅导入教程"
    href: "/subscription/import/"
  - title: "Clash 节点全部超时排查"
    href: "/troubleshooting/nodes-timeout/"
faqs:
  - q: "更新订阅时应该开启代理还是关闭代理？"
    a: "如果机场订阅域名在国内网络可以直接访问，先关闭系统代理直连更新最稳妥；如果机场订阅域名本身在直连下被阻断，则需要勾选客户端的「使用代理更新」或借助备用节点完成刷新。"
  - q: "自动更新间隔设得越短越好吗？"
    a: "不是。过于频繁（如每 10 分钟）拉取订阅容易触发机场风控或浪费请求，通常设置为每 12 小时或 24 小时自动更新一次最为合理。"
sources:
  - name: "Mihomo 官方配置说明"
    url: "https://wiki.metacubex.one/"
---

## 一、什么时候需要更新订阅？

以下 4 种情况出现时，第一时间尝试更新订阅往往就能解决问题：

1. 大部分或全部节点突然测速显示 `Timeout（超时）`。
2. 机场发布公告称更换了中转入口或新增了地区节点。
3. 刚刚续费或升级了套餐，需要刷新流量额度显示。
4. 在机场后台重置了订阅链接（此时需修改配置里的 URL 后再更新）。

---

## 二、手动更新与自动更新设置

### Clash Verge Rev
- **手动更新**：进入「订阅」页面，点击对应配置卡片右上角的环形刷新图标。
- **自动更新**：右键点击配置卡片 → 选择 **「编辑信息（Edit Info）」** → 在 **「更新间隔（Update Interval）」** 中填入 `1440`（单位为分钟，即 24 小时）并保存。
- **走代理更新**：若直连拉取订阅超时，在同一弹窗中可勾选 **「使用系统代理更新」** 或 **「使用 Clash 代理更新」**。

### FlClash / CMFA
- 在配置列表中找到对应卡片，点击右侧刷新按钮即可手动同步；进入配置编辑页面可开启定时自动更新并设定间隔小时数。

---

## 三、更新订阅后仍然连不上怎么办？

如果更新成功但节点依旧超时，说明问题可能不在订阅地址本身，请依次检查：
1. 电脑或手机的系统时间是否准确；
2. 机场套餐是否已到期或本月流量已耗尽；
3. 参考 [Clash 订阅更新失败排查指南](/troubleshooting/subscription-update-failed/) 进一步定位。
