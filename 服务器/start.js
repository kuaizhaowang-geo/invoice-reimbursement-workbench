/* 一键启动：端口归一化 → 二次避让 → 同时起前后端 → 写 PID 与实端口 */
'use strict';
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const ports = require('./lib/ports');
const ROOT = __dirname;
const RUN = path.join(ROOT, 'run');
const KEY = '发票报销工作台';

async function main() {
  if (!fs.existsSync(RUN)) fs.mkdirSync(RUN, { recursive: true });
  const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'config.json'), 'utf8'));
  const n = await ports.normalize(KEY, cfg);
  n.log.forEach(function (l) { console.log('[端口归一化] ' + l); });
  const av = await ports.avoid(n.cfg);
  av.changed.forEach(function (l) { console.log('[二次避让] ' + l); });
  ports.saveCfg(n.cfg);
  console.log('[实际端口] 前端 ' + n.cfg.webPort + ' · 后端 ' + n.cfg.apiPort);

  const env = Object.assign({}, process.env, {
    CODEBUDDY_SAFE_DELETE_ENABLED: '0',
    WEB_PORT: String(n.cfg.webPort), API_PORT: String(n.cfg.apiPort)
  });
  const common = { cwd: ROOT, env: env, stdio: ['ignore', 'pipe', 'pipe'] };
  const api = spawn(process.execPath, [path.join(ROOT, 'server.js')], Object.assign({}, common, { env: Object.assign({}, env, { PORT: String(n.cfg.apiPort) }) }));
  const web = spawn(process.execPath, [path.join(ROOT, 'web.js')], Object.assign({}, common, { env: Object.assign({}, env, { PORT: String(n.cfg.webPort) }) }));
  [['API', api], ['WEB', web]].forEach(function (pair) {
    pair[1].stdout.on('data', function (b) { process.stdout.write('[' + pair[0] + '] ' + b.toString()); });
    pair[1].stderr.on('data', function (b) { process.stderr.write('[' + pair[0] + ' ERR] ' + b.toString()); });
    pair[1].on('exit', function (code) { console.log('[' + pair[0] + '] 进程退出 code=' + code); });
  });
  fs.writeFileSync(path.join(RUN, 'pids.json'), JSON.stringify({
    apiPid: api.pid, webPid: web.pid, apiPort: n.cfg.apiPort, webPort: n.cfg.webPort, startedAt: new Date().toISOString()
  }, null, 2));
  console.log('\n打开工作台：http://127.0.0.1:' + n.cfg.webPort + '/index.html');
  console.log('后端接口：  http://127.0.0.1:' + n.cfg.apiPort + '/api/health');
  console.log('停止服务：  node 服务器/stop.js\n');

  function shutdown() {
    try { api.kill(); } catch (e) { }
    try { web.kill(); } catch (e) { }
  }
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}
main().catch(function (e) { console.error('[启动失败]', e && e.stack || e); process.exitCode = 1; });
