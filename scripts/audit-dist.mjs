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

const brokenLinks = [];
const duplicateTitles = [];
const titles = new Map();
let missingH1 = 0;
let missingCanonical = 0;
let missingDescription = 0;
let invalidJsonLd = 0;
let totalJsonLd = 0;

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(dist, file).replace(/\\/g, '/');

  const title = html.match(/<title>(.*?)<\/title>/)?.[1] || '';
  if (!title) {
    duplicateTitles.push({ title: '(EMPTY)', pages: [rel] });
  } else if (titles.has(title)) {
    duplicateTitles.push({ title, pages: [titles.get(title), rel] });
  } else {
    titles.set(title, rel);
  }

  if (!/<h1[\s>]/.test(html)) {
    missingH1++;
    console.log('Missing H1:', rel);
  }
  if (!/<link rel="canonical"/.test(html)) {
    missingCanonical++;
    console.log('Missing Canonical:', rel);
  }
  if (!/<meta name="description"/.test(html)) {
    missingDescription++;
    console.log('Missing Description:', rel);
  }

  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    totalJsonLd++;
    try {
      JSON.parse(m[1]);
    } catch {
      invalidJsonLd++;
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
}

const keyFiles = {
  'robots.txt': fs.existsSync(path.join(dist, 'robots.txt')),
  'sitemap-index.xml': fs.existsSync(path.join(dist, 'sitemap-index.xml')),
  'sitemap-0.xml': fs.existsSync(path.join(dist, 'sitemap-0.xml')),
  'rss.xml': fs.existsSync(path.join(dist, 'rss.xml')),
  'llms.txt': fs.existsSync(path.join(dist, 'llms.txt')),
  '404.html': fs.existsSync(path.join(dist, '404.html')),
  'pagefind/pagefind.js': fs.existsSync(path.join(dist, 'pagefind', 'pagefind.js')),
};

console.log('=== dist/ Build & SEO Quality Audit ===');
console.log('Total HTML pages:', htmlFiles.length);
console.log('Unique titles:', titles.size, '| Duplicate/empty titles:', duplicateTitles.length);
console.log('Missing H1:', missingH1);
console.log('Missing Canonical:', missingCanonical);
console.log('Missing Description:', missingDescription);
console.log('JSON-LD blocks validated:', totalJsonLd, '| Invalid:', invalidJsonLd);
console.log('Broken internal links:', brokenLinks.length);
if (brokenLinks.length > 0) console.log(brokenLinks.slice(0, 15));
if (duplicateTitles.length > 0) console.log(duplicateTitles);
console.log('Key static artifacts:', keyFiles);

if (
  brokenLinks.length > 0 ||
  duplicateTitles.length > 0 ||
  missingH1 > 0 ||
  missingCanonical > 0 ||
  invalidJsonLd > 0
) {
  process.exit(1);
}
