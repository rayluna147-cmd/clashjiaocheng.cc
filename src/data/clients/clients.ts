export type ClientKind = 'gui-client' | 'core' | 'router-plugin' | 'ios-compatible';
export type PlatformTag = 'Windows' | 'macOS' | 'Linux' | 'Android' | 'iOS' | 'OpenWrt';

export interface ClashClient {
  slug: string;
  name: string;
  shortName: string;
  kind: ClientKind;
  kindLabel: string;
  summary: string;
  core: string;
  techStack: string;
  platforms: PlatformTag[];
  license: string;
  isFree: boolean;
  recommendedFor: string;
  maintainerStatus: '活跃维护' | '稳定维护';
  repoUrl: string;
  releasesUrl: string;
  docsUrl?: string;
  highlights: string[];
  limitations: string[];
  installSteps: string[];
  faqs: { q: string; a: string }[];
  relatedGuideHref: string;
}

export const CLIENTS: ClashClient[] = [
  {
    slug: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    shortName: 'Verge Rev',
    kind: 'gui-client',
    kindLabel: '桌面图形客户端',
    summary:
      '基于 Tauri（Rust）与 Mihomo 内核开发的现代跨平台桌面客户端，是目前 Windows、macOS、Linux 平台上维护最活跃的 Clash 系图形客户端之一。',
    core: '内置 Mihomo（原 Clash.Meta）',
    techStack: 'Tauri + Rust + React',
    platforms: ['Windows', 'macOS', 'Linux'],
    license: 'GPL-3.0 开源',
    isFree: true,
    recommendedFor: '绝大多数 Windows / macOS / Linux 新手与主力办公用户',
    maintainerStatus: '活跃维护',
    repoUrl: 'https://github.com/clash-verge-rev/clash-verge-rev',
    releasesUrl: 'https://github.com/clash-verge-rev/clash-verge-rev/releases',
    highlights: [
      '原生内置 Mihomo 内核，支持 VLESS、Hysteria2、TUIC、Trojan、VMess、Shadowsocks 等现代协议',
      '支持系统代理与 TUN 虚拟网卡模式，界面清爽并支持中文语言切换',
      '内置配置文件覆写（Merge / Script），方便进阶用户自定义规则与 DNS',
      '内存占用相较早期 Electron 客户端显著降低',
    ],
    limitations: [
      '仅面向桌面平台，不提供 Android / iOS 版本',
      'Windows 开启 TUN 模式通常需要安装服务模式或管理员权限',
    ],
    installSteps: [
      '前往 GitHub 官方 Releases 页面，按系统架构选择安装包（Windows 常规选 x64_setup.exe；macOS Apple Silicon 选 aarch64.dmg，Intel 选 x64.dmg）。',
      '安装路径请避免包含中文字符，防止部分环境下内核启动异常。',
      '打开软件后在左侧点击「订阅 / Profiles」，粘贴机场提供的 Clash 订阅链接并点击「导入」。',
      '选中导入后的配置卡片，回到「代理 / Proxies」选择规则模式（Rule）并测速选节点，最后开启「系统代理」。',
    ],
    faqs: [
      {
        q: 'Clash Verge Rev 是 Clash 官方软件吗？',
        a: '不是。原版 Clash 与 Clash for Windows 已归档停更。Clash Verge Rev 是开源社区持续维护的图形客户端项目，底层调用开源 Mihomo 内核。',
      },
      {
        q: 'Windows 安装后开启 TUN 模式灰掉怎么办？',
        a: '在「设置」中先安装并启用服务模式（Service Mode），或右键以管理员身份运行 Clash Verge Rev 后即可开启 TUN。',
      },
    ],
    relatedGuideHref: '/guide/windows-guide/',
  },
  {
    slug: 'flclash',
    name: 'FlClash',
    shortName: 'FlClash',
    kind: 'gui-client',
    kindLabel: '全平台图形客户端',
    summary:
      '基于 Flutter 与 Mihomo 内核构建的多平台代理客户端，一套统一界面覆盖 Android、Windows、macOS 与 Linux，适合多设备体验一致的用户。',
    core: '内置 Mihomo（原 Clash.Meta）',
    techStack: 'Flutter + Dart + Mihomo',
    platforms: ['Android', 'Windows', 'macOS', 'Linux'],
    license: 'GPL-3.0 开源',
    isFree: true,
    recommendedFor: 'Android 手机主力用户、追求电脑与手机操作逻辑统一的跨平台用户',
    maintainerStatus: '活跃维护',
    repoUrl: 'https://github.com/chen08209/FlClash',
    releasesUrl: 'https://github.com/chen08209/FlClash/releases',
    highlights: [
      'Material 3 现代设计，自适应手机竖屏与桌面宽屏布局',
      'Android 端开箱即用，支持分应用代理与自动订阅更新',
      '支持 WebDAV 配置同步，方便在多台设备间同步配置',
      '内置 Mihomo 内核，兼容主流机场订阅格式',
    ],
    limitations: [
      '不含 iOS 版本（iOS 受限于 App Store 规则需使用 Stash / Shadowrocket 等兼容客户端）',
      '部分高级脚本覆写能力相比 Clash Verge Rev 偏轻量',
    ],
    installSteps: [
      '前往 GitHub 官方 Releases 页面下载对应平台包（Android 主流手机选 arm64-v8a.apk）。',
      '打开 FlClash，进入「配置 / Profiles」点击右下角「+」号，选择通过 URL 导入订阅链接。',
      '导入完成后点击选中该配置，返回首页点击启动按钮。',
      'Android 首次启动会弹出系统 VPN 授权请求，点击允许即可开始规则分流。',
    ],
    faqs: [
      {
        q: 'Android 选 FlClash 还是 Clash Meta for Android？',
        a: 'FlClash 界面更现代且支持多端同步；Clash Meta for Android（CMFA）更轻量传统。新手一般优先推荐 FlClash，老设备可备选 CMFA。',
      },
    ],
    relatedGuideHref: '/guide/android-guide/',
  },
  {
    slug: 'mihomo',
    name: 'Mihomo（原 Clash.Meta）',
    shortName: 'Mihomo',
    kind: 'core',
    kindLabel: '核心代理内核',
    summary:
      '开源规则代理内核，是 Clash.Meta 改名后的延续项目。它本身是命令行核心引擎，为 Clash Verge Rev、FlClash、Clash Party、OpenClash 等客户端提供底层协议与分流能力。',
    core: 'Mihomo Core (Go)',
    techStack: 'Go 语言命令行内核',
    platforms: ['Windows', 'macOS', 'Linux', 'OpenWrt'],
    license: 'GPL-3.0 开源',
    isFree: true,
    recommendedFor: 'Linux 服务器用户、软路由折腾用户及需要理解底层配置原理的进阶玩家',
    maintainerStatus: '活跃维护',
    repoUrl: 'https://github.com/MetaCubeX/mihomo',
    releasesUrl: 'https://github.com/MetaCubeX/mihomo/releases',
    highlights: [
      '支持几乎全部主流代理协议：VLESS Reality、Hysteria2、TUIC、Trojan、VMess、Shadowsocks、WireGuard',
      '强大的规则引擎：支持 Rule-Provider、GeoSite、GeoIP、进程分流与 Fake-IP DNS',
      '提供 RESTful External Controller API，可配合 Metacubexd / Yacd Web 面板管理',
    ],
    limitations: [
      '纯内核不含桌面图形界面，普通用户无需单独下载，直接使用内置它的图形客户端即可',
    ],
    installSteps: [
      '普通桌面/手机用户请直接安装 Clash Verge Rev 或 FlClash，它们已内置 Mihomo。',
      'Linux 命令行用户可从 Releases 下载对应架构二进制文件，配合 config.yaml 运行 `./mihomo -d ./config`。',
      '结合 Web Dashboard（如 metacubexd）在浏览器中切换节点与查看连接日志。',
    ],
    faqs: [
      {
        q: 'Mihomo 和原版 Clash 有什么关系？',
        a: '原版 Clash 内核于 2023 年底归档后，社区分支 Clash.Meta 更名为 Mihomo 并持续迭代，现已成为整个 Clash 生态事实上的主流内核标准。',
      },
    ],
    relatedGuideHref: '/config/yaml/',
  },
  {
    slug: 'clash-meta-for-android',
    name: 'Clash Meta for Android (CMFA)',
    shortName: 'CMFA',
    kind: 'gui-client',
    kindLabel: 'Android 图形客户端',
    summary:
      'MetaCubeX 组织维护的 Android 端 Mihomo 图形客户端，继承经典 Clash for Android 交互习惯，轻量省电且支持分应用代理。',
    core: '内置 Mihomo',
    techStack: 'Kotlin + Android SDK',
    platforms: ['Android'],
    license: 'GPL-3.0 开源',
    isFree: true,
    recommendedFor: '熟悉原版 Clash for Android 界面、偏好原生安卓轻量体验的用户',
    maintainerStatus: '稳定维护',
    repoUrl: 'https://github.com/MetaCubeX/ClashMetaForAndroid',
    releasesUrl: 'https://github.com/MetaCubeX/ClashMetaForAndroid/releases',
    highlights: [
      '经典安卓原生界面，安装包体积小，老旧机型运行流畅',
      '支持分应用白名单/黑名单、自动更新订阅与绕过局域网',
      '与 Mihomo 新协议完整兼容',
    ],
    limitations: [
      '仅支持 Android 平台，界面风格偏传统',
    ],
    installSteps: [
      '从 MetaCubeX/ClashMetaForAndroid 的 Releases 下载对应架构 APK（通用选 universal 或 arm64-v8a）。',
      '打开应用进入「配置」→「新配置」→「从 URL 导入」，填写名称、订阅链接与自动更新间隔。',
      '勾选该配置后返回首页，点击「已停止」卡片启动代理。',
    ],
    faqs: [
      {
        q: 'CMFA 怎么设置仅部分 App 走代理？',
        a: '在「设置」→「覆写」或「网络」中开启「访问控制列表」，切换为仅允许已选择的应用或排除国内常用银行/支付类 App。',
      },
    ],
    relatedGuideHref: '/guide/android-guide/',
  },
  {
    slug: 'clash-party',
    name: 'Clash Party（原 Mihomo Party）',
    shortName: 'Clash Party',
    kind: 'gui-client',
    kindLabel: '桌面图形客户端',
    summary:
      '一款强调开箱即用与可视化覆写体验的桌面端 Mihomo 图形客户端（原名 Mihomo Party），提供便捷的内核切换与内置规则管理。',
    core: '内置 Mihomo',
    techStack: 'Electron + React',
    platforms: ['Windows', 'macOS', 'Linux'],
    license: 'GPL-3.0 开源',
    isFree: true,
    recommendedFor: '喜欢可视化覆写配置、希望图形化微调 DNS/TUN 参数的桌面用户',
    maintainerStatus: '活跃维护',
    repoUrl: 'https://github.com/mihomo-party-org/clash-party',
    releasesUrl: 'https://github.com/mihomo-party-org/clash-party/releases',
    highlights: [
      '提供直观的可视化覆写与 DNS/TUN 开关面板，降低手写 YAML 门槛',
      '支持便捷切换不同版本 Mihomo 内核',
      '内置连接监控、流量统计与延迟测试视图',
    ],
    limitations: [
      '基于 Electron 构建，安装包体积与内存占用略高于 Tauri 架构的 Clash Verge Rev',
    ],
    installSteps: [
      '前往 GitHub Releases 页面下载对应系统安装包。',
      '在「订阅管理」中粘贴 Clash 订阅 URL 并导入启用。',
      '按需在首页开启「系统代理」或「虚拟网卡（TUN）」。',
    ],
    faqs: [
      {
        q: 'Clash Party 和 Clash Verge Rev 怎么选？',
        a: '两者底层都是 Mihomo 内核，节点速度没有本质差异。追求低内存占用选 Clash Verge Rev；喜欢可视化覆写配置面板可尝试 Clash Party。',
      },
    ],
    relatedGuideHref: '/guide/windows-guide/',
  },
  {
    slug: 'openclash',
    name: 'OpenClash',
    shortName: 'OpenClash',
    kind: 'router-plugin',
    kindLabel: '软路由插件',
    summary:
      '面向 OpenWrt 路由器系统的 LuCI 代理管理插件，可调用 Mihomo 内核在路由器层面实现全屋设备透明代理与统一分流。',
    core: '调用 Mihomo / Meta 内核',
    techStack: 'OpenWrt LuCI + Shell',
    platforms: ['OpenWrt', 'Linux'],
    license: 'GPL-3.0 开源',
    isFree: true,
    recommendedFor: '需要在软路由、电视盒子、游戏主机等全家设备统一分流的进阶用户',
    maintainerStatus: '活跃维护',
    repoUrl: 'https://github.com/vernesong/OpenClash',
    releasesUrl: 'https://github.com/vernesong/OpenClash/releases',
    highlights: [
      '一次配置即可让局域网内手机、电视、Switch/PS5 等无需单独安装客户端',
      '支持 Fake-IP 与 Redir-Host 两种透明代理模式及精细化防火墙分流',
      '支持定时更新订阅、GeoIP/GeoSite 数据库与多面板管理',
    ],
    limitations: [
      '需要具备 OpenWrt 软路由硬件或旁路由环境，配置门槛高于桌面客户端',
      '对路由器 CPU 与内存有一定要求（建议 256MB 以上内存）',
    ],
    installSteps: [
      '确认 OpenWrt 固件已安装所需依赖（如 dnsmasq-full、kmod-tun、iptables/nftables 等）。',
      '从官方 Releases 下载对应 `.ipk` 包并在 OpenWrt 后台安装。',
      '在「配置订阅」中添加机场 Clash 订阅链接并更新，确认 Meta 内核就绪后启动运行。',
    ],
    faqs: [
      {
        q: '普通家用硬路由能直接装 OpenClash 吗？',
        a: '通常不行。需要刷入 OpenWrt 固件或部署一台 x86/ARM 旁路由设备，且保证足够的闪存与运行内存。',
      },
    ],
    relatedGuideHref: '/config/dns/',
  },
  {
    slug: 'shadowrocket',
    name: 'Shadowrocket（小火箭）',
    shortName: 'Shadowrocket',
    kind: 'ios-compatible',
    kindLabel: 'iOS 第三方兼容客户端',
    summary:
      'iOS / iPadOS 平台普及度极高的第三方网络代理工具（非 Clash 官方软件），支持导入机场通用订阅链接及多种主流代理协议。',
    core: '独立自研内核（兼容通用订阅）',
    techStack: 'iOS Native (App Store 付费)',
    platforms: ['iOS'],
    license: '商业闭源（约 $2.99 一次性买断）',
    isFree: false,
    recommendedFor: '预算有限、只需要稳定日常使用的 iPhone / iPad 用户',
    maintainerStatus: '活跃维护',
    repoUrl: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
    releasesUrl: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
    highlights: [
      '价格亲民（一次性买断），几乎所有机场均提供小火箭专用或通用订阅',
      '支持 Hysteria2、VLESS Reality、Trojan、VMess、Shadowsocks 等常见协议',
      '支持扫码导入、一键导入与配置分流规则',
    ],
    limitations: [
      '需使用非中国大陆区 Apple ID 在 App Store 购买下载',
      '并非 Clash 原生 YAML 引擎，导入复杂 Clash 策略组时不如 Stash 原生兼容',
    ],
    installSteps: [
      '在 App Store 登录海外区 Apple ID 搜索并购买正版 Shadowrocket（谨防山寨同名应用）。',
      '在机场后台点击「一键导入 Shadowrocket」或复制订阅链接，打开软件右上角「+」选择类型为 Subscribe 粘贴保存。',
      '在首页选择「配置」模式（而非全局），选好节点后打开顶部连接开关。',
    ],
    faqs: [
      {
        q: 'Shadowrocket 可以直接导入 Clash YAML 订阅吗？',
        a: '建议优先使用机场提供的通用订阅或 Shadowrocket 专用链接；如果你希望完整复用 Clash YAML 配置与策略组，建议选择 Stash。',
      },
    ],
    relatedGuideHref: '/guide/ios-clients-guide/',
  },
  {
    slug: 'stash',
    name: 'Stash',
    shortName: 'Stash',
    kind: 'ios-compatible',
    kindLabel: 'iOS Clash 兼容客户端',
    summary:
      '专为 Apple 生态（iOS / macOS / tvOS）设计的商业代理客户端，高度兼容 Clash / Mihomo YAML 配置文件与规则语法。',
    core: '自研内核（高度兼容 Clash 规则）',
    techStack: 'Swift / Apple Native (App Store 付费)',
    platforms: ['iOS', 'macOS'],
    license: '商业闭源（App Store 付费）',
    isFree: false,
    recommendedFor: '希望在 iPhone / iPad 上直接复用 Clash YAML 订阅与策略组的进阶用户',
    maintainerStatus: '活跃维护',
    repoUrl: 'https://stash.wiki/',
    releasesUrl: 'https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349',
    highlights: [
      '高度兼容 Clash 配置文件格式，直接粘贴 Clash 订阅链接即可还原策略组',
      '界面精致，支持覆写（Override）、脚本、MITM 与 Apple TV',
    ],
    limitations: [
      '需海外区 Apple ID 付费购买，价格高于 Shadowrocket',
    ],
    installSteps: [
      '通过海外区 App Store 获取正版 Stash。',
      '在「配置文件」页面选择「从 URL 下载」，直接粘贴机场 Clash 订阅链接。',
      '启用配置并开启连接，系统授权 VPN 后即可使用。',
    ],
    faqs: [
      {
        q: 'Stash 和 Shadowrocket 怎么选？',
        a: '看预算和需求：只想省钱用上选 Shadowrocket；习惯 Clash 规则生态并希望完整保留机场 Clash 策略组选 Stash。',
      },
    ],
    relatedGuideHref: '/guide/ios-clients-guide/',
  },
];

export function getClientBySlug(slug: string): ClashClient | undefined {
  return CLIENTS.find((c) => c.slug === slug);
}

export function getClientsByPlatform(platform: PlatformTag): ClashClient[] {
  return CLIENTS.filter((c) => c.platforms.includes(platform));
}
