#!/usr/bin/env node
/**
 * Clash 教程网（clashjiaocheng.cc）IndexNow 轻量手动提交脚本
 *
 * 用法：
 *   node scripts/indexnow/submit-indexnow.mjs --dry-run
 *   node scripts/indexnow/submit-indexnow.mjs --key <YOUR_32_HEX_KEY> --urls https://clashjiaocheng.cc/guide/what-is-clash/
 *   node scripts/indexnow/submit-indexnow.mjs --key <YOUR_32_HEX_KEY> --from-sitemap
 */

import fs from 'node:fs';
import path from 'node:path';

const HOST = 'clashjiaocheng.cc';
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const args = process.argv.slice(2);
const isDryRun = args.includes('--dry-run');
const fromSitemap = args.includes('--from-sitemap');

function getArgValue(flag) {
  const idx = args.indexOf(flag);
  if (idx === -1 || idx + 1 >= args.length) return null;
  return args[idx + 1];
}

function detectPublicKey() {
  const pubDir = path.resolve(process.cwd(), 'public');
  if (!fs.existsSync(pubDir)) return '';
  const files = fs.readdirSync(pubDir);
  const match = files.find((f) => /^[0-9a-f]{32}\.txt$/i.test(f));
  if (!match) return '';
  return fs.readFileSync(path.join(pubDir, match), 'utf-8').trim();
}

const key = getArgValue('--key') || process.env.INDEXNOW_KEY || detectPublicKey();
const urlsIdx = args.indexOf('--urls');
let inputUrls = [];

if (urlsIdx !== -1) {
  for (let i = urlsIdx + 1; i < args.length; i++) {
    if (args[i].startsWith('--')) break;
    inputUrls.push(args[i]);
  }
}

if (fromSitemap || (inputUrls.length === 0 && isDryRun)) {
  const sitemapPath = path.resolve(process.cwd(), 'dist', 'sitemap-0.xml');
  if (fs.existsSync(sitemapPath)) {
    const xml = fs.readFileSync(sitemapPath, 'utf-8');
    const matches = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    inputUrls.push(...matches);
  } else if (!isDryRun) {
    console.error('❌ 未找到 dist/sitemap-0.xml，请先运行 npm run build。');
    process.exit(1);
  }
}

// 域名校验与去重
const validUrls = [...new Set(inputUrls)].filter((u) => {
  try {
    const parsed = new URL(u);
    return parsed.protocol === 'https:' && parsed.hostname === HOST;
  } catch {
    return false;
  }
});

if (validUrls.length === 0) {
  console.log('⚠️ 没有可提交的有效 URL（必须以 https://clashjiaocheng.cc/ 开头）。');
  process.exit(0);
}

const payload = {
  host: HOST,
  key: key || '<REPLACE_WITH_YOUR_INDEXNOW_KEY>',
  keyLocation: `https://${HOST}/${key || '<REPLACE_WITH_YOUR_INDEXNOW_KEY>'}.txt`,
  urlList: validUrls,
};

if (isDryRun) {
  console.log('🧪 [DRY-RUN 模式] 未向外部 API 发送任何请求。');
  console.log(`目标主机：${HOST}`);
  console.log(`验证文件：${payload.keyLocation}`);
  console.log(`待提交去重 URL 数量：${validUrls.length}`);
  console.log('前 10 条预览：');
  validUrls.slice(0, 10).forEach((u) => console.log(`  - ${u}`));
  process.exit(0);
}

if (!key) {
  console.error('❌ 缺少 IndexNow Key。请通过 --key <KEY> 或环境变量 INDEXNOW_KEY 提供。');
  process.exit(1);
}

const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

const logDir = path.resolve(process.cwd(), 'scripts', 'indexnow', 'logs');
fs.mkdirSync(logDir, { recursive: true });
const logEntry = {
  timestamp: new Date().toISOString(),
  status: res.status,
  ok: res.ok,
  count: validUrls.length,
  urls: validUrls,
};
fs.writeFileSync(
  path.join(logDir, `submit-${Date.now()}.json`),
  JSON.stringify(logEntry, null, 2),
  'utf-8'
);

if (res.ok) {
  console.log(`✅ IndexNow API 已接受请求（HTTP ${res.status}），共提交 ${validUrls.length} 条 URL。`);
  console.log('提示：API 接受仅表示已通知搜索引擎，具体抓取与正式收录请以 Bing Webmaster Tools 为准。');
} else {
  const text = await res.text();
  console.error(`❌ IndexNow 提交失败（HTTP ${res.status}）：${text}`);
  process.exit(1);
}
