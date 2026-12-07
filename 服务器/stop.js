/* 停止服务：先按 PID 整树强杀，再按端口兜底（Windows 顺序不能反） */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const p = path.join(__dirname, 'run', 'pids.json');
let info = {};
try { info = JSON.parse(fs.readFileSync(p, 'utf8')); } catch (e) { console.log('没有运行记录，按端口兜底检查'); }
const TASKKILL = 'C:\\Windows\\System32\\taskkill.exe';
const NETSTAT = 'C:\\Windows\\System32\\netstat.exe';
function killPid(pid) {
  if (!pid || Number(pid) < 10 || Number(pid) === process.pid) return;
  try { execFileSync(TASKKILL, ['/pid', String(pid), '/T', '/F'], { stdio: 'pipe' }); console.log('已结束 PID ' + pid); }
  catch (e) { console.log('PID ' + pid + ' 已不存在或无需结束'); }
}
killPid(info.apiPid);
killPid(info.webPid);
const ports = [info.apiPort, info.webPort].filter(Boolean);
if (ports.length && fs.existsSync(NETSTAT)) {
  let out = '';
  try { out = execFileSync(NETSTAT, ['-ano', '-p', 'TCP'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); } catch (e) { }
  const seen = {};
  out.split(/\r?\n/).forEach(function (line) {
    const m = line.match(/127\.0\.0\.1:(\d+)\s+.*LISTENING\s+(\d+)/i);
    if (m && ports.indexOf(Number(m[1])) >= 0 && !seen[m[2]]) { seen[m[2]] = 1; killPid(Number(m[2])); }
  });
}
try { fs.unlinkSync(p); } catch (e) { }
console.log('服务已停止，端口已释放');
