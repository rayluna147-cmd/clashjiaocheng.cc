---
title: "Clash 分流 ChatGPT / Claude / Gemini 完整规则教程：Mihomo 覆写 YAML 防地区限制与防降智"
description: "手把手教你用 Clash Verge Rev / FlClash 的全局扩展配置（Merge）给 ChatGPT、Claude、Gemini、Cursor 与 Copilot 单独分组分流，彻底解决香港节点报错、429 限流与账号地区风控。"
category: "高级配置"
subcategory: "AI 工具分流"
tags: ["ChatGPT 分流", "Claude 规则", "Gemini 分流", "Mihomo 覆写", "Clash 规则"]
pubDate: 2026-12-02
updatedDate: 2026-12-02
featured: true
order: 4
keywords: ["Clash ChatGPT 分流", "Clash Claude 规则", "Clash Gemini 地区不支持", "Clash AI 分流配置", "Mihomo 覆写规则"]
platforms: ["Windows", "macOS", "Linux", "Android", "OpenWrt"]
clientVersion: "Mihomo 内核生态（Clash Verge Rev / FlClash / Clash Party）"
schemaType: "HowTo"
quickAnswer: "想让 ChatGPT、Claude、Gemini 在 Clash 里长期不报地区限制，核心就两步：① 不要把 AI 工具和日常看视频混在同一个自动测速组里（自动测速经常切到不支持 AI 的香港节点）；② 在 Clash Verge Rev 的「全局扩展配置（Merge）」里通过 prepend-rules 把 OpenAI、Anthropic、Google AI 域名定向绑定到一个独立的「AI 专用」策略组，手动锁死在日本、新加坡或美国节点。"
relatedLinks:
  - title: "Clash YAML 配置与 Merge 覆写基础"
    href: "/config/yaml/"
  - title: "Clash TUN 模式与系统代理区别"
    href: "/config/tun-mode/"
  - title: "Clash 网速慢与 429 限流排查指南"
    href: "/troubleshooting/slow-speed-congestion/"
  - title: "2026 六大 Clash 机场深度测评排行"
    href: "/reviews/"
faqs:
  - q: "为什么我明明已经换了美国节点，打开 ChatGPT 或 Gemini 还是提示当前地区不支持？"
    a: "九成是旧会话残留或者分流没生效。请按三步处理：先去 Clash「连接（Connections）」页面点击「关闭全部连接」清掉旧 TCP 长连接；再把浏览器里对应网站的 Cookie 和站点数据清空（或者直接开无痕窗口试）；最后核对你在「连接」里看到 openai.com / gemini.google.com 实际命中的是不是你刚切的美国节点，而不是被机场自带的默认规则截胡送去了香港。"
  - q: "香港节点延迟只有 30ms 特别快，能不能用来上 ChatGPT、Claude 或 Gemini？"
    a: "默认原生香港 IP 均不在 OpenAI、Anthropic 和 Google Gemini 的官方支持地区名单里。除非机场专门为该香港节点做了海外落地转发（部分机场会在节点名里注明 AI 解锁），否则常规香港节点必报地区不可用。最省心的办法还是把 AI 专用组固定在日本、新加坡、台湾或美国节点。"
  - q: "为什么我把规则直接写进机场订阅的 YAML 文件，过两天又失效了？"
    a: "因为机场订阅开启了定时更新，每次拉取远端配置都会把本地源文件整份覆盖掉。正确姿势是把自定义规则写进 Clash Verge Rev 的「全局扩展配置（Merge）」或 FlClash 的覆写设置里，这样不管订阅怎么更新，你的 AI 分流规则都永远置顶生效。"
  - q: "用 Cursor、Claude Code 或 Codex CLI 这类终端 AI 工具，配了规则为什么还是连不上？"
    a: "浏览器走的是系统代理，而命令行终端（PowerShell、Zsh、Git Bash）和部分桌面 IDE 默认不理会系统 HTTP 代理。要么在客户端开启 TUN 虚拟网卡模式让内核底层统一接管，要么在终端里手动 export https_proxy 指向 Clash 的混合端口（如 7897）。"
  - q: "访问 ChatGPT 经常遇到 429 Too Many Requests 或无限转圈过不了 Cloudflare 验证怎么办？"
    a: "这说明当前节点共享出口 IP 同一时间在刷 AI 的人太多了，被上游风控限频。别死磕列表最顶部的 01 号热门节点，把「AI 专用」策略组手动切到编号靠后的日本、新加坡或美国节点，或者换一家用户池更干净的订阅，通常十几秒就能恢复。"
  - q: "每天重度用 ChatGPT、Claude 加上 Cursor 写代码，一个月大概消耗多少流量？"
    a: "纯文字对话、API 调用和代码补全其实极其省流量，哪怕每天高强度写代码 8 小时，一个月往往也就 5GB 到 15GB 左右。真正烧流量的是网页里顺带刷 4K 视频、下大模型权重或同步网盘。如果只用来搞 AI 和查资料，15 元 50GB 档就够；要是还兼顾日常影音和多设备，18 元 100GB–120GB 档更从容。"
  - q: "为什么开了 Gemini 分流，结果 Google 搜索也跟着变慢或者跳验证码？"
    a: "千万别图省事把整个 google.com 一锅端塞进美国冷门节点。Gemini 的核心接口主要走 gemini.google.com、generativelanguage.googleapis.com、aistudio.google.com 和 makersuite.google.com，精准分流这几个域名即可，普通谷歌搜索照样可以留在你延迟最低的日常主力组里。"
sources:
  - name: "Mihomo 官方配置与规则参考文档"
    url: "https://wiki.metacubex.one/config/rules/"
  - name: "Clash Verge Rev 全局扩展配置（Merge）说明"
    url: "https://github.com/clash-verge-rev/clash-verge-rev"
---

用 Clash 配合 AI 工具干活的朋友，十个里有九个都踩过这个让人血压飙升的坑：

早上出门前明明在 Clash 里把节点切到了日本，ChatGPT、Claude、Gemini、Cursor 丝滑得像本地软件一样；结果中午刷个 B 站或者切回「自动选择（url-test）」想让油管加载快一点，自动测速一看香港节点延迟 28ms 最低，啪一下把你切回香港去了。下午你打开 Claude 刚贴完两百行报错日志，页面直接甩你一句「App unavailable in your country」，甚至顺手把你的登录态给踢了。

更烦人的是，很多人以为只要把机场订阅文件打开、手动加几行 `DOMAIN-SUFFIX,openai.com` 就完事了，结果第二天订阅一自动更新，辛辛苦苦改的规则瞬间被洗得干干净净。

今天这篇教程不讲空话，直接按老玩家日常干活的真实思路，把 **ChatGPT / Claude / Gemini / Cursor / Copilot 的独立分流方案** 从原理到可直接复制的 Mihomo 覆写 YAML 一步步讲透。配完这一套，你日常刷网页、看油管随便切香港低延迟节点，所有 AI 流量在后台稳稳锁死在干净的日/新/美节点上，互不打架，而且订阅怎么更新都不会丢。

---

## 一、为什么不单独给 AI 建分流组，迟早会翻车？

把 AI 工具丢进默认的「节点选择」或者「自动选择」大锅饭里，日常一定会遇到三个躲不开的麻烦：

### 1. 「自动测速」天生偏爱香港，而三大 AI 全都屏蔽常规香港 IP
Clash 里的 `url-test` 自动测速组只看一件事——谁的延迟毫秒数最低。对国内绝大多数宽带来说，香港节点的物理距离最近、延迟通常在 20ms–50ms，而日本、新加坡一般在 60ms–100ms，美国更是 140ms 起步。只要你主策略组挂着自动测速，它就会不知疲倦地把流量往香港切。

而 OpenAI（ChatGPT）、Anthropic（Claude）和 Google（Gemini / AI Studio）目前对常规香港原生 IP 全部采取地区限制策略。结果就是：**测速越勤快，你 AI 掉线越频繁。**

### 2. IP 频繁跨国横跳，极易触发 Claude 封号和 ChatGPT 降智
特别是 **Claude**，风控敏感度在几家 AI 里出了名的高。上午你的登录 IP 在新加坡，中午自动测速切去台湾，晚上又切到美西洛杉矶，在风控系统眼里这就是典型的异常共享或账号倒卖行为。轻则频繁弹 Cloudflare 人机验证、ChatGPT 偷偷把你降级成低配模型回复，重则直接喜提 Claude 账号 Disabled。

给 AI 单独建一个 `select` 手动锁定策略组，挑一个相对冷门、稳得住的日本或美国节点长期挂着不动，是保护你几十美元 Plus / Pro 订阅最值钱的习惯。

### 3. 日常上网和 AI 干活对节点的需求完全相反
看 4K 视频、刷 GitHub、下开发依赖，你想要的是**低延迟、高带宽**（香港/台湾/新加坡最快）；而用 AI 写代码、做深度检索，哪怕延迟 150ms 根本感觉不出来（大语言模型首字思考时间本来就是几百毫秒起步），你真正要的是**地区合规、IP 干净、不乱跳、不报 429**。把两类需求拆开分流，才是 Clash 规则引擎真正香的地方。

---

## 二、动手前先看清：四大主流 AI 工具到底走哪些域名？

很多网上流传的旧规则集动辄几百行，其实不少域名早已废弃，反而漏掉了最近新出的接口域名（比如 Gemini 的 `aistudio.google.com`、Claude 的 `claude.ai` 新 CDN、OpenAI 的 `chatgpt.com` 主域与 `oaistatic.com`）。

下面这张表是我自己日常在 Clash「连接（Connections）」日志里抓出来核对过的核心域名清单，够精准也够轻量：

| AI 平台 | 核心必分流域名 | 推荐锁定地区 | 常见踩坑点 |
| :--- | :--- | :--- | :--- |
| **ChatGPT / OpenAI** | `openai.com`、`chatgpt.com`、`oaistatic.com`、`oaiusercontent.com`、`auth0.com`（登录用） | 日本 / 新加坡 / 美国 / 台湾 | 漏掉 `chatgpt.com` 或 `oaiusercontent.com` 会导致能打开页面但图片/附件传不上去 |
| **Claude / Anthropic** | `anthropic.com`、`claude.ai`、`claude.com` | 美国 / 日本 / 新加坡 | 极度怕 IP 乱跳，**强烈建议固定死单个节点**，别用自动测速或负载均衡 |
| **Google Gemini / AI Studio** | `gemini.google.com`、`aistudio.google.com`、`generativelanguage.googleapis.com`、`makersuite.google.com`、`alkalimakersuite-pa.clients6.google.com` | 美国（功能最全）/ 日本 / 新加坡 | 千万别把整个 `google.com` 全扔进去，只精准分流这几个子域就行 |
| **Cursor / GitHub Copilot** | `cursor.sh`、`cursor.com`、`api2.cursor.sh`、`copilot-proxy.githubusercontent.com`、`api.githubcopilot.com` | 日本 / 新加坡 / 美国 | Cursor 桌面端和 CLI 工具建议配合 **TUN 模式**，否则容易出现对话卡死 |

---

## 三、核心实操：用 Clash Verge Rev 全局覆写（Merge）一劳永逸配好 AI 分流

先说一遍血泪铁律：**千万不要右键点机场订阅去直接改它的 YAML 源文件！** 只要机场订阅更新，你改的全没了。

正确做法是使用 **Clash Verge Rev** 的「全局扩展配置（Merge）」功能（FlClash、Clash Party 也有类似的覆写入口）。原理很简单：你只写“要追加到最前面的几条规则”，内核启动时会自动把你的覆写内容合并到机场原始订阅的最顶部。因为 Clash 规则是**从上往下首次命中生效**，排在最顶部的 `prepend-rules` 拥有最高优先级，稳稳压过机场自带规则。

### 第 1 步：确认你机场订阅里用来做 AI 的策略组名字

打开 Clash Verge Rev，点左侧 **「代理（Proxies）」**，看看你当前机场自带的策略组叫什么名字：

- **情况 A（最常见）**：机场已经贴心地建好了专门的组，比如叫 `🤖 AI`、`ChatGPT`、`OpenAI` 或 `AI专用`。如果是这种情况，你甚至不需要自己新建策略组，直接把下面代码里的策略组名改成你屏幕上看到的**一字不差的名字**（注意连 Emoji 表情和空格都要完全一致！）就行。
- **情况 B（机场没建专用组）**：如果你的机场只有一个总组（比如叫 `节点选择`），我们可以用下面的配置直接把 AI 域名指向一个你挑好的固定节点名（比如 `日本 03` 或 `美国 05`），或者通过 Script 覆写自动生成一个独立的 `AI专用` 组。

### 第 2 步：配置全局扩展覆写（Merge YAML）

在 Clash Verge Rev 左侧点 **「订阅（Profiles）」** → 找到页面下方或右上角的 **「全局扩展配置（Global Extend Config）」** → 右键点 **「编辑文件」**，把下面这段干净的 YAML 粘贴进去保存：

```yaml
# ==========================================
# Clash Verge Rev 全局扩展覆写：AI 精准分流
# 说明：请将下方的 "AI专用" 替换为你代理面板里实际存在的策略组名或固定节点名
# ==========================================

prepend-rules:
  # --- OpenAI / ChatGPT ---
  - DOMAIN-SUFFIX,openai.com,AI专用
  - DOMAIN-SUFFIX,chatgpt.com,AI专用
  - DOMAIN-SUFFIX,oaistatic.com,AI专用
  - DOMAIN-SUFFIX,oaiusercontent.com,AI专用
  - DOMAIN-SUFFIX,sora.com,AI专用

  # --- Anthropic / Claude ---
  - DOMAIN-SUFFIX,anthropic.com,AI专用
  - DOMAIN-SUFFIX,claude.ai,AI专用
  - DOMAIN-SUFFIX,claude.com,AI专用

  # --- Google Gemini & AI Studio ---
  - DOMAIN,gemini.google.com,AI专用
  - DOMAIN,aistudio.google.com,AI专用
  - DOMAIN,makersuite.google.com,AI专用
  - DOMAIN-SUFFIX,generativelanguage.googleapis.com,AI专用
  - DOMAIN-SUFFIX,alkalimakersuite-pa.clients6.google.com,AI专用
  - DOMAIN-SUFFIX,deepmind.com,AI专用
  - DOMAIN-SUFFIX,deepmind.google,AI专用

  # --- Cursor / Perplexity / Copilot ---
  - DOMAIN-SUFFIX,cursor.sh,AI专用
  - DOMAIN-SUFFIX,cursor.com,AI专用
  - DOMAIN-SUFFIX,perplexity.ai,AI专用
  - DOMAIN,api.githubcopilot.com,AI专用
  - DOMAIN,copilot-proxy.githubusercontent.com,AI专用
```

> **新手最容易翻车的细节**：YAML 里冒号和逗号后面**不要乱打中文逗号**，且 `- DOMAIN-SUFFIX,...` 前面必须严格是 **2 个英文半角空格**，绝对不能按 Tab 键。写完保存后如果左下角弹出红色语法报错，十有八九就是策略组名 `AI专用` 在你当前订阅里不存在——把它改成你机场面板里真实存在的组名（或者直接改成某个具体美国/日本节点的名字）立刻就绿了。

### 第 3 步：如果你希望全自动生成独立「AI专用」分组（进阶 JS 脚本覆写）

如果你不想每次换机场都手动改组名，可以直接用 Clash Verge Rev 的 **「全局扩展脚本（Global Extend Script）」**。这段极简 JavaScript 会在加载任何机场订阅时，自动筛选出名字里带日本、新加坡、美国、台湾的节点（自动排除香港），帮你建一个全新的 `AI专用` 策略组并把上面的规则插到最顶部：

```javascript
function main(config) {
  const aiGroupName = "AI专用";
  const allProxies = (config.proxies || []).map((p) => p.name);

  // 自动挑出非香港的日/新/美/台节点放进 AI 专用组
  const aiNodes = allProxies.filter(
    (name) =>
      /(日本|JP|新加坡|SG|美国|US|台湾|TW|狮城)/i.test(name) &&
      !/(香港|HK|剩余|到期|官网|倍率)/i.test(name)
  );

  if (aiNodes.length > 0) {
    config["proxy-groups"] = config["proxy-groups"] || [];
    const exists = config["proxy-groups"].some((g) => g.name === aiGroupName);
    if (!exists) {
      config["proxy-groups"].unshift({
        name: aiGroupName,
        type: "select",
        proxies: aiNodes,
      });
    }
  }

  const aiRules = [
    `DOMAIN-SUFFIX,openai.com,${aiGroupName}`,
    `DOMAIN-SUFFIX,chatgpt.com,${aiGroupName}`,
    `DOMAIN-SUFFIX,oaistatic.com,${aiGroupName}`,
    `DOMAIN-SUFFIX,oaiusercontent.com,${aiGroupName}`,
    `DOMAIN-SUFFIX,anthropic.com,${aiGroupName}`,
    `DOMAIN-SUFFIX,claude.ai,${aiGroupName}`,
    `DOMAIN,gemini.google.com,${aiGroupName}`,
    `DOMAIN,aistudio.google.com,${aiGroupName}`,
    `DOMAIN-SUFFIX,generativelanguage.googleapis.com,${aiGroupName}`,
    `DOMAIN-SUFFIX,cursor.sh,${aiGroupName}`,
    `DOMAIN-SUFFIX,cursor.com,${aiGroupName}`,
    `DOMAIN-SUFFIX,perplexity.ai,${aiGroupName}`,
  ];

  config.rules = [...aiRules, ...(config.rules || [])];
  return config;
}
```

保存并启用该扩展脚本后，点回左侧 **「代理（Proxies）」**，你会看到最上方多出一个崭新的 **`AI专用`** 分组。在里面挑一个冷门一点的日本或美国节点点一下锁死，以后不管你下面日常浏览怎么切香港、怎么开自动测速，AI 流量永远稳如泰山。

---

## 四、配完规则怎么验证？用「连接」面板 10 秒验明正身

规则配完千万别凭感觉猜有没有生效，打开浏览器访问 `chatgpt.com` 或 `gemini.google.com`，同时切到 Clash Verge Rev 左侧的 **「连接（Connections）」**：

1. 在顶部搜索框输入 `chatgpt` 或 `claude` 或 `gemini`；
2. 看列表里对应的那一行：
   - **规则（Rule）列**：应该清晰显示命中了你刚写的 `DomainSuffix(chatgpt.com)`；
   - **链路（Chains）列**：应该显示 `AI专用 -> 你锁定的日本/美国节点`。
3. **关键一步**：如果以前开着香港节点访问过，浏览器和客户端里会残留旧的长连接。务必点一下连接页右上角的 **「关闭全部连接」**，再按 `Ctrl + Shift + R` 强制刷新网页（或者清空该站点 Cookie），地区限制提示就会当场消失。

---

## 五、终端 AI 工具（Claude Code / Cursor / Codex CLI）额外要注意什么？

浏览器里的网页版 AI 只要开了系统代理就能走通，但如果你用的是 **Cursor、VS Code Copilot、Claude Code、Gemini CLI、Python OpenAI SDK** 这些开发工具，常常会出现“浏览器能聊 ChatGPT，终端一调 API 就 Timeout”的怪现象。

原因我们在 [Clash TUN 模式与系统代理区别](/config/tun-mode/) 里拆解过：命令行程序默认根本不看操作系统的 HTTP 代理设置。解法二选一：

1. **最省心方案**：在 Clash Verge Rev 里安装好「服务模式（Service Mode）」并直接打开 **TUN 模式**。开启后整台电脑所有进程（包括终端、IDE、Python 脚本）都会按你刚配的 `AI专用` 规则自动走分流。
2. **不开 TUN 的轻量方案**：在当前终端窗口临时注入环境变量（端口号以你客户端设置的混合端口为准，Verge Rev 默认是 `7897`）：

```bash
# macOS / Linux / Git Bash
export https_proxy=http://127.0.0.1:7897 http_proxy=http://127.0.0.1:7897 all_proxy=socks5://127.0.0.1:7897
```

```powershell
# Windows PowerShell
$env:https_proxy="http://127.0.0.1:7897"; $env:http_proxy="http://127.0.0.1:7897"
```

更多 Windows 与 Mac 开发者代理细节，可以直接对照 [Clash Windows 使用指南](/guide/windows-guide/) 和 [Clash macOS 使用指南](/guide/macos-guide/) 抄作业。

---

## 六、选一条适合长期跑 AI 工具的 Clash 订阅：怎么挑不花冤枉钱？

规则配得再漂亮，最后还是得落到节点本身。跑 AI 工具对机场的要求其实很实在：**节点地区要全（日/新/美都要有多个编号可切，方便遇到 429 换冷门 IP）、支持标准 Clash/Mihomo 订阅、而且月付门槛别太高，方便自己先拿一个月实测自家宽带和常用 AI 的契合度。**

结合本站核验整理的 [2026 六大 Clash 机场深度测评排行](/reviews/)，如果你平时主力就是 AI 办公 + 查资料 + 日常影音，可以按自己的预算和月流量直接对号入座：

- **综合主力首选（排名第 1）**：<a href="https://gnt001.gntvipaff.cc/#/?code=FRrxGbbY" target="_blank" rel="nofollow sponsored noopener"><strong>光年梯</strong></a>（折前 ¥18/月含 120GB，结账输入优惠码 `GNT80` 享专属折扣，折后价以官网结算页为准）。120GB 足够你电脑+手机双端挂着 AI 工具再顺手刷油管，单价在六家里最划算，详见 [光年梯 5000 字深度测评](/reviews/guangnianti/)。
- **均衡主力二号位（排名第 2）**：<a href="https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW" target="_blank" rel="nofollow sponsored noopener"><strong>极连云</strong></a>（折前 ¥18/月含 100GB，优惠码 `JLY888`）。100GB 刚好踩在上班族和开发者的黄金舒适区，非常适合和光年梯交叉月付实测，详见 [极连云深度测评](/reviews/jilianyun/)。
- **纯文字 AI / 低预算备线（排名第 3 / 第 4 / 第 6）**：如果平时不看视频、纯粹拿来跑 ChatGPT/Claude/Cursor 查资料，每月 10–30GB 根本用不完，15 元档的 <a href="https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY" target="_blank" rel="nofollow sponsored noopener"><strong>快狸</strong></a>（¥15/50G，码 `kl888`）、<a href="https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w" target="_blank" rel="nofollow sponsored noopener"><strong>速界</strong></a>（¥15/50G，码 `sujie888`）或 <a href="https://everett7623.kosingaff.com//#/?code=4PQnpXx6" target="_blank" rel="nofollow sponsored noopener"><strong>可信云</strong></a>（¥15/60G，码 `kxy80`）就很轻巧，拿来当主力之外的第二防失联备线也毫无压力。
- **预算充裕想错开低价池（排名第 5）**：<a href="https://wep.edgenovaaff.com/#/?code=4wmwcLDL" target="_blank" rel="nofollow sponsored noopener"><strong>边缘节点</strong></a>（折前 ¥25/月含 100GB，优惠码 `xk808`），适合预算更宽裕、想体验中高价位档的朋友月付试水。

> **老玩家最后一句忠告**：不管选哪家，第一次一律先按月付配合优惠码亲测一周，在晚上 21:00–23:00 自己打开 ChatGPT、Claude 和 Gemini 实际敲几轮对话，确认不弹 429、不乱掉线再考虑长期续费。顺手在 [套餐对比与流量计算器](/compare/) 里算一下自己每月真实消耗，基本就不会花冤枉钱。
