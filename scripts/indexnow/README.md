# IndexNow 手动提交工具说明（clashjiaocheng.cc）

本目录提供面向 Bing 及支持 IndexNow 协议搜索引擎的轻量手动通知脚本，支持 Node.js、PowerShell 与 Windows BAT。

## 首次启用步骤（部署正式域名后由站长操作）

1. 生成一个 32 位十六进制随机字符串作为 IndexNow Key（例如在 PowerShell 执行 `[guid]::NewGuid().ToString('N')`）。
2. 在 `public/` 目录创建 `<你的KEY>.txt`，文件内容仅写入该 Key 本身，推送上线后确保 `https://clashjiaocheng.cc/<你的KEY>.txt` 可公开访问。
3. 先运行 Dry-Run 检查待提交 URL：
   ```bash
   npm run indexnow:dry
   ```
4. 仅在有**新增、更新或删除**页面时手动提交指定 URL（避免每天重复提交无变动页面）：
   ```bash
   node scripts/indexnow/submit-indexnow.mjs --key <你的KEY> --urls https://clashjiaocheng.cc/guide/what-is-clash/
   ```
   或首次上线全量提交：
   ```bash
   node scripts/indexnow/submit-indexnow.mjs --key <你的KEY> --from-sitemap
   ```

> **注意**：IndexNow API 返回 `200`/`202` 仅代表通知被接受，不等于立即收录或保证排名。实际抓取与索引情况请在 Bing Webmaster Tools 中查看。
