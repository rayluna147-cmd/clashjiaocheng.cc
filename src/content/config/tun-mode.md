---
title: "Clash TUN 模式与系统代理有什么区别？原理与开启指南"
description: "彻底讲清 Clash 系统代理（System Proxy）与 TUN 虚拟网卡模式的工作层级、优缺点对比、适用场景，以及 Windows/macOS 开启 TUN 的注意事项。"
category: "订阅配置"
subcategory: "高级配置"
tags: ["TUN 模式", "系统代理", "虚拟网卡", "分流原理"]
pubDate: 2026-12-01
updatedDate: 2026-12-01
featured: true
order: 2
keywords: ["Clash TUN 模式", "Clash 系统代理", "TUN 模式原理"]
platforms: ["Windows", "macOS", "Linux"]
quickAnswer: "系统代理工作在应用层（HTTP/SOCKS5），只对主动遵循系统代理设置的软件（如浏览器）生效，资源占用极低；TUN 模式在操作系统层创建虚拟网卡，能接管几乎全部 TCP/UDP/ICMP 流量（包括命令行、UWP 应用与联机游戏），但需要管理员/服务模式权限且耗电略高。"
relatedLinks:
  - title: "Clash DNS 配置原理（Fake-IP 与防污染）"
    href: "/config/dns/"
  - title: "Clash Windows 服务模式配置"
    href: "/guide/windows-guide/"
  - title: "Clash 无法连接排查"
    href: "/troubleshooting/connection-failed/"
faqs:
  - q: "开启 TUN 模式后还需要同时开系统代理吗？"
    a: "通常可以只开 TUN 模式，避免流量被双重代理或部分应用出现回环；少数特殊软件若显式依赖系统 HTTP 代理，才考虑按需配合。"
  - q: "为什么开启 TUN 模式后国内网速也变慢了？"
    a: "请检查是否误选了全局模式（Global），或者检查 TUN 下的 DNS 配置是否正确分流国内域名。正常规则模式下，国内直连流量仍会直接走本地宽带出口。"
sources:
  - name: "Mihomo TUN 模式官方说明"
    url: "https://wiki.metacubex.one/config/inbound/tun/"
---

## 一、系统代理 vs TUN 模式核心对比

| 对比维度 | 系统代理（System Proxy） | TUN 虚拟网卡模式（TUN Mode） |
| :--- | :--- | :--- |
| **工作层级** | 应用层（修改 OS 的 HTTP/SOCKS 代理地址） | 网络层（虚拟网络接口，接管三层/四层数据包） |
| **接管范围** | 浏览器、支持系统代理的桌面软件 | 几乎所有应用：终端（Git/npm/pip）、游戏、Telegram、桌面客户端 |
| **UDP 支持** | 有限（多数 HTTP 代理不转发 UDP） | **完整支持 UDP**（适合语音、游戏与 QUIC） |
| **权限需求** | 普通用户权限即可 | 需要管理员权限或安装服务模式（Service Mode） |
| **性能与耗电** | 极轻 | 略高（所有数据包经过内核虚拟网卡） |

---

## 二、什么时候该用哪一种？

- **仅浏览器上网 / 日常办公**：只开 **系统代理** 就足够，最轻快省电。
- **开发者使用 Git、Docker、Homebrew、Claude Code / CLI 工具**：强烈建议开启 **TUN 模式**，省去为每个命令行工具单独配置 `http_proxy` 环境变量的麻烦。
- **联机游戏 / 语音 / 部分不遵守系统代理的桌面 App**：开启 **TUN 模式**（并确认机场节点支持 UDP 转发）。

---

## 三、开启 TUN 模式的标准检查清单

1. **先安装服务模式**：在 Clash Verge Rev 设置中完成 Service Mode 安装（图标变绿）。
2. **确保 DNS 模块已启用**：TUN 模式下通常需要配合 `dns.enable: true` 与 `enhanced-mode: fake-ip`，否则域名规则无法正确匹配。
3. **避免与商业 VPN 软件同时开启**：同时运行两个会接管路由表的虚拟网卡（如公司办公 VPN + Clash TUN）极易导致路由冲突断网。
