#!/usr/bin/env python3
"""Static server for Next.js pre-rendered pages + API proxy."""
import os
import sys
import http.client
import urllib.parse
from http.server import HTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlparse

PORT = 3000
API_PORT = 3001
APP_DIR = '/home/z/my-project/.next/server/app'
STATIC_DIR = '/home/z/my-project/.next/static'
PUBLIC_DIR = '/home/z/my-project/public'

ROUTES = {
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
}

class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory='/tmp', **kw)

    def translate_path(self, path):
        path = path.split('?')[0].split('#')[0]
        # Static assets
        if path.startswith('/_next/static/'):
            rel = path[len('/_next/static/'):]
            full = os.path.join(STATIC_DIR, rel)
            return full if os.path.isfile(full) else '/tmp/x'
        # Public files
        if path in ('/favicon.ico',) or path.startswith('/images/'):
            full = os.path.join(PUBLIC_DIR, path.lstrip('/'))
            return full if os.path.isfile(full) else '/tmp/x'
        # HTML pages
        if path in ROUTES:
            full = os.path.join(APP_DIR, ROUTES[path])
            return full if os.path.isfile(full) else '/tmp/x'
        # Fallback
        full = os.path.join(APP_DIR, 'index.html')
        return full if os.path.isfile(full) else '/tmp/x'

    def do_GET(self):
        if self.path.startswith('/api/'):
            self.proxy_request()
        else:
            super().do_GET()

    def do_POST(self):
        if self.path.startswith('/api/'):
            self.proxy_request()
        else:
            self.send_error(405)

    def proxy_request(self):
        """Proxy API requests to Next.js API server on API_PORT."""
        try:
            # Read request body
            content_length = int(self.headers.get('Content-Length', 0))
            body = self.rfile.read(content_length) if content_length > 0 else None

            # Connect to API server
            conn = http.client.HTTPConnection('127.0.0.1', API_PORT, timeout=30)

            # Build headers (exclude host)
            headers = {}
            for key, val in self.headers.items():
                if key.lower() not in ('host', 'connection'):
                    headers[key] = val

            conn.request(self.command, self.path, body=body, headers=headers)
            resp = conn.getresponse()

            # Send response
            self.send_response(resp.status)
            for key, val in resp.getheaders():
                if key.lower() not in ('transfer-encoding', 'connection'):
                    self.send_header(key, val)
            self.end_headers()
            self.wfile.write(resp.read())
            conn.close()
        except Exception as e:
            self.send_error(502, f'API proxy error: {e}')

    def end_headers(self):
        self.send_header('Cache-Control', 'public, max-age=3600')
        super().end_headers()

    def log_message(self, fmt, *args):
        pass

if __name__ == '__main__':
    server = HTTPServer(('0.0.0.0', PORT), Handler)
    print(f'Static server on :{PORT} (API proxy -> :{API_PORT})', flush=True)
    server.serve_forever()
