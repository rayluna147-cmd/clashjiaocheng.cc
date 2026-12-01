---
title: "Clash 节点全部超时（Timeout）怎么办？原因排查与恢复方法"
description: "解决 Clash 测速时所有节点都显示 Timeout 的问题：从本地时间、测速地址被屏蔽、订阅入口变更到宽带/防火墙拦截的完整排查路径。"
category: "故障排查"
subcategory: "节点超时"
tags: ["节点超时", "Timeout", "测速失败", "延迟测试"]
pubDate: 2026-12-01
updatedDate: 2026-12-01
order: 3
keywords: ["Clash 节点超时", "Clash 全部 Timeout", "Clash 测速超时"]
platforms: ["Windows", "macOS", "Android", "iOS"]
quickAnswer: "节点全部显示 Timeout 并不一定代表机场跑路。先依次确认：① 本地宽带本身能否正常打开国内网站；② 系统时间是否准确；③ 手动点击一次「更新订阅」拉取最新入口 IP；④ 尝试直接打开网页而非仅看测速数字（有时仅测速 URL 不可达）。"
relatedLinks:
  - title: "Clash 订阅更新教程"
    href: "/subscription/update/"
  - title: "Clash 无法连接 5 步排查"
    href: "/troubleshooting/connection-failed/"
  - title: "不限时备用机场选型思路"
    href: "/recommend/pay-as-you-go/"
faqs:
  - q: "测速全部 Timeout，但实际上打开 Google 却很快，是怎么回事？"
    a: "客户端默认使用 gstatic.com/generate_204 进行连通性测试。如果节点屏蔽了该测速域名或客户端超时阈值设得过低，就会误报 Timeout。可在设置中将测速 URL 更换为 cp.cloudflare.com/generate_204。"
sources:
  - name: "Mihomo 健康检查机制文档"
    url: "https://wiki.metacubex.one/"
---

## 四大核心原因与对应动作

1. **机场更换了入口 IP 或维护中（最常见）**：
   - 先在客户端执行一次**手动更新订阅**，并查看机场官网公告或通知频道。
2. **套餐流量耗尽或已到期**：
   - 检查订阅卡片上的已用流量进度条与有效期。
3. **本地系统时间偏差或网络环境限制**：
   - 同步系统时钟；如果正在使用公司内网或校园网，切换手机热点测试以排除企业防火墙拦截。
4. **测速目标地址（Test URL）异常**：
   - 在客户端设置中将默认延迟测试地址调整为 `https://cp.cloudflare.com/generate_204` 并把超时时间适当调至 `5000ms`。

> **防失联习惯**：如果你依赖网络进行日常工作或学习，建议主力月付之外在客户端多导入一份**不限时按量计费**的备用订阅，遇到突发维护 3 秒即可切换。
