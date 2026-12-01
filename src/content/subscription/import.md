---
title: "Clash 订阅导入教程：一键导入与手动复制 URL 完整步骤"
description: "手把手教你把机场订阅导入 Clash Verge Rev、FlClash 与安卓 CMFA：涵盖 URL 导入、激活启用、一键导入协议与常见导入报错处理。"
category: "订阅配置"
subcategory: "订阅导入"
tags: ["Clash 订阅", "订阅导入", "Clash Verge Rev", "FlClash"]
pubDate: 2026-12-01
updatedDate: 2026-12-01
featured: true
order: 1
keywords: ["Clash 订阅导入", "Clash 机场订阅", "Clash 导入配置"]
platforms: ["Windows", "macOS", "Android", "Linux"]
schemaType: "HowTo"
quickAnswer: "在机场用户后台复制「Clash 订阅链接」（https:// 开头的 URL）→ 打开 Clash Verge Rev 或 FlClash → 进入「订阅 / Profiles」页面 → 粘贴 URL 点击导入 → 单击生成的配置卡片使其高亮激活 → 返回「代理」页选节点并开启系统代理。"
relatedLinks:
  - title: "Clash 订阅更新教程与定时同步"
    href: "/subscription/update/"
  - title: "Clash 订阅更新/导入失败排查"
    href: "/troubleshooting/subscription-update-failed/"
  - title: "支持 Clash 的机场推荐指南"
    href: "/recommend/"
faqs:
  - q: "点击机场后台的“一键导入 Clash”按钮没反应怎么办？"
    a: "一键导入依赖浏览器的 clash:// 自定义协议唤起本地软件。如果浏览器未关联协议，直接点击「复制订阅链接」，再手动粘贴到客户端「订阅」输入框导入，效果完全一致且更可靠。"
  - q: "订阅链接可以分享给朋友或发在公开群里吗？"
    a: "绝对不要！订阅链接内含你的账号专属 Token，泄露后他人可以直接消耗你的流量，甚至导致账号因设备数超限被封禁。若不慎泄露，请立即在机场后台重置订阅链接。"
sources:
  - name: "Clash Verge Rev 官方仓库"
    url: "https://github.com/clash-verge-rev/clash-verge-rev"
---

## 一、获取正确的 Clash 订阅链接

登录你的机场服务商后台，在「仪表盘 / 我的订阅」中找到 **复制 Clash 订阅**（或「复制通用订阅」，大部分现代机场会自动根据客户端 User-Agent 下发对应的 Mihomo YAML 配置）。

> **安全提醒**：截图求助或分享配置时，务必打码隐藏订阅链接中的 `token=` 或随机字符串部分。

---

## 二、桌面端导入步骤（Clash Verge Rev）

1. 打开 Clash Verge Rev，点击左侧菜单 **「订阅（Profiles）」**。
2. 将刚刚复制的 URL 粘贴至顶部的输入框中。
3. 点击右侧蓝色 **「导入（Import）」** 按钮。
4. 几秒后下方列表会生成一张新的配置卡片（通常会显示剩余流量与到期时间）。
5. **关键一步**：鼠标左键单击该卡片，确保它高亮选中（左侧出现蓝色标识线）。

---

## 三、手机端导入步骤（FlClash / CMFA）

- **FlClash**：打开底部「配置」→ 点击右下角 `+` → 选择「通过 URL 获取」→ 粘贴链接并保存 → 点击选中该配置 → 回仪表盘点启动。
- **Clash Meta for Android (CMFA)**：进入「配置」→ 点击右上角 `+` → 选择「从 URL 导入」→ 填入名称、URL，并将「自动更新」设为 `1440` 分钟（24 小时）→ 点击右上角保存 → 勾选该配置。

---

## 四、导入后必须核对的 3 件事

1. **检查节点列表是否为空**：切换到「代理（Proxies）」页面，确认能看到香港、日本、新加坡、美国等地区节点，而不是空白或只有 `DIRECT`。
2. **确认代理模式为 `Rule（规则）`**：避免误用全局模式导致国内网站变慢。
3. **测试延迟并开启系统代理**：点击测速按钮，选择有正常毫秒数值的节点，然后开启系统代理或 TUN 模式。
