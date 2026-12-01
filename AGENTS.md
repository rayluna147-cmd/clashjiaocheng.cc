# AGENTS.md — clashjiaocheng.cc 长期开发与运营规范

本文件供后续 Antigravity / AI 会话快速恢复上下文并遵循一致的工程与内容标准。

## 项目定位
- 域名：`https://clashjiaocheng.cc`（HTTPS + 非 www + 尾斜杠统一 `trailingSlash: 'always'`）
- 品牌：Clash 教程（Clash Academy 视觉体系）
- 框架：Astro 5 静态生成 + TypeScript + 原生 CSS 设计系统 + Pagefind + `@astrojs/sitemap` + `@astrojs/rss`

## 核心工程规则
1. **数据与展示分离**：
   - 新增/更新客户端：编辑 `src/data/clients/clients.ts`
   - 接入/更新真实机场品牌、价格、优惠码与推广链接：编辑 `src/data/brands/brands.ts` 与 `src/data/promotions.ts`
   - 修改导航与学习路径：编辑 `src/data/navigation.ts`
2. **禁止硬编码品牌与虚假数据**：
   - 严禁虚构不存在的机场价格、优惠码、测速结果或联盟链接。
   - 所有品牌条目必须保留准确的 `dataStatus`（`verified` / `provider` / `third-party` / `demo`）与 `updatedAt`。
   - 推广外链必须使用 `target="_blank" rel="nofollow sponsored noopener"`。
3. **内容与 SEO/GEO 标准**：
   - 所有文章放入 `src/content/` 对应集合，遵循 `src/content.config.ts` Schema。
   - 必须提供 `quickAnswer`（Answer-First）、准确 `keywords`、结构化 `faqs` 与 `sources`。
   - 保持一意一页，不为近义词重复建页；新增页面后执行 `npm run check && npm run build`。
4. **Git 自动提交与安全边界**：
   - **已获用户明确长期授权**：本项目远程仓库为 `https://github.com/rayluna147-cmd/clashjiaocheng.cc.git`（分支 `main`）。后续每次完成用户的修改指令并通过 `npm run check && npm run build` 后，**自动执行 `git add`、`git commit` 与 `git push origin main`**。
   - **防卡住规范**：执行 Git 推送时必须设置 `$env:GIT_TERMINAL_PROMPT="0"` 并配合 `git -c credential.interactive=never -c core.askPass= push origin main`，禁止在终端等待交互式输入；若遇网络或凭据错误立即返回报错信息。
   - 未经用户明确指令，仍不修改 Cloudflare/DNS，也不自动调用外部 IndexNow API。
