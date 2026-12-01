---
title: "Clash YAML 配置基础知识：看懂 proxies、proxy-groups 与 rules"
description: "零门槛看懂 Clash / Mihomo YAML 配置文件结构：拆解基础端口、DNS、代理节点（proxies）、策略组（proxy-groups）与分流规则（rules）及覆写建议。"
category: "订阅配置"
subcategory: "YAML 配置"
tags: ["YAML", "配置文件", "策略组", "分流规则", "Mihomo"]
pubDate: 2026-12-01
updatedDate: 2026-12-01
featured: true
order: 1
keywords: ["Clash YAML 配置", "Clash 配置文件教程", "Clash 规则语法"]
platforms: ["Windows", "macOS", "Linux", "OpenWrt"]
quickAnswer: "一个标准 Clash / Mihomo YAML 配置文件由五大核心区块构成：基础端口设置（mixed-port / mode）、DNS 模块（dns）、节点定义（proxies）、策略组（proxy-groups）与分流规则（rules）。规则按从上到下的顺序首次匹配生效，末尾必须以 MATCH 兜底。"
relatedLinks:
  - title: "Clash TUN 模式与系统代理详解"
    href: "/config/tun-mode/"
  - title: "Clash DNS 配置原理"
    href: "/config/dns/"
  - title: "Mihomo 内核详解"
    href: "/clients/mihomo/"
faqs:
  - q: "修改机场订阅的 YAML 文件后，下次更新订阅会被覆盖吗？"
    a: "会！直接编辑机场下发的源文件在下次更新订阅后会被还原。正确做法是使用 Clash Verge Rev 的「Merge / Script 覆写功能」，在不改动原订阅的前提下追加自定义规则。"
  - q: "为什么自己手写 YAML 后客户端报缩进错误？"
    a: "YAML 对缩进极其敏感：必须使用英文半角空格（通常 2 个空格），绝对不能使用 Tab 制表符，且冒号后面必须紧跟一个空格。"
sources:
  - name: "Mihomo 官方配置参考"
    url: "https://wiki.metacubex.one/config/"
---

## 一、一份精简可读的 Mihomo YAML 结构示例

下面是一份去掉敏感信息的最小可读结构，帮助你快速建立全局认知：

```yaml
mixed-port: 7897
allow-lan: false
mode: rule
log-level: info

dns:
  enable: true
  enhanced-mode: fake-ip
  nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query

proxies:
  - name: "HK-示例节点"
    type: ss
    server: example-hk.invalid
    port: 443
    cipher: aes-128-gcm
    password: "your-password"

proxy-groups:
  - name: "节点选择"
    type: select
    proxies:
      - "自动选择"
      - "HK-示例节点"
      - DIRECT
  - name: "自动选择"
    type: url-test
    proxies:
      - "HK-示例节点"
    url: "https://www.gstatic.com/generate_204"
    interval: 300

rules:
  - DOMAIN-SUFFIX,cn,DIRECT
  - GEOIP,CN,DIRECT
  - MATCH,节点选择
```

---

## 二、常见策略组类型（`proxy-groups`）区别

| 类型（`type`） | 含义 | 适用场景 |
| :--- | :--- | :--- |
| `select` | 手动选择节点或子策略组 | 主策略组、ChatGPT 专用组、流媒体专用组 |
| `url-test` | 定时测速并自动切换到最低延迟节点 | 追求省心的自动测速组 |
| `fallback` | 按顺序检测可用性，主节点失效时自动切到备用节点 | 希望固定主力节点、仅故障时切换 |
| `load-balance` | 将请求按散列或轮询分散到多个节点 | 多节点并发下载（注意部分网站对 IP 频繁变动敏感） |

---

## 三、分流规则（`rules`）的匹配优先级

Clash 按**自顶向下**的顺序逐条匹配规则，一旦命中立即停止：

- `DOMAIN,example.com,节点选择`：完全匹配域名
- `DOMAIN-SUFFIX,openai.com,节点选择`：匹配主域名及其所有子域名
- `DOMAIN-KEYWORD,google,节点选择`：匹配包含关键词的域名
- `IP-CIDR,192.168.0.0/16,DIRECT,no-resolve`：匹配局域网或特定 IP 段（`no-resolve` 避免触发多余 DNS 查询）
- `GEOIP,CN,DIRECT`：匹配中国大陆 IP 段走直连
- `MATCH,节点选择`：写在最后一行，兜底所有未命中的流量
