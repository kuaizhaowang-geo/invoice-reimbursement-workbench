/* 端口治理：全局唯一 / 启动归一化 / 运行时二次避让 / pinPort 例外 */
'use strict';
const net = require('net');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const REG = path.join(ROOT, 'registry.json');
const POOL = { web: [8392, 8394, 8396, 8398, 8400], api: [8393, 8395, 8397, 8399, 8401] };

function probe(port, host) {
  host = host || '127.0.0.1';
  return new Promise(function (resolve) {
    const sock = net.createConnection({ port: Number(port), host: host });
    let done = false;
    function end(v) { if (done) return; done = true; try { sock.destroy(); } catch (e) { } resolve(v); }
    sock.setTimeout(800);
    sock.on('connect', function () { end(true); });
    sock.on('timeout', function () { end(false); });
    sock.on('error', function () { end(false); });
  });
}
function readReg() {
  try { return JSON.parse(fs.readFileSync(REG, 'utf8')); }
  catch (e) { return { version: 1, projects: {} }; }
}
function writeReg(r) {
  fs.writeFileSync(REG, JSON.stringify(r, null, 2) + '\n', 'utf8');
}
function usedPorts(reg, exceptKey) {
  const used = {};
  Object.keys(reg.projects || {}).forEach(function (k) {
    if (k === exceptKey) return;
    const p = reg.projects[k] || {};
    ['webPort', 'apiPort'].forEach(function (f) { if (p[f]) used[p[f]] = k; });
  });
  return used;
}
function nextFree(pool, used, busy, fallback) {
  for (const p of pool) if (!used[p] && !busy[p]) return p;
  let n = fallback;
  while (used[n] || busy[n]) n += 2;
  return n;
}
/* 启动即归一化：注册表冲突 → 重新分配并写回；pinPort 只记日志不改配置 */
async function normalize(key, cfg) {
  const reg = readReg();
  const used = usedPorts(reg, key);
  const busy = {};
  const webBusy = await probe(cfg.webPort);
  const apiBusy = await probe(cfg.apiPort);
  if (webBusy) busy[cfg.webPort] = 1;
  if (apiBusy) busy[cfg.apiPort] = 1;
  const log = [];
  if (cfg.pinPort) {
    log.push('pinPort 已锁定：端口占用只记日志，不改写配置');
  } else {
    if (used[cfg.webPort] || busy[cfg.webPort]) {
      const old = cfg.webPort;
      cfg.webPort = nextFree(POOL.web, used, busy, old + 2);
      log.push('前端端口 ' + old + ' → ' + cfg.webPort + '（注册表/监听冲突，已归一化）');
    }
    if (used[cfg.apiPort] || busy[cfg.apiPort]) {
      const old = cfg.apiPort;
      cfg.apiPort = nextFree(POOL.api, used, busy, old + 2);
      log.push('后端端口 ' + old + ' → ' + cfg.apiPort + '（注册表/监听冲突，已归一化）');
    }
  }
  reg.projects[key] = {
    webPort: cfg.webPort, apiPort: cfg.apiPort,
    pinPort: !!cfg.pinPort, updatedAt: new Date().toISOString()
  };
  writeReg(reg);
  return { cfg: cfg, log: log, reg: reg };
}
/* 运行时二次避让：spawn 前再探一次，改端口池顶上 */
async function avoid(cfg) {
  const used = {};
  const busy = {};
  if (await probe(cfg.webPort)) busy[cfg.webPort] = 1;
  if (await probe(cfg.apiPort)) busy[cfg.apiPort] = 1;
  const changed = [];
  if (busy[cfg.webPort]) {
    const old = cfg.webPort;
    cfg.webPort = nextFree(POOL.web, used, busy, old + 2);
    changed.push('web ' + old + '→' + cfg.webPort);
  }
  if (busy[cfg.apiPort]) {
    const old = cfg.apiPort;
    cfg.apiPort = nextFree(POOL.api, used, busy, old + 2);
    changed.push('api ' + old + '→' + cfg.apiPort);
  }
  return { cfg: cfg, changed: changed };
}
function saveCfg(cfg) {
  fs.writeFileSync(path.join(ROOT, 'config.json'), JSON.stringify(cfg, null, 2) + '\n', 'utf8');
}
module.exports = { probe: probe, normalize: normalize, avoid: avoid, readReg: readReg, writeReg: writeReg, saveCfg: saveCfg, ROOT: ROOT, REG: REG };
