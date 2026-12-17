/**
 * Runs after "vite build". For each page it:
 *  1. writes the finished HTML of the page (React rendered in advance), so the content shows
 *     instantly and search engines read it without running any JavaScript;
 *  2. puts the CSS straight into the page (one request fewer before the first display);
 *  3. adds the Umami tracker, if a website id is configured;
 *  4. writes a strict Content Security Policy, listing exactly which scripts may run.
 *
 * Optional settings (environment variables, also read from a .env file by GitHub Actions):
 *   VITE_UMAMI_WEBSITE_ID   your Umami website id; leave empty to disable tracking
 *   VITE_UMAMI_SCRIPT_URL   only if you self-host Umami (default: Umami Cloud)
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const ssrDist = join(root, 'dist-ssr');

loadDotEnv(join(root, '.env'));
const UMAMI_WEBSITE_ID = (process.env.VITE_UMAMI_WEBSITE_ID ?? '').trim();
const UMAMI_SCRIPT_URL = (process.env.VITE_UMAMI_SCRIPT_URL ?? '').trim() || 'https://cloud.umami.is/script.js';

const ACUITY = {
  script: 'https://embed.acuityscheduling.com',
  frames: 'https://app.acuityscheduling.com https://*.acuityscheduling.com',
};
const FONT_CDN = 'https://cdn.jsdelivr.net';

const pages = [
  { file: 'index.html', render: 'renderSalesPage', usesCheckout: true },
  { file: '404.html', render: 'renderNotFoundPage', usesCheckout: false },
];

const server = await import(pathToFileURL(join(ssrDist, 'entry-server.js')).href);
const inlinedCss = new Set();

for (const page of pages) {
  const path = join(dist, page.file);
  let html = readFileSync(path, 'utf8');

  // 1. Pre-rendered content
  html = html.replace('<!--app-html-->', server[page.render]());

  // 2. CSS inlined
  html = html.replace(/<link rel="stylesheet"[^>]*href="[^"]*?(\/assets\/[^"]+\.css)"[^>]*>/g, (_, file) => {
    inlinedCss.add(file);
    return `<style>${readFileSync(join(dist, file), 'utf8')}</style>`;
  });

  // 3. Analytics
  let umamiOrigins = [];
  if (UMAMI_WEBSITE_ID) {
    const origin = new URL(UMAMI_SCRIPT_URL).origin;
    umamiOrigins = [origin];
    if (origin === 'https://cloud.umami.is') umamiOrigins.push('https://api-gateway.umami.dev');
    const tag = `<script defer src="${UMAMI_SCRIPT_URL}" data-website-id="${escapeAttribute(UMAMI_WEBSITE_ID)}"></script>`;
    html = html.replace('</head>', `${tag}\n</head>`);
  }

  // 4. Content Security Policy
  const inlineScriptHashes = [...html.matchAll(/<script(?![^>]*\b(?:src|type="application\/ld\+json")\b)[^>]*>([\s\S]*?)<\/script>/g)]
    .map(([, code]) => `'sha256-${createHash('sha256').update(code).digest('base64')}'`);

  const policy = [
    "default-src 'none'",
    ['script-src', "'self'", ...inlineScriptHashes, ...(page.usesCheckout ? [ACUITY.script] : []), ...umamiOrigins].join(' '),
    `style-src 'self' 'unsafe-inline' ${FONT_CDN}`,
    `font-src 'self' ${FONT_CDN}`,
    "img-src 'self' data:",
    page.usesCheckout ? `frame-src ${ACUITY.frames}` : "frame-src 'none'",
    ['connect-src', "'self'", ...umamiOrigins].join(' '),
    "media-src 'none'",
    "object-src 'none'",
    "worker-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
    'upgrade-insecure-requests',
  ].join('; ');
  html = html.replace('<!--csp-->', `<meta http-equiv="Content-Security-Policy" content="${policy}">`);

  if (html.includes('<!--app-html-->') || html.includes('<!--csp-->')) {
    throw new Error(`${page.file}: a placeholder was not replaced.`);
  }
  writeFileSync(path, html);
  console.log(`prerendered ${page.file} (${Math.round(html.length / 1024)} KB)${UMAMI_WEBSITE_ID ? ' with Umami' : ''}`);
}

// The CSS now lives inside the pages; the separate files are no longer needed.
for (const href of inlinedCss) rmSync(join(dist, href));
rmSync(ssrDist, { recursive: true, force: true });

function escapeAttribute(value) {
  return value.replace(/[^a-zA-Z0-9-]/g, '');
}

/** Minimal .env reader (KEY=value lines), so no extra dependency is needed. */
function loadDotEnv(file) {
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (match && process.env[match[1]] === undefined) process.env[match[1]] = match[2].replace(/^["']|["']$/g, '');
  }
}
