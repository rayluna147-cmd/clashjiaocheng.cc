# Clash Academy 设计系统规范（Design System）

## 1. 视觉方向：Clash Academy（科技教程学院）

融合现代开发者文档（清晰信息层级、阅读舒适度）与数字知识学院（学习路径引导、结构化卡片、轻量化网络可视化），以**浅色模式为主**，同时原生提供**深色模式切换**，兼顾日间阅读与夜间排障。

---

## 2. 色彩系统（CSS Custom Properties）

### 浅色主题（默认）
- **主背景 `--bg-page`**：`#F8FAFC`
- **次级表面 `--bg-surface`**：`#FFFFFF`
- **柔和区块 `--bg-muted`**：`#F1F5F9`
- **主文字 `--text-primary`**：`#0F172A`
- **次级文字 `--text-secondary`**：`#475569`
- **弱化文字 `--text-muted`**：`#64748B`
- **品牌蓝 `--brand-primary`**：`#2563EB`（Hover：`#1D4ED8`）
- **科技青 `--brand-cyan`**：`#06B6D4`
- **功能强调绿 `--brand-emerald`**：`#10B981`
- **警示琥珀 `--brand-amber`**：`#F59E0B`
- **错误红 `--brand-rose`**：`#E11D48`
- **边框 `--border-subtle`**：`#E2E8F0`

### 深色主题（`[data-theme="dark"]`）
- **主背景 `--bg-page`**：`#0B1120`
- **次级表面 `--bg-surface`**：`#111827`
- **柔和区块 `--bg-muted`**：`#1E293B`
- **主文字 `--text-primary`**：`#F8FAFC`
- **次级文字 `--text-secondary`**：`#CBD5E1`
- **边框 `--border-subtle`**：`#1E293B`

---

## 3. 排版系统

- **中文字体栈**：`'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans SC', system-ui, -apple-system, sans-serif`
- **等宽代码字体**：`'JetBrains Mono', 'Fira Code', 'Cascadia Code', ui-monospace, SFMono-Regular, monospace`
- **正文基准**：`16px` / 行高 `1.78` / 正文最大行宽 `72ch`（保证长篇中文技术教程的最佳阅读节奏）
- **标题层级**：
  - `H1`: `clamp(1.85rem, 3.2vw, 2.75rem)`，字重 `800`，字距 `-0.025em`
  - `H2`: `clamp(1.35rem, 2vw, 1.75rem)`，字重 `700`，上边距 `2.5rem`
  - `H3`: `1.18rem`，字重 `700`

---

## 4. 页面模板差异化设计

1. **首页**：品牌搜索中心 + 原创 SVG 网络拓扑插图 → 新手六步学习路径 → 全平台客户端矩阵 → 核心教程 → 商业品牌数据库与三列套餐排行 → 故障诊断速查 → 技术百科 → 更新动态。
2. **教程模板（三栏文档布局）**：桌面端左侧专题目录树 + 中间正文（含 Answer-First 摘要、适用版本、步骤卡、代码块复制、FAQ）+ 右侧悬浮 TOC 与阅读进度条。
3. **客户端详情模板**：顶部软件档案头（图标、仓库来源、支持系统、内核说明、官方 Releases 直达按钮）+ 安装/导入快速 tabs + 常见问题。
4. **品牌详情与商业对比模板**：数据状态徽章 + 推广披露声明 + 套餐卡片（月付/年付/不限时）+ 优惠码一键复制 + 交互式价格与流量成本计算器。
5. **故障排查模板**：问题症状标签 → 30 秒快速结论框 → 编号检查流程图（Step 1→4）→ 分系统排查表。
6. **技术百科模板**：结构化术语定义卡（DefinedTerm）→ 原理 SVG 示意图 → 核心参数对照表 → 延伸教程链接。

---

## 5. 动效与可访问性

- 轻微卡片浮起（`translateY(-2px)`）、渐变边框高亮、阅读进度条平滑更新。
- 严格遵守 `@media (prefers-reduced-motion: reduce)`，在用户开启减弱动态效果时关闭非必要过渡与动画。
- 所有交互元素具备清晰的 `:focus-visible` 蓝青轮廓，对比度满足 WCAG AA 标准。
