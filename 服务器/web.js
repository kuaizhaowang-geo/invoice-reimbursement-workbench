/* 前端静态服务 + /api/* 代理（前端显示地址 = 实际监听端口） */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const cfg = require('./config.json');
const PORT = Number(process.env.PORT || process.env.WEB_PORT || cfg.webPort || 8392);
const API_PORT = Number(process.env.API_PORT || cfg.apiPort || 8393);
const WEB_ROOT = path.resolve(__dirname, '..', '工作台');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };

function proxy(req, res) {
  const target = 'http://127.0.0.1:' + API_PORT + req.url;
  const options = new URL(target);
  const p = http.request({
    hostname: options.hostname, port: options.port, path: options.pathname + options.search,
    method: req.method,
    headers: Object.assign({}, req.headers, { host: '127.0.0.1:' + API_PORT })
  }, function (up) {
    res.writeHead(up.statusCode || 200, Object.assign({}, up.headers, { 'Access-Control-Allow-Origin': '*' }));
    up.pipe(res);
  });
  p.on('error', function (e) {
    res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: false, msg: '后端未连接：' + e.message + '（目标 ' + API_PORT + '）' }));
  });
  req.pipe(p);
}
function staticFile(req, res) {
  let url = decodeURIComponent((req.url || '/').split('?')[0]);
  if (/^\/s\/[a-z0-9-]+$/.test(url)) url = '/index.html';
  if (url === '/') url = '/index.html';
  const file = path.join(WEB_ROOT, path.normalize(url).replace(/^(\.\.[/\\])+/, ''));
  if (!file.startsWith(WEB_ROOT)) { res.writeHead(403); res.end('forbidden'); return; }
  fs.readFile(file, function (err, buf) {
    if (err) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end('404 不存在：' + url); return; }
    const ext = path.extname(file).toLowerCase();
    const headers = { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Cache-Control': 'no-cache' };
    if (ext === '.html') {
      let html = buf.toString('utf8');
      const inject = '<script>window.WB_RUNTIME=' + JSON.stringify({ webPort: PORT, apiPort: API_PORT, apiBase: '/api', mode: 'backend' }) + ';</script>\n';
      html = html.replace('<script src="js/data.js"></script>', inject + '<script src="js/data.js"></script>');
      buf = Buffer.from(html, 'utf8');
    }
    res.writeHead(200, headers);
    res.end(buf);
  });
}
const server = http.createServer(function (req, res) {
  if ((req.url || '').indexOf('/api/') === 0) return proxy(req, res);
  return staticFile(req, res);
});
server.on('clientError', function (err, socket) { try { socket.end('HTTP/1.1 400 Bad Request\r\n\r\n'); } catch (e) { } });
server.listen(PORT, '127.0.0.1', function () {
  console.log('[WEB] 前端已监听 http://127.0.0.1:' + PORT + '  代理 /api/* → ' + API_PORT + '  (pid ' + process.pid + ')');
});
