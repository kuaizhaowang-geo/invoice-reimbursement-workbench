/* ==========================================================================
   工作台引擎 · 本地持久化状态层
   职责：把可变数据（行、产出、设置）存 localStorage，刷新后仍在。
   注意：只序列化纯数据；data.js 里的筛选函数 match 不进 store。
   ========================================================================== */
(function (g) {
  'use strict';

  var KEY = 'wb.store.v3';
  var S = null;      // { rows:{modId:[row]}, outputs:[], settings:{}, ts }
  var DATA = null;   // window.WB_DATA（含函数），由 init 注入
  var NS = 0;

  function clone(o) {
    return JSON.parse(JSON.stringify(o));
  }
  function now() {
    var d = new Date(), p = function (n) { return String(n).padStart(2, '0'); };
    return p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }
  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var o = JSON.parse(raw);
        if (o && o.v === 3 && o.rows) return o;
      }
    } catch (e) { /* file:// 或隐私模式可能禁用 */ }
    return null;
  }
  function write() {
    if (!S) return false;
    S.ts = Date.now();
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
      return true;
    } catch (e) {
      if (g.WBApp && g.WBApp.toast) g.WBApp.toast('本地存储不可用，本次改动仅在页面内有效');
      return false;
    }
  }

  function mod(id) {
    if (!DATA) return null;
    return DATA.modules.filter(function (m) { return m.id === id; })[0] || null;
  }
  function rowsOf(id) {
    var m = mod(id);
    return (m && m.table && m.table.rows) || [];
  }
  function seedRows(id) {
    var m = mod(id);
    return m && m.table ? clone(m.table.rows || []) : [];
  }

  var Store = {
    /* 用种子数据初始化：localStorage 有存档就覆盖回去 */
    init: function (data) {
      DATA = data;
      var saved = read();
      S = saved || { v: 3, rows: {}, outputs: [], settings: {}, ts: 0 };
      DATA.modules.forEach(function (m) {
        if (m.table) {
          m.table.rows = S.rows[m.id] != null ? S.rows[m.id] : seedRows(m.id);
          S.rows[m.id] = m.table.rows;
        }
      });
      if (!saved) write();
      return DATA;
    },

    getData: function () { return DATA; },
    uid: function (p) { NS++; return p + '-' + Date.now().toString(36) + '-' + NS; },

    /* ---------- 行 CRUD ---------- */
    addRow: function (modId, obj) {
      var m = mod(modId);
      if (!m || !m.table) return null;
      var row = obj || {};
      row.id = row.id || Store.uid('n');
      m.table.rows.unshift(row);
      S.rows[modId] = m.table.rows;
      write();
      return row;
    },
    updateRow: function (modId, id, patch) {
      var rows = rowsOf(modId);
      var row = rows.filter(function (r) { return String(r.id) === String(id); })[0];
      if (!row) return null;
      Object.keys(patch || {}).forEach(function (k) { row[k] = patch[k]; });
      write();
      return row;
    },
    deleteRow: function (modId, id) {
      var rows = rowsOf(modId);
      var i = -1;
      rows.forEach(function (r, idx) { if (String(r.id) === String(id)) i = idx; });
      if (i < 0) return false;
      rows.splice(i, 1);
      write();
      return true;
    },
    getRow: function (modId, id) {
      return rowsOf(modId).filter(function (r) { return String(r.id) === String(id); })[0] || null;
    },

    /* ---------- 处理记录 ---------- */
    addRecord: function (modId, id, title, desc) {
      var row = Store.getRow(modId, id);
      if (!row) return null;
      if (!row.records) row.records = [];
      row.records.unshift({ title: title || '新记录', time: now(), desc: desc || '' });
      row.updated = '刚刚';
      write();
      return row;
    },

    /* ---------- 产出物（内容工厂） ---------- */
    outputs: function () { return S.outputs || (S.outputs = []); },
    addOutput: function (o) {
      var out = Store.outputs();
      var item = o || {};
      item.id = item.id || Store.uid('o');
      item.time = now();
      out.unshift(item);
      write();
      return item;
    },
    deleteOutput: function (id) {
      S.outputs = Store.outputs().filter(function (o) { return String(o.id) !== String(id); });
      write();
      return true;
    },

    /* ---------- 设置 ---------- */
    settings: function () { return S.settings || (S.settings = {}); },
    setSetting: function (k, v) { Store.settings()[k] = v; write(); },

    /* ---------- 系统 ---------- */
    reset: function () {
      DATA.modules.forEach(function (m) {
        if (m.table) { m.table.rows = seedRows(m.id); S.rows[m.id] = m.table.rows; }
      });
      S.outputs = [];
      S.settings = {};
      write();
    },
    /* 导出全部可变数据为 JSON 字符串（供下载） */
    exportJSON: function () {
      return JSON.stringify({
        app: (DATA.meta && DATA.meta.title) || '工作台',
        exportedAt: new Date().toISOString(),
        data: S
      }, null, 2);
    },
    /* 导入 JSON，恢复可变数据 */
    importJSON: function (text) {
      var o = JSON.parse(text);
      if (!o || !o.data || !o.data.rows) throw new Error('文件格式不正确');
      S = { v: 3, rows: o.data.rows, outputs: o.data.outputs || [], settings: o.data.settings || {}, ts: 0 };
      Store.init(DATA);
      write();
      return true;
    },
    storageOK: function () {
      try { localStorage.setItem(KEY + '.t', '1'); localStorage.removeItem(KEY + '.t'); return true; }
      catch (e) { return false; }
    }
  };

  g.WBStore = Store;
})(window);
