// Serves a finished build the way Vercel does: clean addresses, 404.html, and the headers in vercel.json.
// Usage: node tests/server.mjs <folder> <port>
import { existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';

const root = resolve(process.argv[2]);
const port = Number(process.argv[3]);
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp',
  '.png': 'image/png', '.svg': 'image/svg+xml', '.pdf': 'application/pdf', '.txt': 'text/plain',
};
const headers = existsSync('vercel.json')
  ? (JSON.parse(readFileSync('vercel.json', 'utf8')).headers ?? []).filter((h) => h.source === '/(.*)').flatMap((h) => h.headers)
  : [];
const isFile = (path) => existsSync(path) && statSync(path).isFile();

createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const base = join(root, path);
  const inside = base === root + sep || base.startsWith(root + sep);
  const found = inside && [base, `${base}.html`, join(base, 'index.html')].find(isFile);
  const file = found || join(root, '404.html');
  for (const { key, value } of headers) res.setHeader(key, value);
  if (!isFile(file)) return res.writeHead(404).end();
  res.writeHead(found ? 200 : 404, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
  res.end(readFileSync(file));
}).listen(port);
