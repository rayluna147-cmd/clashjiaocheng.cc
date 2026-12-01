/**
 * 统一商业推广与上下文导流配置（已接入 6 大真实主推品牌排序）
 */

export interface PromoSlotConfig {
  badge: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export const PROMOTION_CONFIG = {
  primaryBrandId: 'guangnianti',
  secondaryBrandIds: ['jilianyun', 'kuaili', 'sujie', 'bianyuan', 'kexinyun'],
  disclosureUrl: '/affiliate-disclosure/',
  affiliateRel: 'nofollow sponsored noopener',
};

export const PROMOTION_SLOTS: Record<string, PromoSlotConfig> = {
  guide: {
    badge: '下一步建议',
    title: '客户端装好了？挑一份靠谱的 Clash 订阅马上跑通',
    description:
      'Clash 客户端本身不带节点。综合流量单价与月付门槛，推荐先看排名第 1 的光年梯（¥18/120GB，码 GNT80）与第 2 的极连云（¥18/100GB，码 JLY888），先月付试错最稳妥。',
    primaryLabel: '查看 2026 机场排行榜',
    primaryHref: '/recommend/',
    secondaryLabel: '查看订阅导入教程',
    secondaryHref: '/subscription/import/',
  },
  subscription: {
    badge: '订阅配套选型',
    title: '6 家支持 Clash / Mihomo 原生订阅的实测整理榜单',
    description:
      '从 ¥15/50GB 的轻量入门到 ¥18/120GB 的高性价比主力，附带站长核验的专属优惠码与每 100GB 单价对比，按需挑一家月付测试。',
    primaryLabel: '对比 6 家套餐与优惠码',
    primaryHref: '/compare/',
    secondaryLabel: '浏览全部品牌档案',
    secondaryHref: '/brands/',
  },
  troubleshooting: {
    badge: '防失联建议',
    title: '经常遇到晚高峰超时或订阅维护？给 Clash 加一份备用订阅',
    description:
      '老玩家通常会在 Clash 里保存两套配置：一套大流量主力（如光年梯 / 极连云），再配一套 15 元轻量备线（如快狸 / 速界 / 可信云），主力维护时 3 秒一键切换。',
    primaryLabel: '查看 6 大机场排名与优缺点',
    primaryHref: '/brands/',
    secondaryLabel: '打开流量成本计算器',
    secondaryHref: '/compare/',
  },
  wiki: {
    badge: '知识落地',
    title: '看懂了协议与线路概念，如何在实际套餐里做选择？',
    description:
      '结合自身宽带与月度流量算清账，在品牌数据库中对比 6 家热门 Clash 机场的折前单价、优惠码与真实定位差异。',
    primaryLabel: '查看 6 家深度测评排名',
    primaryHref: '/reviews/',
    secondaryLabel: '打开套餐对比计算器',
    secondaryHref: '/compare/',
  },
  recommend: {
    badge: '理性决策工具',
    title: '拿不准 50GB、60GB、100GB 还是 120GB 够不够用？',
    description:
      '先用流量估算器算一下你每个月真实消耗多少 GB，再对照 6 家折前价格与专属优惠码做决定，不花一分冤枉钱。',
    primaryLabel: '打开流量与套餐对比计算器',
    primaryHref: '/compare/',
    secondaryLabel: '阅读推广披露声明',
    secondaryHref: '/affiliate-disclosure/',
  },
};
