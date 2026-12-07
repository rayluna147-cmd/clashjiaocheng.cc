---
title: "Clash 流媒体分流教程：Netflix / Disney+ / YouTube / TikTok 精准规则与防解锁失效实操"
description: "手把手教你用 Clash Verge Rev / FlClash 的全局扩展配置（Merge）给 Netflix、Disney+、YouTube、TikTok 与 Spotify 分别绑定地区节点，解决只看自制剧、TikTok 黑屏与月底流量偷跑。"
category: "高级配置"
subcategory: "流媒体分流"
tags: ["Netflix 分流", "Disney+ 规则", "TikTok 分流", "YouTube 4K", "Mihomo 覆写"]
pubDate: 2026-12-07
updatedDate: 2026-12-07
featured: true
order: 5
keywords: ["Clash Netflix 分流", "Clash Disney+ 规则", "Clash TikTok 分流", "Clash 流媒体分流配置", "Mihomo 流媒体规则"]
platforms: ["Windows", "macOS", "Linux", "Android", "OpenWrt"]
clientVersion: "Mihomo 内核生态（Clash Verge Rev / FlClash / Clash Party）"
schemaType: "HowTo"
quickAnswer: "想让 Netflix、Disney+、YouTube 和 TikTok 在 Clash 里各走各的合适地区，千万别全部堆进同一个默认策略组：在 Clash Verge Rev「全局扩展配置（Merge）」里用 prepend-rules 把四大平台域名拆成独立分组——Netflix / Disney+ 绑到支持非自制剧的港/新/台/日节点，TikTok 避开香港绑到日/美/台节点，YouTube 绑到带宽最宽的 1x 普通节点防止误烧高倍流量。"
relatedLinks:
  - title: "Clash 分流 ChatGPT / Claude / Gemini 完整规则"
    href: "/config/ai-routing-rules/"
  - title: "Clash YAML 配置与 Merge 覆写基础"
    href: "/config/yaml/"
  - title: "Clash 网速慢、晚高峰卡顿与 429 排查"
    href: "/troubleshooting/slow-speed-congestion/"
  - title: "2026 六大 Clash 机场深度测评排行"
    href: "/reviews/"
faqs:
  - q: "为什么连上节点后 Netflix 能打开，但搜不到热门剧（比如《绝命毒师》《进击的巨人》），只剩原创自制剧？"
    a: "这是因为当前节点的出口 IP 被 Netflix 识别为机房代理 IP，触发了「仅限自制剧（Originals Only）」限制。换一个同机场里标注了流媒体解锁或切换新加坡、台湾、日本、香港不同编号节点测试，并记得在 Clash「连接」页点「关闭全部连接」清掉旧连接后刷新页面。"
  - q: "为什么用香港节点看 YouTube 飞快，但刷 TikTok 一直黑屏无网络？"
    a: "TikTok 官方早已退出香港地区，所以只要你的 TikTok 流量走了常规香港节点，必然提示无网络连接或直接黑屏。把 TikTok 相关域名（tiktokv.com、tiktokcdn.com、byteoversea.com 等）在规则里单独拆出来指向日本、新加坡、台湾或美国节点即可彻底解决。"
  - q: "看 YouTube 4K 视频怎么老是觉得流量掉得特别快？"
    a: "两个原因：一是 4K 60fps 视频码率本来就高（每小时大概消耗 3GB–6GB），如果天天挂着当背景音，一个 50GB 套餐不到两周就能刷空；二是你可能不小心选了带 2x/3x 高倍率的专线节点看视频。给 YouTube 单独分流到 1x 常规大带宽节点，日常小屏手动锁 1080P，流量能省一半以上。"
  - q: "Disney+ 打开一直无限转圈或者报错误代码 83 / 73 怎么办？"
    a: "错误 73 代表当前节点地区不在 Disney+ 服务区或 IP 被封锁，换新加坡、香港、台湾、日本或美国支持流媒体的节点即可；错误 83 常见于设备兼容性或 IP 临时风控，清理浏览器 Cookie 并关闭旧连接后切节点重登通常就能恢复。"
  - q: "为什么配了流媒体分流规则，手机 App 还是不按规则走？"
    a: "手机端（FlClash / CMFA）如果开启了分应用代理并把流媒体 App 错放进了绕过列表，或者规则顺序排在了机场自带的宽泛规则后面，都会导致分流失效。确保规则写在 prepend-rules 顶部，且在「连接」日志里核对域名实际命中的策略组。"
  - q: "把 YouTube、Netflix 和 AI 工具同时分流，机场订阅更新后会把规则冲掉吗？"
    a: "只要你不直接修改机场订阅的源文件，而是全部写进 Clash Verge Rev 的「全局扩展配置（Merge）」或「全局扩展脚本（Script）」里，不管机场怎么定时更新订阅，你的自定义分流规则都会稳稳保留在最顶部生效。"
  - q: "爱看 1080P / 4K 流媒体的用户，挑哪种流量档位的 Clash 机场最不容易月底焦虑？"
    a: "如果你每天晚上都要刷 1–2 小时 1080P 或偶尔看 4K，50GB 月流量肯定偏紧，建议起步就看 100GB–120GB 的 18 元主力档（例如排名第 1 的光年梯 ¥18/120GB 码 GNT80，或排名第 2 的极连云 ¥18/100GB 码 JLY888），先按月付配合优惠码实测自家宽带晚高峰流畅度。"
sources:
  - name: "Mihomo 官方规则配置文档"
    url: "https://wiki.metacubex.one/config/rules/"
  - name: "Clash Verge Rev 覆写功能仓库说明"
    url: "https://github.com/clash-verge-rev/clash-verge-rev"
---

前几天刚写完 [Clash 分流 ChatGPT / Claude / Gemini 完整规则](/config/ai-routing-rules/)，后台马上就有不少朋友追问另一个每天都会撞上的烦心事：

> “我平时看 YouTube 喜欢挂香港节点，秒开 4K 贼快；可一刷 TikTok 直接黑屏无网，打开 Disney+ 无限转圈，Netflix 搜半天全是冷门自制剧。难道每次切个 App 都得回 Clash 手动换一次节点？”

真不用这么折腾。如果你把所有海外娱乐流量都塞进同一个「节点选择」里，等于让四个脾气完全不一样的平台挤在一张床上：

- **YouTube**：几乎不挑 IP，只要带宽够大、晚高峰不丢包、节点倍率是 `1x` 不坑流量就行；
- **TikTok**：坚决不认香港 IP，走常规香港节点必黑屏，必须老老实实送去日本、新加坡、台湾或美国；
- **Netflix**：最挑出口 IP 纯净度，普通机房 IP 只能看原创自制剧，想看完整片库（非自制剧）必须走解锁到位的地区节点；
- **Disney+**：地区风控比 Netflix 还严一点，而且港台、新加坡、日本、美区的片库与中文字幕覆盖差异很大。

今天这篇教程直接带你用 **Clash Verge Rev / FlClash 的全局覆写（Merge）** 把这几个高频流媒体拆干净，一次配好以后：刷油管自动走大带宽 1x 节点、刷 TikTok 自动绕开香港、看奈飞/迪士尼自动走解锁组，彻底告别来回手切节点的苦日子。

---

## 一、先摸清四大流媒体的核心域名与选区规律

不要去网上盲目抄那种动辄上千行的老旧规则列表，里面一大半 CDN 域名早就换了，还容易拖慢匹配效率。下面这张表是日常实测最核心、最够用的精准域名与选区参考：

| 流媒体平台 | 核心必分流域名 | 推荐锁定地区 | 老玩家避坑提示 |
| :--- | :--- | :--- | :--- |
| **Netflix（奈飞）** | `netflix.com`、`netflix.net`、`nflxvideo.net`、`nflximg.net`、`nflxext.com`、`nflxso.net` | 新加坡 / 台湾 / 香港（中文字幕最全）/ 日本（动漫全） | `nflxvideo.net` 才是实际拉视频流的 CDN，漏掉它会导致主页能进但播放卡顿或报错 |
| **Disney+（迪士尼）** | `disneyplus.com`、`disney-plus.net`、`bamgrid.com`、`dssott.com`、`disneystreaming.com` | 台湾 / 新加坡 / 香港 / 日本 | 别漏掉 `bamgrid.com` 和 `dssott.com`，Disney+ 的登录鉴权和视频切片全靠这两个域 |
| **TikTok** | `tiktok.com`、`tiktokv.com`、`tiktokcdn.com`、`tiktokcdn-us.com`、`byteoversea.com`、`muscdn.com` | 日本 / 新加坡 / 台湾 / 美国（**必须避开香港**） | 手机端如果装了大陆 SIM 卡，部分版本还会校验运营商代码，需配合对应版本客户端 |
| **YouTube** | `youtube.com`、`googlevideo.com`、`ytimg.com`、`youtu.be`、`ggpht.com` | 任何延迟稳、带宽足的 **1x 倍率节点** | `googlevideo.com` 承载 99% 视频流量，**千万别误绑到 2x/3x 高倍专线节点**，否则流量瞬间蒸发 |
| **Spotify** | `spotify.com`、`scdn.co`、`spoti.fi` | 与你账号注册区一致的节点（或日常主力） | 免费版每 14 天会校验一次登录地区，付费会员基本不挑节点 |

---

## 二、实战配置：Clash Verge Rev 全局扩展覆写（Merge YAML）

还是那句老规矩：**绝对不要直接编辑机场下发的订阅源文件**，否则第二天自动更新订阅直接把你改的冲没。

打开 Clash Verge Rev → 左侧 **「订阅（Profiles）」** → 右键 **「全局扩展配置（Global Extend Config）」** → **「编辑文件」**，把下面这段规则粘贴进去（如果你已经配过 AI 分流，直接把规则合并到同一个 `prepend-rules:` 下面即可，注意缩进保持 2 个英文半角空格）：

```yaml
# ==========================================
# Clash Verge Rev 全局扩展覆写：主流流媒体精准分流
# 说明：将下方的策略组名替换为你机场代理面板里实际存在的组名或固定节点名
# 例如机场自带 "🎬 国际媒体" / "📺 奈飞视频" / "节点选择"
# ==========================================

prepend-rules:
  # --- Netflix（建议指向支持解锁的 新/台/港/日 节点） ---
  - DOMAIN-SUFFIX,netflix.com,流媒体专用
  - DOMAIN-SUFFIX,netflix.net,流媒体专用
  - DOMAIN-SUFFIX,nflxvideo.net,流媒体专用
  - DOMAIN-SUFFIX,nflximg.net,流媒体专用
  - DOMAIN-SUFFIX,nflxext.com,流媒体专用
  - DOMAIN-SUFFIX,nflxso.net,流媒体专用
  - DOMAIN-KEYWORD,dualstack.apiproxy-,流媒体专用

  # --- Disney+ ---
  - DOMAIN-SUFFIX,disneyplus.com,流媒体专用
  - DOMAIN-SUFFIX,disney-plus.net,流媒体专用
  - DOMAIN-SUFFIX,bamgrid.com,流媒体专用
  - DOMAIN-SUFFIX,dssott.com,流媒体专用
  - DOMAIN-SUFFIX,disneystreaming.com,流媒体专用

  # --- TikTok（务必指向非香港的 日/新/台/美 节点） ---
  - DOMAIN-SUFFIX,tiktok.com,TikTok专用
  - DOMAIN-SUFFIX,tiktokv.com,TikTok专用
  - DOMAIN-SUFFIX,tiktokcdn.com,TikTok专用
  - DOMAIN-SUFFIX,tiktokcdn-us.com,TikTok专用
  - DOMAIN-SUFFIX,byteoversea.com,TikTok专用
  - DOMAIN-SUFFIX,muscdn.com,TikTok专用

  # --- YouTube（指向 1x 低倍率大带宽节点，省流量） ---
  - DOMAIN-SUFFIX,youtube.com,YouTube专用
  - DOMAIN-SUFFIX,googlevideo.com,YouTube专用
  - DOMAIN-SUFFIX,ytimg.com,YouTube专用
  - DOMAIN-SUFFIX,youtu.be,YouTube专用
  - DOMAIN-SUFFIX,ggpht.com,YouTube专用
```

> **防报错提醒**：直接保存前，先确认你的机场订阅里有没有叫 `流媒体专用`、`TikTok专用`、`YouTube专用` 的策略组。如果没有，要么把它们替换成你面板里实际有的组名/节点名，要么用下面第 3 节的自动脚本一键生成分组！

---

## 三、懒人进阶：用 JS 扩展脚本自动建好三个流媒体分组

如果你懒得每次换订阅都去核对策略组名字，可以直接在 Clash Verge Rev 的 **「全局扩展脚本（Global Extend Script）」** 里粘下面这段轻量 JS。它会自动从你的机场节点里按地区筛选：

- `流媒体专用`：自动纳入新加坡、台湾、香港、日本节点；
- `TikTok专用`：自动排除香港，只纳入日本、新加坡、台湾、美国节点；
- `YouTube专用`：自动排除高倍字样（如 `2x`/`3x`/`5x`），优先留给你最省流量的常规 1x 节点。

```javascript
function main(config) {
  const allNames = (config.proxies || []).map((p) => p.name);
  const validNodes = allNames.filter((n) => !/(剩余|到期|官网|重置|流量)/i.test(n));

  const streamNodes = validNodes.filter((n) => /(新加坡|SG|台湾|TW|香港|HK|日本|JP)/i.test(n));
  const tiktokNodes = validNodes.filter(
    (n) => /(日本|JP|新加坡|SG|台湾|TW|美国|US)/i.test(n) && !/(香港|HK)/i.test(n)
  );
  const ytNodes = validNodes.filter((n) => !/(2x|3x|4x|5x|倍率|专线高倍)/i.test(n));

  config["proxy-groups"] = config["proxy-groups"] || [];
  const addGroup = (name, proxies) => {
    if (!proxies.length) return;
    if (!config["proxy-groups"].some((g) => g.name === name)) {
      config["proxy-groups"].unshift({ name, type: "select", proxies });
    }
  };

  addGroup("YouTube专用", ytNodes.length ? ytNodes : validNodes);
  addGroup("TikTok专用", tiktokNodes.length ? tiktokNodes : validNodes);
  addGroup("流媒体专用", streamNodes.length ? streamNodes : validNodes);

  const extraRules = [
    "DOMAIN-SUFFIX,netflix.com,流媒体专用",
    "DOMAIN-SUFFIX,nflxvideo.net,流媒体专用",
    "DOMAIN-SUFFIX,nflximg.net,流媒体专用",
    "DOMAIN-SUFFIX,disneyplus.com,流媒体专用",
    "DOMAIN-SUFFIX,bamgrid.com,流媒体专用",
    "DOMAIN-SUFFIX,dssott.com,流媒体专用",
    "DOMAIN-SUFFIX,tiktok.com,TikTok专用",
    "DOMAIN-SUFFIX,tiktokv.com,TikTok专用",
    "DOMAIN-SUFFIX,tiktokcdn.com,TikTok专用",
    "DOMAIN-SUFFIX,byteoversea.com,TikTok专用",
    "DOMAIN-SUFFIX,youtube.com,YouTube专用",
    "DOMAIN-SUFFIX,googlevideo.com,YouTube专用",
    "DOMAIN-SUFFIX,ytimg.com,YouTube专用",
    "DOMAIN-SUFFIX,youtu.be,YouTube专用",
  ];

  config.rules = [...extraRules, ...(config.rules || [])];
  return config;
}
```

保存并启用后切回 **「代理（Proxies）」**，你会直接看到多出来的三个清晰分组，各自点选一个晚高峰跑得顺的节点，以后看剧、刷短视频、看 4K 油管各走各的道，谁都不耽误谁。

---

## 四、三个流媒体老玩家必懂的省流与防卡细节

### 1. 切完解锁节点还是报地区限制？先清旧连接和缓存
Netflix 和 Disney+ 都会在浏览器里缓存你的地区判定结果。你在 Clash 里切完节点后，必须顺手做两步：
1. 在 Clash 左侧 **「连接（Connections）」** 点击 **「关闭全部连接」**；
2. 浏览器清空该站点 Cookie，或者直接按 `Ctrl + Shift + N` 开无痕窗口打开验证。

### 2. 晚高峰看 4K 转圈，打开「详细统计信息」一眼看真假
在 YouTube 播放画面上右键 → 点击 **「详细统计信息（Stats for nerds）」**，盯住 **`Connection Speed`** 这一行：
- 稳定在 `15,000 Kbps` 以上，1080P 60fps 基本丝滑；
- 稳定在 `40,000 Kbps` 以上，4K 才能顺畅拖进度条不转圈；
- 如果这里只有两三千 Kbps 且 **`Buffer Health`** 掉到 0 秒，别犹豫，直接换编号靠后的非热门节点，或者按 [Clash 网速慢与晚高峰卡顿排查](/troubleshooting/slow-speed-congestion/) 排查是不是被运营商 UDP QoS 限速了。

### 3. 给追剧党算笔实在的流量账
很多人只买 50GB 月付套餐，结果半个月就用完了，还以为机场偷流量。其实拿计算器一按就明白：
- **1080P 视频**：每小时大约消耗 `1.5GB – 2.5GB`；
- **4K 60fps 视频**：每小时大约消耗 `4GB – 7GB`；
- 如果你每天下班追 1.5 小时 1080P 剧，光看视频一个月就是 `70GB – 110GB`，再加上日常网页、AI 对话和手机端，**100GB – 120GB 才是追剧党真正舒服的底线**。想精准估算自己每月用量，可以直接拉一下本站的 [个人月均流量需求计算器](/compare/)。

---

## 五、看流媒体怎么选 Clash 机场？按流量档位直接对号入座

结合本站核验整理的 [2026 六大 Clash 机场深度测评排行](/reviews/)，不同看视频频率的朋友可以按真实月耗流量直接挑（以下均为折前公开月付价，结账输入对应优惠码享专属折扣，具体折后价以官网结算页显示为准）：

- **追剧 / 每天刷油管主力首选（第 1 名）**：<a href="https://gnt001.gntvipaff.cc/#/?code=FRrxGbbY" target="_blank" rel="nofollow sponsored noopener"><strong>光年梯</strong></a>（折前 ¥18/月 · 120GB，优惠码 `GNT80`）。折合原价每 100GB 只要 ¥15，是六家里流量最宽裕、单价最实在的一家，非常适合每天刷视频 + AI 办公的双重需求，详见 [光年梯深度测评](/reviews/guangnianti/)。
- **均衡 100GB 黄金主力（第 2 名）**：<a href="https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW" target="_blank" rel="nofollow sponsored noopener"><strong>极连云</strong></a>（折前 ¥18/月 · 100GB，优惠码 `JLY888`）。100GB 刚好够轻中度追剧和日常工作稳稳用满整月，详见 [极连云深度测评](/reviews/jilianyun/)。
- **偶尔看视频 / 低预算轻量（第 3 / 第 4 / 第 6 名）**：平时主要查资料、周末偶尔刷几集剧，可以按月试水 15 元档的 <a href="https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY" target="_blank" rel="nofollow sponsored noopener"><strong>快狸</strong></a>（¥15/50G，码 `kl888`）、<a href="https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w" target="_blank" rel="nofollow sponsored noopener"><strong>速界</strong></a>（¥15/50G，码 `sujie888`）或流量略宽裕的 <a href="https://everett7623.kosingaff.com//#/?code=4PQnpXx6" target="_blank" rel="nofollow sponsored noopener"><strong>可信云</strong></a>（¥15/60G，码 `kxy80`），记得用本文规则把 YouTube 锁在 1x 节点且默认 1080P 省着用。
- **预算充裕想试中高价位档（第 5 名）**：<a href="https://wep.edgenovaaff.com/#/?code=4wmwcLDL" target="_blank" rel="nofollow sponsored noopener"><strong>边缘节点</strong></a>（折前 ¥25/月 · 100GB，优惠码 `xk808`），适合希望错开低价档位、预算更宽裕的用户月付实测晚高峰追剧体感。

> **最后提醒**：任何流媒体解锁状态都会随 IP 池动态变化，第一次入手请一定**先月付配合优惠码**，在晚上 21:00 自己打开 Netflix、Disney+、YouTube 亲自测两三天，顺滑不转圈再考虑长期续费。客户端还没配顺手的朋友，可以配合 [Clash 完整使用教程](/guide/clash-usage-guide/) 与 [Android / iOS 客户端教程](/guide/android-guide/) 一起看。
