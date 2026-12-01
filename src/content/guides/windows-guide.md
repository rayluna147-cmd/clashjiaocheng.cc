---
title: "Clash Windows 使用教程：Clash Verge Rev 安装、导入订阅与服务模式配置"
description: "Windows 10 / 11 使用 Clash 完整指南：详解 Clash Verge Rev 安装包选择、安装路径避坑、订阅导入、系统代理与 TUN 服务模式开启。"
category: "Clash 教程"
subcategory: "Windows 教程"
tags: ["Windows", "Clash Verge Rev", "Clash Windows", "TUN 模式"]
pubDate: 2026-12-01
updatedDate: 2026-12-01
featured: true
order: 3
keywords: ["Clash Windows 教程", "Clash Windows 下载", "Clash Verge Rev Windows"]
platforms: ["Windows"]
clientVersion: "Windows 10 / 11 (x64 / ARM64)"
schemaType: "HowTo"
quickAnswer: "Windows 10/11 用户首选 Clash Verge Rev：从 GitHub Releases 下载 x64_setup.exe，安装到纯英文路径，导入 Clash 订阅并选中后开启「系统代理」。如需让终端、UWP 应用或游戏走代理，在设置中安装服务模式并开启 TUN 模式即可。"
relatedLinks:
  - title: "Clash Verge Rev 客户端详情"
    href: "/clients/clash-verge-rev/"
  - title: "Clash Party 桌面客户端"
    href: "/clients/clash-party/"
  - title: "Clash 订阅导入教程"
    href: "/subscription/import/"
  - title: "Clash 无法连接排查"
    href: "/troubleshooting/connection-failed/"
faqs:
  - q: "Windows Defender 提示拦截或报毒怎么办？"
    a: "由于开源代理软件未购买昂贵的商业代码签名证书，SmartScreen 偶尔会弹窗提示。只要确认下载自官方 GitHub Releases，点击「更多信息 → 仍要运行」即可。"
  - q: "退出 Clash 后浏览器全部打不开网页是什么原因？"
    a: "通常是异常强制结束进程导致 Windows 系统代理开关未自动还原。打开 Windows「设置 → 网络和 Internet → 代理」，手动关闭「使用代理服务器」即可立即恢复。"
sources:
  - name: "Clash Verge Rev GitHub Releases"
    url: "https://github.com/clash-verge-rev/clash-verge-rev/releases"
---

## 一、选择正确的 Windows 安装包

在 [Clash Verge Rev 官方 Releases](https://github.com/clash-verge-rev/clash-verge-rev/releases) 页面中，常见的 Windows 文件命名如下：

- **`Clash.Verge_x.x.x_x64-setup.exe`**（推荐）：适用于绝大多数 64 位 Intel / AMD 处理器电脑。
- **`Clash.Verge_x.x.x_arm64-setup.exe`**：仅适用于高通骁龙等 ARM 架构的 Windows 笔记本（如 Surface Pro X）。
- **便携版（Portable `.zip`）**：解压即用，适合不想写入安装目录的进阶用户。

> **避坑提醒**：安装目录请保持默认或自定义为纯英文路径（如 `C:\Program Files\Clash Verge`），避免路径中出现中文或特殊符号。

---

## 二、导入订阅与开启系统代理

1. 启动 Clash Verge Rev，在左侧「设置」中可将界面语言切换为简体中文。
2. 进入左侧 **「订阅」**，粘贴机场提供的 Clash 订阅地址并点击 **「导入」**。
3. 单击新出现的订阅卡片，确保其处于**激活高亮状态**。
4. 进入 **「代理」** 页面，顶部选择 **「规则（Rule）」**，点击测速并挑选延迟稳定的节点。
5. 回到 **「设置」**，打开 **「系统代理」** 开关。此时系统托盘图标变化，浏览器即可正常分流访问。

---

## 三、Windows 开启 TUN 模式（解决终端/游戏不走代理）

在 Windows 上，很多开发工具（Git、Python pip、Docker、WSL）和客户端软件不会自动遵循系统 HTTP 代理。此时需要开启 TUN 虚拟网卡：

1. 进入 Clash Verge Rev「设置」→ 找到 **「服务模式（Service Mode）」** → 点击右侧盾牌图标安装系统服务（会弹出 UAC 管理员确认框，点击「是」）。
2. 服务状态变为绿色已安装后，打开 **「TUN 模式」** 开关。
3. 若配合 WSL2 使用，请在「设置」中开启「允许局域网连接（Allow LAN）」以便子系统通信。

---

## 四、Windows 常见冲突检查

- **不要同时开启多个代理软件**：例如同时开着 v2rayN、SSR 或浏览器插件 SwitchyOmega 指向旧端口，会导致 `7897` / `7890` 端口抢占或流量死循环。
- **确保 Windows 系统时间自动同步**：右键任务栏右下角时间 → 调整日期和时间 → 点击「立即同步」。时间误差超过 90 秒会导致 VMess/Trojan 节点鉴权失败。
