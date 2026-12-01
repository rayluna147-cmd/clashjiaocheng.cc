# Bing / Google SEO 验收检查清单（SEO Checklist）

- [x] 全站 HTTPS 非 www 规范域名 `https://clashjiaocheng.cc`，统一尾斜杠 `trailingSlash: 'always'`
- [x] 统一 `SEO.astro` 组件：唯一 Title、Description、Canonical、OG、Twitter Card、JSON-LD
- [x] 按页面类型精准输出 Schema：`Organization`、`WebSite`、`BreadcrumbList`、`TechArticle`、`HowTo`、`SoftwareApplication`、`DefinedTerm`、`DefinedTermSet`、`FAQPage`
- [x] `/search/` 与 `/404.html` 标注 `noindex` 并排除出 XML Sitemap
- [x] `public/robots.txt` 指向 `https://clashjiaocheng.cc/sitemap-index.xml`
- [x] 同步提供 XML Sitemap、HTML 网站地图（`/sitemap/`）与 RSS（`/rss.xml`）
- [x] 推广外链规范标注 `rel="nofollow sponsored noopener"`
- [ ] 部署后于 Bing Webmaster Tools 验证域名并提交 Sitemap
- [ ] 配置 Cloudflare `www` → 非 `www` 301 重定向与预览域名 `noindex` 规则
