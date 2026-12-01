/**
 * 机场品牌数据库（已接入站长核验的 6 大主推品牌，按 1–6 名正式排序）
 *
 * 排名顺序（按站长指定及综合流量单价/门槛/定位权重）：
 * 1. 光年梯（¥18/月 · 120GB · 优惠码 GNT80）
 * 2. 极连云（¥18/月 · 100GB · 优惠码 JLY888）
 * 3. 快狸（¥15/月 · 50GB · 优惠码 kl888）
 * 4. 速界（¥15/月 · 50GB · 优惠码 sujie888）
 * 5. 边缘节点（¥25/月 · 100GB · 优惠码 xk808）
 * 6. 可信云（¥15/月 · 60GB · 优惠码 kxy80）
 */

export type DataStatus = 'verified' | 'provider' | 'third-party' | 'demo';
export type BillingCycle = 'monthly' | 'quarterly' | 'yearly' | 'pay-as-you-go';

export interface BrandPlan {
  id: string;
  name: string;
  cycle: BillingCycle;
  cycleLabel: string;
  priceCny: number;
  trafficGb: number;
  trafficResetNote: string;
  deviceLimit: string;
  speedNote: string;
  highlights: string[];
}

export interface AirportBrand {
  id: string;
  rank: number;
  slug: string;
  name: string;
  englishName: string;
  tagline: string;
  rankReason: string;
  logoColor: string;
  logoText: string;
  dataStatus: DataStatus;
  dataStatusLabel: string;
  dataSource: string;
  updatedAt: string;
  featured: boolean;
  priorityOrder: number;
  registerUrl: string | null;
  affiliateUrl: string | null;
  couponCode: string | null;
  couponNote: string | null;
  lineType: string;
  lineSummary: string;
  nodeRegions: string[];
  protocols: string[];
  clientSupport: string[];
  aiAndStreamingNote: string;
  speedObservation: string;
  scenarios: string[];
  pros: string[];
  cons: string[];
  plans: BrandPlan[];
  reviewSummary: string;
}

export const BRANDS: AirportBrand[] = [
  {
    id: 'guangnianti',
    rank: 1,
    slug: 'guangnianti',
    name: '光年梯',
    englishName: 'GuangNianTi',
    tagline: '综合排名第 1 · 打折前 ¥18/月给到 120GB 流量，折合原价每 100GB 仅 ¥15，叠加优惠码 GNT80 性价比全场领跑。',
    rankReason:
      '排在第一名的核心原因很直接：在六家同梯队方案里，它把月付原价压在 18 元的同时给到了最高的 120GB 流量（折合原价每 100GB 只要 15 元），叠加专属优惠码 GNT80 后单位流量成本最低，既不逼着新手买高价套餐，又比 50GB 小流量包宽裕一倍以上，是最不容易“月底流量告急”的全能主力首选。',
    logoColor: '#2563EB',
    logoText: '光',
    dataStatus: 'verified',
    dataStatusLabel: '站长核验资料',
    dataSource: '站长提供官方合作与基础月付套餐资料（2026-12-01）',
    updatedAt: '2026-12-01',
    featured: true,
    priorityOrder: 1,
    registerUrl: 'https://gnt001.gntvipaff.cc/#/?code=FRrxGbbY',
    affiliateUrl: 'https://gnt001.gntvipaff.cc/#/?code=FRrxGbbY',
    couponCode: 'GNT80',
    couponNote: '结账页面输入优惠码 GNT80 享专属折扣，具体折后价以官网结算页显示为准。',
    lineType: 'Clash / Mihomo 原生订阅支持（多地区节点）',
    lineSummary: '主打高流量宽裕度与亲民月付门槛的综合主力定位，适合日常查资料、AI 对话与中高强度流媒体使用。',
    nodeRegions: ['香港', '日本', '新加坡', '美国', '台湾等常见地区（以官网实时列表为准）'],
    protocols: ['兼容 Clash / Mihomo 主流协议'],
    clientSupport: ['Clash Verge Rev', 'FlClash', 'Clash Meta for Android', 'Clash Party', 'Shadowrocket', 'Stash'],
    aiAndStreamingNote: '支持在 Clash 规则模式下按地区分流访问常见 AI 工具与海外流媒体，具体节点解锁状态以当日节点实时表现为准。',
    speedObservation: '建议首次先按月付配合优惠码 GNT80 实测自家宽带（电信/联通/移动）晚高峰实际体感，再决定长期续费周期。',
    scenarios: ['综合主力首选', '高性价比大流量', 'AI 办公 + 影音兼顾'],
    pros: [
      '打折前 ¥18/月即含 120GB 流量，原价每 100GB 折合仅 ¥15，六家中单位流量最划算',
      '支持专属优惠码 GNT80，进一步降低月付试错门槛',
      '120GB 额度对电脑 + 手机双端日常使用非常从容，不易月底焦虑',
      '原生兼容 Clash Verge Rev、FlClash 等 Mihomo 内核客户端',
    ],
    cons: [
      '仅重度 4K 影音或大文件下载用户仍需留意高倍节点消耗，必要时在官网查看更高流量档位',
      '任何服务商在不同省市运营商晚高峰表现均有差异，仍建议先月付亲测',
    ],
    plans: [
      {
        id: 'gnt-m120',
        name: '基础月付 120GB 套餐',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceCny: 18,
        trafficGb: 120,
        trafficResetNote: '按月周期重置（折前价 ¥18，结账可用优惠码 GNT80）',
        deviceLimit: '以官网实时套餐说明为准',
        speedNote: '折合原价约 ¥15.00 / 100GB',
        highlights: ['排名第 1 首推', '120GB 宽裕月流量', '支持优惠码 GNT80'],
      },
    ],
    reviewSummary:
      '光年梯拿下榜单第一名靠的不是花哨口号，而是实打实的账面诚意：同样 18 元折前月付，直接给到 120GB 流量，配合优惠码 GNT80 几乎把新手和主力用户的“流量焦虑”和“预算顾虑”一起解决了。',
  },
  {
    id: 'jilianyun',
    rank: 2,
    slug: 'jilianyun',
    name: '极连云',
    englishName: 'JiLianYun',
    tagline: '综合排名第 2 · 打折前 ¥18/月含 100GB 流量，优惠码 JLY888，均衡稳健的主力优选。',
    rankReason:
      '稳居第二名是因为它和第一名同处 18 元核心主力价格带，每月 100GB 流量刚好踩在绝大多数上班族与开发者的黄金舒适区（折合原价每 100GB = 18 元），叠加优惠码 JLY888 后门槛更低；仅因同等原价下流量比光年梯少 20GB，因此排在第二，非常适合作为主力或与光年梯互为对照备选。',
    logoColor: '#06B6D4',
    logoText: '极',
    dataStatus: 'verified',
    dataStatusLabel: '站长核验资料',
    dataSource: '站长提供官方合作与基础月付套餐资料（2026-12-01）',
    updatedAt: '2026-12-01',
    featured: true,
    priorityOrder: 2,
    registerUrl: 'https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW',
    affiliateUrl: 'https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW',
    couponCode: 'JLY888',
    couponNote: '结账页面输入优惠码 JLY888 享专属折扣，具体折后价以官网结算页显示为准。',
    lineType: 'Clash / Mihomo 原生订阅支持',
    lineSummary: '定位均衡的 100GB 黄金档位月付方案，不靠极低配流量缩水压价，面向日常办公、开发查询与常规视频需求。',
    nodeRegions: ['香港', '日本', '新加坡', '美国等常见地区（以官网实时列表为准）'],
    protocols: ['兼容 Clash / Mihomo 主流协议'],
    clientSupport: ['Clash Verge Rev', 'FlClash', 'Clash Meta for Android', 'Clash Party', 'Shadowrocket', 'Stash'],
    aiAndStreamingNote: '配合 Clash 规则分流可顺畅切换日/新/美等地区节点，实际可用性以官网实时节点状态为准。',
    speedObservation: '建议月付叠加优惠码 JLY888 亲自测试本地晚高峰连接表现，作为主力或第二主力都很稳妥。',
    scenarios: ['100GB 黄金主力档', '办公与开发查询', '多设备均衡日常'],
    pros: [
      '打折前 ¥18/月给足 100GB 标准主力流量，折合原价 ¥18/100GB，定价干净透明',
      '支持专属优惠码 JLY888，月付起步成本友好',
      '对 Clash Verge Rev / FlClash 订阅导入体验顺畅，适合当作长期日常主力',
    ],
    cons: [
      '同等 18 元原价下比排名第一的光年梯少 20GB 流量',
      '若每月仅用十几 GB 的极轻度用户，100GB 可能略有富余',
    ],
    plans: [
      {
        id: 'jly-m100',
        name: '基础月付 100GB 套餐',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceCny: 18,
        trafficGb: 100,
        trafficResetNote: '按月周期重置（折前价 ¥18，结账可用优惠码 JLY888）',
        deviceLimit: '以官网实时套餐说明为准',
        speedNote: '折合原价约 ¥18.00 / 100GB',
        highlights: ['排名第 2 推荐', '100GB 黄金主力流量', '支持优惠码 JLY888'],
      },
    ],
    reviewSummary:
      '极连云是榜单里非常稳扎稳打的二号位：18 元折前价 + 100GB 流量刚好覆盖绝大多数人的月度真实刚需，叠加优惠码 JLY888 性价比依然处于第一梯队。',
  },
  {
    id: 'kuaili',
    rank: 3,
    slug: 'kuaili',
    name: '快狸',
    englishName: 'KuaiLi',
    tagline: '综合排名第 3 · 打折前 ¥15/月起含 50GB 流量，优惠码 kl888，低门槛轻中度入门之选。',
    rankReason:
      '排在第三名，是低预算 15 元档位里的领头羊：比 18 元档每月直接省下入门门槛，配合优惠码 kl888 非常容易上手试水，特别适合以文字检索、AI 对话、学术查资料为主的轻中度用户；排在前两名之后主要是因为 50GB 流量折合每 100GB 单价（30 元）高于 18 元大流量档。',
    logoColor: '#F59E0B',
    logoText: '狸',
    dataStatus: 'verified',
    dataStatusLabel: '站长核验资料',
    dataSource: '站长提供官方合作与基础月付套餐资料（2026-12-01）',
    updatedAt: '2026-12-01',
    featured: true,
    priorityOrder: 3,
    registerUrl: 'https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY',
    affiliateUrl: 'https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY',
    couponCode: 'kl888',
    couponNote: '结账页面输入优惠码 kl888 享专属折扣，具体折后价以官网结算页显示为准。',
    lineType: 'Clash / Mihomo 原生订阅支持',
    lineSummary: '15 元入门档位里的优先推荐，定位轻量高频日常与防失联第二订阅，上手成本低。',
    nodeRegions: ['香港', '日本', '新加坡', '美国等常见地区（以官网实时列表为准）'],
    protocols: ['兼容 Clash / Mihomo 主流协议'],
    clientSupport: ['Clash Verge Rev', 'FlClash', 'Clash Meta for Android', 'Shadowrocket', 'Stash'],
    aiAndStreamingNote: '50GB 额度用于日常网页、文档、代码拉取与 AI 问答绰绰有余，高码率视频建议留意流量消耗。',
    speedObservation: '适合预算敏感的轻中度用户用优惠码 kl888 月付体验，或放在 Clash 订阅列表里做第二备线。',
    scenarios: ['低门槛入门', 'AI 对话与查资料', '轻度日常 / 第二备用'],
    pros: [
      '打折前 ¥15/月即可起步，叠加优惠码 kl888 试错压力极小',
      '50GB 流量刚好够纯办公、查文献、刷推与 AI 工具用满整月',
      '支持标准 Clash 订阅，电脑与手机客户端无缝接入',
    ],
    cons: [
      '50GB 流量不适合天天高强度刷 4K 流媒体或频繁下载大体积镜像',
      '按每 100GB 单价折算（原价 ¥30/100GB）不如多加 3 元直接上光年梯 120GB 划算',
    ],
    plans: [
      {
        id: 'kl-m50',
        name: '基础月付 50GB 套餐',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceCny: 15,
        trafficGb: 50,
        trafficResetNote: '按月周期重置（折前价 ¥15，结账可用优惠码 kl888）',
        deviceLimit: '以官网实时套餐说明为准',
        speedNote: '折合原价约 ¥30.00 / 100GB',
        highlights: ['排名第 3 推荐', '15 元低门槛起步', '支持优惠码 kl888'],
      },
    ],
    reviewSummary:
      '快狸把月付门槛压到了 15 元档，再配上优惠码 kl888，非常适合不想为用不完的流量多花钱的轻中度用户，或者拿来给主力机场配一条省心的备用订阅。',
  },
  {
    id: 'sujie',
    rank: 4,
    slug: 'sujie',
    name: '速界',
    englishName: 'SpeedWorld',
    tagline: '综合排名第 4 · 打折前 ¥15/月含 50GB 流量，优惠码 sujie888，轻量实用型备选。',
    rankReason:
      '速界与快狸处于完全相同的 15 元 / 50GB 入门规格，叠加优惠码 sujie888 后同样具备很低的月付门槛。将它放在第四名，既是为了给 15 元轻度档位提供可靠的双选对比（方便不同宽带环境下交叉测试），也是客观反映其 50GB 流量天花板低于前两名的百 G 主力档。',
    logoColor: '#10B981',
    logoText: '速',
    dataStatus: 'verified',
    dataStatusLabel: '站长核验资料',
    dataSource: '站长提供官方合作与基础月付套餐资料（2026-12-01）',
    updatedAt: '2026-12-01',
    featured: false,
    priorityOrder: 4,
    registerUrl: 'https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w',
    affiliateUrl: 'https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w',
    couponCode: 'sujie888',
    couponNote: '结账页面输入优惠码 sujie888 享专属折扣，具体折后价以官网结算页显示为准。',
    lineType: 'Clash / Mihomo 原生订阅支持',
    lineSummary: '15 元轻量级月付方案，适合移动办公、应急备用与轻度日常查询，支持 Clash 生态无缝导入。',
    nodeRegions: ['香港', '日本', '新加坡', '美国等常见地区（以官网实时列表为准）'],
    protocols: ['兼容 Clash / Mihomo 主流协议'],
    clientSupport: ['Clash Verge Rev', 'FlClash', 'Clash Meta for Android', 'Shadowrocket', 'Stash'],
    aiAndStreamingNote: '50GB 额度主打轻量日常与 AI 工具查询，建议在 Clash 中保持 Rule 规则模式避免国内流量误消耗。',
    speedObservation: '建议与快狸作为 15 元轻度档的横向备选，配合优惠码 sujie888 月付验证自家宽带适配度。',
    scenarios: ['轻量月付', '应急备用订阅', '学生党低预算'],
    pros: [
      '打折前 ¥15/月入门轻松，配合优惠码 sujie888 试错成本低',
      '作为主力之外的第二套 Clash 配置备份非常合适',
      '套餐结构简单明了，不玩复杂套路',
    ],
    cons: [
      '50GB 月流量对视频重度用户略显局促',
      '与快狸参数接近，按单位流量性价比不如前两名 100GB–120GB 档位',
    ],
    plans: [
      {
        id: 'sj-m50',
        name: '基础月付 50GB 套餐',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceCny: 15,
        trafficGb: 50,
        trafficResetNote: '按月周期重置（折前价 ¥15，结账可用优惠码 sujie888）',
        deviceLimit: '以官网实时套餐说明为准',
        speedNote: '折合原价约 ¥30.00 / 100GB',
        highlights: ['排名第 4 推荐', '15 元轻量月付', '支持优惠码 sujie888'],
      },
    ],
    reviewSummary:
      '速界主打干脆利落的 15 元 / 50GB 轻量月付路线，叠加优惠码 sujie888 很适合轻度使用或拿来做 Clash 双订阅容灾备份。',
  },
  {
    id: 'bianyuan',
    rank: 5,
    slug: 'bianyuan',
    name: '边缘节点',
    englishName: 'EdgeNova',
    tagline: '综合排名第 5 · 打折前 ¥25/月含 100GB 流量，优惠码 xk808，中高预算 100GB 品质档。',
    rankReason:
      '边缘节点排在第五名，并不是因为它“不好用”，而是因为它的定价定位更高：打折前 25 元/月（100GB，折合原价每 100GB = 25 元），起步门槛明显高于 15–18 元的大众性价比区间。如果你预算相对充裕、更看重错开低价拥挤池并愿意用优惠码 xk808 尝鲜中高价位方案，它依然是值得放进备选名单的选择。',
    logoColor: '#6366F1',
    logoText: '边',
    dataStatus: 'verified',
    dataStatusLabel: '站长核验资料',
    dataSource: '站长提供官方合作与基础月付套餐资料（2026-12-01）',
    updatedAt: '2026-12-01',
    featured: false,
    priorityOrder: 5,
    registerUrl: 'https://wep.edgenovaaff.com/#/?code=4wmwcLDL',
    affiliateUrl: 'https://wep.edgenovaaff.com/#/?code=4wmwcLDL',
    couponCode: 'xk808',
    couponNote: '结账页面输入优惠码 xk808 享专属折扣，具体折后价以官网结算页显示为准。',
    lineType: 'Clash / Mihomo 原生订阅支持（中高价位档）',
    lineSummary: '面向预算更宽裕、希望错开极低价套餐区间的 100GB 月付选择，适合办公与进阶用户按月体验。',
    nodeRegions: ['香港', '日本', '新加坡', '美国等常见地区（以官网实时列表为准）'],
    protocols: ['兼容 Clash / Mihomo 主流协议'],
    clientSupport: ['Clash Verge Rev', 'FlClash', 'Clash Meta for Android', 'Clash Party', 'Shadowrocket', 'Stash'],
    aiAndStreamingNote: '100GB 额度可覆盖日常 AI 生产力工具与常规流媒体，具体节点支持情况以官网实时说明为准。',
    speedObservation: '由于单月折前价在六家中最高（¥25），强烈建议结账使用优惠码 xk808 并先以单月实测晚高峰体验。',
    scenarios: ['中高预算主力', '错开低价档位', '100GB 办公流量'],
    pros: [
      '给足 100GB 标准主力月流量，不会像 50GB 档那样捉襟见肘',
      '中高价位定位天然过滤部分极端薅羊毛流量，适合看重体验的进阶用户实测',
      '支持专属优惠码 xk808 有效拉低首月体验成本',
    ],
    cons: [
      '打折前 ¥25/月是六家中门槛最高的，预算敏感型新手容易被劝退',
      '按原价每 100GB 计算（¥25）明显高于光年梯（¥15）与极连云（¥18）',
    ],
    plans: [
      {
        id: 'by-m100',
        name: '基础月付 100GB 套餐',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceCny: 25,
        trafficGb: 100,
        trafficResetNote: '按月周期重置（折前价 ¥25，结账可用优惠码 xk808）',
        deviceLimit: '以官网实时套餐说明为准',
        speedNote: '折合原价约 ¥25.00 / 100GB',
        highlights: ['排名第 5 推荐', '100GB 主力流量', '支持优惠码 xk808'],
      },
    ],
    reviewSummary:
      '边缘节点走的是 25 元 / 100GB 的中高价位路线。在综合性价比榜单里因门槛偏高排在第五，但对预算充裕、想配合优惠码 xk808 测试非低价池线路的用户依然有独立价值。',
  },
  {
    id: 'kexinyun',
    rank: 6,
    slug: 'kexinyun',
    name: '可信云',
    englishName: 'KeXinYun',
    tagline: '综合排名第 6 · 打折前 ¥15/月含 60GB 流量，优惠码 kxy80，15 元档流量略宽裕的务实补位。',
    rankReason:
      '可信云在 15 元档位里给到了 60GB 流量（比同价位 50GB 档多出 10GB，折合原价每 100GB = 25 元），叠加优惠码 kxy80 门槛很低；之所以排在第六名，是综合考量整体主推优先级与“加 3 元即可升级到前两名 100GB–120GB 大流量档”的边际性价比后，将它定位为轻量补位与低价备用之选。',
    logoColor: '#0EA5E9',
    logoText: '可',
    dataStatus: 'verified',
    dataStatusLabel: '站长核验资料',
    dataSource: '站长提供官方合作与基础月付套餐资料（2026-12-01）',
    updatedAt: '2026-12-01',
    featured: false,
    priorityOrder: 6,
    registerUrl: 'https://everett7623.kosingaff.com//#/?code=4PQnpXx6',
    affiliateUrl: 'https://everett7623.kosingaff.com//#/?code=4PQnpXx6',
    couponCode: 'kxy80',
    couponNote: '结账页面输入优惠码 kxy80 享专属折扣，具体折后价以官网结算页显示为准。',
    lineType: 'Clash / Mihomo 原生订阅支持',
    lineSummary: '15 元档里多给 10GB 缓冲流量的务实轻量选择，适合轻度日常与备用补位。',
    nodeRegions: ['香港', '日本', '新加坡', '美国等常见地区（以官网实时列表为准）'],
    protocols: ['兼容 Clash / Mihomo 主流协议'],
    clientSupport: ['Clash Verge Rev', 'FlClash', 'Clash Meta for Android', 'Shadowrocket', 'Stash'],
    aiAndStreamingNote: '60GB 流量比 50GB 档多出一周左右的轻度网页/AI 缓冲空间，具体节点表现以实测为准。',
    speedObservation: '适合在 15 元预算上限内想多拿 10GB 流量的用户，使用优惠码 kxy80 按月试水即可。',
    scenarios: ['15 元多流量补位', '轻度查询与办公', '低成本备用订阅'],
    pros: [
      '同样打折前 ¥15/月，给到 60GB 流量，比 50GB 档多出 20% 缓冲空间',
      '支持专属优惠码 kxy80，单月投入很低',
      '兼容主流 Clash / Mihomo 客户端一键导入',
    ],
    cons: [
      '60GB 仍属于轻中度档位，距离 100GB–120GB 主力宽裕度有明显差距',
      '在整体推荐梯队中定位偏向补充备选，重度主力用户更建议直接看前两名',
    ],
    plans: [
      {
        id: 'kxy-m60',
        name: '基础月付 60GB 套餐',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceCny: 15,
        trafficGb: 60,
        trafficResetNote: '按月周期重置（折前价 ¥15，结账可用优惠码 kxy80）',
        deviceLimit: '以官网实时套餐说明为准',
        speedNote: '折合原价约 ¥25.00 / 100GB',
        highlights: ['排名第 6 补位', '15 元给到 60GB', '支持优惠码 kxy80'],
      },
    ],
    reviewSummary:
      '可信云是榜单第六名的务实守门员：在 15 元低门槛下给了 60GB 流量并附带优惠码 kxy80，适合死守 15 元预算上限又希望多点流量余量的轻度用户做备选。',
  },
];

export function getBrandBySlug(slug: string): AirportBrand | undefined {
  return BRANDS.find((b) => b.slug === slug);
}

export function getFeaturedBrands(): AirportBrand[] {
  return [...BRANDS]
    .filter((b) => b.featured)
    .sort((a, b) => a.priorityOrder - b.priorityOrder);
}

export function getSortedBrands(): AirportBrand[] {
  return [...BRANDS].sort((a, b) => a.rank - b.rank);
}

export function getPlansByCycle(cycle: BillingCycle) {
  return getSortedBrands()
    .flatMap((brand) =>
      brand.plans
        .filter((p) => p.cycle === cycle)
        .map((plan) => ({
          brand,
          plan,
          pricePer100Gb: Number(((plan.priceCny / plan.trafficGb) * 100).toFixed(2)),
        }))
    )
    .sort((a, b) => a.brand.rank - b.brand.rank);
}

export function hasRealBrandData(): boolean {
  return BRANDS.some((b) => b.dataStatus !== 'demo');
}
