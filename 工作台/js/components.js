/* ==========================================================================
   工作台引擎 · 组件渲染
   全部返回 HTML 字符串，由 router.js 拼装
   ========================================================================== */
(function (g) {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function isNum(v) { return v !== '' && v != null && !isNaN(Number(v)); }
  function fmtNum(v) {
    if (!isNum(v)) return esc(v);
    var n = Number(v);
    if (Math.abs(n) >= 10000) return n.toLocaleString('zh-CN');
    return (Math.round(n * 100) / 100).toLocaleString('zh-CN');
  }

  var C = {};

  /* ---------------- 基础块 ---------------- */
  C.card = function (o) {
    o = o || {};
    var head = '';
    if (o.title || o.extra) {
      head = '<div class="wb-card-head"><div><div class="wb-card-title">' + esc(o.title || '') + '</div>' +
        (o.desc ? '<div class="wb-card-desc">' + esc(o.desc) + '</div>' : '') + '</div>' +
        (o.extra ? '<div>' + o.extra + '</div>' : '') + '</div>';
    }
    var cls = 'wb-card' + (o.hover !== false ? ' is-hover' : '') + (o.sheen ? ' is-sheen' : '') + (o.cls ? ' ' + o.cls : '');
    var body = o.body != null ? (o.pad === false ? o.body : '<div class="wb-card-body">' + o.body + '</div>') : '';
    return '<section class="' + cls + '">' + head + body + '</section>';
  };

  C.kpi = function (k) {
    var tr = k.trend || 'flat';
    var arrow = tr === 'up' ? '↑' : tr === 'down' ? '↓' : '→';
    var raw = String(k.delta == null ? '' : k.delta);
    /* delta 自带方向符号时不再前置箭头，避免出现「↑ -8.4%」这类矛盾写法 */
    var own = /^[↑↓→+\-]/.test(raw);
    var delta = k.delta ? '<span class="wb-delta ' + tr + '">' + (own ? '' : arrow + ' ') + esc(raw) + '</span>' : '';
    return '<div class="wb-kpi">' +
      '<div class="wb-kpi-label">' + esc(k.label) + '</div>' +
      '<div class="wb-kpi-val">' + esc(k.value) + (k.unit ? '<span class="wb-kpi-unit">' + esc(k.unit) + '</span>' : '') + '</div>' +
      '<div class="wb-kpi-foot">' + delta + '<span>' + esc(k.note || '') + '</span></div>' +
      '</div>';
  };

  C.kpiRow = function (list) {
    if (!list || !list.length) return '';
    var g = list.length >= 4 ? 'wb-g4' : 'wb-g' + Math.max(2, Math.min(3, list.length));
    return '<div class="wb-grid ' + g + ' wb-stagger">' + list.map(C.kpi).join('') + '</div>';
  };

  C.tag = function (text, kind) {
    return '<span class="wb-tag' + (kind ? ' ' + kind : '') + '">' + (kind ? '<i class="wb-tag-dot"></i>' : '') + esc(text) + '</span>';
  };

  C.sectionTitle = function (t) { return '<div class="section-title">' + esc(t) + '</div>'; };

  /* ---------------- 表格 ---------------- */
  C.table = function (mod, rows, opts) {
    opts = opts || {};
    var cols = (mod.table && mod.table.columns) || [];
    if (!cols.length || !rows.length) return C.empty('暂无数据', '换个筛选条件试试');
    var th = cols.map(function (c) {
      var cls = c.type === 'num' ? ' class="wb-td-num"' : '';
      return '<th' + cls + '>' + esc(c.label) + '</th>';
    }).join('') + '<th></th>';

    var trs = rows.map(function (r) {
      var tds = cols.map(function (c) {
        var v = r[c.key];
        if (c.type === 'num') return '<td class="wb-td-num">' + fmtNum(v) + (c.suffix || '') + '</td>';
        if (c.type === 'tag') return '<td>' + (v ? C.tag(v, r[c.key + 'Kind'] || '') : '—') + '</td>';
        if (c.type === 'strong') return '<td class="wb-td-strong">' + esc(v) + '</td>';
        if (c.type === 'mute') return '<td class="wb-td-mute">' + esc(v) + '</td>';
        if (c.type === 'progress') {
          var p = Math.max(0, Math.min(100, Number(v) || 0));
          return '<td><div style="display:flex;align-items:center;gap:9px;min-width:110px">' +
            '<div class="wb-bar" style="flex:1"><div class="wb-bar-fill" style="width:' + p + '%"></div></div>' +
            '<span class="wb-td-mute" style="font-variant-numeric:tabular-nums;min-width:32px">' + p + '%</span></div></td>';
        }
        if (c.type === 'person') {
          return '<td><div style="display:flex;align-items:center;gap:9px">' +
            '<div class="wb-avatar-sq" style="width:26px;height:26px;flex:0 0 26px;border-radius:7px;font-size:11px">' + esc(String(v || '·').slice(0, 1)) + '</div>' +
            '<span class="wb-td-strong">' + esc(v) + '</span></div></td>';
        }
        return '<td>' + (v == null || v === '' ? '<span class="wb-td-mute">—</span>' : esc(v)) + '</td>';
      }).join('');
      var to = '#/m/' + mod.id + '/d/' + encodeURIComponent(r.id);
      return '<tr class="is-clickable" data-goto="' + to + '">' + tds + '<td class="wb-row-arrow">›</td></tr>';
    }).join('');

    return '<div class="wb-table-wrap"><table class="wb-table"><thead><tr>' + th + '</tr></thead><tbody>' + trs + '</tbody></table></div>';
  };

  /* ---------------- 列表 ---------------- */
  C.list = function (items, onGo) {
    if (!items || !items.length) return C.empty('暂无记录', '');
    return '<div class="wb-list">' + items.map(function (it) {
      var to = it.to || '#';
      return '<div class="wb-list-item" data-goto="' + to + '">' +
        '<div class="wb-avatar-sq">' + esc(it.icon || String(it.title || '·').slice(0, 1)) + '</div>' +
        '<div class="wb-list-main"><div class="wb-list-title">' + esc(it.title) + '</div>' +
        '<div class="wb-list-desc">' + esc(it.desc || '') + '</div></div>' +
        '<div class="wb-list-side">' + (it.tag ? C.tag(it.tag, it.tagKind) : '') +
        (it.value != null ? '<span class="wb-td-strong" style="font-variant-numeric:tabular-nums">' + esc(it.value) + '</span>' : '') +
        (it.spark || '') + '<span class="wb-row-arrow" style="width:auto">›</span></div></div>';
    }).join('') + '</div>';
  };

  /* ---------------- 描述列表 ---------------- */
  C.dl = function (obj) {
    if (!obj) return '';
    var keys = Object.keys(obj);
    return '<div class="wb-dl">' + keys.map(function (k) {
      var v = obj[k];
      var html = (v && typeof v === 'object' && v.tag) ? C.tag(v.tag, v.kind) : esc(v == null || v === '' ? '—' : v);
      return '<div class="wb-dl-item"><div class="wb-dl-k">' + esc(k) + '</div><div class="wb-dl-v">' + html + '</div></div>';
    }).join('') + '</div>';
  };

  /* ---------------- 时间轴 ---------------- */
  C.timeline = function (list) {
    if (!list || !list.length) return C.empty('暂无动态', '');
    return '<div class="wb-timeline">' + list.map(function (t) {
      return '<div class="wb-tl-item"><div class="wb-tl-time">' + esc(t.time) + '</div>' +
        '<div class="wb-tl-title">' + esc(t.title) + '</div>' +
        (t.desc ? '<div class="wb-tl-desc">' + esc(t.desc) + '</div>' : '') + '</div>';
    }).join('') + '</div>';
  };

  /* ---------------- 步骤条 ---------------- */
  C.steps = function (steps, current) {
    return '<div class="wb-steps">' + steps.map(function (s, i) {
      var cls = i < current ? 'is-done' : i === current ? 'is-on' : '';
      return (i ? '<div class="wb-step-line"></div>' : '') +
        '<div class="wb-step ' + cls + '"><span class="wb-step-dot">' + (i < current ? '✓' : i + 1) + '</span>' + esc(s) + '</div>';
    }).join('') + '</div>';
  };

  /* ---------------- 看板 ---------------- */
  C.board = function (cols, modId) {
    if (!cols || !cols.length) return C.empty('暂无任务', '');
    /* 列数固定为列的实际数量，保证永远一行；列多时横向滚动而非折行 */
    var tmpl = 'repeat(' + cols.length + ',minmax(196px,1fr))';
    return '<div class="wb-board wb-stagger" style="grid-template-columns:' + tmpl + '">' + cols.map(function (col) {
      var cards = (col.items || []).map(function (it) {
        return '<div class="wb-board-card" ' + (it.id ? 'data-goto="#/m/' + modId + '/d/' + encodeURIComponent(it.id) + '"' : '') + '>' +
          '<div class="wb-board-title">' + esc(it.title) + '</div>' +
          '<div class="wb-board-meta"><span>' + esc(it.meta || '') + '</span>' + (it.tag ? C.tag(it.tag, it.tagKind) : '') + '</div>' +
          '</div>';
      }).join('');
      return '<div class="wb-board-col"><div class="wb-board-head">' +
        '<div class="wb-board-name">' + (col.dot ? '<i class="wb-dot" style="background:' + col.dot + ';box-shadow:0 0 8px ' + col.dot + '"></i>' : '') + esc(col.name) + '</div>' +
        '<div class="wb-board-count">' + (col.items || []).length + '</div></div>' + cards + '</div>';
    }).join('') + '</div>';
  };

  /* ---------------- 工具栏 ---------------- */
  C.toolbar = function (chips, activeIdx, placeholder, extra) {
    var ch = (chips || []).map(function (c, i) {
      return '<button class="wb-chip' + (i === activeIdx ? ' is-on' : '') + '" data-chip="' + i + '">' + esc(c.label) +
        (c.count != null ? '<span class="wb-chip-count">' + c.count + '</span>' : '') + '</button>';
    }).join('');
    return '<div class="wb-toolbar">' + ch +
      '<input class="wb-input" id="wbFilter" placeholder="' + esc(placeholder || '搜索…') + '">' +
      (extra || '') + '</div>';
  };

  /* ---------------- 标签页 ---------------- */
  C.tabs = function (tabs, activeId, modId, itemId) {
    return '<div class="wb-tabs">' + tabs.map(function (t) {
      var on = t.id === activeId;
      return '<a class="wb-tab' + (on ? ' is-on' : '') + '" href="#/m/' + modId + '/d/' + encodeURIComponent(itemId) + '/' + t.id + '">' +
        esc(t.name) + (t.count != null ? '<span class="wb-tab-count">' + t.count + '</span>' : '') + '</a>';
    }).join('') + '</div>';
  };

  /* ---------------- 表单 ---------------- */
  C.form = function (fields, values, submitLabel, act) {
    values = values || {};
    var html = fields.map(function (f) {
      var v = values[f.key] != null ? values[f.key] : (f.value != null ? f.value : '');
      var input;
      if (f.type === 'textarea') {
        input = '<textarea class="wb-textarea" data-f="' + f.key + '" placeholder="' + esc(f.placeholder || '') + '">' + esc(v) + '</textarea>';
      } else if (f.type === 'select') {
        input = '<select class="wb-select" data-f="' + f.key + '">' + (f.options || []).map(function (o) {
          return '<option' + (String(v) === String(o) ? ' selected' : '') + '>' + esc(o) + '</option>';
        }).join('') + '</select>';
      } else {
        input = '<input class="wb-input" data-f="' + f.key + '" type="' + (f.type || 'text') + '" value="' + esc(v) + '" placeholder="' + esc(f.placeholder || '') + '">';
      }
      return '<div class="wb-field"' + (f.full ? ' style="grid-column:1/-1"' : '') + '>' +
        '<label class="wb-label">' + esc(f.label) + (f.required ? '<span class="req">*</span>' : '') + '</label>' +
        input + (f.hint ? '<div class="wb-hint">' + esc(f.hint) + '</div>' : '') + '</div>';
    }).join('');
    return '<div class="wb-form" style="display:grid;grid-template-columns:1fr 1fr">' + html + '</div>' +
      '<div class="wb-form-foot"><button class="wb-btn" data-act="cancel">取消</button>' +
      '<button class="wb-btn is-primary" data-act="' + (act || 'save') + '">' + esc(submitLabel || '保存') + '</button></div>';
  };

  /* ---------------- 空态 ---------------- */
  C.empty = function (title, desc) {
    return '<div class="wb-empty"><div class="wb-empty-ico">◌</div>' +
      '<div class="wb-empty-t">' + esc(title || '暂无内容') + '</div>' +
      (desc ? '<div class="wb-empty-d">' + esc(desc) + '</div>' : '') + '</div>';
  };

  /* ---------------- 图表卡片包装 ---------------- */
  C.chartCard = function (ch) {
    var body;
    var d = ch.data || [];
    switch (ch.type) {
      case 'bar': body = g.WBC.bar(ch); break;
      case 'donut': body = g.WBC.donut(ch); break;
      case 'radar': body = g.WBC.radar(ch); break;
      case 'hbars': body = g.WBC.hbars(ch); break;
      case 'heat': body = g.WBC.heat(ch); break;
      case 'spark': body = g.WBC.spark(d.map(function (x) { return x.value; }), { width: '100%' }); break;
      default: body = g.WBC.line(ch);
    }
    return C.card({ title: ch.title, desc: ch.desc, extra: ch.extra, body: body, sheen: true });
  };

  g.WBComp = C;
})(window);
