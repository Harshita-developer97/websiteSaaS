import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { createServer } from 'http';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PROJECT_DIR = '/home/z/my-project';

// Load NextAuth and register handler via dynamic import of built Next.js code
// We'll use a minimal approach: load the standalone server's API handling

async function main() {
  // Use the standalone Next.js server but only bind to localhost:3001
  // Set env to minimize memory
  process.env.NEXT_TELEMETRY_DISABLED = '1';
  process.env.PORT = '3001';
  process.env.HOSTNAME = '127.0.0.1';

  // Import the standalone server
  const { NextNodeServer } = await import('/home/z/my-project/.next/standalone/server.js');
}

// Simpler: just use node to run the standalone server with API-only handling
// Actually, the standalone server handles everything. Let's use a custom approach.

// Minimal API server using the route handlers directly
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const prismaStore = {}; // Simple session store
const JWT_SECRET = process.env.NEXTAUTH_SECRET || 'nexora-dev-secret-change-in-production';

const PORT = 3001;
const api = createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = url.pathname;

  // CORS headers
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  try {
    // POST /api/auth/register
    if (pathname === '/api/auth/register' && req.method === 'POST') {
      const body = await readBody(req);
      const { name, email, password, company } = JSON.parse(body);

      if (!name || !email || !password) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Name, email, and password are required' }));
        return;
      }

      if (password.length < 6) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Password must be at least 6 characters' }));
        return;
      }

      const existing = await prisma.user.findUnique({ where: { email } });
      if (existing) {
        res.writeHead(409, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Email already registered' }));
        return;
      }

      const hashedPassword = await bcrypt.hash(password, 4);
      const user = await prisma.user.create({
        data: { name, email, password: hashedPassword, company: company || null },
      });

      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ id: user.id, name: user.name, email: user.email }));
      return;
    }

    // POST /api/auth/[...nextauth] - login
    if (pathname === '/api/auth/callback/credentials' && req.method === 'POST') {
      const body = await readBody(req);
      const { email, password } = JSON.parse(body);

      const user = await prisma.user.findUnique({ where: { email } });
      if (!user) {
        res.writeHead(401, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid credentials' }));
        return;
      }

      const valid = await bcrypt.compare(password, user.password);
      if (!valid) {
        res.writeHead(401, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid credentials' }));
        return;
      }

      // Create simple token
      const token = Buffer.from(JSON.stringify({ id: user.id, name: user.name, email: user.email })).toString('base64');
      prismaStore[token] = { id: user.id, name: user.name, email: user.email };

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        user: { id: user.id, name: user.name, email: user.email },
        token,
      }));
      return;
    }

    // POST /api/auth/signin - NextAuth compatible login
    if (pathname === '/api/auth/signin/credentials' && req.method === 'POST') {
      const body = await readBody(req);
      let data;
      try { data = JSON.parse(body); } catch { data = Object.fromEntries(new URLSearchParams(body)); }

      const email = data.email || data.redirect;
      const password = data.password;

      // For NextAuth CSRF flow, return the provider info
      if (!email || !password) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          csrfToken: 'static-csrf-token',
          providers: { credentials: { id: 'credentials', name: 'credentials', type: 'credentials' } }
        }));
        return;
      }

      const user = await prisma.user.findUnique({ where: { email } });
      if (!user || !(await bcrypt.compare(password, user.password))) {
        res.writeHead(401, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid credentials' }));
        return;
      }

      const token = Buffer.from(JSON.stringify({ id: user.id, name: user.name, email: user.email })).toString('base64');
      res.writeHead(200, {
        'Content-Type': 'application/json',
        'Set-Cookie': `next-auth.session-token=${token}; Path=/; HttpOnly; SameSite=Lax`,
      });
      res.end(JSON.stringify({ url: '/dashboard' }));
      return;
    }

    // GET /api/auth/session - check session
    if (pathname === '/api/auth/session' && req.method === 'GET') {
      const cookie = req.headers.cookie || '';
      const match = cookie.match(/next-auth\.session-token=([^;]+)/);
      if (match) {
        const session = prismaStore[match[1]];
        if (session) {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ user: session, expires: new Date(Date.now() + 86400000).toISOString() }));
          return;
        }
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({}));
      return;
    }

    // POST /api/auth/signout
    if (pathname === '/api/auth/signout' && req.method === 'POST') {
      const cookie = req.headers.cookie || '';
      const match = cookie.match(/next-auth\.session-token=([^;]+)/);
      if (match) delete prismaStore[match[1]];
      res.writeHead(200, {
        'Content-Type': 'application/json',
        'Set-Cookie': 'next-auth.session-token=; Path=/; HttpOnly; Max-Age=0',
      });
      res.end(JSON.stringify({ url: '/' }));
      return;
    }

    // GET /api/auth/csrf
    if (pathname === '/api/auth/csrf' && req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ csrfToken: 'static-csrf-token-nexora' }));
      return;
    }

    // GET /api/auth/providers
    if (pathname === '/api/auth/providers' && req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ credentials: { id: 'credentials', name: 'credentials', type: 'credentials' } }));
      return;
    }

    // Catch-all for /api/auth/*
    if (pathname.startsWith('/api/auth/')) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({}));
      return;
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));

  } catch (err) {
    console.error('API error:', err.message);
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Internal server error' }));
  }
});

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', chunk => data += chunk);
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}

api.listen(PORT, '127.0.0.1', () => {
  console.log(`API server on 127.0.0.1:${PORT} (RSS: ${Math.round(process.memoryUsage().rss / 1024 / 1024)}MB)`);
});
