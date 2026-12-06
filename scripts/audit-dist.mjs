import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve(process.cwd(), 'dist');
if (!fs.existsSync(dist)) {
  console.error('dist/ directory not found. Run npm run build first.');
  process.exit(1);
}

const htmlFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (fs.statSync(full).isDirectory()) walk(full);
    else if (entry.endsWith('.html')) htmlFiles.push(full);
  }
}
walk(dist);
htmlFiles.sort();

function decodeHtml(str) {
  return str
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function csvCell(val) {
  const s = String(val ?? '');
  return `"${s.replace(/"/g, '""')}"`;
}

const brokenLinks = [];
const duplicateTitles = [];
const multiH1Pages = [];
const titles = new Map();
let missingH1 = 0;
let missingCanonical = 0;
let missingDescription = 0;
let invalidJsonLd = 0;
let totalJsonLd = 0;

const csvRows = [
  ['URL', 'HTML Title', 'H1', 'Meta Description', 'Canonical', 'Primary Keyword', 'Status'],
];

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(dist, file).replace(/\\/g, '/');
  const urlPath =
    rel === 'index.html'
      ? '/'
      : rel === '404.html'
        ? '/404.html'
        : '/' + rel.replace(/index\.html$/, '');

  const title = decodeHtml(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] || '');
  const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => decodeHtml(m[1]));
  const h1 = h1Matches[0] || '';
  const desc = decodeHtml(html.match(/<meta name="description" content="([^"]*)"/)?.[1] || '');
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] || '';
  const keywords = decodeHtml(html.match(/<meta name="keywords" content="([^"]*)"/)?.[1] || '');
  const primaryKeyword =
    urlPath === '/'
      ? '机场推荐'
      : keywords.split(',')[0]?.trim() || h1.split(/[｜：:]/)[0]?.trim() || '';

  let status = 'OK';
  if (!title) {
    duplicateTitles.push({ title: '(EMPTY)', pages: [rel] });
    status = 'EMPTY_TITLE';
  } else if (titles.has(title)) {
    duplicateTitles.push({ title, pages: [titles.get(title), rel] });
    status = 'DUPLICATE_TITLE';
  } else {
    titles.set(title, rel);
  }

  if (h1Matches.length === 0) {
    missingH1++;
    status = 'MISSING_H1';
    console.log('Missing H1:', rel);
  } else if (h1Matches.length > 1) {
    multiH1Pages.push({ page: rel, count: h1Matches.length });
    status = 'MULTIPLE_H1';
    console.log('Multiple H1:', rel, h1Matches.length);
  }

  if (!canonical) {
    missingCanonical++;
    status = 'MISSING_CANONICAL';
    console.log('Missing Canonical:', rel);
  }
  if (!desc) {
    missingDescription++;
    status = 'MISSING_DESCRIPTION';
    console.log('Missing Description:', rel);
  }

  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    totalJsonLd++;
    try {
      JSON.parse(m[1]);
    } catch {
      invalidJsonLd++;
      status = 'INVALID_JSONLD';
      console.log('Invalid JSON-LD:', rel);
    }
  }

  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) {
    const target = m[1];
    const clean = target.slice(1);
    const exactFile = path.join(dist, clean);
    const dirIndex = path.join(dist, clean, 'index.html');
    if (!fs.existsSync(exactFile) && !fs.existsSync(dirIndex)) {
      brokenLinks.push({ from: rel, to: target });
    }
  }

  csvRows.push([urlPath, title, h1, desc, canonical, primaryKeyword, status]);
}

// Write docs/seo/title-audit.csv
const auditDir = path.resolve(process.cwd(), 'docs', 'seo');
fs.mkdirSync(auditDir, { recursive: true });
const csvContent = '\uFEFF' + csvRows.map((row) => row.map(csvCell).join(',')).join('\n') + '\n';
fs.writeFileSync(path.join(auditDir, 'title-audit.csv'), csvContent, 'utf8');

// Verify Homepage specific SEO requirements
const homeHtml = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const homeTitle = decodeHtml(homeHtml.match(/<title>([\s\S]*?)<\/title>/)?.[1] || '');
const homeH1s = [...homeHtml.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => decodeHtml(m[1]));
const homeOgTitle = decodeHtml(homeHtml.match(/<meta property="og:title" content="([^"]*)"/)?.[1] || '');
const homeOgImage = homeHtml.match(/<meta property="og:image" content="([^"]*)"/)?.[1] || '';

const keyFiles = {
  'robots.txt': fs.existsSync(path.join(dist, 'robots.txt')),
  'sitemap-index.xml': fs.existsSync(path.join(dist, 'sitemap-index.xml')),
  'sitemap-0.xml': fs.existsSync(path.join(dist, 'sitemap-0.xml')),
  'rss.xml': fs.existsSync(path.join(dist, 'rss.xml')),
  'llms.txt': fs.existsSync(path.join(dist, 'llms.txt')),
  'og-cover.svg': fs.existsSync(path.join(dist, 'og-cover.svg')),
  '404.html': fs.existsSync(path.join(dist, '404.html')),
  'pagefind/pagefind.js': fs.existsSync(path.join(dist, 'pagefind', 'pagefind.js')),
};

console.log('=== dist/ Build & SEO Quality Audit ===');
console.log('Total HTML pages:', htmlFiles.length);
console.log('Unique titles:', titles.size, '| Duplicate/empty titles:', duplicateTitles.length);
console.log('Missing H1:', missingH1, '| Multiple H1 pages:', multiH1Pages.length);
console.log('Missing Canonical:', missingCanonical);
console.log('Missing Description:', missingDescription);
console.log('JSON-LD blocks validated:', totalJsonLd, '| Invalid:', invalidJsonLd);
console.log('Broken internal links:', brokenLinks.length);
console.log('Homepage Title:', homeTitle);
console.log('Homepage H1 (count=' + homeH1s.length + '):', homeH1s[0]);
console.log('Homepage og:title:', homeOgTitle);
console.log('Homepage og:image:', homeOgImage);
console.log('CSV report generated: docs/seo/title-audit.csv (' + (csvRows.length - 1) + ' rows)');
if (brokenLinks.length > 0) console.log(brokenLinks.slice(0, 15));
if (duplicateTitles.length > 0) console.log(duplicateTitles);
console.log('Key static artifacts:', keyFiles);

if (
  brokenLinks.length > 0 ||
  duplicateTitles.length > 0 ||
  missingH1 > 0 ||
  multiH1Pages.length > 0 ||
  missingCanonical > 0 ||
  missingDescription > 0 ||
  invalidJsonLd > 0
) {
  process.exit(1);
}
