/* JSON 文件持久化：原子写 + 首启种子数据 */
'use strict';
const fs = require('fs');
const path = require('path');
const { passHash } = require('./jwt');
const ROOT = path.resolve(__dirname, '..');
const FILE = path.join(ROOT, 'data', 'db.json');
const BACKUP = path.join(ROOT, 'data', 'db.backup.json');
const SRC = path.resolve(ROOT, '..', '素材', '处理结果.json');

function seed() {
  let raw = { 台账: [], 异常: [], 有效金额: 0 };
  try { raw = JSON.parse(fs.readFileSync(SRC, 'utf8')); } catch (e) { }
  const now = new Date().toISOString();
  return {
    version: 1, seededAt: now,
    meta: { 报销主体: raw.报销主体 || '示例科技有限公司', 报销周期: raw.报销周期 || '2026 年 11 月', 有效金额: raw.有效金额 || 0 },
    users: [
      { id: 'u-1', user: '高老师 AI', pass: passHash('123456'), role: '管理员', name: '高老师 AI', tenant: 'default', status: '正常', created: now },
      { id: 'u-2', user: 'demo', pass: passHash('demo123'), role: '普通用户', name: '报销专员', tenant: 'default', status: '正常', created: now }
    ],
    invoices: (raw.台账 || []).map(function (r, i) { return Object.assign({ id: 'inv-' + String(i + 1).padStart(3, '0'), tenant: 'default', state: '已入账' }, r); }),
    abnormal: (raw.异常 || []).map(function (r, i) { return Object.assign({ id: 'abn-' + String(i + 1).padStart(3, '0'), tenant: 'default', state: '待处理' }, r); }),
    cards: genSeed('CARD', 8, function (i) { return { code: 'FP-2026-' + String(10001 + i), batch: 'B202611', days: 365, maxDevices: 3, used: i < 3 ? 1 : 0, device: i < 3 ? 'DEV-' + (900 + i) : '', expire: '2027-12-31', state: i < 3 ? '已激活' : '未激活', boundUser: i < 3 ? 'demo' : '', tenant: i < 3 ? 'default' : (i < 5 ? 't-2' : 't-3') }; }),
    distributors: genSeed('DIST', 6, function (i) { return { id: 'dist-' + (i + 1), name: ['报销人D', '报销人E', '报销人A', '报销人B', '报销人C', '报销人F'][i], level: i < 2 ? 1 : 2, parent: i < 2 ? '总部' : ['报销人D', '报销人D', '报销人E', '报销人E'][i - 2], code: 'INV' + (8801 + i), orders: [42, 31, 18, 15, 9, 6][i], commission: [1680, 1240, 432, 360, 216, 144][i], state: '正常' }; }),
    panels: genSeed('PANEL', 14, function (i) { return { id: 'panel-' + (i + 1), name: ['总览', '待办中心', '发票台账', '异常票据', '费用分类', '报销单', '审批中心', '付款记录', '报销人', '归档中心', '统计报表', '使用说明', '设置', '格式中心'][i], state: i === 9 ? '已下线' : '已上线', scope: '全局', updated: '2026-11-30' }; }),
    payments: genSeed('PAY', 5, function (i) { return { id: 'pay-' + (i + 1), channel: ['微信支付', '支付宝', '银联商务'][i % 3], merchant: [' wx8f' + (3201 + i), 'alipay_' + (7710 + i), 'union_' + (5510 + i)][i % 3], order: 'ORD202611' + String(2001 + i), amount: [199, 99, 19.9, 99, 199][i], state: i === 3 ? '待对账' : '已对账', time: '2026-11-' + String(10 + i * 3).padStart(2, '0') + ' 10:2' + i }; }),
    sites: genSeed('SITE', 4, function (i) { return { id: 'site-' + (i + 1), slug: ['reimburse', 'finance-hz', 'kzhg-demo', 'training'][i], name: ['报销主站', '杭州财务分站', '合规演示分站', '培训分站'][i], tenant: i === 0 ? 'default' : 't-' + (i + 1), cardPool: (18 + i * 6) + ' 张', state: i === 3 ? '已停用' : '运行中', created: '2026-11-0' + (i + 2) }; }),
    tenants: [
      { id: 'default', name: '示例科技有限公司', owner: 'admin', users: 2, state: '正常', created: '2026-11-01' },
      { id: 't-2', name: '杭州财务分站', owner: 'admin', users: 4, state: '正常', created: '2026-11-12' },
      { id: 't-3', name: '合规演示分站', owner: 'admin', users: 3, state: '正常', created: '2026-11-18' }
    ],
    distributionCfg: { level1: 12, level2: 5, settle: '月结', minWithdraw: 100 },
    payCfg: { wechat: 'wx8f32****9a1c', alipay: 'alipay_77****10', signType: 'HMAC-SHA256', callback: '/api/admin/pay/callback', notify: '已配置' },
    audit: [{ id: 'a-1', time: now, user: 'system', action: '系统初始化', detail: '种子数据已写入' }]
  };
}
function genSeed(p, n, fn) { const a = []; for (let i = 0; i < n; i++) { const o = fn(i); o.id = o.id || (p.toLowerCase() + '-' + (i + 1)); a.push(o); } return a; }
let CACHE = null;
function read() {
  if (CACHE) return CACHE;
  try { CACHE = JSON.parse(fs.readFileSync(FILE, 'utf8')); }
  catch (e) { CACHE = seed(); write(CACHE, true); }
  return CACHE;
}
function write(d, force) {
  CACHE = d;
  try {
    if (fs.existsSync(FILE)) fs.copyFileSync(FILE, BACKUP);
    const tmp = FILE + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(d, null, 2) + '\n', 'utf8');
    fs.renameSync(tmp, FILE);
    return true;
  } catch (e) {
    return false;
  }
}
function audit(user, action, detail) {
  const d = read();
  d.audit.unshift({ id: 'a-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6), time: new Date().toISOString(), user: user || 'system', action: action, detail: detail || '' });
  if (d.audit.length > 200) d.audit.length = 200;
  write(d);
}
module.exports = { read: read, write: write, audit: audit, seed: seed, FILE: FILE };
