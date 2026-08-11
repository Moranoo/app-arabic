// Minimal static server for local testing. Not part of the app.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';

const ROOT = process.argv[2];
const PORT = Number(process.argv[3] || 8765);

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
};

const HERE = new URL('.', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');

createServer(async (req, res) => {
  let path = decodeURIComponent(req.url.split('?')[0]);

  // Test-only surfaces, served from the scratchpad so the project stays clean.
  if (path.endsWith('/__test.html')) {
    // Read the index that sits NEXT to the requested URL, so the harness works
    // when the site is served under a path prefix (GitHub Pages project sites).
    const dir = path.slice(0, -'__test.html'.length);
    const indexPath = join(ROOT, normalize(`${dir}index.html`).replace(/^([/\\])+/, ''));
    const html = (await readFile(indexPath, 'utf8')).replace(
      '</body>',
      '<script type="module" src="__driver.js"></script></body>'
    );
    res.writeHead(200, { 'content-type': TYPES['.html'], 'cache-control': 'no-store' });
    res.end(html);
    return;
  }
  if (path.endsWith('/__driver.js')) {
    res.writeHead(200, { 'content-type': TYPES['.js'], 'cache-control': 'no-store' });
    res.end(await readFile(join(HERE, 'driver.js')));
    return;
  }

  if (path.endsWith('/')) path += 'index.html';
  const file = join(ROOT, normalize(path).replace(/^([/\\])+/, ''));
  try {
    await stat(file);
    const body = await readFile(file);
    res.writeHead(200, {
      'content-type': TYPES[extname(file)] || 'application/octet-stream',
      'cache-control': 'no-store',
    });
    res.end(body);
  } catch {
    res.writeHead(404, { 'content-type': 'text/plain' });
    res.end('404');
  }
}).listen(PORT, () => console.log(`http://localhost:${PORT}/`));
