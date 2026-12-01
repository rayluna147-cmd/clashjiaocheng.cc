export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: { label: string; href: string; desc?: string }[];
}

export const PRIMARY_NAV: NavItem[] = [
  { label: '首页', href: '/' },
  {
    label: 'Clash 教程',
    href: '/guide/',
    children: [
      { label: '零基础入门指南', href: '/guide/what-is-clash/', desc: '认识 Clash、Mihomo 与客户端生态' },
      { label: '从新手到进阶完整教程', href: '/guide/clash-usage-guide/', desc: '一站式跑通安装、导入与分流' },
      { label: 'Windows 使用指南', href: '/guide/windows-guide/', desc: 'Clash Verge Rev / FlClash 桌面配置' },
      { label: 'macOS 使用指南', href: '/guide/macos-guide/', desc: 'Apple Silicon / Intel 完整配置' },
      { label: 'Android 使用指南', href: '/guide/android-guide/', desc: 'FlClash 与 CMFA 移动端配置' },
      { label: 'iOS 客户端选择', href: '/guide/ios-clients-guide/', desc: 'Shadowrocket / Stash / Surge 对比' },
    ],
  },
  {
    label: '客户端下载',
    href: '/download/',
    children: [
      { label: '全平台下载导航', href: '/download/', desc: '按系统直达开源官方 Releases' },
      { label: '全部客户端对比', href: '/clients/', desc: '内核与图形客户端完整名录' },
      { label: 'Clash Verge Rev', href: '/clients/clash-verge-rev/', desc: '桌面端主流 Tauri + Mihomo 客户端' },
      { label: 'FlClash', href: '/clients/flclash/', desc: 'Flutter 跨平台全端客户端' },
      { label: 'Mihomo 内核', href: '/clients/mihomo/', desc: '原 Clash.Meta 核心代理引擎' },
      { label: 'OpenClash 软路由', href: '/clients/openclash/', desc: 'OpenWrt 透明代理插件' },
    ],
  },
  {
    label: '订阅配置',
    href: '/subscription/',
    children: [
      { label: '订阅配置中心', href: '/subscription/', desc: '订阅原理、导入、更新与格式' },
      { label: '订阅导入教程', href: '/subscription/import/', desc: '手把手完成订阅导入与启用' },
      { label: '订阅更新与自动同步', href: '/subscription/update/', desc: '保持节点与规则列表最新' },
      { label: 'YAML 配置基础', href: '/config/yaml/', desc: '看懂配置文件结构与策略组' },
      { label: 'TUN 模式与系统代理', href: '/config/tun-mode/', desc: '虚拟网卡与系统代理差异详解' },
      { label: 'DNS 配置原理', href: '/config/dns/', desc: 'Fake-IP、Redir-Host 与防泄漏' },
    ],
  },
  {
    label: '机场推荐',
    href: '/recommend/',
    children: [
      { label: 'Clash 机场推荐总览', href: '/recommend/', desc: '选购标准、避坑原则与场景推荐' },
      { label: '性价比机场指南', href: '/recommend/value/', desc: '高性价比套餐评估维度' },
      { label: '2026 稳定性观察', href: '/recommend/stability/', desc: '晚高峰、线路与长期可用性评估' },
      { label: '月付机场指南', href: '/recommend/monthly/', desc: '新手首选的低风险试错周期' },
      { label: '年付机场指南', href: '/recommend/yearly/', desc: '折合单价与长期风险权衡' },
      { label: '不限时按量套餐', href: '/recommend/pay-as-you-go/', desc: '低频与防失联备用方案' },
    ],
  },
  { label: '品牌数据库', href: '/brands/' },
  {
    label: '评测对比',
    href: '/compare/',
    children: [
      { label: '套餐价格对比与计算器', href: '/compare/', desc: '月付/年付/按量横向对比工具' },
      { label: '品牌评测中心', href: '/reviews/', desc: '统一维度的机场品牌评测档案' },
    ],
  },
  { label: '故障排查', href: '/troubleshooting/' },
  { label: '技术百科', href: '/wiki/' },
];

export const LEARNING_PATH = [
  {
    step: '01',
    title: '认识 Clash 生态',
    desc: '搞清楚 Mihomo 内核、图形客户端与机场订阅的关系。',
    href: '/guide/what-is-clash/',
  },
  {
    step: '02',
    title: '挑选适配客户端',
    desc: '按 Windows / macOS / Android / iOS 选出最省心的工具。',
    href: '/clients/',
  },
  {
    step: '03',
    title: '下载与安装软件',
    desc: '通过开源项目官方 Releases 安全获取安装包。',
    href: '/download/',
  },
  {
    step: '04',
    title: '理解并导入订阅',
    desc: '复制机场 Clash 订阅链接，在配置页导入并激活。',
    href: '/subscription/import/',
  },
  {
    step: '05',
    title: '开启代理与分流',
    desc: '合理使用规则模式、系统代理与 TUN 虚拟网卡。',
    href: '/config/tun-mode/',
  },
  {
    step: '06',
    title: '故障排查与进阶',
    desc: '遇到超时、更新失败或 DNS 异常时按步骤快速定位。',
    href: '/troubleshooting/',
  },
];

export const FOOTER_COLUMNS = [
  {
    title: '教程与配置',
    links: [
      { label: 'Clash 零基础入门', href: '/guide/what-is-clash/' },
      { label: 'Clash 完整使用教程', href: '/guide/clash-usage-guide/' },
      { label: '订阅导入教程', href: '/subscription/import/' },
      { label: 'YAML 配置基础', href: '/config/yaml/' },
      { label: 'TUN 模式详解', href: '/config/tun-mode/' },
      { label: '故障排查中心', href: '/troubleshooting/' },
    ],
  },
  {
    title: '客户端与百科',
    links: [
      { label: '全平台客户端下载', href: '/download/' },
      { label: 'Clash Verge Rev', href: '/clients/clash-verge-rev/' },
      { label: 'FlClash 跨平台', href: '/clients/flclash/' },
      { label: 'Mihomo 内核', href: '/clients/mihomo/' },
      { label: '技术百科词条', href: '/wiki/' },
      { label: '全站搜索', href: '/search/' },
    ],
  },
  {
    title: '机场与决策工具',
    links: [
      { label: 'Clash 机场推荐', href: '/recommend/' },
      { label: '机场品牌数据库', href: '/brands/' },
      { label: '套餐价格对比与计算器', href: '/compare/' },
      { label: '品牌评测中心', href: '/reviews/' },
      { label: '性价比机场指南', href: '/recommend/value/' },
      { label: '不限时按量套餐', href: '/recommend/pay-as-you-go/' },
    ],
  },
  {
    title: '关于与合规',
    links: [
      { label: '关于我们', href: '/about/' },
      { label: '编辑政策', href: '/editorial-policy/' },
      { label: '推广披露声明', href: '/affiliate-disclosure/' },
      { label: '隐私政策', href: '/privacy/' },
      { label: '服务条款', href: '/terms/' },
      { label: '联系我们', href: '/contact/' },
      { label: 'HTML 网站地图', href: '/sitemap/' },
    ],
  },
];
