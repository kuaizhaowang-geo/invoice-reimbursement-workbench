/* ==========================================================================
   管理端（阶段三）：左侧导航入口，仅管理员可见；复用阶段一组件与皮肤
   七大模块：卡密 / 二级分销 / 面板开关 / 支付 / 分站 / 账号权限 / 租户
   ========================================================================== */
(function (g) {
  'use strict';
  var SUBS = [
    { id: 'home', name: '总览', icon: '◉' },
    { id: 'accounts', name: '账号权限', icon: '◈' },
    { id: 'cards', name: '卡密管理', icon: '▦' },
    { id: 'distribution', name: '二级分销', icon: '⧉' },
    { id: 'panels', name: '面板开关', icon: '◎' },
    { id: 'pay', name: '对接支付', icon: '¥' },
    { id: 'sites', name: '一键分站', icon: '▤' },
    { id: 'tenants', name: '租户管理', icon: '⊞' }
  ];
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function toast(m) { if (g.WBApp && g.WBApp.toast) g.WBApp.toast(m); }
  function C() { return g.WBComp || {}; }

  /* 注入管理端一级模块：内容仍由蓝图驱动，这里只加一个入口模块 */
  function inject() {
    if (!g.WB_DATA) return;
    if (g.WB_DATA.modules.some(function (m) { return m.id === 'admin'; })) return;
    g.WB_DATA.modules.push({
      id: 'admin', name: '管理端', icon: '⚙', group: '管理', kind: 'list',
      title: '管理端', desc: '管理员专属：卡密、分销、面板、支付、分站、账号与租户。',
      adminOnly: true, badge: '管',
      actions: [{ label: '总览', kind: 'primary', to: '#/m/admin' }],
      kpis: [], charts: [],
      table: {
        title: '管理模块', desc: '登录后按角色显示', searchPlaceholder: '搜索管理模块…',
        columns: [{ key: 'title', label: '模块', type: 'strong' }, { key: 'desc', label: '能力', type: 'mute' }, { key: 'status', label: '权限', type: 'tag' }],
        rows: SUBS.slice(1).map(function (s) {
          return { id: 'admin-' + s.id, title: s.name, desc: '管理员最高权限', status: '仅管理员', statusKind: 'brand', fields: { '模块': s.name, '权限': '仅管理员', '入口': '左侧导航', '数据': '后端持久化' }, metrics: [], checks: [], records: [], files: [] };
        })
      },
      detailTabs: [{ id: 'overview', name: '概览', render: 'note' }, { id: 'records', name: '处理记录', render: 'timeline' }, { id: 'files', name: '附件', render: 'files' }],
      editFields: [{ key: 'title', label: '名称', required: true }, { key: 'desc', label: '说明' }, { key: 'status', label: '状态' }, { key: 'owner', label: '负责人' }, { key: 'note', label: '备注', full: true }]
    });
  }

  function sub() {
    var m = (location.hash || '').match(/^#\/m\/admin(?:\/d\/([a-z-]+))?/);
    return m ? (m[1] || 'home') : null;
  }
  function table(cols, rows) {
    if (!rows || !rows.length) return '<div class="wb-empty"><div class="wb-empty-t">暂无数据</div></div>';
    return '<div class="wb-table-wrap"><table class="wb-table"><thead><tr>' +
      cols.map(function (c) { return '<th' + (c.num ? ' class="wb-td-num"' : '') + '>' + esc(c.label) + '</th>'; }).join('') +
      '<th></th></tr></thead><tbody>' + rows.map(function (r) {
        return '<tr>' + cols.map(function (c) {
          var v = r[c.key];
          if (c.tag) return '<td>' + (v ? '<span class="wb-tag ' + (c.kind ? c.kind(v) : '') + '"><i class="wb-tag-dot"></i>' + esc(v) + '</span>' : '—') + '</td>';
          if (c.num) return '<td class="wb-td-num">' + esc(v) + '</td>';
          return '<td' + (c.strong ? ' class="wb-td-strong"' : c.mute ? ' class="wb-td-mute"' : '') + '>' + esc(v) + '</td>';
        }).join('') + '<td class="wb-td-num">' + (r.__act || '') + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }
  function btn(act, label, extra) {
    return '<button class="wb-btn is-sm ' + (extra || '') + '" data-a="' + act + '">' + esc(label) + '</button>';
  }
  function field(label, key, value, type) {
    return '<div class="wb-field"><label class="wb-label">' + esc(label) + '</label><input class="wb-input" data-f="' + key + '" type="' + (type || 'text') + '" value="' + esc(value == null ? '' : value) + '"></div>';
  }
  function form(title, fields, act, label) {
    return (C().card ? C().card({
      title: title,
      body: '<div class="wb-form" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">' + fields.join('') + '</div>' +
        '<div class="wb-form-foot">' + btn(act, label, 'is-primary') + '</div>'
    }) : '<div class="wb-card"><div class="wb-card-body"><b>' + esc(title) + '</b>' + fields.join('') + btn(act, label) + '</div></div>');
  }
  function shell(s, body) {
    var nav = SUBS.map(function (x) {
      return '<a class="wb-chip' + (x.id === s ? ' is-on' : '') + '" href="#/m/admin' + (x.id === 'home' ? '' : '/d/' + x.id) + '">' +
        '<span>' + esc(x.icon) + '</span>' + esc(x.name) + '</a>';
    }).join('');
    return '<div class="wb-page">' +
      '<div class="wb-head"><div class="wb-head-l"><div class="wb-eyebrow">ADMIN CONSOLE · 管理员最高权限</div>' +
      '<h1 class="wb-title">管理端</h1><div class="wb-sub">卡密 · 分销 · 面板 · 支付 · 分站 · 账号 · 租户，数据全部落后端</div></div>' +
      '<div class="wb-head-r"><a class="wb-btn is-ghost" href="#/m/overview">返回工作台</a></div></div>' +
      '<div style="display:flex;gap:7px;flex-wrap:wrap;margin-bottom:14px">' + nav + '</div>' +
      '<div id="wbAdminBody">' + body + '</div></div>';
  }
  function loading() { return '<div class="wb-card"><div class="wb-card-body">正在读取管理端数据…</div></div>'; }
  function api(path, method, body) {
    if (!g.WBAPI || !g.WBAPI.online) return Promise.resolve({ ok: false, msg: '管理端需要后端服务：请先运行 服务器/start.js' });
    return g.WBAPI.admin(path, method, body);
  }

  /* ---------- 各模块视图 ---------- */
  function viewHome(o) {
    var kpi = (C().kpiRow ? C().kpiRow([
      { label: '有效票据', value: String(o.invoices), unit: '张', note: '后端持久化' },
      { label: '报销金额', value: '¥' + Number(o.total || 0).toLocaleString('zh-CN'), note: '与台账一致' },
      { label: '已激活卡密', value: String(o.activeCards) + '/' + o.cards, note: '设备数受控' },
      { label: '累计佣金', value: '¥' + Number(o.commission || 0).toLocaleString('zh-CN'), note: '二级分销' }
    ]) : '');
    var logs = (o.audit || []).slice(0, 8).map(function (a) {
      return { time: String(a.time).replace('T', ' ').slice(0, 16), user: a.user, action: a.action, detail: a.detail, __act: '' };
    });
    return kpi + '<div class="wb-mt-lg">' + (C().card ? C().card({
      title: '操作留痕', desc: '管理端每次写操作都有审计记录',
      body: table([{ key: 'time', label: '时间', mute: true }, { key: 'user', label: '操作人', strong: true }, { key: 'action', label: '动作' }, { key: 'detail', label: '详情', mute: true }], logs)
    }) : '') + '</div>';
  }
  function viewAccounts(users) {
    var rows = users.map(function (u) {
      return { id: u.id, user: u.user, name: u.name, role: u.role, tenant: u.tenant, status: u.status,
        __act: u.role === '管理员' ? '<span class="wb-tag brand">最高权限</span>' : btn('user-admin-' + u.id, '设为管理员') };
    });
    return form('新增账号', [field('账号', 'user', ''), field('姓名', 'name', ''), field('初始密码', 'pass', '123456'), field('角色', 'role', '普通用户')], 'user-add', '创建账号') +
      '<div class="wb-mt-lg">' + (C().card ? C().card({ title: '账号与权限', desc: '管理员拥有全部最高权限，普通用户看不到管理端入口', body: table([
        { key: 'user', label: '账号', strong: true }, { key: 'name', label: '姓名' }, { key: 'role', label: '角色', tag: true, kind: function (v) { return v === '管理员' ? 'brand' : ''; } },
        { key: 'tenant', label: '租户', mute: true }, { key: 'status', label: '状态', tag: true, kind: function (v) { return v === '正常' ? 'ok' : 'warn'; } }
      ], rows) }) : '') + '</div>';
  }
  function viewCards(cards) {
    var rows = cards.map(function (x) {
      return { id: x.id, code: x.code, batch: x.batch, used: (x.used || 0) + '/' + x.maxDevices, expire: x.expire, state: x.state,
        __act: x.state === '已核销' ? '<span class="wb-tag">已核销</span>' : btn('card-redeem-' + x.code, '核销') + ' ' + btn('card-del-' + x.code, '删除', 'is-danger') };
    });
    return form('批量生成卡密', [field('数量', 'count', 10, 'number'), field('有效天数', 'days', 365, 'number'), field('设备上限', 'maxDevices', 3, 'number'), field('批次号', 'batch', 'B' + new Date().toISOString().slice(0, 10).replace(/-/g, ''))], 'card-gen', '生成卡密') +
      '<div class="wb-mt-lg">' + form('导入 / 核销', [field('卡密（多行或逗号分隔）', 'codes', ''), field('核销单张卡密', 'code', ''), field('绑定设备', 'device', '')], 'card-import', '导入卡密') + '</div>' +
      '<div style="margin-top:10px">' + btn('card-redeem-form', '核销上方卡密', 'is-primary') + '</div>' +
      '<div class="wb-mt-lg">' + (C().card ? C().card({ title: '卡密池', desc: '控制前端激活、到期、设备数', body: table([
        { key: 'code', label: '卡密', strong: true }, { key: 'batch', label: '批次' }, { key: 'used', label: '设备', num: true },
        { key: 'expire', label: '到期', mute: true }, { key: 'state', label: '状态', tag: true, kind: function (v) { return v === '已激活' ? 'ok' : ''; } }
      ], rows) }) : '') + '</div>';
  }
  function viewDistribution(o) {
    var cfg = o.cfg || {};
    var rows = (o.list || []).map(function (x) {
      return { id: x.id, name: x.name, level: x.level + ' 级', parent: x.parent, code: x.code, orders: x.orders, commission: '¥' + x.commission,
        __act: btn('dist-withdraw-' + x.id, '提现') };
    });
    return form('返佣比例配置', [field('一级返佣 %', 'level1', cfg.level1, 'number'), field('二级返佣 %', 'level2', cfg.level2, 'number'), field('最低提现 ¥', 'minWithdraw', cfg.minWithdraw, 'number'), field('结算周期', 'settle', cfg.settle || '月结')], 'dist-cfg', '保存比例') +
      '<div class="wb-mt-lg">' + (C().card ? C().card({ title: '分销员与佣金', desc: '一二级返佣自动计入，可提现', body: table([
        { key: 'name', label: '分销员', strong: true }, { key: 'level', label: '层级' }, { key: 'parent', label: '上级', mute: true },
        { key: 'code', label: '推广码' }, { key: 'orders', label: '订单', num: true }, { key: 'commission', label: '佣金', num: true }
      ], rows) }) : '') + '</div>';
  }
  function viewPanels(panels) {
    var rows = panels.map(function (x) {
      return { id: x.id, name: x.name, scope: x.scope, updated: x.updated, state: x.state,
        __act: btn('panel-' + x.id, x.state === '已上线' ? '下线' : '上线', x.state === '已上线' ? 'is-danger' : 'is-primary') };
    });
    return (C().card ? C().card({ title: '前端面板开关', desc: '一键上下架模块；下线后左侧导航立即隐藏', body: table([
      { key: 'name', label: '模块', strong: true }, { key: 'scope', label: '生效范围' }, { key: 'updated', label: '更新日', mute: true },
      { key: 'state', label: '状态', tag: true, kind: function (v) { return v === '已上线' ? 'ok' : 'warn'; } }
    ], rows) }) : '');
  }
  function viewPay(o) {
    var cfg = o.cfg || {};
    var rows = (o.orders || []).map(function (x) {
      return { id: x.id, order: x.order, channel: x.channel, merchant: x.merchant, amount: '¥' + x.amount, time: x.time, state: x.state,
        __act: x.state === '待对账' ? btn('pay-cb-' + x.order, '模拟回调') : '' };
    });
    return form('支付参数', [field('微信商户号', 'wechat', cfg.wechat), field('支付宝 PID', 'alipay', cfg.alipay), field('签名方式', 'signType', cfg.signType || 'HMAC-SHA256')], 'pay-cfg', '保存配置') +
      '<div style="margin-top:10px">' + btn('pay-reconcile', '一键对账', 'is-primary') + '</div>' +
      '<div class="wb-mt-lg">' + (C().card ? C().card({ title: '订单与对账', desc: '回调验签 + 对账明细', body: table([
        { key: 'order', label: '订单号', strong: true }, { key: 'channel', label: '渠道' }, { key: 'merchant', label: '商户号', mute: true },
        { key: 'amount', label: '金额', num: true }, { key: 'state', label: '状态', tag: true, kind: function (v) { return v === '已对账' ? 'ok' : 'warn'; } }
      ], rows) }) : '') + '</div>';
  }
  function viewSites(sites) {
    var rows = sites.map(function (x) {
      return { id: x.id, slug: x.path || '/s/' + x.slug, name: x.name, tenant: x.tenant, cardPool: x.cardPool, state: x.state,
        __act: btn('site-open-' + x.slug, '打开') + ' ' + btn('site-del-' + x.id, '删除', 'is-danger') };
    });
    return form('一键复制分站', [field('分站名称', 'name', ''), '<div class="wb-field"><label class="wb-label">访问路径（小写英文）</label><input class="wb-input" data-f="slug" value="site' + Date.now().toString().slice(-4) + '" onfocus="this.select()"></div>'], 'site-clone', '生成分站') +
      '<div class="wb-mt-lg">' + (C().card ? C().card({ title: '分站列表', desc: '独立路径 + 独立卡密池 + 独立数据空间', body: table([
        { key: 'slug', label: '路径', strong: true }, { key: 'name', label: '名称' }, { key: 'tenant', label: '数据空间', mute: true },
        { key: 'cardPool', label: '卡密池' }, { key: 'state', label: '状态', tag: true, kind: function (v) { return v === '运行中' ? 'ok' : 'warn'; } }
      ], rows) }) : '') + '</div>';
  }
  function viewTenants(tenants) {
    var rows = tenants.map(function (x) {
      return { id: x.id, name: x.name, owner: x.owner, users: x.users, state: x.state, created: x.created, __act: '' };
    });
    return form('新增租户', [field('企业名称', 'name', ''), field('负责人账号', 'owner', 'admin')], 'tenant-add', '创建租户') +
      '<div class="wb-mt-lg">' + (C().card ? C().card({ title: '多租户隔离', desc: '各租户数据互不可见', body: table([
        { key: 'name', label: '企业', strong: true }, { key: 'owner', label: '负责人' }, { key: 'users', label: '账号数', num: true },
        { key: 'created', label: '创建日', mute: true }, { key: 'state', label: '状态', tag: true, kind: function () { return 'ok'; } }
      ], rows) }) : '') + '</div>';
  }

  function load(s) {
    if (s === 'home') return api('/overview').then(function (r) { return r.ok ? viewHome(r.data) : null; });
    if (s === 'accounts') return api('/users').then(function (r) { return r.ok ? viewAccounts(r.data) : null; });
    if (s === 'cards') return api('/cards').then(function (r) { return r.ok ? viewCards(r.data) : null; });
    if (s === 'distribution') return api('/distribution').then(function (r) { return r.ok ? viewDistribution(r.data) : null; });
    if (s === 'panels') return api('/panels').then(function (r) { return r.ok ? viewPanels(r.data) : null; });
    if (s === 'pay') return Promise.all([api('/pay/config'), api('/pay/orders')]).then(function (a) { return a[0].ok && a[1].ok ? viewPay({ cfg: a[0].data, orders: a[1].data }) : null; });
    if (s === 'sites') return api('/sites').then(function (r) { return r.ok ? viewSites(r.data) : null; });
    if (s === 'tenants') return api('/tenants').then(function (r) { return r.ok ? viewTenants(r.data) : null; });
    return Promise.resolve(null);
  }

  var ADMIN_PASS = '123456789';
  function adminGate() {
    try { if (sessionStorage.getItem('wb.admin.unlocked') === '1') return true; } catch (e) { }
    var p = prompt('请输入管理端密码：');
    if (p === ADMIN_PASS) { try { sessionStorage.setItem('wb.admin.unlocked', '1'); } catch (e) { } return true; }
    toast('管理端密码不对');
    return false;
  }
  var lastDraw = 0;
  function draw(force) {
    var s = sub();
    if (!s) return;
    var sess = g.WBAuth && g.WBAuth.session && g.WBAuth.session();
    if (!sess) return;
    if (sess.role !== '管理员') { toast('管理端仅管理员可访问'); location.hash = '#/m/overview'; return; }
    if (!adminGate()) return;
    var now = Date.now();
    if (!force && now - lastDraw < 180) return;
    lastDraw = now;
    var view = $('wbView');
    if (!view) return;
    view.innerHTML = shell(s, loading());
    load(s).then(function (html) {
      var body = $('wbAdminBody');
      if (!body) return;
      body.innerHTML = html || '<div class="wb-empty"><div class="wb-empty-t">数据读取失败</div><div class="wb-empty-d">确认后端服务已启动、账号为管理员</div></div>';
      bind(body, s);
    });
  }

  function val(scope, key) {
    var el = scope.querySelector('[data-f="' + key + '"]');
    return el ? el.value.trim() : '';
  }
  function done(r, msg) {
    if (r && r.ok) { toast(msg || '操作成功'); draw(true); }
    else toast((r && r.msg) || '操作失败');
  }
  function bind(body, s) {
    body.querySelectorAll('[data-a]').forEach(function (b) {
      b.addEventListener('click', function () {
        var a = b.getAttribute('data-a');
        if (a === 'card-gen') return done0(api('/cards/generate', 'POST', { count: +val(body, 'count'), days: +val(body, 'days'), maxDevices: +val(body, 'maxDevices'), batch: val(body, 'batch') }), '卡密已生成');
        if (a === 'card-import') return done0(api('/cards/import', 'POST', { codes: val(body, 'codes') }), '卡密已导入');
        if (a === 'card-redeem-form') return done0(api('/cards/redeem', 'POST', { code: val(body, 'code'), device: val(body, 'device') }), '卡密已核销');
        if (a.indexOf('card-redeem-') === 0) return done0(api('/cards/redeem', 'POST', { code: a.slice(12) }), '卡密已核销');
        if (a.indexOf('card-del-') === 0) return confirm('删除卡密 ' + a.slice(9) + '？') && done0(api('/cards?code=' + encodeURIComponent(a.slice(9)), 'DELETE'), '卡密已删除');
        if (a === 'dist-cfg') return done0(api('/distribution/config', 'PUT', { level1: +val(body, 'level1'), level2: +val(body, 'level2'), minWithdraw: +val(body, 'minWithdraw'), settle: val(body, 'settle') }), '返佣比例已保存');
        if (a.indexOf('dist-withdraw-') === 0) return done0(api('/distribution/withdraw', 'POST', { id: a.slice(14) }), '佣金已提现');
        if (a.indexOf('panel-') === 0) return done0(api('/panels/toggle', 'POST', { id: a.slice(6) }), '面板状态已切换');
        if (a === 'pay-cfg') return done0(api('/pay/config', 'PUT', { wechat: val(body, 'wechat'), alipay: val(body, 'alipay'), signType: val(body, 'signType') }), '支付参数已保存');
        if (a === 'pay-reconcile') return done0(api('/pay/reconcile', 'POST', {}), '对账完成');
        if (a.indexOf('pay-cb-') === 0) return done0(api('/pay/callback', 'POST', { order: a.slice(7), sign: 'test' }), '回调已记录');
        if (a === 'site-clone') return done0(api('/sites/clone', 'POST', { name: val(body, 'name'), slug: val(body, 'slug') }), '分站已生成');
        if (a.indexOf('site-open-') === 0) { window.open('/s/' + a.slice(10), '_blank'); return; }
        if (a.indexOf('site-del-') === 0) return confirm('删除该分站？') && done0(api('/sites?id=' + encodeURIComponent(a.slice(9)), 'DELETE'), '分站已删除');
        if (a === 'tenant-add') return done0(api('/tenants', 'POST', { name: val(body, 'name'), owner: val(body, 'owner'), users: 0, state: '正常', created: new Date().toISOString().slice(0, 10) }), '租户已创建');
        if (a === 'user-add') return done0(api('/users', 'POST', { user: val(body, 'user'), name: val(body, 'name'), pass: val(body, 'pass'), role: val(body, 'role') || '普通用户', tenant: 'default', status: '正常' }), '账号已创建');
        if (a.indexOf('user-admin-') === 0) return done0(api('/users/' + a.slice(11), 'PUT', { role: '管理员' }), '已提升为管理员');
      });
    });
    function done0(p, msg) { p.then(function (r) { done(r, msg); }); }
  }

  /* 尽早注册：脚本在 router.js 之前加载，抢先接管 admin 路由 */
  window.addEventListener('hashchange', function (e) {
    if (!sub()) return;
    if (e && e.stopImmediatePropagation) e.stopImmediatePropagation();
    setTimeout(function () { draw(true); }, 0);
  });
  document.addEventListener('DOMContentLoaded', function () {
    setTimeout(function () { draw(true); }, 60);
    /* 登录页「一键进入管理端」：未登录则自动用演示账号登录后进入 */
    var q = $('wbAdminQuick');
    if (q) q.addEventListener('click', function () {
      var s = g.WBAuth && g.WBAuth.session && g.WBAuth.session();
      if (s && s.role === '管理员') {
        try { sessionStorage.setItem('wb.admin.unlocked', '1'); } catch (e) { }
        location.hash = '#/m/admin'; return;
      }
      var f = $('wbAuthFormLogin');
      if (f && g.WBAuth && !g.WBAuth.session()) {
        var u = f.querySelector('[name=user]'), p = f.querySelector('[name=pass]');
        if (u) u.value = '高老师 AI';
        if (p) p.value = '123456';
        if (f.requestSubmit) f.requestSubmit();
        else f.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
        /* 后端 JWT 登录是异步的：轮询等会话建立后再进管理端 */
        var tries = 0;
        (function wait() {
          tries++;
          var sess = g.WBAuth && g.WBAuth.session && g.WBAuth.session();
          if (sess && sess.role === '管理员') {
            try { sessionStorage.setItem('wb.admin.unlocked', '1'); } catch (e) { }
            location.hash = '#/m/admin'; return;
          }
          if (tries < 25) setTimeout(wait, 200);
        })();
      }
    });
  });
  inject();
  g.WBAdmin = { draw: draw, subs: SUBS, unlock: adminGate };
})(window);
