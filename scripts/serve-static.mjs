// Lightweight static file server for pre-rendered Next.js pages
import { readFileSync, existsSync } from 'fs';
import { join, extname } from 'path';
import { createServer } from 'http';

const PORT = 3000;
const APP_DIR = '/home/z/my-project/.next/server/app';
const STATIC_DIR = '/home/z/my-project/.next/static';
const PUBLIC_DIR = '/home/z/my-project/public';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

const ROUTES = {
  '/': 'index.html',
  '/features': 'features.html',
  '/pricing': 'pricing.html',
  '/about': 'about.html',
  '/contact': 'contact.html',
  '/solutions': 'solutions.html',
  '/resources': 'resources.html',
  '/login': 'login.html',
  '/signup': 'signup.html',
  '/privacy': 'privacy.html',
  '/terms': 'terms.html',
};

function sendFile(res, filePath) {
  if (!existsSync(filePath)) return false;
  const ext = extname(filePath);
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Cache-Control': 'public, max-age=3600' });
  res.end(readFileSync(filePath));
  return true;
}

const server = createServer((req, res) => {
  const pathname = new URL(req.url, `http://localhost:${PORT}`).pathname;

  // Static chunks
  if (pathname.startsWith('/_next/static/')) {
    const p = pathname.replace('/_next/static/', '');
    if (sendFile(res, join(STATIC_DIR, p))) return;
  }

  // Public files
  if (pathname === '/favicon.ico') {
    if (sendFile(res, join(PUBLIC_DIR, 'favicon.ico'))) return;
  }

  // HTML pages
  const file = ROUTES[pathname];
  if (file && sendFile(res, join(APP_DIR, file))) return;

  // Fallback to index
  if (sendFile(res, join(APP_DIR, 'index.html'))) return;

  res.writeHead(404);
  res.end('Not Found');
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Static server on :${PORT} (RSS: ${Math.round(process.memoryUsage().rss / 1024 / 1024)}MB)`);
});
