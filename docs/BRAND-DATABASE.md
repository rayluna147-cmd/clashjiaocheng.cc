# 机场品牌数据库维护规范（Brand Database Guide）

## 数据文件位置
- 品牌主数据：`src/data/brands/brands.ts`
- 商业推广位配置：`src/data/promotions.ts`

## 如何接入你的真实推广品牌资料
当你准备好主推机场的 TXT / Markdown / JSON / CSV 资料后：
1. 将 `src/data/brands/brands.ts` 中的演示条目（`dataStatus: 'demo'`）替换为真实品牌对象。
2. 将 `dataStatus` 改为 `'verified'` 或 `'provider'`，`dataStatusLabel` 改为 `'已核验资料'` 或 `'官方公开资料'`。
3. 填入真实 `registerUrl` / `affiliateUrl`、`couponCode`、各计费周期 `plans` 与 `updatedAt`。
4. 在 `src/data/promotions.ts` 中将 `primaryBrandId` 与 `secondaryBrandIds` 指向你的主推品牌 ID。
5. 运行 `npm run check && npm run build`，全站首页、品牌数据库、评测中心、三列排行榜与套餐成本计算器会自动同步更新。
