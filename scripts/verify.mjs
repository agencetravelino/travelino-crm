import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const checkDiffEmoji = process.argv.includes('--diff-emoji');
const startTime = performance.now();

const errors = [];
let scriptsChecked = 0;

// 1. JS & JSON-LD Syntax
const rootEntries = fs.readdirSync(root, { withFileTypes: true });
const htmlFiles = rootEntries
  .filter((entry) => entry.isFile() && entry.name.endsWith('.html'))
  .map((entry) => entry.name)
  .sort();

const scriptRe = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;

for (const file of htmlFiles) {
  const fullPath = path.join(root, file);
  const html = fs.readFileSync(fullPath, 'utf8');
  let match;
  let idx = 0;
  scriptRe.lastIndex = 0;

  while ((match = scriptRe.exec(html)) !== null) {
    idx += 1;
    const attrs = match[1] || '';
    const body = match[2] || '';
    if (!body.trim()) continue;

    if (/type\s*=\s*["']application\/(?:ld\+json|json)["']/i.test(attrs)) {
      try {
        JSON.parse(body);
        scriptsChecked += 1;
      } catch (err) {
        errors.push(`[JSON-LD] ${file}#script${idx}: ${err.message}`);
      }
      continue;
    }

    if (/type\s*=\s*["']text\/template["']/i.test(attrs)) {
      continue;
    }

    try {
      new vm.Script(body, { filename: `${file}#script${idx}` });
      scriptsChecked += 1;
    } catch (err) {
      errors.push(`[JS] ${file}#script${idx}: ${err.message}`);
    }
  }
}

const siteJsPath = path.join(root, 'assets/site/site.js');
if (fs.existsSync(siteJsPath)) {
  try {
    const code = fs.readFileSync(siteJsPath, 'utf8');
    new vm.Script(code, { filename: 'assets/site/site.js' });
    scriptsChecked += 1;
  } catch (err) {
    errors.push(`[JS] assets/site/site.js: ${err.message}`);
  }
} else {
  errors.push('[JS] Missing assets/site/site.js');
}

// 2. Public Website Zéro-Vert Audit
const publicFiles = [
  'site.html',
  'voyages.html',
  'services.html',
  'stories.html',
  'blog.html',
  'agences.html',
  'contact.html',
  'suivi.html',
  'b2b.html',
  'visas.html',
  'sur-mesure.html',
  'guides.html',
  'assets/site/site.css',
  'assets/site/site.js',
];

const greenRe = /#(10b981|22c55e|16a34a|25d366|128c7e|059669|047857|15803d|4ade80|34d399|00a884|2ecc71|27ae60)\b|\b(emerald|green|teal|lime)-\d{2,3}\b/gi;

for (const relPath of publicFiles) {
  const fullPath = path.join(root, relPath);
  if (!fs.existsSync(fullPath)) {
    errors.push(`[ZERO-VERT] Missing file: ${relPath}`);
    continue;
  }
  const content = fs.readFileSync(fullPath, 'utf8');
  const matches = content.match(greenRe);
  if (matches) {
    errors.push(`[ZERO-VERT] Forbidden green token(s) in ${relPath}: ${[...new Set(matches)].join(', ')}`);
  }
}

// 3. Public Repo Secret / Token Guard
const secretExts = new Set(['.html', '.js', '.mjs', '.css', '.md', '.json', '.xml', '.txt']);
const secretRe = /\b(g[h]p_[A-Za-z0-9]{30,}|github_p[a]t_[A-Za-z0-9_]{30,}|s[k]-(?:proj-)?[A-Za-z0-9_-]{32,}|A[I]zaSy[A-Za-z0-9_-]{33}|E[A]A[A-Za-z0-9]{40,})\b/g;

function walkRepo(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git') continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkRepo(fullPath));
    } else if (entry.isFile() && secretExts.has(path.extname(entry.name).toLowerCase())) {
      results.push(fullPath);
    }
  }
  return results;
}

for (const fullPath of walkRepo(root)) {
  const content = fs.readFileSync(fullPath, 'utf8');
  const matches = content.match(secretRe);
  if (matches) {
    const relPath = path.relative(root, fullPath);
    errors.push(`[SECRETS] Potential token/secret detected in ${relPath} (${matches.length} match(es))`);
  }
}

// 4. GitHub Pages Jekyll Markdown Guard
const rootMdFiles = rootEntries
  .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
  .map((entry) => entry.name)
  .sort();

const liquidRe = /\{\{|\{%/;
for (const file of rootMdFiles) {
  const content = fs.readFileSync(path.join(root, file), 'utf8');
  if (liquidRe.test(content)) {
    errors.push(`[JEKYLL-MD] Raw Liquid syntax found in ${file}`);
  }
}

// 5. Optional --diff-emoji Guard on index.html
let diffEmojiStatus = 'skipped';
if (checkDiffEmoji) {
  try {
    const diff = execSync('git diff -U0 -- index.html', {
      cwd: root,
      encoding: 'utf8',
      maxBuffer: 20 * 1024 * 1024,
    });
    const emojiRe = /\p{Emoji_Presentation}/u;
    const badLines = [];
    for (const line of diff.split(/\r?\n/)) {
      if (/^\+[^+]/.test(line) && emojiRe.test(line)) {
        badLines.push(line.slice(0, 120));
      }
    }
    if (badLines.length > 0) {
      errors.push(`[DIFF-EMOJI] Emoji added in index.html (${badLines.length} line(s)): ${badLines[0]}`);
      diffEmojiStatus = 'FAIL';
    } else {
      diffEmojiStatus = 'OK';
    }
  } catch (err) {
    errors.push(`[DIFF-EMOJI] Failed to inspect git diff: ${err.message}`);
    diffEmojiStatus = 'FAIL';
  }
}

const elapsedMs = Math.round(performance.now() - startTime);

if (errors.length > 0) {
  console.error(`[FAIL] Travelino verify failed in ${elapsedMs}ms (${errors.length} error(s)):`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

const emojiSuffix = checkDiffEmoji ? `, diff-emoji=${diffEmojiStatus}` : '';
console.log(
  `[OK] Travelino verify passed in ${elapsedMs}ms (scripts=${scriptsChecked}, zero-vert=OK, secrets=OK, jekyll-md=OK${emojiSuffix})`
);
