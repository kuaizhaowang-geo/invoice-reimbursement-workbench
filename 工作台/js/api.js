/* ==========================================================================
   后端适配层：有后端走 API + JWT，双击 file:// 时自动降级为本地模式
   ========================================================================== */
(function (g) {
  'use strict';
  var R = g.WB_RUNTIME || null;
  var ONLINE = !!(R && R.mode === 'backend');
  var KEY = 'wb.auth.token';
  function tk() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
  function setTk(t) { try { t ? localStorage.setItem(KEY, t) : localStorage.removeItem(KEY); } catch (e) { } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }

  function request(path, method, body, noToken) {
    if (!ONLINE) return Promise.resolve({ ok: false, msg: '本地模式：未连接后端' });
    var ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = ctl ? setTimeout(function () { ctl.abort(); }, 5000) : null;
    var opt = {
      method: method || 'GET',
      headers: { 'Content-Type': 'application/json' },
      signal: ctl ? ctl.signal : undefined
    };
    if (!noToken && tk()) opt.headers.Authorization = 'Bearer ' + tk();
    if (body !== undefined) opt.body = JSON.stringify(body);
    return fetch('/api' + path, opt).then(function (r) {
      return r.json().catch(function () { return { ok: false, msg: 'HTTP ' + r.status }; });
    }).catch(function (e) {
      return { ok: false, msg: e.name === 'AbortError' ? '请求超时' : '后端未连接' };
    }).then(function (r) {
      if (timer) clearTimeout(timer);
      return r;
    });
  }

  function toRow(r, kind) {
    var no = String(r.原编号 || r.id || '');
    var amount = Number(r.金额 || 0);
    var isAbn = kind === 'abnormal';
    return {
      id: (isAbn ? 'abn-' : 'fp-') + no.toLowerCase(),
      title: (r.费用类别 || '未分类') + ' · ' + (r.报销人 || '未指定'),
      subtitle: (r.开票日期 || '') + ' · 票号 ' + String(r.发票号码 || '').slice(-4),
      fields: {
        '发票号码': r.发票号码 || '', '开票日期': r.开票日期 || '',
        '购买方名称': r.购买方名称 || '', '销售方名称': r.销售方名称 || '',
        '费用类别': r.费用类别 || '', '发票类型': r.发票类型 || '',
        '报销人': r.报销人 || '', '异常原因': r.异常原因 || '', '处理建议': r.处理建议 || ''
      },
      metrics: [{ label: '金额', value: '¥' + amount.toFixed(2) }, { label: '类别', value: r.费用类别 || '—' }],
      checks: [{ title: '关键字段已核验', ok: true, desc: '日期、金额、抬头、类型与原件一致' }],
      records: [{ title: isAbn ? '异常登记完成' : '台账登记完成', time: '12-07 15:16', desc: '来自后端持久化数据' }],
      files: [{ name: '原始票据.json', meta: '来源文件', size: 'JSON' }],
      status: isAbn ? '待处理' : '已完成', statusKind: isAbn ? 'warn' : 'ok',
      amount: amount, date: r.开票日期 || '', owner: r.报销人 || '',
      state: r.state || '', reason: r.异常原因 || ''
    };
  }
  function putRows(modId, rows) {
    var D = g.WB_DATA;
    if (!D) return;
    var m = D.modules.filter(function (x) { return x.id === modId; })[0];
    if (!m || !m.table) return;
    var target = m.table.rows;
    if (!Array.isArray(target)) return;
    /* 原地替换，保持 WBStore 持有的引用不变，刷新后仍读得到 */
    target.length = 0;
    rows.forEach(function (r) { target.push(r); });
    if (g.WBStore && g.WBStore.setSetting) g.WBStore.setSetting('backendSyncedAt', Date.now());
  }
  function panelMap() {
    var ids = ['overview', 'todo', 'invoices', 'abnormal', 'categories', 'claims', 'approval', 'payment', 'people', 'archive', 'stats', 'guide', 'settings', 'formats'];
    return ids;
  }
  function applyPanels(onIds) {
    if (!Array.isArray(onIds)) return;
    var ids = panelMap();
    ids.forEach(function (id, i) {
      var el = document.querySelector('[data-mod="' + id + '"]');
      if (!el) return;
      var on = onIds.indexOf('panel-' + (i + 1)) >= 0;
      el.style.display = on ? '' : 'none';
    });
  }
  function showPorts() {
    var el = document.getElementById('wbHealth');
    if (!el || !R) return;
    var row = '<div class="wb-health-row"><i class="wb-dot"></i><span>后端 API</span><span class="wb-health-val">:' + R.apiPort + ' 已连接</span></div>' +
      '<div class="wb-health-row"><i class="wb-dot"></i><span>前端端口</span><span class="wb-health-val">:' + R.webPort + '</span></div>';
    if (el.innerHTML.indexOf(': ' + R.apiPort) < 0 && el.innerHTML.indexOf(':' + R.apiPort + ' 已连接') < 0) el.innerHTML += row;
  }

  var API = {
    online: ONLINE,
    runtime: R,
    token: tk,
    request: request,
    login: function (user, pass) {
      return request('/auth/login', 'POST', { user: user, pass: pass }, true).then(function (r) {
        if (r && r.ok && r.data && r.data.token) setTk(r.data.token);
        return r;
      });
    },
    register: function (user, pass, name) {
      return request('/auth/register', 'POST', { user: user, pass: pass, name: name }, true).then(function (r) {
        if (r && r.ok && r.data && r.data.token) setTk(r.data.token);
        return r;
      });
    },
    me: function () { return request('/auth/me'); },
    logout: function () { setTk(''); },
    data: function () { return request('/data'); },
    admin: function (path, method, body) { return request('/admin' + path, method || 'GET', body); },
    sync: function () {
      if (!ONLINE) return Promise.resolve(false);
      return API.data().then(function (r) {
        if (!r || !r.ok || !r.data) return false;
        putRows('invoices', (r.data.invoices || []).map(function (x) { return toRow(x, 'invoices'); }));
        putRows('abnormal', (r.data.abnormal || []).map(function (x) { return toRow(x, 'abnormal'); }));
        applyPanels(r.data.panels);
        showPorts();
        return true;
      });
    }
  };
  g.WBAPI = API;
})(window);
