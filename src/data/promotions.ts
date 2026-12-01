/**
 * 统一商业推广与上下文导流配置
 * 所有页面通过本文件读取主推品牌与转化文案，避免在模板中硬编码品牌名称与推广链接。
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
  primaryBrandId: 'demo-brand-alpha',
  secondaryBrandIds: ['demo-brand-beta', 'demo-brand-gamma'],
  disclosureUrl: '/affiliate-disclosure/',
  affiliateRel: 'nofollow sponsored noopener',
};

export const PROMOTION_SLOTS: Record<string, PromoSlotConfig> = {
  guide: {
    badge: '下一步建议',
    title: '客户端装好了？接下来完成订阅导入与节点选择',
    description:
      'Clash 客户端本身不内置节点。查看订阅导入教程，或在品牌数据库中按月付、年付、不限时筛选支持 Clash 的服务商。',
    primaryLabel: '查看订阅导入教程',
    primaryHref: '/subscription/import/',
    secondaryLabel: '浏览 Clash 机场推荐',
    secondaryHref: '/recommend/',
  },
  subscription: {
    badge: '订阅配套选型',
    title: '挑选原生支持 Clash / Mihomo 订阅的机场服务',
    description:
      '建议新手优先选择支持月付、提供标准 Clash 订阅链接的服务商。使用套餐价格计算器先算清每 100GB 成本再决定。',
    primaryLabel: '进入机场推荐中心',
    primaryHref: '/recommend/',
    secondaryLabel: '打开套餐对比与计算器',
    secondaryHref: '/compare/',
  },
  troubleshooting: {
    badge: '稳定性建议',
    title: '经常遇到订阅更新失败或晚高峰大面积超时？',
    description:
      '排除本地系统时间、端口冲突与 DNS 设置后，若节点仍频繁失联，建议准备一份不限时按量订阅作为防失联备用。',
    primaryLabel: '查看不限时备用方案',
    primaryHref: '/recommend/pay-as-you-go/',
    secondaryLabel: '对比稳定性评估维度',
    secondaryHref: '/recommend/stability/',
  },
  wiki: {
    badge: '知识落地',
    title: '看懂了协议与线路概念，如何在实际配置中用起来？',
    description:
      '回到 Clash 配置专题学习 YAML 规则与 DNS 优化，或在品牌数据库中查看不同线路类型的实际套餐差异。',
    primaryLabel: '查看 YAML 与 DNS 配置',
    primaryHref: '/config/',
    secondaryLabel: '查看机场品牌数据库',
    secondaryHref: '/brands/',
  },
  recommend: {
    badge: '理性决策工具',
    title: '先算流量成本，再选计费周期',
    description:
      '不确定选月付、年付还是不限时？打开套餐横向对比与流量成本计算器，按每月真实使用量测算预算。',
    primaryLabel: '使用套餐成本计算器',
    primaryHref: '/compare/',
    secondaryLabel: '阅读推广披露声明',
    secondaryHref: '/affiliate-disclosure/',
  },
};
