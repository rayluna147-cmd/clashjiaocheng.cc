---
title: "Clash macOS 使用教程：M 系列芯片与 Intel Mac 安装及权限配置"
description: "macOS（Apple Silicon M1/M2/M3/M4 与 Intel）使用 Clash Verge Rev 完整教程：解决已损坏提示、系统代理授权、TUN 虚拟网卡与终端代理配置。"
category: "Clash 教程"
subcategory: "macOS 教程"
tags: ["macOS", "Apple Silicon", "Clash Verge Rev", "Mac 教程"]
pubDate: 2026-12-01
updatedDate: 2026-12-01
order: 4
keywords: ["Clash macOS 教程", "Mac Clash 下载", "Clash Verge Rev macOS"]
platforms: ["macOS"]
clientVersion: "macOS 12+ (arm64 / x64)"
schemaType: "HowTo"
quickAnswer: "macOS 用户推荐安装 Clash Verge Rev：M1/M2/M3/M4 芯片下载 aarch64.dmg，Intel Mac 下载 x64.dmg。若首次打开提示“已损坏”或“无法验证开发者”，在终端执行 xattr -cr 移除隔离属性后即可正常运行。"
relatedLinks:
  - title: "Clash Verge Rev 客户端详情"
    href: "/clients/clash-verge-rev/"
  - title: "Clash 订阅导入教程"
    href: "/subscription/import/"
  - title: "Clash TUN 模式与系统代理详解"
    href: "/config/tun-mode/"
faqs:
  - q: "macOS 提示“Clash Verge 已损坏，无法打开”是真的文件损坏了吗？"
    a: "不是。这是 macOS Gatekeeper 对未经过 Apple 公证的开源应用的默认隔离拦截。确认来自官方 GitHub Releases 后，通过终端清除隔离属性即可打开。"
  - q: "为什么开了系统代理后，Mac 终端里的 brew / git 还是慢？"
    a: "macOS 终端默认不自动继承图形界面的 HTTP 代理，你可以开启 TUN 模式，或在终端中复制 Clash Verge Rev 提供的导出环境变量命令（export https_proxy=...）。"
sources:
  - name: "Clash Verge Rev Releases"
    url: "https://github.com/clash-verge-rev/clash-verge-rev/releases"
---

## 一、区分芯片架构下载安装包

点击屏幕左上角苹果图标 →「关于本机」确认处理器类型：

- **Apple M1 / M2 / M3 / M4 系列**：下载 `aarch64.dmg`
- **Intel 处理器**：下载 `x64.dmg`

双击 `.dmg` 文件，将应用图标拖入 `Applications（应用程序）` 文件夹。

---

## 二、解决 macOS Gatekeeper 首次打开拦截

若首次启动时系统提示无法验证开发者或文件已损坏，请打开「终端（Terminal）」并执行：

```bash
sudo xattr -cr "/Applications/Clash Verge.app"
```

输入开机密码（输入时屏幕不显示星号，输完直接回车）后，重新双击打开应用即可。

---

## 三、导入订阅与开启代理

1. 在左侧「订阅」粘贴机场 Clash 订阅链接，点击导入并单击卡片激活。
2. 在「代理」中保持 **规则（Rule）** 模式，测速并选择低延迟节点。
3. 在「设置」中开启 **系统代理**。顶部菜单栏会出现小图标，点击可快速切换节点与模式。

### 进阶：在 Mac 上使用终端与开发工具

- **方案 A（最省心）**：在设置中授权安装服务模式并开启 **TUN 模式**，终端、Homebrew、Xcode、Cursor 等工具会自动走规则分流。
- **方案 B（轻量环境变量）**：保持 TUN 关闭，在终端按需执行：

```bash
export https_proxy=http://127.0.0.1:7897 http_proxy=http://127.0.0.1:7897 all_proxy=socks5://127.0.0.1:7897
```

（端口号以你客户端设置中实际显示的 Mixed Port 为准。）
