---
title: "Clash 无法连接 / 开启后打不开网页怎么办？5 步标准排查清单"
description: "系统化排查 Clash 连接失败与开启系统代理后断网问题：按配置激活、系统时间、代理插件冲突、节点可用性与 TUN/DNS 顺序快速恢复上网。"
category: "故障排查"
subcategory: "Clash 无法连接"
tags: ["连接失败", "无法上网", "故障排查", "端口冲突"]
pubDate: 2026-12-01
updatedDate: 2026-12-01
featured: true
order: 1
keywords: ["Clash 连接失败", "Clash 无法连接", "Clash 开启后上不了网"]
platforms: ["Windows", "macOS", "Android", "Linux"]
quickAnswer: "Clash 开启后无法联网，80% 以上由 5 类原因造成：① 订阅只导入未选中激活；② 电脑/手机系统时间误差超过 90 秒；③ 浏览器装有 SwitchyOmega 等代理插件或同时开了其他代理工具抢占端口；④ 套餐到期/流量用尽或节点维护需更新订阅；⑤ 误开了全局模式但选中了失效节点。"
relatedLinks:
  - title: "Clash 节点全部超时的排查方法"
    href: "/troubleshooting/nodes-timeout/"
  - title: "Clash 订阅更新失败排查"
    href: "/troubleshooting/subscription-update-failed/"
  - title: "Clash DNS 异常排查"
    href: "/troubleshooting/dns-issues/"
faqs:
  - q: "关掉 Clash 之后，连百度和微信都打不开网页了怎么办？"
    a: "这是因为系统代理没有随程序退出自动关闭。Windows 打开「设置 → 网络和 Internet → 代理」关闭手动代理服务器；macOS 打开「系统设置 → 网络 → 代理」取消勾选网页代理（HTTP/HTTPS）。"
  - q: "为什么浏览器能上外网，但终端和部分软件连不上？"
    a: "这些软件默认不走系统 HTTP 代理。请在 Clash Verge Rev 中安装服务模式并开启 TUN 虚拟网卡，或为终端单独配置代理环境变量。"
sources:
  - name: "Clash Verge Rev 常见问题汇总"
    url: "https://github.com/clash-verge-rev/clash-verge-rev"
---

## 按这 5 步从快到慢排查（通常 2 分钟定位）

### 第 1 步：核对订阅是否真正「选中」且未过期
- 打开客户端「订阅 / Profiles」，确认目标配置卡片处于高亮选中状态。
- 查看卡片上的**剩余流量与到期日期**，确认没有流量耗尽或套餐到期。

### 第 2 步：同步操作系统时间（极易忽略）
VMess、Trojan、TLS 握手均依赖客户端与服务器时间一致。若本地时钟偏差超过 60–90 秒，所有节点会静默连接失败。
- **Windows**：右键任务栏时间 → 调整日期和时间 → 开启自动设置时间并点「立即同步」。
- **macOS**：系统设置 → 通用 → 日期与时间 → 开启自动设定日期与时间。

### 第 3 步：检查代理软件与浏览器扩展冲突
- 退出 v2rayN、SSR、公司 VPN 或其他同时运行的代理工具。
- 检查 Chrome / Edge 是否安装了 **SwitchyOmega、ZeroOmega** 等扩展：如已安装，请切换为「系统代理」模式，避免扩展强行把流量导向已关闭的旧端口。

### 第 4 步：切换规则模式并测速换节点
- 在「代理 / Proxies」顶部确认当前为 **规则（Rule）** 模式。
- 点击测速按钮，如果某个节点超时，手动切换其他地区节点（如从香港切到日本/新加坡）。
- 若所有节点全红超时，请转至 [Clash 节点全部超时排查](/troubleshooting/nodes-timeout/)。

### 第 5 步：检查连接日志与内核状态
- 打开客户端「日志（Logs）」或「连接（Connections）」页面。
- 如果看到 `mihomo` 内核启动失败提示，检查软件安装路径是否包含中文字符，或安全软件是否误隔离了内核可执行文件。
