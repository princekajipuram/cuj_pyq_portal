import { catalog } from './catalog.mjs';
import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { createBrotliDecompress } from 'node:zlib';
import { pipeline } from 'node:stream/promises';
import { readFile, stat } from 'node:fs/promises';
import { dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), 'app');
const types = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8',
  '.mjs':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8',
  '.json':'application/json', '.wasm':'application/wasm', '.onnx':'application/octet-stream',
  '.pdf':'application/pdf','.svg':'image/svg+xml','.png':'image/png' };
const host = '127.0.0.1';
const port = 4491;
createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, {'Allow':'GET, HEAD'}).end(); return;
  }
  try {
    const url = new URL(req.url, 'http://127.0.0.1');
    const path = decodeURIComponent(url.pathname);
    if (path.startsWith('/api/')) {
      const data = catalog(url);
      res.writeHead(data === undefined ? 404 : 200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(data === undefined ? { success: false, message: 'Not available in the read-only demo.' } : { success: true, data }));
      return;
    }
    let file = resolve(root, '.' + path);
    if (file !== root && !file.startsWith(root + sep)) { res.writeHead(403).end(); return; }
    if (file === root || !extname(path)) file = resolve(root, 'index.html');
    const ext = extname(file);
    if (ext === '.onnx' || ext === '.wasm') {
      const compressed = file + '.br';
      const packed = await stat(compressed).catch(() => null);
      if (packed?.isFile()) {
        res.writeHead(200, { 'Content-Type': types[ext], 'X-Content-Type-Options': 'nosniff' });
        if (req.method === 'HEAD') res.end();
        else await pipeline(createReadStream(compressed), createBrotliDecompress(), res);
        return;
      }
    }
    const metadata = await stat(file);
    if (!metadata.isFile()) { res.writeHead(404).end(); return; }
    const content = req.method === 'HEAD' ? undefined : await readFile(file);
    res.writeHead(200, {'Content-Type':types[extname(file)] || 'application/octet-stream',
      'Content-Length':metadata.size,'X-Content-Type-Options':'nosniff'}).end(content);
  } catch {
    if (!res.headersSent) res.writeHead(404).end('Not found');
    else res.destroy();
  }
}).on('error', error => {
  console.error('Could not start demo:', error.message);
  process.exitCode = 1;
}).listen(port, host, () => console.log('Open http://127.0.0.1:4491/'));
