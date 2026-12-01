# Clash 教程网（clashjiaocheng.cc）

面向简体中文用户的第三方 Clash / Mihomo 生态教程学院、全平台客户端下载导航、技术百科与机场品牌数据库。基于 **Astro 5 + TypeScript + Pagefind** 纯静态架构构建，专为 **Bing SEO / GEO / AEO** 与 **Cloudflare Pages** 边缘静态部署优化。

## 快速命令

```bash
# 安装依赖
npm install

# 本地开发预览（http://localhost:4321）
npm run dev

# 类型与模板检查
npm run check

# 生产构建 + 生成 Pagefind 全文搜索索引
npm run build

# 本地预览生产产物（含完整 Pagefind 搜索）
npm run preview

# IndexNow Dry-Run 检查
npm run indexnow:dry
```

## 目录说明

- `src/content/` — Markdown 内容集合（`guides`、`subscription`、`config`、`troubleshooting`、`wiki`、`recommend`）
- `src/data/site.ts` — 全站站点与品牌基础配置
- `src/data/navigation.ts` — 一级/二级导航、六步学习路径与页脚链接
- `src/data/clients/clients.ts` — 全平台客户端与内核结构化数据库
- `src/data/brands/brands.ts` — 机场品牌数据库（接入真实资料只需编辑此文件）
- `src/data/promotions.ts` — 商业推广位与上下文导流统一配置
- `scripts/indexnow/` — Bing / IndexNow 手动提交工具（Node / PowerShell / BAT）
- `docs/` — 长期搜索增长、关键词地图、SERP 调研与项目状态文档
- `DEPLOY.md` — GitHub + Cloudflare Pages 生产部署与 Bing Webmaster Tools 接入指南
- `AGENTS.md` — 后续 AI 协作与维护规范
