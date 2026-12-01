/**
 * 机场品牌数据库统一数据模型
 *
 * 严格遵循项目数据治理规则：
 * 1. 未提供真实推广品牌资料前，不擅自虚构真实品牌的定价、优惠码或联盟链接。
 * 2. 所有条目必须明确标注 dataStatus：
 *    - 'verified': 本站核验/用户提供正式资料
 *    - 'provider': 品牌官方公开资料
 *    - 'third-party': 第三方可追溯资料
 *    - 'demo': 架构演示示例（用于展示卡片、筛选、计算器与评测模板结构，等待接入真实品牌资料）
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
  slug: string;
  name: string;
  englishName: string;
  tagline: string;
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
    id: 'demo-brand-alpha',
    slug: 'demo-iepl-pro',
    name: '示例品牌 A（专线主力型模板）',
    englishName: 'Demo IEPL Pro',
    tagline: '演示数据模板 · 展示 BGP + IEPL 专线主力机场档案结构（待替换为你的主推品牌）',
    logoColor: '#2563EB',
    logoText: 'A',
    dataStatus: 'demo',
    dataStatusLabel: '演示架构示例',
    dataSource: '站点数据库演示结构（尚未接入真实品牌资料）',
    updatedAt: '2026-12-01',
    featured: true,
    priorityOrder: 1,
    registerUrl: null,
    affiliateUrl: null,
    couponCode: null,
    couponNote: '待接入真实品牌优惠码配置',
    lineType: 'BGP 入口 + IEPL 专线（示例字段）',
    lineSummary: '用于演示主打晚高峰稳定、远程办公与 AI 工具场景的品牌档案展示格式。',
    nodeRegions: ['香港', '日本', '新加坡', '美国', '台湾'],
    protocols: ['Shadowsocks', 'Trojan', 'Hysteria2'],
    clientSupport: ['Clash Verge Rev', 'FlClash', 'Clash Meta for Android', 'Shadowrocket', 'Stash'],
    aiAndStreamingNote: '接入真实资料后，在此填写 ChatGPT / Claude / Netflix / Disney+ 实测或官方说明。',
    speedObservation: '演示模式不展示虚构测速数据；接入真实测速记录后自动呈现延迟与晚高峰带宽图表。',
    scenarios: ['AI 办公', '晚高峰稳定', 'Clash 主力订阅'],
    pros: [
      '支持标准 Clash / Mihomo 订阅一键导入',
      '同时覆盖月付、年付等灵活周期（示例字段）',
      '清晰区分品牌资料与编辑评测模块',
    ],
    cons: [
      '当前为数据库架构演示条目，请提供真实品牌资料替换',
    ],
    plans: [
      {
        id: 'demo-a-m1',
        name: '基础月付示例',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceCny: 25,
        trafficGb: 150,
        trafficResetNote: '每月重置（演示口径）',
        deviceLimit: '不限设备（演示口径）',
        speedNote: '演示数据，非真实报价',
        highlights: ['Clash 订阅直连', '多地区节点示例'],
      },
      {
        id: 'demo-a-y1',
        name: '标准年付示例',
        cycle: 'yearly',
        cycleLabel: '年付',
        priceCny: 240,
        trafficGb: 200,
        trafficResetNote: '每月重置 200GB（演示口径）',
        deviceLimit: '不限设备（演示口径）',
        speedNote: '演示数据，非真实报价',
        highlights: ['年付折合月均更低', '适合长期主力示例'],
      },
    ],
    reviewSummary:
      '本条目用于完整验证品牌详情页、评测对比页与套餐价格计算器的交互能力。当你提供主推机场的 TXT/JSON/CSV 资料后，只需更新 src/data/brands/brands.ts 与 src/data/promotions.ts，全站推荐卡片、排行榜与详情页将自动同步切换为真实品牌数据。',
  },
  {
    id: 'demo-brand-beta',
    slug: 'demo-value-cloud',
    name: '示例品牌 B（高性价比中转型模板）',
    englishName: 'Demo Value Cloud',
    tagline: '演示数据模板 · 展示高性价比大流量月付/年付机场档案结构（待替换）',
    logoColor: '#06B6D4',
    logoText: 'B',
    dataStatus: 'demo',
    dataStatusLabel: '演示架构示例',
    dataSource: '站点数据库演示结构（尚未接入真实品牌资料）',
    updatedAt: '2026-12-01',
    featured: true,
    priorityOrder: 2,
    registerUrl: null,
    affiliateUrl: null,
    couponCode: null,
    couponNote: '待接入真实品牌优惠码配置',
    lineType: '国内 BGP 中转 + 多入口负载均衡（示例字段）',
    lineSummary: '用于演示面向学生党、日常影音与大流量预算敏感型用户的性价比品牌展示结构。',
    nodeRegions: ['香港', '日本', '新加坡', '美国'],
    protocols: ['Shadowsocks', 'VMess', 'VLESS'],
    clientSupport: ['Clash Verge Rev', 'FlClash', 'Clash Meta for Android', 'Shadowrocket'],
    aiAndStreamingNote: '接入真实资料后，在此标注流媒体解锁与 AI 可用地区情况。',
    speedObservation: '演示模式不虚构测速结果；支持后续补充实际峰值带宽与丢包观察记录。',
    scenarios: ['性价比首选', '日常视频', '大流量月付'],
    pros: [
      '低入门门槛，适合按月试错（示例字段）',
      '原生兼容 Mihomo / Clash Verge Rev 订阅格式',
    ],
    cons: [
      '当前为数据库架构演示条目，请提供真实品牌资料替换',
    ],
    plans: [
      {
        id: 'demo-b-m1',
        name: '轻量月付示例',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceCny: 15,
        trafficGb: 120,
        trafficResetNote: '每月重置（演示口径）',
        deviceLimit: '3 台设备（演示口径）',
        speedNote: '演示数据，非真实报价',
        highlights: ['低价入门示例', '支持月付'],
      },
      {
        id: 'demo-b-y1',
        name: '高性价比年付示例',
        cycle: 'yearly',
        cycleLabel: '年付',
        priceCny: 138,
        trafficGb: 150,
        trafficResetNote: '每月重置 150GB（演示口径）',
        deviceLimit: '5 台设备（演示口径）',
        speedNote: '演示数据，非真实报价',
        highlights: ['折合单价低', '大流量演示'],
      },
    ],
    reviewSummary:
      '本条目用于展示高性价比机场在三列套餐排行（月付/年付/不限时）与横向对比表中的呈现效果。所有价格数字均明确标注为演示口径，不构成任何真实品牌报价。',
  },
  {
    id: 'demo-brand-gamma',
    slug: 'demo-payg-backup',
    name: '示例品牌 C（不限时按量备用模板）',
    englishName: 'Demo Pay-As-You-Go',
    tagline: '演示数据模板 · 展示一次性不限时按量计费备用机场结构（待替换）',
    logoColor: '#10B981',
    logoText: 'C',
    dataStatus: 'demo',
    dataStatusLabel: '演示架构示例',
    dataSource: '站点数据库演示结构（尚未接入真实品牌资料）',
    updatedAt: '2026-12-01',
    featured: false,
    priorityOrder: 3,
    registerUrl: null,
    affiliateUrl: null,
    couponCode: null,
    couponNote: '待接入真实品牌优惠码配置',
    lineType: '混合中转 + 备用落地（示例字段）',
    lineSummary: '用于演示流量不限时、用完为止的轻度或防失联备用型套餐结构。',
    nodeRegions: ['香港', '日本', '新加坡', '美国', '英国'],
    protocols: ['Trojan', 'Shadowsocks'],
    clientSupport: ['Clash Verge Rev', 'FlClash', 'Shadowrocket', 'Stash'],
    aiAndStreamingNote: '接入真实资料后，在此说明备用线路的可用性边界。',
    speedObservation: '演示模式不虚构测速结果；支持后续记录真实连通率与更新时间。',
    scenarios: ['不限时按量', '防失联备用', '低频使用'],
    pros: [
      '流量不过期，适合低频查阅资料或作为主力断连时的第二订阅（示例字段）',
      '与 Clash 配置文件多订阅切换天然契合',
    ],
    cons: [
      '当前为数据库架构演示条目，请提供真实品牌资料替换',
    ],
    plans: [
      {
        id: 'demo-c-p1',
        name: '不限时 200GB 示例',
        cycle: 'pay-as-you-go',
        cycleLabel: '一次性不限时',
        priceCny: 39,
        trafficGb: 200,
        trafficResetNote: '不限时间，用完为止（演示口径）',
        deviceLimit: '不限设备（演示口径）',
        speedNote: '演示数据，非真实报价',
        highlights: ['流量不过期', '低频备用示例'],
      },
      {
        id: 'demo-c-p2',
        name: '不限时 500GB 示例',
        cycle: 'pay-as-you-go',
        cycleLabel: '一次性不限时',
        priceCny: 88,
        trafficGb: 500,
        trafficResetNote: '不限时间，用完为止（演示口径）',
        deviceLimit: '不限设备（演示口径）',
        speedNote: '演示数据，非真实报价',
        highlights: ['大流量不限时', '折合每 GB 更划算'],
      },
    ],
    reviewSummary:
      '本条目用于验证不限时按量计费套餐在排行榜与成本计算器中的展示逻辑。接入真实按量机场资料后可直接对外发布。',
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

export function getPlansByCycle(cycle: BillingCycle) {
  return BRANDS.flatMap((brand) =>
    brand.plans
      .filter((p) => p.cycle === cycle)
      .map((plan) => ({
        brand,
        plan,
        pricePer100Gb: Number(((plan.priceCny / plan.trafficGb) * 100).toFixed(2)),
      }))
  ).sort((a, b) => a.plan.priceCny - b.plan.priceCny);
}

export function hasRealBrandData(): boolean {
  return BRANDS.some((b) => b.dataStatus !== 'demo');
}
