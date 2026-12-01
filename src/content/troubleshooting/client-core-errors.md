---
title: "Clash 客户端启动失败、内核报错与端口/TUN 冲突排查指南"
description: "集中解决 Clash Verge Rev、FlClash 与 CMFA 常见客户端级故障：中文路径闪退、杀毒软件误杀 verge-mihomo.exe、端口占用（address already in use）、TUN 开关灰掉与公司 VPN 共存冲突的完整排雷手册。"
category: "故障排查"
subcategory: "客户端与内核报错"
tags: ["内核启动失败", "端口冲突", "TUN 灰掉", "杀毒软件误报", "公司 VPN 共存", "故障排查"]
pubDate: 2026-12-01
updatedDate: 2026-12-01
featured: true
order: 6
keywords: ["Clash 内核启动失败", "Clash 端口被占用", "Clash TUN 无法开启", "mihomo 启动失败", "bind address already in use", "Clash EasyConnect 冲突"]
platforms: ["Windows", "macOS", "Linux", "Android"]
quickAnswer: "Clash 客户端打不开或报内核启动失败，90% 集中在 5 类问题：① 安装路径或 Windows 用户名含中文导致内核读取异常，改纯英文路径或便携版；② Windows Defender/360 误隔离了 verge-mihomo.exe，加目录白名单后覆盖安装；③ 7897/9097 端口被旧进程或其他代理软件占用，杀进程或改混合端口为 17897；④ 未安装 Service Mode 或残留僵尸服务导致 TUN 灰掉，清理旧服务后重装；⑤ 手改 YAML/覆写脚本语法出错或与公司 VPN 抢虚拟网卡，先退回原始订阅或关 TUN 切系统代理即可恢复。"
relatedLinks:
  - title: "Clash Windows 完整使用与排错指南"
    href: "/guide/windows-guide/"
  - title: "Clash macOS 权限与 TUN 配置指南"
    href: "/guide/macos-guide/"
  - title: "Clash TUN 模式与系统代理区别"
    href: "/config/tun-mode/"
  - title: "Clash YAML 配置基础与覆写指南"
    href: "/config/yaml/"
  - title: "Clash 开启后无法上网排查指南"
    href: "/troubleshooting/connection-failed/"
  - title: "全平台客户端官方下载导航"
    href: "/download/"
faqs:
  - q: "日志里出现 bind: address already in use 怎么解决？"
    a: "说明默认的 7897（混合代理端口）或 9097（外部控制器端口）已经被残留的旧内核进程、v2rayN、旧版 Clash 或其他本地软件占用了。最省事的方法是打开任务管理器结束残留的 mihomo 进程，或者直接进客户端「设置 → Clash 设置 → 端口设置」把混合端口改成 17897 等空闲端口后重启软件。"
  - q: "Windows 安装 Clash Verge Rev 后点 TUN 模式没反应或开关灰掉怎么办？"
    a: "TUN 模式需要系统级管理员服务来创建虚拟网卡。先在左侧「设置」里找到「服务模式（Service Mode）」，点击右侧盾牌图标授权安装，等盾牌变成绿色后再打开 TUN 开关。如果点安装报错，多半是旧版本残留了僵尸服务，用管理员 PowerShell 执行 sc.exe delete clash_verge_service 清理后重启软件再装。"
  - q: "macOS 打开 Clash Verge Rev 提示“已损坏，无法打开”怎么办？"
    a: "安装包并没有坏，这是 macOS Gatekeeper 对未做苹果商业公证的开源软件触发的隔离拦截。打开终端执行 sudo xattr -cr \"/Applications/Clash Verge.app\" 并输入开机密码清除隔离属性，就能正常打开。"
  - q: "为什么昨天还用得好好的，今天双击 Clash 图标完全没反应或直接弹内核崩溃？"
    a: "十有八九是 Windows Defender 或 360、火绒等杀毒软件夜间更新病毒库后，把安装目录里的 verge-mihomo.exe 静默隔离删除了。去安全中心保护历史记录里看一眼就能坐实：把安装目录加入排除项，再拿官方安装包覆盖安装一遍把内核补回来即可。"
  - q: "改完全局覆写（Merge / Script）后内核直接报错拒绝启动，怎么快速恢复？"
    a: "不用重装软件！进「订阅（Profiles）」页面，先把自定义全局扩展配置和全局扩展脚本临时清空或取消启用，再切回一份未修改的原始订阅，内核几秒钟就会恢复正常。之后再重点排查 YAML 里是不是混进了 Tab 缩进、全角冒号或漏写空格。"
  - q: "开了公司 VPN（如 EasyConnect / AnyConnect / Tailscale）后 Clash 断网怎么办？"
    a: "这两类软件和 Clash 的 TUN 模式都会抢着接管系统虚拟网卡、默认路由表和 DNS，同时开必然打架。最稳的共存办法是上班开公司 VPN 时关掉 Clash 的 TUN 模式，只用「系统代理」，并把公司内网网段和域名加进系统代理忽略列表；如果必须开 TUN，则需要用 route-exclude-address 把公司内网和 Tailscale 网段排除。"
  - q: "Windows 10 安装 Clash Verge Rev 后打开是一片白屏怎么办？"
    a: "Clash Verge Rev 基于 Tauri 框架，界面渲染依赖微软的 Microsoft Edge WebView2 运行时。老版本 Win10 或精简版系统里可能缺这个组件，去微软官网下载安装一个 Evergreen WebView2 Runtime 后重启客户端就能正常显示。"
  - q: "Android 手机装了 CMFA 或 FlClash，点启动开关提示“VPN 权限被拒绝”怎么处理？"
    a: "Android 系统同一时间只允许一个应用占用系统 VPN 通道。先检查手机里有没有同时开着其他 VPN、广告拦截工具（如 AdGuard）或私人 DNS 冲突，把它们彻底关掉；另外部分国产手机系统在分身空间或开启了“始终开启的 VPN”锁定其他应用时也会拦截授权，去系统设置 → 更多连接 → VPN 里取消其他应用的始终开启即可。"
sources:
  - name: "Clash Verge Rev GitHub Issues & Wiki"
    url: "https://github.com/clash-verge-rev/clash-verge-rev"
  - name: "Mihomo 官方文档（TUN 与配置校验）"
    url: "https://wiki.metacubex.one/"
---

比起网速慢、晚高峰卡顿，其实更让人血压飙升的是另一种情况：兴冲冲把 Clash Verge Rev 或 FlClash 装好，双击图标结果压根没反应；好不容易进去了，右下角直接甩给你一连串红字——`内核启动失败`、`bind: address already in use`，或者想开个 TUN 模式接管终端和游戏流量，结果那个开关死活灰着点不动。

帮朋友和读者远程救火这么多年，我发现客户端和内核层面的报错看着吓人，其实来来回回就卡在五个死穴上：**中文路径/杀软误杀、端口撞车、系统服务/权限没过关、手改 YAML 写炸了，以及跟公司 VPN 抢虚拟网卡**。

为了省你时间，我先把最高频的报错整理成一张速修表，急着救火的直接按现象对号入座；想彻底搞懂怎么根治、以后不再反复踩坑的，顺着下面五个章节一步步排雷就行。

---

## 一、客户端与内核高频报错速修表

| 报错现象 / 日志关键词 | 背后真实原因 | 一步到位修复思路 |
| :--- | :--- | :--- |
| 双击没反应 / 弹「内核启动失败」 | 杀软静默隔离了 `verge-mihomo.exe`，或安装路径/Windows 用户名含中文 | 目录加入杀软排除项，重新覆盖安装至纯英文路径（如 `C:\Program Files\Clash Verge`） |
| 窗口打开一片白屏（Win10 常见） | 系统缺少 Tauri 界面依赖的 WebView2 运行时 | 下载安装微软官方 Edge WebView2 Runtime 后重启 |
| `bind: address already in use` | `7897`/`7890` 混合端口或 `9097` 控制端口被残留进程/其他软件占用 | 查 PID 杀掉僵尸进程，或进设置把混合端口改成 `17897` 并重启 |
| Windows TUN 开关灰掉 / 点安装报错 | 未安装 Service Mode，或旧版升级残留僵尸服务 | 进设置点盾牌装服务模式；报错则用 `sc.exe delete` 清理旧服务后重装 |
| macOS 提示「已损坏，无法打开」 | Gatekeeper 默认拦截未商业公证的开源应用 | 终端执行 `sudo xattr -cr "/Applications/Clash Verge.app"` 放行 |
| `yaml: line XX: ...` 拒绝启动 | 手改订阅或全局覆写里混进了 Tab、全角符号或缩进错位 | 临时关闭全局 Merge/Script，切回原始订阅即可立刻拉起内核 |
| 一开公司 VPN 就全线断网 | EasyConnect / AnyConnect / Tailscale 与 Clash TUN 抢虚拟网卡 | 关掉 TUN 改用系统代理，或在 TUN 配置里排除公司内网网段 |

---

## 二、为什么客户端点开没反应，或一启动就弹内核崩溃？

很多朋友纳闷：“我昨天晚上关机前还好好的，也没乱动配置，怎么今天一开机就报内核启动失败？”遇到这种情况，先别急着怀疑订阅失效，90% 是下面这两只“拦路虎”干的。

### 1. 中文安装路径 & Windows 中文用户名坑

开源代理客户端（尤其是基于 Go 语言编译的 Mihomo 内核 + Rust/Tauri 外壳）在跨平台处理文件路径时，对非 ASCII 字符一直不太友好。如果你把软件装在了 `D:\常用软件\科学上网\Clash\` 这种路径里，或者你买电脑时随手把 Windows 用户名设成了中文（比如 `C:\Users\张三\`），客户端默认把配置和内核数据往 `C:\Users\张三\AppData\Roaming\io.github.clash-verge-rev.clash-verge-rev` 里写时，某些版本就会出现内核读不到配置、权限校验异常，甚至直接闪退。

**根治办法有两条**：
- **标准装法**：卸载旧版本，重新安装时把目标路径老老实实改成纯英文、无空格的目录，比如 `C:\ClashVerge` 或默认的 `C:\Program Files\Clash Verge`。
- **绕开中文用户名的绝招（便携模式）**：如果你电脑本身就是中文用户名且懒得重装系统，去 [全平台客户端官方下载导航](/download/) 下一个 Clash Verge Rev 的绿色免安装压缩包，解压到 `D:\Tools\ClashVerge\`，然后在解压出来的文件夹里新建一个名为 `.config` 的文件夹，再在 `.config` 里新建一个空白文件命名为 `PORTABLE`（注意没有 `.txt` 后缀）。这样软件就会把所有配置和内核日志都存在当前纯英文目录下，彻底绕开 `C:\Users\中文名\` 这块雷区。

### 2. Windows Defender / 360 / 火绒误隔离 `verge-mihomo.exe`

这是 Windows 端排名第一的“灵异故障”。Clash Verge Rev 本质上分为两部分：你看到的窗口只是个外壳，真正干活的是安装目录里的 `verge-mihomo.exe`（或 `mihomo.exe`）内核文件。

因为代理内核打包了流量转发、虚拟网卡接管和加密混淆逻辑，开源社区作者又不可能花大价钱去买微软商业 EV 代码签名，所以各大杀毒软件的启发式扫描隔三岔五就会把它当成木马或灰鸽子，**一声不吭地直接拖进隔离区**。外壳还在，引擎没了，你一打开软件，它可不就给你弹“内核启动失败”嘛。

**四步彻底免疫误杀**：
1. 打开 **Windows 安全中心** → 点击 **病毒和威胁防护** → 先点进 **保护历史记录** 瞄一眼，如果看到最近有被隔离的 `verge-mihomo.exe` 或 `clash-verge-service.exe`，基本就破案了。
2. 退回「病毒和威胁防护」页，点 **病毒和威胁防护设置 → 管理设置**，往下滑找到 **排除项 → 添加或删除排除项**。
3. 点击 **添加排除项 → 文件夹**，把 Clash 的**安装目录**（如 `C:\Program Files\Clash Verge`）和**配置目录**（可在软件设置里点开「配置目录」复制路径，通常在 `%APPDATA%\io.github.clash-verge-rev.clash-verge-rev`）一起加进白名单。如果你装了 360、火绒、腾讯电脑管家或卡巴斯基，同样要把这两个目录加进信任区。
4. **重新覆盖安装一次官方安装包**（不用卸载，直接双击安装包覆盖即可），把刚才被杀软删掉的内核可执行文件原样补回来。覆盖完重启客户端，内核立马活蹦乱跳。

顺手提一嘴：如果你用的是老版本 Windows 10 或者网吧/精简版系统，双击图标后窗口弹出来了但里面一片惨白、什么按钮都没有，那不是内核坏了，而是系统缺了 **Microsoft Edge WebView2 Runtime**，去微软官网下个 Evergreen 独立安装程序装完就能正常渲染。

另外还有一种特别隐蔽的“假死崩溃”：刚装完客户端第一次启动时，Mihomo 内核会尝试去 GitHub 拉取 `geoip.dat`、`geosite.dat` 或 `Country.mmdb` 规则数据库。如果你当前裸网压根连不上 GitHub，或者下载到一半断了留下一个 `0 KB` 的残缺数据库文件，内核下次启动读到坏文件也会直接报错退出。遇到日志里出现 `can't initial GeoIP` 或 `invalid mmdb` 时，进配置目录把那几个残缺的 `.dat` / `.mmdb` 文件删掉，或者从正规镜像手动补全一份完整的放进去，内核马上就能恢复启动。

---

## 三、`bind: address already in use` 端口冲突全平台排查

当你点开客户端日志，或者弹窗报错里明晃晃写着：

```text
Start mixed server error: listen tcp 127.0.0.1:7897: bind: address already in use
```
或者：
```text
listen tcp 127.0.0.1:9097: bind: address already in use
```

别慌，这行英文翻成大白话就是：**“我要占这个端口，但门里已经有人占着茅坑不拉屎了。”**

Clash/Mihomo 内核启动时，默认要同时监听两个本地端口：
- **混合代理端口（Mixed Port）**：Clash Verge Rev 默认是 **`7897`**（老版 Clash for Windows 是 `7890`），用来接收浏览器、终端和系统代理发过来的流量。
- **外部控制器端口（External Controller）**：Clash Verge Rev 默认是 **`9097`**（旧版是 `9090`），用来让前端界面跟后台内核互相发指令、拉取实时流量和节点延迟。

只要这两个端口里有任何一个被占了——比如你之前开着旧版 Clash、v2rayN、Mihomo Party、FlClash 忘了关，或者上次软件异常崩溃后后台留了个僵尸 `mihomo` 进程，又或者你是程序员刚好在本地跑了个占着 `9090/9097` 的 Docker 服务——新启动的内核就会直接拒绝开工。

### 1. Windows 端查端口占用与强杀僵尸进程

按 `Win + X` 选择 **终端（管理员）** 或打开 PowerShell，依次查一下 `7897` 和 `9097`（如果你用的是旧版或改过端口，把数字换成对应端口号）：

```powershell
# 查看 7897 和 9097 端口被哪个 PID 占用
netstat -ano | findstr :7897
netstat -ano | findstr :9097
```

执行后如果返回类似下面这行（注意最右边那一串数字就是进程 PID）：
```text
TCP    127.0.0.1:7897    0.0.0.0:0    LISTENING    18432
```

接着查一下这个 PID 到底是谁，确认不是业务必需软件后直接强杀：
```powershell
# 查看 PID 对应的程序名
tasklist /fi "pid eq 18432"

# 强制结束该进程
taskkill /F /PID 18432
```

### 2. macOS / Linux 端查端口占用与强杀

打开终端，用 `lsof` 一眼就能揪出占端口的元凶：

```bash
# 查看 7897 和 9097 端口占用情况
lsof -i :7897
lsof -i :9097
```

看到输出里的 `COMMAND`（程序名）和 `PID` 后，确认是残留的代理内核进程，直接执行：

```bash
# 把 18432 替换成实际查到的 PID
kill -9 18432
```

### 3. 一劳永逸的防撞车方案：改换冷门端口

如果你平时电脑上确实需要同时装好几套工具，或者懒得老去查 PID，最省心的办法是干脆弃用默认端口：
1. 打开 Clash Verge Rev，进入左侧 **设置 → Clash 设置 → 端口设置**；
2. 把 **混合端口（Mixed Port）** 从 `7897` 改成一个冷门高位端口，比如 **`17897`** 或 **`27897`**；
3. 顺手点开旁边的 **外部控制器（External Controller）** 设置，确认监听地址为 `127.0.0.1:9097`；如果 `9097` 也被本地开发工具占了，一并改成 `19097`；
4. 保存后彻底退出软件再重新打开，同时确认「系统代理」已重新开关一次，让系统把代理指向新的 `17897` 端口。

---

## 四、TUN 模式开关灰掉、点不动或开启报错的完整修复

很多程序员、游戏玩家和重度终端用户都喜欢开 TUN 模式，因为它能接管不认系统代理的命令行工具、UWP 应用和游戏客户端（两者区别详见 [Clash TUN 模式与系统代理区别](/config/tun-mode/)）。

但 TUN 模式的门槛在于：**它需要在操作系统底层创建一张虚拟网卡，并修改系统全局路由表**。普通权限的应用程序根本干不了这事，必须拿到系统级特权服务。这也是为什么大量新手装完客户端，一去点 TUN 开关发现它是灰的，或者一点就弹报错。

### 1. Windows 端：安装 Service Mode 与 `sc.exe` 清理僵尸服务

正常情况下，打开 Clash Verge Rev 左侧 **设置 → 系统设置**，找到 **服务模式（Service Mode）**，点击右侧的 **盾牌图标**，在弹出的 UAC 管理员确认框里点「是」，等几秒钟盾牌变成**绿色**，此时再去拨动「虚拟网卡模式（TUN）」开关就能顺利亮起。

**最恶心的情况来了**：很多人是从旧版一路覆盖升级上来的，或者之前强行卸载过软件，点那个盾牌图标死活报错（比如 `Install Service Failed`、`Access Denied`），卸载按钮也点不动，盾牌永远灰着。这八成是系统服务列表里留了一个路径已经失效的**僵尸服务**。

别重装系统，按下面 4 步用管理员命令行手动清场：
1. 先右键托盘彻底退出 Clash Verge Rev。
2. 按 `Win` 键搜 **PowerShell**，右键选 **以管理员身份运行**。
3. 依次输入以下命令查询、停止并彻底删除旧的残留服务：

```powershell
# 1. 查询服务状态（不同版本服务名可能为 clash_verge_service）
sc.exe query clash_verge_service

# 2. 强制停止正在卡死的服务
sc.exe stop clash_verge_service

# 3. 彻底注销并删除该服务条目
sc.exe delete clash_verge_service
```

4. 看到 `[SC] DeleteService 成功` 后，**顺手重启一次电脑**（这一步很关键，能释放被锁定的旧驱动句柄），开机后重新打开 Clash Verge Rev，再次点击「服务模式」右侧的盾牌图标安装。

如果还是装不上，检查两件事：一是你有没有把安装目录加进杀毒软件排除项（360/火绒特别爱拦截系统服务注册）；二是你用的 Windows 是不是极度精简版，把系统的 `Windows Management Instrumentation` 或基础防火墙服务给阉割了。更详细的 Windows 权限配置可以参考 [Clash Windows 完整使用与排错指南](/guide/windows-guide/)。

### 2. macOS 端：Gatekeeper `xattr` 放行与 Privileged Helper 授权

Mac 用户的客户端坑主要集中在苹果逐年收紧的安全机制上：

- **坑一：刚拖进 Applications 双击就提示「“Clash Verge”已损坏，无法打开。你应该将它移到废纸篓」**
  放心，安装包 99% 没坏，也不是中病毒。macOS 的 Gatekeeper 机制会自动给从浏览器下载的未签名/未公证开源软件打上 `com.apple.quarantine` 隔离标签。打开「终端」，敲入下面这行命令并回车（输入开机密码时屏幕不会显示星号，盲打完直接回车就行）：
  ```bash
  sudo xattr -cr "/Applications/Clash Verge.app"
  ```
  如果你装的是 FlClash 或其他客户端，把引号里的应用名称替换成 `/Applications/` 下的实际文件名即可。

- **坑二：macOS 上点 TUN 开关没反应，或提示 Privileged Helper 授权失败**
  macOS 下开启 TUN 需要给内核提权或安装特权助手（Service Mode / Privileged Helper）：
  1. 先去客户端「设置 → 服务模式」里点击安装/重装，在弹窗里输入 Mac 开机密码授权；
  2. 打开 macOS **系统设置 → 通用 → 登录项与扩展**，在「允许在后台」列表里找到 Clash Verge（或开发者名），确认开关处于打开状态（macOS Ventura / Sonoma / Sequoia 经常默认把未公证应用的后台项关掉）；
  3. 如果跨大版本升级后旧的 Helper 卡死，可在终端检查并清理旧的 helper 残留后重新打开客户端授权：
  ```bash
  # 查看残留的 clash 相关后台服务文件
  ls -la /Library/LaunchDaemons/ | grep -i clash
  ls -la /Library/PrivilegedHelperTools/ | grep -i clash
  ```
  详细的 Mac 端 TUN 与系统代理配置步骤，建议对照 [Clash macOS 权限与 TUN 配置指南](/guide/macos-guide/) 一步步核对。

### 3. Linux 与 Android 端的权限小坑补遗
如果你用的是 Ubuntu、Arch 等 Linux 桌面端，直接普通用户双击打开客户端后往往开不了 TUN，原因一样是缺少网卡管理权限——要么在设置里启用服务模式，要么直接用 `sudo setcap cap_net_bind_service,cap_net_admin=+ep /usr/bin/verge-mihomo` 给内核二进制文件单独授予网络管理能力，就不用每次拿 `root` 跑整个界面。

至于 Android 手机上的 FlClash 或 CMFA，最常见的不是内核崩溃，而是“点启动开关弹 VPN 权限被拒绝”或者锁屏五分钟后台就被国产系统杀掉。记住两条：一是手机同一时间只能开一个 VPN 应用，先关掉 AdGuard 或其他代理工具；二是去手机「电池设置」里把客户端改成**无限制**并锁定后台多任务卡片，具体各品牌手机防杀后台步骤可参考 [Clash Android 手机完整配置指南](/guide/android-guide/)。

---

## 五、手改 YAML 或全局覆写脚本语法报错，怎么精准定位与一键回退？

老玩家都喜欢折腾自定义分流规则，或者在网上抄一段别人分享的「全局扩展配置（Merge）」和「全局扩展脚本（Script）」。结果一点保存，客户端右下角立刻飘红，内核直接拒绝启动，全网断连。

Mihomo 内核对配置文件的语法校验极其严格，哪怕全篇上千行里只错了一个符号，它都会直接罢工。最容易踩的四个低级雷区：
1. **混用了 Tab 制表符**：YAML 语法铁律——**只能用英文半角空格缩进（通常 2 个空格）**，只要你不小心按了一下键盘上的 `Tab` 键，内核立刻报 `found character that cannot start any token`。
2. **冒号后面漏了空格，或者打成了中文全角符号**：合法写法是 `mixed-port: 17897`，写成 `mixed-port:17897` 或者中文输入法下打出 `：`、`，` 直接报错。
3. **规则里漏了逗号或引号不闭合**：比如某条规则写成了 `DOMAIN-SUFFIX,openai.com` 却忘了末尾加策略组名（应该有三个字段 `类型,值,策略组`）。
4. **JavaScript 全局脚本（Script）没做空值判断**：网上抄来的 JS 覆写脚本里直接写 `config.rules.unshift(...)`，碰到某个不含 `rules` 字段的订阅时直接抛 `TypeError`，整套配置作废。

### 1. 怎么看具体错在第几行？
别靠肉眼一行行瞪，打开客户端左侧的 **日志（Logs）** 页面，把日志级别切到 `Warning` 或 `Error`，重新点一下切换订阅，日志里通常会直接吐出精确到行号的报错，例如：
```text
level=error msg="Parse config error: yaml: line 47: did not find expected key"
```
如果你习惯用命令行，还可以直接拿内核本体做一次“干跑校验（Dry Run）”，一秒出结果：
```powershell
# Windows 校验指定 YAML 文件的语法是否合法
& "C:\Program Files\Clash Verge\verge-mihomo.exe" -t -f "你的配置文件路径.yaml"
```
看到 `test is successful` 就说明语法百分百干净；如果有错，它会直接把行号和原因拍你脸上。

### 2. 慌了不会改？5 秒一键回退自救法
千万别因为改崩了一个 YAML 就把整个 Clash 卸载重装！按下面两步 5 秒救活：
1. 进客户端左侧 **订阅（Profiles）** 页面，找到顶部或右侧的 **全局扩展配置（Merge）** 和 **全局扩展脚本（Script）**，先把里面的自定义内容备份到记事本，然后**清空或恢复默认模板**；
2. 点击你原来从机场导入的那条原始订阅重新激活（或者新建一份干净订阅切换过去），内核立刻就能重新拉起来恢复上网。

等网络恢复了，再对照 [Clash YAML 配置基础与覆写指南](/config/yaml/) 慢慢检查你刚才写的那几行代码。下面顺手给一份规范缩进的 Merge 覆写参考，注意看空格和冒号后的留白：

```yaml
# 规范的 YAML 局部覆写示范（仅使用 2 个英文半角空格缩进）
mixed-port: 17897
allow-lan: false
mode: rule
log-level: warning
```

---

## 六、与公司 VPN（EasyConnect / AnyConnect / WireGuard / Tailscale）共存冲突排雷

这是职场打工人问得最多、也最头疼的问题：居家办公或者在公司写代码，一边要开深信服 EasyConnect、思科 AnyConnect、WireGuard 或 Tailscale 连公司内网 OA、GitLab 和测试库，另一边又得开 Clash 查资料、用 AI。结果两个一同时打开，不是公司内网连不上，就是外网全线断连。

背后的道理其实很直白：**公司 VPN 和 Clash 的 TUN 模式干的是一模一样的活——都在系统里插一张虚拟网卡，然后把默认路由表和 DNS 往自己身上揽。** 两张虚拟网卡互相打架，数据包刚进 Clash 网卡又被公司 VPN 劫走，或者公司内网域名被 Clash 的 Fake-IP 接管解析成了 `198.18.x.x`，结果两边一起瘫痪。

根据我自己和身边开发团队的长期实战，给你三套最稳的共存方案，按上手难度从低到高排：

### 方案一：最省心——工作时段关掉 Clash TUN，改用「系统代理」
如果你平时只是浏览器查资料、VS Code 调 AI 插件、Git 拉代码，**根本没必要硬开 TUN 模式**。
1. 在 Clash 客户端里关闭 **TUN 模式**，只打开 **系统代理（System Proxy）**；
2. 进「设置 → 系统设置 → 系统代理设置 → 代理绕过（Bypass）」，把公司内网网段和内部域名加进去（例如 `10.0.0.0/8`、`172.16.0.0/12`、`192.168.0.0/16`、`*.corp.internal`）；
3. 先连公司 VPN，再开 Clash 系统代理。这样公司内网底层路由完全归 VPN 管，海外网页流量归 Clash 代理管，井水不犯河水。

### 方案二：硬核共存——必须开 TUN 时，用路由排除与 DNS 放行隔离
如果你确实需要同时开 Clash TUN 和 WireGuard / Tailscale（比如远程连家里 NAS 或公司内网 SSH），必须在 Clash 的覆写配置里明确告诉 TUN 网卡：**“把这些内网网段和公司域名让出去，别瞎劫持。”**

在 Clash Verge Rev 的全局扩展配置（Merge）里，可以参考下面这段写法（把里面的公司网段和域名换成你司实际情况）：

```yaml
tun:
  enable: true
  stack: mixed
  auto-route: true
  auto-detect-interface: true
  # 关键：将公司内网、Tailscale(100.64.0.0/10) 和局域网段排除在 TUN 路由之外
  route-exclude-address:
    - 10.0.0.0/8
    - 172.16.0.0/12
    - 192.168.0.0/16
    - 100.64.0.0/10

dns:
  # 关键：避免公司内网域名和 Tailscale 域名被 Fake-IP 劫持
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "*.ts.net"
    - "*.your-company.internal"

rules:
  # 确保公司内网域名与网段强制直连，交给公司 VPN 虚拟网卡处理
  - DOMAIN-SUFFIX,your-company.internal,DIRECT
  - IP-CIDR,100.64.0.0/10,DIRECT,no-resolve
```

### 方案三：专治霸道客户端（点名深信服 EasyConnect）
用过深信服 EasyConnect 的程序员都懂它有多霸道：不仅后台常驻一堆卸载不干净的服务，连上以后还会暴力改写系统路由表和 DNS，哪怕你配了 `route-exclude-address`，它也经常把 Clash 的出口流量一锅端。

面对这种“流氓级”企业 VPN，最优雅的解法不是在宿主机上跟它死磕，而是**彻底隔离**：
- 懂 Docker 的朋友，可以直接用社区成熟的容器方案（把 EasyConnect 关进 Docker 容器里，只暴露一个 SOCKS5 代理端口给宿主机），然后在 Clash 里加一条分流规则，把公司内网域名和 IP 精准转发给容器里的 EasyConnect 端口——这样宿主机干干净净，Clash 和公司内网同时飞快；
- 不想折腾 Docker 的，干脆在电脑里装一个轻量虚拟机专门跑公司 VPN 和内网办公，或者在启动 EasyConnect 前先老老实实关掉 Clash 的 TUN 模式。

如果你按照上面所有步骤把客户端和内核都修好了，软件能正常启动、端口也不冲突，但打开网页依然全线无法上网，下一步建议对照 [Clash 开启后无法上网排查指南](/troubleshooting/connection-failed/) 检查系统代理残留与分流规则；如果只是网速慢或晚高峰卡顿，则可以直接跳转看 [Clash 网速异常慢、晚高峰卡顿与 429 限流排查](/troubleshooting/slow-speed-congestion/)。
