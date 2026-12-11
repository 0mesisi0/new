// Local preview without Cloudflare: serves public/ and the /api handlers.
//   npm run dev          -> real data if TRAVELPAYOUTS_TOKEN is set, otherwise the "not connected" screen
//   npm run dev:sample   -> made-up sample prices, for checking the layout only
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tickets, calendar, deals } from '../lib/server.mjs';
import { sampleFetch } from './sample.mjs';

const root = fileURLToPath(new URL('../public/', import.meta.url));
const port = Number(process.env.PORT) || 8788;
const sample = process.env.SAMPLE === '1';
const env = {
  TRAVELPAYOUTS_TOKEN: sample ? 'sample' : process.env.TRAVELPAYOUTS_TOKEN,
  TP_MARKER: process.env.TP_MARKER,
  TP_MARKET: process.env.TP_MARKET,
};
const fetchImpl = sample ? sampleFetch : fetch;
const routes = { '/api/tickets': tickets, '/api/calendar': calendar, '/api/deals': deals };
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css' };

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${port}`);
  const handler = routes[url.pathname];
  if (handler) {
    const r = await handler(new Request(url), env, fetchImpl);
    res.writeHead(r.status, Object.fromEntries(r.headers));
    res.end(await r.text());
    return;
  }
  const path = normalize(join(root, url.pathname === '/' ? 'index.html' : url.pathname));
  if (!path.startsWith(root)) { res.writeHead(403).end(); return; }
  try {
    const body = await readFile(path);
    res.writeHead(200, { 'content-type': types[extname(path)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404).end('not found');
  }
}).listen(port, () => {
  console.log(`http://localhost:${port}${sample ? '  (SAMPLE prices — made up, layout check only)' : ''}`);
});
