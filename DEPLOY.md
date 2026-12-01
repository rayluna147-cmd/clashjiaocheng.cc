# GitHub + Cloudflare Pages 部署与 Bing 站长接入指南

- **正式域名**：`https://clashjiaocheng.cc`（HTTPS + 非 www）
- **生产分支**：`main`
- **构建产物**：纯静态 HTML/CSS/JS + Pagefind 索引（`dist/`）

---

## 一、初始化 Git 与推送至 GitHub（需你亲自执行）

```bash
git init -b main
git add .
git commit -m "feat: initial clashjiaocheng.cc Astro site"
git remote add origin https://github.com/<你的用户名>/<你的仓库名>.git
git push -u origin main
```

---

## 二、Cloudflare Pages 静态部署配置

在 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** 选择你的 GitHub 仓库：

- **Framework preset**：`Astro`
- **Production branch**：`main`
- **Build command**：`npm run build`
- **Build output directory**：`dist`
- **Node.js 版本**：已内置 `.nvmrc`（`20`），也可在环境变量设置 `NODE_VERSION=20`。

> **纯静态说明**：本项目 `output: 'static'`，无需安装 `@astrojs/cloudflare` SSR 适配器，零服务端运行成本且 TTFB 极低。

---

## 三、自定义域名与规范化重定向

1. 在 Cloudflare Pages 项目的 **Custom domains** 中绑定 `clashjiaocheng.cc`。
2. 配置 HTTPS（Full / Strict）与自动 HTTPS 重写。
3. **www 规范化**：在 Cloudflare Rules → Redirect Rules 中设置 `https://www.clashjiaocheng.cc/*` → 301 永久重定向至 `https://clashjiaocheng.cc/${1}`。
4. **防止预览环境被搜索引擎重复收录**：在 Cloudflare Pages 的 Preview 环境中，确保 `*.pages.dev` 不提交至搜索引擎，或通过 Cloudflare Transform Rule 为 `*.pages.dev` 响应头添加 `X-Robots-Tag: noindex`。

---

## 四、上线后 Bing Webmaster Tools 与 IndexNow 接入

1. 访问 [Bing Webmaster Tools](https://www.bing.com/webmasters) 添加站点 `https://clashjiaocheng.cc` 并完成 DNS TXT 或 HTML 验证。
2. 提交 XML Sitemap：`https://clashjiaocheng.cc/sitemap-index.xml`。
3. 核查 `https://clashjiaocheng.cc/robots.txt`、`https://clashjiaocheng.cc/rss.xml` 与 `https://clashjiaocheng.cc/llms.txt` 可正常访问。
4. 按 `scripts/indexnow/README.md` 配置 IndexNow 验证文件并在内容新增/更新时手动通知。
5. 检查 Cloudflare WAF / Bot Fight Mode 设置，确保未误拦截 `Bingbot` 与 `Googlebot`。
