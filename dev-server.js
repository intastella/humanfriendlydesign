// Local preview server for Human Friendly Design.
// Mirrors the .htaccess rule on the live server: /home/ -> /home.html,
// /work/lumin/ -> /work/lumin.html, and folders serve their index.html.
// Usage: npm start   (then open http://localhost:8080)

const http = require('http');
const fs = require('fs');
const path = require('path');

const root = __dirname;
const port = process.env.PORT || 8080;

const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp',
  '.ico': 'image/x-icon', '.pdf': 'application/pdf', '.ttf': 'font/ttf',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.mp4': 'video/mp4'
};

function isFile(p) { try { return fs.statSync(p).isFile(); } catch { return false; } }

function resolve(urlPath) {
  const clean = path.normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, '');
  const full = path.join(root, clean);
  if (!full.startsWith(root)) return null;
  if (isFile(full)) return full;
  if (isFile(path.join(full, 'index.html'))) return path.join(full, 'index.html');
  const asHtml = full.replace(/[/\\]$/, '') + '.html';
  if (isFile(asHtml)) return asHtml;
  return null;
}

http.createServer((req, res) => {
  const file = resolve(new URL(req.url, 'http://localhost').pathname);
  if (!file) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    return res.end('Not found');
  }
  res.writeHead(200, { 'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(port, () => console.log(`Human Friendly Design running at http://localhost:${port}`));
