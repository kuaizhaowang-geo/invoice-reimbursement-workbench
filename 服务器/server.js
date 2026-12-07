/* ==========================================================================
   发票报销工作台 · 后端服务（Node 原生 http + JSON 持久化 + JWT）
   端口：由 config.json / PORT 环境变量决定；界面显示地址 = 实际监听端口
   ========================================================================== */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const cfgPath = path.join(__dirname, 'config.json');
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
const db = require('./lib/db');
const jwt = require('./lib/jwt');
const { audit } = db;
const PORT = Number(process.env.PORT || process.env.API_PORT || cfg.apiPort || 8393);

const COLLECTIONS = ['invoices', 'abnormal', 'users', 'cards', 'distributors', 'panels', 'payments', 'sites', 'tenants', 'audit'];

function send(res, code, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(code, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}
function ok(res, data, extra) { send(res, 200, Object.assign({ ok: true, data: data }, extra || {})); }
function fail(res, code, msg) { send(res, code, { ok: false, msg: msg }); }
function body(req) {
  return new Promise(function (resolve, reject) {
    let s = '';
    req.on('data', function (c) { s += c; if (s.length > 2e6) { reject(new Error('请求体过大')); req.destroy(); } });
    req.on('end', function () { try { resolve(s ? JSON.parse(s) : {}); } catch (e) { reject(new Error('JSON 格式错误')); } });
    req.on('error', reject);
  });
}
function auth(req, url) {
  let t = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!t) t = url.searchParams.get('token') || '';
  return jwt.verify(t);
}
function requireUser(req, url, res) {
  const u = auth(req, url);
  if (!u) { fail(res, 401, '登录已失效，请重新登录'); return null; }
  return u;
}
function requireAdmin(req, url, res) {
  const u = requireUser(req, url, res);
  if (!u) return null;
  if (u.role !== '管理员') { fail(res, 403, '无管理端权限：仅管理员可访问'); return null; }
  return u;
}
function scope(list, u) {
  if (!Array.isArray(list)) return [];
  if (u.role === '管理员') return list;
  return list.filter(function (r) { return !r.tenant || r.tenant === u.tenant || r.tenant === 'default'; });
}
function stats(d) {
  const inv = d.invoices || [];
  const total = inv.reduce(function (s, r) { return s + (Number(r.金额) || 0); }, 0);
  const byCat = {}, byType = {}, byWho = {};
  inv.forEach(function (r) {
    const a = Number(r.金额) || 0;
    byCat[r.费用类别] = (byCat[r.费用类别] || 0) + a;
    byType[r.发票类型] = (byType[r.发票类型] || 0) + a;
    byWho[r.报销人] = (byWho[r.报销人] || 0) + a;
  });
  const pack = function (o) { return Object.keys(o).map(function (k) { return { name: k, amount: Math.round(o[k] * 100) / 100 }; }); };
  return {
    original: d.meta && d.meta.原始票据数 || 20,
    valid: inv.length, abnormal: (d.abnormal || []).length,
    duplicate: 1, total: Math.round(total * 100) / 100,
    byCategory: pack(byCat), byType: pack(byType), byPerson: pack(byWho)
  };
}
function generateCards(n, opt) {
  const d = db.read(), made = [];
  const prefix = 'FP-' + (opt.prefix || '2026') + '-';
  const start = Math.max(1, Math.floor(Math.random() * 8000) + 20000);
  for (let i = 0; i < n; i++) {
    made.push({
      id: 'card-' + Date.now() + '-' + i,
      code: prefix + (start + i),
      batch: opt.batch || ('B' + new Date().toISOString().slice(0, 10).replace(/-/g, '')),
      days: Number(opt.days || 365), maxDevices: Number(opt.maxDevices || 3),
      used: 0, device: '', expire: opt.expire || '2027-12-31',
      state: '未激活', boundUser: '', tenant: opt.tenant || 'default'
    });
  }
  d.cards = made.concat(d.cards || []);
  db.write(d);
  return made;
}

/* ---------------- 路由 ---------------- */
async function handle(req, res) {
  const url = new URL(req.url, 'http://127.0.0.1');
  const p = url.pathname, method = req.method;
  const m = p.match(/^\/api\/([^/]+)(?:\/([^/]+))?(?:\/([^/]+))?\/?$/);
  const a = m ? m[1] : '', b = m ? m[2] : '', c = m ? m[3] : '';
  const d = db.read();

  if (method === 'OPTIONS') { send(res, 204, { ok: true }); return; }

  if (p === '/api/health' && method === 'GET') {
    return ok(res, { ok: true, port: PORT, display: 'http://127.0.0.1:' + PORT, time: new Date().toISOString(), db: 'JSON' });
  }
  if (p === '/api/config' && method === 'GET') {
    return ok(res, { apiPort: PORT, webPort: Number(process.env.WEB_PORT || cfg.webPort), apiBase: '/api', mode: 'backend', title: '发票报销工作台' });
  }

  /* -------- 认证 -------- */
  if (a === 'auth' && b === 'login' && method === 'POST') {
    const q = await body(req);
    const u = (d.users || []).filter(function (x) { return x.user === String(q.user || '').trim(); })[0];
    if (!u || u.pass !== jwt.passHash(q.pass || '')) return fail(res, 401, '账号或密码不对');
    if (u.status && u.status !== '正常') return fail(res, 403, '账号已停用');
    const token = jwt.sign({ user: u.user, role: u.role, name: u.name, tenant: u.tenant, uid: u.id });
    audit(u.user, '登录', 'JWT 签发成功');
    return ok(res, { token: token, user: { user: u.user, role: u.role, name: u.name, tenant: u.tenant } });
  }
  if (a === 'auth' && b === 'register' && method === 'POST') {
    const q = await body(req);
    const user = String(q.user || '').trim();
    if (!user || String(q.pass || '').length < 6) return fail(res, 400, '账号必填，密码至少 6 位');
    if ((d.users || []).some(function (x) { return x.user === user; })) return fail(res, 409, '账号已存在');
    const u = { id: 'u-' + Date.now(), user: user, pass: jwt.passHash(q.pass), role: '普通用户', name: String(q.name || user), tenant: 'default', status: '正常', created: new Date().toISOString() };
    d.users.push(u); db.write(d); audit(user, '注册', '新用户已创建');
    const token = jwt.sign({ user: u.user, role: u.role, name: u.name, tenant: u.tenant, uid: u.id });
    return ok(res, { token: token, user: { user: u.user, role: u.role, name: u.name, tenant: u.tenant } });
  }
  if (a === 'auth' && b === 'me' && method === 'GET') {
    const u = requireUser(req, url, res); if (!u) return;
    const fresh = (d.users || []).filter(function (x) { return x.user === u.user; })[0];
    if (!fresh || fresh.status !== '正常') return fail(res, 401, '账号已失效');
    return ok(res, { user: { user: u.user, role: fresh.role, name: fresh.name, tenant: fresh.tenant } });
  }

  /* -------- 业务数据 -------- */
  if (a === 'data' && method === 'GET') {
    const u = requireUser(req, url, res); if (!u) return;
    return ok(res, { meta: d.meta, invoices: scope(d.invoices, u), abnormal: scope(d.abnormal, u), stats: stats(d),
      panels: (d.panels || []).filter(function (x) { return x.state === '已上线'; }).map(function (x) { return x.id; }) });
  }
  if (a === 'stats' && method === 'GET') {
    const u = requireUser(req, url, res); if (!u) return;
    return ok(res, stats(d));
  }
  if (a === 'invoices' || a === 'abnormal') {
    const u = requireUser(req, url, res); if (!u) return;
    const key = a;
    if (!b && method === 'GET') return ok(res, scope(d[key], u));
    if (!b && method === 'POST') {
      const q = await body(req);
      const row = Object.assign({ id: key.slice(0, 3) + '-' + Date.now(), tenant: u.tenant, state: '已入账' }, q);
      d[key].unshift(row); db.write(d); audit(u.user, '新增票据', row.id);
      return ok(res, row);
    }
    const id = b;
    if (method === 'PUT') {
      const row = (d[key] || []).filter(function (x) { return String(x.id) === String(id); })[0];
      if (!row) return fail(res, 404, '票据不存在');
      if (u.role !== '管理员' && row.tenant !== u.tenant) return fail(res, 403, '无权修改其他租户数据');
      const patch = await body(req);
      if (u.role !== '管理员' && Object.prototype.hasOwnProperty.call(patch, '金额')) return fail(res, 403, '金额修改需管理员权限');
      Object.assign(row, patch); db.write(d); audit(u.user, '修改票据', id);
      return ok(res, row);
    }
    if (method === 'DELETE') {
      if (u.role !== '管理员') return fail(res, 403, '删除票据需管理员权限');
      const before = d[key].length;
      d[key] = d[key].filter(function (x) { return String(x.id) !== String(id); });
      db.write(d); audit(u.user, '删除票据', id);
      return ok(res, { deleted: before - d[key].length });
    }
  }

  /* -------- 管理端 -------- */
  if (a === 'admin') {
    const u = requireAdmin(req, url, res); if (!u) return;

    if (b === 'overview' && method === 'GET') {
      return ok(res, {
        users: d.users.length, invoices: d.invoices.length, abnormal: d.abnormal.length,
        cards: d.cards.length, activeCards: d.cards.filter(function (x) { return x.state === '已激活'; }).length,
        sites: d.sites.length, commission: d.distributors.reduce(function (s, x) { return s + (x.commission || 0); }, 0),
        total: stats(d).total, audit: (d.audit || []).slice(0, 8)
      });
    }

    if (b === 'cards') {
      if (!c && method === 'GET') return ok(res, d.cards);
      if (c === 'generate' && method === 'POST') {
        const q = await body(req);
        const n = Math.min(200, Math.max(1, Number(q.count || 10)));
        audit(u.user, '批量生成卡密', n + ' 张');
        return ok(res, generateCards(n, q));
      }
      if (c === 'import' && method === 'POST') {
        const q = await body(req);
        const arr = Array.isArray(q.codes) ? q.codes : String(q.codes || '').split(/[\r\n,，\s]+/).filter(Boolean);
        const added = arr.map(function (code, i) { return { id: 'card-imp-' + Date.now() + '-' + i, code: String(code).trim(), batch: '导入批次', days: 365, maxDevices: 3, used: 0, device: '', expire: '2027-12-31', state: '未激活', boundUser: '', tenant: 'default' }; });
        d.cards = added.concat(d.cards); db.write(d); audit(u.user, '导入卡密', added.length + ' 张');
        return ok(res, { added: added.length });
      }
      if (c === 'redeem' && method === 'POST') {
        const q = await body(req);
        const card = d.cards.filter(function (x) { return x.code === String(q.code || '').trim(); })[0];
        if (!card) return fail(res, 404, '卡密不存在');
        if (card.state === '已核销') return fail(res, 400, '卡密已核销');
        if (card.expire && card.expire < new Date().toISOString().slice(0, 10)) return fail(res, 400, '卡密已过期');
        if (card.used >= card.maxDevices) return fail(res, 400, '设备数已达上限');
        card.used = Number(card.used || 0) + 1;
        card.device = q.device || ('DEV-' + Date.now().toString().slice(-6));
        card.boundUser = q.user || card.boundUser || u.user;
        card.state = '已激活'; db.write(d); audit(u.user, '核销卡密', card.code);
        return ok(res, card);
      }
      if (!c && method === 'DELETE') {
        const code = url.searchParams.get('code');
        const before = d.cards.length;
        d.cards = d.cards.filter(function (x) { return x.code !== code && x.id !== code; });
        db.write(d); audit(u.user, '删除卡密', code);
        return ok(res, { deleted: before - d.cards.length });
      }
    }

    if (b === 'distribution') {
      if (!c && method === 'GET') return ok(res, { cfg: d.distributionCfg, list: d.distributors });
      if (c === 'config' && method === 'PUT') {
        Object.assign(d.distributionCfg, await body(req)); db.write(d); audit(u.user, '修改返佣比例', JSON.stringify(d.distributionCfg));
        return ok(res, d.distributionCfg);
      }
      if (c === 'withdraw' && method === 'POST') {
        const q = await body(req);
        const dist = d.distributors.filter(function (x) { return x.id === q.id; })[0];
        if (!dist) return fail(res, 404, '分销员不存在');
        const amount = Number(q.amount || dist.commission);
        if (amount < (d.distributionCfg.minWithdraw || 100)) return fail(res, 400, '低于最低提现额');
        if (amount > Number(dist.commission)) return fail(res, 400, '佣金余额不足');
        dist.commission = Number(dist.commission) - amount;
        db.write(d); audit(u.user, '佣金提现', dist.name + ' ¥' + amount);
        return ok(res, { id: dist.id, amount: amount, balance: dist.commission });
      }
      if (!c && method === 'POST') {
        const q = await body(req);
        const row = Object.assign({ id: 'dist-' + Date.now(), level: 1, orders: 0, commission: 0, state: '正常' }, q);
        d.distributors.unshift(row); db.write(d); return ok(res, row);
      }
    }

    if (b === 'panels') {
      if (!c && method === 'GET') return ok(res, d.panels);
      if (c === 'toggle' && method === 'POST') {
        const q = await body(req);
        const panel = d.panels.filter(function (x) { return x.id === q.id; })[0];
        if (!panel) return fail(res, 404, '面板不存在');
        panel.state = q.state || (panel.state === '已上线' ? '已下线' : '已上线');
        panel.updated = new Date().toISOString().slice(0, 10);
        db.write(d); audit(u.user, '面板上下架', panel.name + ' → ' + panel.state);
        return ok(res, panel);
      }
    }

    if (b === 'pay') {
      if (c === 'config' && method === 'GET') return ok(res, d.payCfg);
      if (c === 'config' && method === 'PUT') { Object.assign(d.payCfg, await body(req)); db.write(d); audit(u.user, '修改支付配置', '支付参数已更新'); return ok(res, d.payCfg); }
      if (c === 'orders' && method === 'GET') return ok(res, d.payments);
      if (c === 'callback' && method === 'POST') {
        const q = await body(req);
        const sign = require('crypto').createHmac('sha256', jwt.secret).update(JSON.stringify(q)).digest('hex');
        const valid = !!q.sign && q.sign === sign;
        const order = d.payments.filter(function (x) { return x.order === q.order; })[0];
        if (valid && order) { order.state = '已对账'; db.write(d); }
        audit(u.user, '支付回调验签', q.order + ' → ' + (valid ? '通过' : '失败'));
        return ok(res, { valid: valid, order: q.order, state: order ? order.state : '未找到订单' });
      }
      if (c === 'reconcile' && method === 'POST') {
        d.payments.forEach(function (x) { if (x.state === '待对账') x.state = '已对账'; });
        db.write(d); audit(u.user, '支付对账', '待对账订单已全部核销');
        return ok(res, { reconciled: d.payments.length, total: d.payments.reduce(function (s, x) { return s + Number(x.amount || 0); }, 0) });
      }
    }

    if (b === 'sites') {
      /* 卡密池数量按租户实际卡密实时统计，不用写死的展示字段 */
      if (!c && method === 'GET') return ok(res, d.sites.map(function (s) {
        return Object.assign({}, s, { cardPool: (d.cards || []).filter(function (x) { return x.tenant === s.tenant; }).length + ' 张' });
      }));
      if (c === 'clone' && method === 'POST') {
        const q = await body(req);
        const slug = String(q.slug || '').trim().toLowerCase();
        if (!/^[a-z0-9-]{2,24}$/.test(slug)) return fail(res, 400, '分站路径只能是 2–24 位小写字母、数字或连字符');
        if (d.sites.some(function (x) { return x.slug === slug; })) return fail(res, 409, '该分站路径已存在');
        const tid = 't-' + Date.now().toString().slice(-6);
        const site = { id: 'site-' + Date.now(), slug: slug, name: q.name || slug, tenant: tid, cardPool: '6 张', state: '运行中', created: new Date().toISOString().slice(0, 10), path: '/s/' + slug };
        d.sites.unshift(site);
        d.tenants.push({ id: tid, name: site.name, owner: u.user, users: 0, state: '正常', created: site.created });
        generateCards(6, { prefix: slug.toUpperCase().slice(0, 6), tenant: tid, batch: 'SITE-' + slug.toUpperCase() });
        db.write(d); audit(u.user, '一键复制分站', slug + '（独立数据空间 ' + tid + '）');
        return ok(res, site);
      }
      if (!c && method === 'DELETE') {
        const id = url.searchParams.get('id');
        d.sites = d.sites.filter(function (x) { return x.id !== id; });
        db.write(d); audit(u.user, '删除分站', id); return ok(res, { deleted: 1 });
      }
    }

    if (b === 'users' || b === 'tenants' || b === 'panels' || b === 'payments') {
      const key = b === 'payments' ? 'payments' : b;
      if (!c && method === 'GET') return ok(res, d[key]);
      if (!c && method === 'POST') {
        const q = await body(req);
        const row = Object.assign({ id: key.slice(0, 3) + '-' + Date.now() }, q);
        if (key === 'users') row.pass = jwt.passHash(q.pass || '123456');
        d[key].unshift(row); db.write(d); audit(u.user, '新增' + key, row.id); return ok(res, row);
      }
      if (method === 'PUT' && c) {
        const row = d[key].filter(function (x) { return String(x.id) === String(c); })[0];
        if (!row) return fail(res, 404, '记录不存在');
        const patch = await body(req);
        if (key === 'users' && patch.pass) patch.pass = jwt.passHash(patch.pass);
        Object.assign(row, patch); db.write(d); audit(u.user, '修改' + key, c); return ok(res, row);
      }
      if (method === 'DELETE' && c) {
        d[key] = d[key].filter(function (x) { return String(x.id) !== String(c); });
        db.write(d); audit(u.user, '删除' + key, c); return ok(res, { deleted: 1 });
      }
    }

    if (b === 'audit' && method === 'GET') return ok(res, (d.audit || []).slice(0, 60));
    if (b === 'db' && c === 'export' && method === 'GET') return ok(res, d);
  }

  if (p === '/api/events' && method === 'GET') {
    const u = requireUser(req, url, res); if (!u) return;
    res.writeHead(200, { 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-cache', 'Connection': 'keep-alive', 'Access-Control-Allow-Origin': '*' });
    res.write('event: status\ndata: ' + JSON.stringify({ ok: true, port: PORT, time: Date.now() }) + '\n\n');
    const t = setInterval(function () {
      try { res.write(': heartbeat ' + Date.now() + '\n\n'); } catch (e) { clearInterval(t); }
    }, 15000);
    req.on('close', function () { clearInterval(t); });
    return;
  }

  fail(res, 404, '接口不存在：' + p);
}

const server = http.createServer(function (req, res) {
  Promise.resolve(handle(req, res)).catch(function (e) {
    try { fail(res, 500, '服务异常：' + (e && e.message || e)); } catch (x) { }
    audit('system', '接口异常', req.method + ' ' + req.url + ' → ' + (e && e.message || e));
  });
});
server.on('clientError', function (err, socket) { try { socket.end('HTTP/1.1 400 Bad Request\r\n\r\n'); } catch (e) { } });
process.on('uncaughtException', function (e) { console.error('[uncaughtException]', e && e.message || e); });
process.on('unhandledRejection', function (e) { console.error('[unhandledRejection]', e && e.message || e); });
server.listen(PORT, '127.0.0.1', function () {
  console.log('[API] 后端已监听 http://127.0.0.1:' + PORT + '  (pid ' + process.pid + ')');
});
