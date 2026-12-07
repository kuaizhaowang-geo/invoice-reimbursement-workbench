/* ==========================================================================
   工作台引擎 · 四级路由与页面渲染（真实可交互版）
   L1 #/m/:mod                 模块总览/列表
   L2 #/m/:mod/d/:item         条目详情
   L3 #/m/:mod/d/:item/:tab    详情子页
   L4 #/m/:mod/d/:item/:tab/:action  子页操作（编辑/审批/导出）
   所有写操作通过 WBStore 落 localStorage，刷新后仍在
   ========================================================================== */
(function (g) {
  'use strict';

  var C = g.WBComp, WBC = g.WBC;
  var DATA = null;
  var state = {
    chip: 0, q: '', sortKey: null, sortDir: 1, tpl: null, pvals: {}, output: null,
    fmtMode: 'ese', fmtRecord: null, fmtOut: null, fmtParamOverride: {}
  };
  function fmtCurrent() {
    var F = g.WBFormats;
    if (!F) return null;
    var c = F.get(state.fmtMode) || F.all()[0];
    if (!c) return null;
    c = F.normalize(c);
    var ov = state.fmtParamOverride[c.id] || {};
    c.params.forEach(function (p) { if (ov[p.key] != null) p.value = ov[p.key]; });
    return c;
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function S() { return g.WBStore; }
  function mod(id) {
    if (!DATA) return null;
    return DATA.modules.filter(function (m) { return m.id === id; })[0] || null;
  }
  function now() {
    var d = new Date(), p = function (n) { return String(n).padStart(2, '0'); };
    return p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }
  function kindOf(v) {
    var s = String(v || '');
    if (/已发布|已完成|已通过|已定时|已立项|可商用|已授权/.test(s)) return 'ok';
    if (/待审|待定|待确认|待立项|待处理|超/.test(s)) return 'warn';
    if (/制作中|进行中|已归档|审核/.test(s)) return 'info';
    return '';
  }
  function toast(msg) { if (g.WBApp) g.WBApp.toast(msg); }

  function rowsOf(m) {
    var rows = (m.table && m.table.rows) || [];
    var q = state.q.trim().toLowerCase();
    if (q) {
      rows = rows.filter(function (r) {
        return Object.keys(r).some(function (k) { return String(r[k]).toLowerCase().indexOf(q) >= 0; });
      });
    }
    if (m.table && m.table.filters && m.table.filters.length && m.table.filters[state.chip]) {
      var f = m.table.filters[state.chip];
      if (f.match) rows = rows.filter(function (r) { return f.match(r); });
      else if (f.field) {
        if (f.equals !== undefined) rows = rows.filter(function (r) { return String(r[f.field]) === String(f.equals); });
        else if (f.in) rows = rows.filter(function (r) { return f.in.map(String).indexOf(String(r[f.field])) >= 0; });
        else if (f.notEquals !== undefined) rows = rows.filter(function (r) { return String(r[f.field]) !== String(f.notEquals); });
      }
    }
    if (state.sortKey) {
      var k = state.sortKey, dir = state.sortDir;
      rows = rows.slice().sort(function (a, b) {
        var x = a[k], y = b[k];
        var nx = Number(x), ny = Number(y);
        if (!isNaN(nx) && !isNaN(ny) && x !== '' && y !== '') return (nx - ny) * dir;
        return String(x).localeCompare(String(y), 'zh-CN') * dir;
      });
    }
    return rows;
  }

  /* ---------------- 页面外壳 ---------------- */
  function page(eyebrow, title, sub, actions, body, opts) {
    opts = opts || {};
    var act = (actions || []).map(function (a) {
      var cls = 'wb-btn' + (a.kind === 'primary' ? ' is-primary' : a.kind === 'ghost' ? ' is-ghost' : a.kind === 'danger' ? ' is-danger' : '');
      if (a.to) return '<a class="' + cls + '" href="' + a.to + '">' + esc(a.label) + '</a>';
      return '<button class="' + cls + '" ' + (a.act ? 'data-act="' + a.act + '"' : '') + '>' + esc(a.label) + '</button>';
    }).join('');
    return '<div class="wb-page">' +
      (opts.back ? '<a class="wb-back" href="' + opts.back + '">‹ 返回</a>' : '') +
      '<div class="wb-head"><div class="wb-head-l">' +
      (eyebrow ? '<div class="wb-eyebrow">' + esc(eyebrow) + '</div>' : '') +
      '<h1 class="wb-title">' + esc(title) + '</h1>' +
      (sub ? '<div class="wb-sub">' + esc(sub) + '</div>' : '') +
      '</div><div class="wb-head-r">' + act + '</div></div>' +
      body + '</div>';
  }

  /* ---------------- 内容产出模块 ---------------- */
  function renderProduce(m) {
    var P = g.WBProduce;
    if (!P) return page(m.group, m.name, '产出器未加载', [], C.empty('缺少 produce.js'));
    var tpls = P.templates();
    var cur = P.get(state.tpl) || tpls[0];
    if (!cur) return page(m.group, m.name, '', [], C.empty('暂无模板'));

    var cards = tpls.map(function (t) {
      var on = t.id === cur.id;
      return '<div class="wb-card is-hover' + (on ? ' is-picked' : '') + '" data-tpl="' + t.id + '" style="cursor:pointer">' +
        '<div class="wb-card-body"><div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">' +
        '<div class="wb-avatar-sq">' + esc(t.icon) + '</div>' +
        '<div style="font-size:15px;font-weight:700">' + esc(t.name) + '</div>' +
        (on ? '<span class="wb-tag brand" style="margin-left:auto">已选</span>' : '') + '</div>' +
        '<div class="wb-card-desc">' + esc(t.desc) + '</div></div></div>';
    }).join('');

    var formCard = C.card({
      title: '填写参数 · ' + cur.name,
      desc: '带 * 为必填，生成后可复制、下载或存入产出库',
      body: C.form(cur.fields, state.pvals, '生成内容', 'produce-run')
    });

    var outCard = '';
    if (state.output) {
      outCard = '<div class="wb-mt-lg">' + C.card({
        title: '生成结果 · ' + esc(state.output.title),
        desc: '已生成 ' + state.output.text.length + ' 字符',
        extra: '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
          '<button class="wb-btn is-sm" data-act="copy-out">复制</button>' +
          '<button class="wb-btn is-sm" data-act="download-out">下载 .md</button>' +
          '<button class="wb-btn is-sm is-primary" data-act="save-out">存入产出库</button></div>',
        body: '<div class="wb-out" id="wbOut">' + esc(state.output.text) + '</div>'
      }) + '</div>';
    }

    var recent = (S() && S().outputs() || []).slice(0, 8);
    var recentCard = recent.length ? '<div class="wb-mt-lg">' + C.card({
      title: '最近产出',
      desc: '点击预览，可复制或下载',
      extra: '<a class="wb-btn is-sm is-ghost" href="#/m/outputs">查看全部 ›</a>',
      body: C.list(recent.map(function (o) {
        return { icon: '▤', title: o.title, desc: o.time + ' · ' + (o.text || '').length + ' 字符', tag: '已保存', tagKind: 'brand', to: '#/m/outputs' };
      }))
    }) + '</div>' : '';

    var body = '<div class="wb-grid wb-g3 wb-mt-lg wb-stagger" style="grid-auto-rows:1fr">' + cards + '</div>' +
      '<div class="wb-grid wb-g-3-2 wb-mt-lg" style="align-items:start;gap:14px">' + formCard +
      C.card({
        title: '使用说明',
        body: '<div class="wb-note">选一个模板，填好参数点「生成内容」。产出的是可以直接用的结构化文本，不是占位符演示。</div>' +
          '<div class="wb-dl" style="margin-top:12px;grid-template-columns:1fr">' +
          '<div class="wb-dl-item"><div class="wb-dl-k">离线可用</div><div class="wb-dl-v">断网双击照常生成</div></div>' +
          '<div class="wb-dl-item"><div class="wb-dl-k">数据存储</div><div class="wb-dl-v">保存在本机浏览器</div></div>' +
          '<div class="wb-dl-item"><div class="wb-dl-k">导出格式</div><div class="wb-dl-v">Markdown（.md），可直接粘贴到任意编辑器</div></div>' +
          '</div>'
      }) + '</div>' + outCard + recentCard;

    return page(m.group, m.title || m.name, m.desc, m.actions, body);
  }

  /* ---------------- 产出库模块 ---------------- */
  function renderOutputs(m) {
    var outs = (S() && S().outputs()) || [];
    var kpi = '<div class="wb-grid wb-g4 wb-stagger">' +
      C.kpi({ label: '累计产出', value: String(outs.length), unit: '份', note: '生成后自动归档' }) +
      C.kpi({ label: '总字数', value: String(outs.reduce(function (s, o) { return s + (o.text || '').length; }, 0)), unit: '字', note: '全部产出合计' }) +
      C.kpi({ label: '本机存储', value: '已启用', note: '刷新不丢失' }) +
      C.kpi({ label: '备份状态', value: '可导出', note: '设置页一键备份' }) + '</div>';
    var body = kpi;
    if (!outs.length) {
      body = C.empty('产出库还是空的', '去「内容产出」生成一个试试');
    } else {
      var rows = outs.map(function (o) {
        return {
          id: o.id, title: o.title, time: o.time,
          chars: (o.text || '').length,
          fields: { '名称': o.title, '生成时间': o.time, '字数': String((o.text || '').length) + ' 字符', '类型': o.tpl || '内容产出' },
          metrics: [], checks: [], records: [], files: [],
          text: o.text
        };
      });
      body = '<div class="wb-mt-lg">' + C.card({
        title: '全部产出', desc: '点任意一条查看完整内容',
        pad: false,
        body: '<div class="wb-table-wrap"><table class="wb-table"><thead><tr>' +
          '<th>名称</th><th>类型</th><th>字数</th><th>生成时间</th><th></th></tr></thead><tbody>' +
          rows.map(function (r) {
            return '<tr class="is-clickable" data-out="' + esc(r.id) + '">' +
              '<td class="wb-td-strong">' + esc(r.title) + '</td>' +
              '<td>' + C.tag('内容产出', 'brand') + '</td>' +
              '<td class="wb-td-num">' + r.chars + '</td>' +
              '<td class="wb-td-mute">' + esc(r.time) + '</td>' +
              '<td class="wb-row-arrow">›</td></tr>';
          }).join('') + '</tbody></table></div>'
      }) + '</div>';
    }
    return page(m.group, m.title || m.name, m.desc,
      [{ label: '＋ 去生成', kind: 'primary', to: '#/m/produce' }, { label: '导出全部', act: 'export-all' }], body);
  }

  /* ---------------- 多格式适配模块 ---------------- */
  function fmtTabs(cfgs, cur) {
    return '<div class="wf-tabs">' + cfgs.map(function (c) {
      var on = c.id === cur.id;
      return '<div class="wf-tab' + (on ? ' is-on' : '') + '" data-fmt-mode="' + esc(c.id) + '">' +
        '<span class="wf-tab-ico">' + esc(c.icon) + '</span><span>' + esc(c.name) + '</span>' +
        '<span class="wf-tab-badge">' + esc(c.badge || '格式') + '</span></div>';
    }).join('') +
      '<div class="wf-tab" data-fmt-mode="__custom_new__" title="新建自定义格式">' +
      '<span class="wf-tab-ico">＋</span><span>自定义格式</span>' +
      '<span class="wf-tab-badge">API</span></div></div>';
  }

  function fmtConfigCard(cfg, editable) {
    var fRows = (cfg.fields || []).map(function (f, i) {
      return '<div class="wf-cfg-item"><span class="wf-cfg-k">' + esc(f.label) + '</span>' +
        '<span class="wf-cfg-v">' + esc(f.key) + ' · ' + esc(f.type || 'text') + (f.required ? ' · 必填' : '') + '</span>' +
        (editable ? '<button class="wf-cfg-btn" data-fmt-del="field" data-idx="' + i + '">删</button>' : '') + '</div>';
    }).join('') || '<div class="wb-card-desc">未定义字段</div>';

    var pRows = (cfg.params || []).map(function (p, i) {
      return '<div class="wf-cfg-item"><span class="wf-cfg-k">' + esc(p.label) + '</span>' +
        '<input class="wf-cfg-in" data-fmt-param="' + esc(p.key) + '" value="' + esc(p.value == null ? '' : p.value) + '">' +
        (editable ? '<button class="wf-cfg-btn" data-fmt-del="param" data-idx="' + i + '">删</button>' : '') + '</div>';
    }).join('') || '<div class="wb-card-desc">未定义参数</div>';

    var vRows = (cfg.validation || []).map(function (g, i) {
      var rs = (g.rules || []).map(function (r) {
        return r.id + (r.value != null ? '(' + esc(r.value) + ')' : '');
      }).join(' / ');
      return '<div class="wf-cfg-item"><span class="wf-cfg-k">' + esc(g.field) + '</span>' +
        '<span class="wf-cfg-v">' + esc(rs) + '</span>' +
        (editable ? '<button class="wf-cfg-btn" data-fmt-del="rule" data-idx="' + i + '">删</button>' : '') + '</div>';
    }).join('') || '<div class="wb-card-desc">未定义校验规则</div>';

    var o = cfg.output || {};
    var oRows = '<div class="wf-cfg-item"><span class="wf-cfg-k">根键</span><span class="wf-cfg-v">' + esc(o.envelope) + '</span></div>' +
      '<div class="wf-cfg-item"><span class="wf-cfg-k">输出字段</span><span class="wf-cfg-v">' + esc((o.include || []).join(', ')) + '</span></div>' +
      '<div class="wf-cfg-item"><span class="wf-cfg-k">改名映射</span><span class="wf-cfg-v">' + esc(JSON.stringify(o.rename || {})) + '</span></div>' +
      '<div class="wf-cfg-item"><span class="wf-cfg-k">携带元信息</span><span class="wf-cfg-v">' + (o.meta ? '是' : '否') + '</span></div>' +
      '<div class="wf-cfg-item"><span class="wf-cfg-k">校验包裹</span><span class="wf-cfg-v">' + (o.wrapValidation ? '是' : '否') + '</span></div>';

    var addBtns = editable
      ? '<div class="wf-pills" style="margin-bottom:12px">' +
        '<span class="wf-pill" data-fmt-add="field">＋ 字段</span>' +
        '<span class="wf-pill" data-fmt-add="param">＋ 参数</span>' +
        '<span class="wf-pill" data-fmt-add="rule">＋ 校验</span>' +
        '<span class="wf-pill" data-fmt-add="output">改输出结构</span></div>'
      : '';

    return C.card({
      title: '格式配置 · ' + cfg.name,
      desc: cfg.desc,
      extra: '<span class="wb-tag ' + (cfg.custom ? 'brand' : '') + '">' + esc(cfg.badge || '内置') + '</span>',
      body: addBtns +
        '<div class="wf-config-grid">' +
        '<div><div class="wb-card-title">字段配置</div>' + fRows + '</div>' +
        '<div><div class="wb-card-title">参数规则</div>' + pRows + '</div>' +
        '<div><div class="wb-card-title">校验规则</div>' + vRows + '</div>' +
        '<div><div class="wb-card-title">输出结构</div>' + oRows + '</div>' +
        '</div>'
    });
  }

  function renderFormats(m) {
    var F = g.WBFormats;
    if (!F) return page(m.group, m.name, '格式引擎未加载', [], C.empty('缺少 formats.js'));
    var store = S();
    var rows = (m.table && m.table.rows) || [];
    var cfgs = F.all();
    var cur = fmtCurrent() || cfgs[0];
    if (!cur) return page(m.group, m.name, '', [], C.empty('暂无格式配置'));
    var rec = rows.filter(function (r) { return String(r.id) === String(state.fmtRecord); })[0] || rows[0] || {};
    var errs = F.validate(cur, rec);

    var kpi = '<div class="wb-grid wb-g4 wb-stagger">' +
      C.kpi({ label: '可用格式', value: String(cfgs.length), unit: '种', note: '内置 3 + 自定义可扩展' }) +
      C.kpi({ label: '当前模式', value: cur.name, note: '切换不改底层数据' }) +
      C.kpi({ label: '配置字段', value: String((cur.fields || []).length), unit: '个', note: '输出 ' + ((cur.output || {}).include || []).length + ' 键' }) +
      C.kpi({ label: '校验结果', value: errs.length ? errs.length + ' 项异常' : '全部通过', note: errs.length ? errs[0].msg : '字段规则已生效' }) + '</div>';

    var tabs = fmtTabs(cfgs, cur);
    var body = kpi + '<div class="wb-mt-lg">' + tabs + '</div>' +
      '<div class="wb-grid wb-g-3-2 wb-mt" style="align-items:start;gap:14px">' +
      fmtConfigCard(cur, !!cur.custom) +
      C.card({
        title: '模式预览 · ' + (rec.title || '首条记录'),
        desc: '同一份数据按当前格式渲染',
        extra: '<button class="wb-btn is-sm" data-act="fmt-generate">生成 API 输出</button>',
        body: F.preview(cur, rec)
      }) + '</div>';

    if (state.fmtOut) {
      body += '<div class="wb-mt-lg">' + C.card({
        title: 'API 输出 · ' + cur.name,
        desc: '按输出结构生成，可直接对接',
        extra: '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
          '<button class="wb-btn is-sm" data-act="fmt-copy">复制</button>' +
          '<button class="wb-btn is-sm" data-act="fmt-download">下载 JSON</button>' +
          '<button class="wb-btn is-sm is-primary" data-act="fmt-save">存入产出库</button></div>',
        body: '<pre class="wf-json">' + esc(JSON.stringify(state.fmtOut, null, 2)) + '</pre>'
      }) + '</div>';
    }

    var cfgActions = '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">' +
      '<button class="wb-btn" data-act="fmt-new">＋ 新建自定义格式</button>' +
      '<button class="wb-btn" data-act="fmt-import">↑ 导入格式配置</button>' +
      '<button class="wb-btn" data-act="fmt-export">↓ 导出当前配置</button>' +
      (cur.custom ? '<button class="wb-btn is-danger" data-act="fmt-del-cfg">删除此格式</button>' : '') +
      '</div>';

    body += '<div class="wb-mt-lg">' + C.card({
      title: '配置复用', desc: '格式配置是纯 JSON，导出后可在任意工作台导入复用',
      body: cfgActions + '<div class="wb-note">自定义格式保存于本机浏览器；ESE / 网页 / 手机为内置预设，改规则请新建自定义格式覆盖。</div>'
    }) + '</div>';

    body += '<div class="wb-mt-lg">' + C.card({
      title: '格式数据台账', desc: '点击一条切换预览对象', pad: false,
      body: C.table(m, rows)
    }) + '</div>';

    return page(m.group, m.title || m.name, m.desc, m.actions, body);
  }

  /* ---------------- L1：模块页 ---------------- */
  function renderModule(m) {
    var kind = m.kind || 'overview';
    var body = '';
    var charts = m.charts || [];
    var restCharts = charts.slice(1);

    if (kind === 'produce') return renderProduce(m);
    if (kind === 'outputs') return renderOutputs(m);
    if (kind === 'formats') return renderFormats(m);

    if (m.kpis && m.kpis.length) body += C.kpiRow(m.kpis);

    if (kind === 'board') {
      body += '<div class="wb-mt-lg">' + C.board(m.board || [], m.id) + '</div>';
      if (m.table && m.table.rows) body += '<div class="wb-mt-lg">' + C.card({
        title: m.table.title || '任务明细', desc: '点击任意一条进入详情',
        pad: false, extra: '<a class="wb-btn is-sm is-ghost" href="#/m/' + m.id + '/new">＋ 新建</a>',
        body: C.table(m, m.table.rows.slice(0, 12))
      }) + '</div>';
      if (m.timeline && m.timeline.length) body += '<div class="wb-mt-lg">' + C.card({ title: '最近动态', body: C.timeline(m.timeline) }) + '</div>';
      return page(m.group, m.title || m.name, m.desc, m.actions, body);
    }

    if (kind === 'docs') {
      var cards = (m.docs || []).map(function (d) {
        return C.card({
          hover: true, sheen: true,
          body: '<div style="cursor:pointer" data-goto="' + (d.to || '#') + '">' +
            '<div style="display:flex;align-items:center;gap:10px;margin-bottom:9px">' +
            '<div class="wb-avatar-sq">' + esc(d.icon || '◫') + '</div>' +
            '<div style="min-width:0"><div style="font-size:15px;font-weight:700">' + esc(d.title) + '</div>' +
            '<div class="wb-card-desc" style="margin:0">' + esc(d.desc || '') + '</div></div></div>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap">' + (d.tags || []).map(function (t) { return C.tag(t, 'brand'); }).join('') + '</div>' +
            '</div>'
        });
      }).join('');
      body += '<div class="wb-grid wb-g3 wb-mt-lg wb-stagger" style="grid-auto-rows:1fr">' + cards + '</div>';
      if (m.table && m.table.rows) body += '<div class="wb-mt-lg">' + C.card({
        title: m.table.title || '明细', desc: '', pad: false,
        body: C.table(m, m.table.rows)
      }) + '</div>';
      if (m.timeline && m.timeline.length) body += '<div class="wb-mt-lg">' + C.card({ title: '最近动态', body: C.timeline(m.timeline) }) + '</div>';
      return page(m.group, m.title || m.name, m.desc, m.actions, body);
    }

    if (kind === 'form') {
      var cfg = S() ? S().settings() : {};
      var vals = {};
      (m.fields || []).forEach(function (f) { vals[f.key] = cfg[f.key] != null ? cfg[f.key] : f.value; });
      var extra = '<div class="wb-mt-lg">' + C.card({
        title: '数据管理',
        desc: '数据保存在本机浏览器，可导出备份、导入恢复或重置',
        body: '<div style="display:flex;gap:9px;flex-wrap:wrap">' +
          '<button class="wb-btn" data-act="export-all">↓ 导出全部数据</button>' +
          '<button class="wb-btn" data-act="import">↑ 导入数据</button>' +
          '<button class="wb-btn is-danger" data-act="reset">重置为示例数据</button></div>' +
          '<div class="wb-note" style="margin-top:12px">换电脑时，把工作台文件夹整个拷过去；数据需要导出 JSON 再导入，或直接双击同目录下的存档文件。</div>'
      }) + '</div>';
      body += '<div class="wb-mt-lg">' + C.card({
        title: m.formTitle || '填写信息',
        body: C.form(m.fields || [], vals, '保存设置')
      }) + '</div>' + extra;
      return page(m.group, m.title || m.name, m.desc, m.actions, body);
    }

    /* overview / list */
    if (charts.length) {
      if (restCharts.length) {
        body += '<div class="wb-grid wb-g-3-2 wb-mt-lg">' + C.chartCard(charts[0]) + C.chartCard(restCharts[0]) + '</div>';
      } else {
        body += '<div class="wb-mt-lg">' + C.chartCard(charts[0]) + '</div>';
      }
    }

    if (m.table && m.table.columns && m.table.columns.length) {
      var rows = rowsOf(m);
      var shown = kind === 'overview' ? rows.slice(0, 8) : rows;
      if (kind === 'overview') {
        var viewAll = '<a class="wb-btn is-sm is-ghost" href="#/m/' + m.id + '/all">查看全部 ›</a>';
        body += '<div class="wb-mt-lg">' + C.card({
          title: m.table.title || '明细列表', desc: m.table.desc || '',
          extra: viewAll, pad: false, body: C.table(m, shown)
        }) + '</div>';
      } else {
        body += '<div class="wb-mt-lg">' + C.card({
          title: m.table.title || '明细列表', desc: m.table.desc || '',
          extra: '<span class="wb-td-mute">共 ' + rows.length + ' 条</span>',
          pad: false,
          body: C.toolbar((m.table.filters || [{ label: '全部' }]).map(function (c, i) {
            return { label: c.label, count: c.count != null ? c.count : (i === 0 ? (m.table.rows || []).length : undefined) };
          }), state.chip, m.table.searchPlaceholder || '搜索…',
            '<button class="wb-btn is-sm is-primary" data-act="new">＋ 新建</button>') +
            C.table(m, shown)
        }) + '</div>';
      }
    }

    var extra2 = restCharts.slice(1);
    if (extra2.length === 1) body += '<div class="wb-mt">' + C.chartCard(extra2[0]) + '</div>';
    else if (extra2.length > 1) body += '<div class="wb-grid ' + (extra2.length >= 3 ? 'wb-g3' : 'wb-g2') + ' wb-mt">' + extra2.map(C.chartCard).join('') + '</div>';

    if (m.timeline && m.timeline.length) body += '<div class="wb-mt-lg">' + C.card({ title: '最近动态', body: C.timeline(m.timeline) }) + '</div>';
    return page(m.group, m.title || m.name, m.desc, m.actions, body);
  }

  /* ---------------- L2 / L3：条目详情 ---------------- */
  function renderDetail(m, item, tabId) {
    var tabs = m.detailTabs || [{ id: 'overview', name: '概览' }, { id: 'records', name: '记录' }, { id: 'files', name: '附件' }];
    var active = tabs.filter(function (t) { return t.id === tabId; })[0] || tabs[0];
    var backTo = '#/m/' + m.id + (m.kind === 'overview' ? '/all' : '');
    var actions = [
      { label: '编辑', to: '#/m/' + m.id + '/d/' + encodeURIComponent(item.id) + '/' + active.id + '/edit' },
      { label: '导出', act: 'export' },
      { label: '删除', act: 'delete', kind: 'danger' }
    ];
    var metrics = (item.metrics && item.metrics.length) ? item.metrics : [
      { label: '当前状态', value: item.status || item.stage || '进行中' },
      { label: '处理记录', value: (item.records || []).length + ' 条' },
      { label: '相关附件', value: (item.files || []).length + ' 个' },
      { label: '最近更新', value: (item.records && item.records[0] && item.records[0].time) || '—' }
    ];
    var head = '<div class="wb-grid wb-g-3-2" style="align-items:start;gap:14px">' +
      C.card({ title: '基本信息', extra: item.stage ? C.tag(item.stage, item.stageKind || kindOf(item.stage)) : '', body: C.dl(item.fields || {}) }) +
      C.card({
        title: '关键指标',
        body: metrics.map(function (x) {
          return '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--line-2)">' +
            '<span class="wb-td-mute">' + esc(x.label) + '</span>' +
            '<span style="font-weight:700;font-variant-numeric:tabular-nums">' + esc(x.value) + '</span></div>';
        }).join('')
      }) + '</div>';
    var body = C.tabs(tabs, active.id, m.id, item.id) +
      '<div class="wb-mt-lg">' + head + '</div>';

    if (m.kind === 'formats' && g.WBFormats) {
      var F = g.WBFormats;
      var all = F.all();
      var cur = fmtCurrent() || all[0];
      body += '<div class="wb-mt-lg">' + fmtTabs(all, cur) + '</div>' +
        '<div class="wb-mt">' + C.card({
          title: '格式预览 · ' + cur.name,
          desc: '当前条目在「' + cur.name + '」下的展示形态',
          extra: '<button class="wb-btn is-sm" data-act="fmt-generate">生成 API 输出</button>',
          body: F.preview(cur, item)
        }) + '</div>';
      if (state.fmtOut) {
        body += '<div class="wb-mt">' + C.card({
          title: 'API 输出 · ' + cur.name,
          extra: '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
            '<button class="wb-btn is-sm" data-act="fmt-copy">复制</button>' +
            '<button class="wb-btn is-sm" data-act="fmt-download">下载 JSON</button></div>',
          body: '<pre class="wf-json">' + esc(JSON.stringify(state.fmtOut, null, 2)) + '</pre>'
        }) + '</div>';
      }
    }

    body += '<div class="wb-mt-lg">' + renderTab(m, item, active) + '</div>';
    return page(m.name, item.title, item.subtitle || '', actions, body, { back: backTo });
  }

  function renderTab(m, item, tab) {
    var t = tab || {};
    var type = t.render || (t.id === 'overview' ? 'note' : t.id === 'records' ? 'timeline' : t.id === 'files' ? 'files' : 'note');

    if (type === 'timeline' || type === 'records') {
      var recs = item.records || [];
      return C.card({
        title: t.name || '处理记录', desc: '按时间倒序',
        extra: '<button class="wb-btn is-sm" data-act="add-record">＋ 新增记录</button>',
        body: recs.length ? C.timeline(recs) : C.empty('暂无处理记录', '点击右上角新增一条')
      });
    }
    if (type === 'files') {
      var files = item.files || [];
      return C.card({
        title: '附件与凭证', desc: '登记文件路径或链接，产出时一并导出',
        extra: '<button class="wb-btn is-sm" data-act="upload">↑ 登记附件</button>',
        body: files.length ? C.list(files.map(function (f) {
          return { icon: '◫', title: f.name, desc: f.meta || '', tag: f.size || '', to: '#' };
        })) : C.empty('暂无附件', '点击右上角登记')
      });
    }
    if (type === 'chart') return C.card({ title: t.name, body: WBC.line({ data: item.trend || [], height: 220 }) });
    if (type === 'form') return C.card({ title: t.name || '填写', body: C.form(t.fields || [], item.fields || {}, '提交') });

    var checks = (t.checks || item.checks || []);
    var list = checks.map(function (c) {
      return '<div style="display:flex;align-items:flex-start;gap:10px;padding:10px 0;border-bottom:1px solid var(--line-2)">' +
        '<span class="wb-tag ' + (c.ok ? 'ok' : 'warn') + '" style="margin-top:1px">' + (c.ok ? '✓ 已满足' : '! 待处理') + '</span>' +
        '<div><div style="font-size:14px;font-weight:700">' + esc(c.title) + '</div>' +
        '<div class="wb-card-desc" style="margin-top:2px">' + esc(c.desc || '') + '</div></div></div>';
    }).join('');
    return '<div class="wb-grid wb-g-3-2" style="align-items:start;gap:14px">' +
      C.card({ title: t.name || '概览', desc: t.desc || '', body: list || C.empty('暂无检查项', '') }) +
      C.card({
        title: '下一步',
        body: '<div class="wb-note" style="margin-bottom:12px">' + esc(t.note || '按流程推进，每一步留痕，便于追溯与复盘。') + '</div>' +
          '<div style="display:flex;flex-direction:column;gap:8px">' +
          '<button class="wb-btn is-primary" data-act="advance">推进到下一阶段</button>' +
          '<button class="wb-btn" data-act="export">导出本页报告</button></div>'
      }) + '</div>';
  }

  /* ---------------- L4：操作页 ---------------- */
  function renderAction(m, item, tabId, action) {
    var stepIdx = action === 'edit' ? 1 : action === 'audit' ? 2 : 0;
    var steps = ['填写信息', '核对确认', '提交生效'];
    var fields = (m.editFields && m.editFields.length) ? m.editFields : [
      { key: 'title', label: '名称', required: true },
      { key: 'owner', label: '负责人' },
      { key: 'stage', label: '状态', type: 'select', options: ['待立项', '进行中', '待审核', '已完成', '已归档'] },
      { key: 'note', label: '备注说明', type: 'textarea', full: true, placeholder: '写下本次变更的原因与影响…' }
    ];
    var vals = {};
    if (item) {
      fields.forEach(function (f) {
        if (item.fields && item.fields[f.label] != null) vals[f.key] = item.fields[f.label];
      });
      vals.title = vals.title || item.title;
      if (item.stage != null) vals.stage = vals.stage || item.stage;
    }
    var body = '<div class="wb-grid wb-g-3-2" style="align-items:start;gap:14px">' +
      C.card({
        title: action === 'edit' ? '编辑内容' : action === 'audit' ? '审核处理' : '新建条目',
        desc: '带 * 为必填项，保存后立即生效并留痕',
        body: C.steps(steps, stepIdx) + C.form(fields, vals, action === 'audit' ? '通过并生效' : '保存')
      }) +
      C.card({
        title: '操作说明',
        body: '<div class="wb-note">所有修改都会写入本机存储与操作记录，可在「记录」子页查看。</div>' +
          '<div class="wb-mt"><div class="wb-dl" style="grid-template-columns:1fr">' +
          '<div class="wb-dl-item"><div class="wb-dl-k">关联条目</div><div class="wb-dl-v">' + esc(item ? item.title : '新建') + '</div></div>' +
          '<div class="wb-dl-item"><div class="wb-dl-k">所属模块</div><div class="wb-dl-v">' + esc(m.name) + '</div></div>' +
          '<div class="wb-dl-item"><div class="wb-dl-k">操作人</div><div class="wb-dl-v">' + esc((DATA.meta.org && DATA.meta.org.name) || '运营者') + '</div></div>' +
          '</div></div>'
      }) + '</div>';
    var back = '#/m/' + m.id + (item ? '/d/' + encodeURIComponent(item.id) + '/' + (tabId || 'overview') : '');
    return page(m.name, (action === 'edit' ? '编辑 · ' : action === 'audit' ? '审核 · ' : '新建 · ') + (item ? item.title : m.name),
      '第 4 级操作页 · 表单与留痕', [], body, { back: back });
  }

  /* ---------------- 表单值收集 ---------------- */
  function collectForm(scope) {
    var o = {};
    scope.querySelectorAll('[data-f]').forEach(function (el) {
      o[el.getAttribute('data-f')] = el.value;
    });
    return o;
  }

  /* ---------------- 真实写操作 ---------------- */
  function applyForm(m, item, values) {
    var store = S();
    if (!store) { toast('状态层未加载'); return; }
    if (!values.title || !String(values.title).trim()) { toast('请填写必填项'); return; }
    var fields = {};
    (m.editFields || []).forEach(function (f) { if (values[f.key] != null) fields[f.label] = values[f.key]; });
    if (item) {
      var patch = { title: values.title, fields: Object.assign({}, item.fields || {}, fields), updated: '刚刚', stage: values.stage || item.stage };
      if (values.stage) patch.stageKind = kindOf(values.stage);
      store.updateRow(m.id, item.id, patch);
      store.addRecord(m.id, item.id, '编辑保存 · ' + now(), values.note || '');
      toast('已保存，记录已留痕');
      location.hash = '#/m/' + m.id + '/d/' + encodeURIComponent(item.id) + '/overview';
    } else {
      var row = {
        id: store.uid('n'), title: values.title, owner: values.owner || '',
        stage: values.stage || '待立项', stageKind: kindOf(values.stage || '待立项'),
        source: values.source || '手动新建', heat: values.heat || '—',
        updated: '刚刚', progress: 0, plays: 0,
        subtitle: '手动新建 · ' + now(),
        fields: Object.assign({ '创建时间': now() }, fields),
        metrics: [], checks: [], records: [{ title: '新建条目', time: now(), desc: values.note || '' }], files: []
      };
      store.addRow(m.id, row);
      toast('已新建，数据已保存到本机');
      location.hash = '#/m/' + m.id + '/d/' + encodeURIComponent(row.id) + '/overview';
    }
  }

  function exportMarkdown(m, item) {
    var lines = [];
    lines.push('# ' + (item ? item.title : (m.title || m.name)));
    lines.push('');
    lines.push('> 导出时间：' + now());
    lines.push('');
    if (item) {
      lines.push('## 基本信息');
      Object.keys(item.fields || {}).forEach(function (k) { lines.push('- **' + k + '**：' + (item.fields[k] || '—')); });
      lines.push('');
      if (item.metrics && item.metrics.length) {
        lines.push('## 关键指标');
        item.metrics.forEach(function (x) { lines.push('- ' + x.label + '：' + x.value); });
        lines.push('');
      }
      if (item.records && item.records.length) {
        lines.push('## 处理记录');
        item.records.forEach(function (r) { lines.push('- ' + r.time + ' · ' + r.title + (r.desc ? '（' + r.desc + '）' : '')); });
        lines.push('');
      }
      if (item.text) { lines.push('## 正文'); lines.push(''); lines.push(item.text); }
    } else if (m.table && m.table.rows) {
      lines.push('## ' + (m.table.title || '明细'));
      lines.push('');
      (m.table.columns || []).forEach(function (c) {
        lines.push('- ' + c.label + '：' + m.table.rows.length + ' 条');
      });
      lines.push('');
      lines.push('| 标题 | 状态 | 更新 |');
      lines.push('|---|---|---|');
      m.table.rows.slice(0, 30).forEach(function (r) {
        lines.push('| ' + String(r.title || '').replace(/\|/g, '／') + ' | ' + (r.stage || r.status || '—') + ' | ' + (r.updated || '—') + ' |');
      });
    }
    var ok = g.WBProduce.download((item ? item.title : (m.title || m.name)) + '_' + stamp8(), lines.join('\n'));
    toast(ok ? '已下载 Markdown 文件' : '下载失败，请检查浏览器下载权限');
  }
  function stamp8() {
    var d = new Date(), p = function (n) { return String(n).padStart(2, '0'); };
    return '' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate());
  }

  function openDrawerForm(title, fields, onSave) {
    var html = C.form(fields, {}, '确认');
    if (g.WBApp) g.WBApp.drawer(title, html);
    var body = document.getElementById('wbDrawerBody');
    if (!body) return;
    var btn = body.querySelector('[data-act="save"]');
    if (btn) {
      btn.setAttribute('data-act', 'drawer-save');
      btn.onclick = function () {
        var vals = collectForm(body);
        if (onSave(vals) !== false) g.WBApp.closeDrawer();
      };
    }
    var cancel = body.querySelector('[data-act="cancel"]');
    if (cancel) cancel.onclick = function () { g.WBApp.closeDrawer(); };
  }

  /* ---------------- 路由解析 ---------------- */
  function parse(hash) {
    var h = (hash || '').replace(/^#\/?/, '');
    var seg = h.split('/').filter(function (s) { return s !== ''; });
    if (!seg.length) return { level: 1, modId: (DATA.modules[0] || {}).id };
    if (seg[0] !== 'm') return { level: 1, modId: (DATA.modules[0] || {}).id };
    var r = { modId: seg[1] };
    if (seg[2] === 'd') {
      r.itemId = decodeURIComponent(seg[3] || '');
      r.level = 2;
      if (seg[4]) { r.tabId = seg[4]; r.level = 3; }
      if (seg[5]) { r.action = seg[5]; r.level = 4; }
    } else if (seg[2] === 'new') {
      r.level = 4; r.action = 'create';
    } else if (seg[2] === 'all') {
      r.level = 1;
    }
    return r;
  }

  function crumbs(r, m, item, tab) {
    var out = [];
    if (DATA.meta && DATA.meta.crumbs !== false) out.push('<span class="wb-crumb is-link" data-crumb="#/m/' + (DATA.modules[0] || {}).id + '">' + esc(DATA.meta.shortTitle || DATA.meta.title) + '</span>');
    if (m) {
      out.push('<span class="wb-crumb-sep">/</span>');
      out.push('<span class="wb-crumb' + (r.level === 1 ? ' is-current' : ' is-link') + '"' + (r.level === 1 ? '' : ' data-crumb="#/m/' + m.id + '"') + '>' + esc(m.name) + '</span>');
    }
    if (item) {
      out.push('<span class="wb-crumb-sep">/</span>');
      out.push('<span class="wb-crumb' + (r.level === 2 ? ' is-current' : ' is-link') + '"' + (r.level === 2 ? '' : ' data-crumb="#/m/' + m.id + '/d/' + encodeURIComponent(item.id) + '"') + '>' + esc(item.title) + '</span>');
    }
    if (tab && r.level >= 3) {
      out.push('<span class="wb-crumb-sep">/</span>');
      out.push('<span class="wb-crumb' + (r.level === 3 ? ' is-current' : ' is-link') + '"' + (r.level === 3 ? '' : ' data-crumb="#/m/' + m.id + '/d/' + encodeURIComponent(item.id) + '/' + tab.id + '"') + '>' + esc(tab.name) + '</span>');
    }
    if (r.action && r.level === 4) {
      out.push('<span class="wb-crumb-sep">/</span>');
      out.push('<span class="wb-crumb is-current">' + (r.action === 'edit' ? '编辑' : r.action === 'audit' ? '审核' : '新建') + '</span>');
    }
    return out.join('');
  }

  function render() {
    var r = parse(location.hash);
    var m = mod(r.modId);
    if (!m) {
      document.getElementById('wbView').innerHTML = '<div class="wb-page">' + C.empty('模块不存在', '请从左侧导航选择') + '</div>';
      return;
    }
    var item = null;
    if (r.itemId && m.table) item = S().getRow(m.id, r.itemId);
    var tabs = m.detailTabs || [{ id: 'overview', name: '概览' }, { id: 'records', name: '记录' }, { id: 'files', name: '附件' }];
    var tab = null;
    if (item) tab = tabs.filter(function (t) { return t.id === r.tabId; })[0] || tabs[0];

    var html;
    if (r.itemId && !item) html = page(m.name, '条目不存在', '该条目可能已被删除或链接有误', [], C.empty('找不到这条记录', ''), { back: '#/m/' + m.id });
    else if (r.level === 4) html = renderAction(m, item, r.tabId, r.action);
    else if (r.level >= 2 && item) html = renderDetail(m, item, tab && tab.id);
    else html = renderModule(m);

    var view = document.getElementById('wbView');
    view.innerHTML = html;
    view.scrollTop = 0;
    document.getElementById('wbCrumbs').innerHTML = crumbs(r, m, item, tab);
    document.querySelectorAll('.wb-nav-item').forEach(function (a) {
      a.classList.toggle('is-active', a.getAttribute('data-mod') === m.id);
    });
    bindPageEvents(m, item, tab, r);
  }

  /* ---------------- 页面事件（真实操作） ---------------- */
  function bindPageEvents(m, item, tab, r) {
    var view = document.getElementById('wbView');

    view.querySelectorAll('[data-goto]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        if (e.target.closest('a[href]')) return;
        location.hash = el.getAttribute('data-goto');
      });
    });

    /* ---- 多格式适配：模式切换 / 参数 / 配置增删 ---- */
    view.querySelectorAll('[data-fmt-mode]').forEach(function (el) {
      el.addEventListener('click', function () {
        var id = el.getAttribute('data-fmt-mode');
        if (id === '__custom_new__') {
          var F = g.WBFormats;
          openDrawerForm('新建自定义格式', [
            { key: 'name', label: '格式名称', required: true, full: true, placeholder: '例：客户 API 格式' },
            { key: 'desc', label: '用途说明', type: 'textarea', full: true, placeholder: '说明这个格式对接哪个系统、字段含义…' }
          ], function (v) {
            if (!v.name) { toast('请填写格式名称'); return false; }
            var c = F.blank(v.name);
            c.desc = v.desc || '';
            if (!F.customSave(c)) { toast('保存失败，本机存储不可用'); return false; }
            state.fmtMode = c.id; state.fmtOut = null;
            toast('格式已创建，可增删字段与规则'); render(); return true;
          });
          return;
        }
        state.fmtMode = id;
        state.fmtOut = null;
        render();
      });
    });

    view.querySelectorAll('[data-fmt-param]').forEach(function (el) {
      el.addEventListener('change', function () {
        var F = g.WBFormats;
        var c = F.get(state.fmtMode);
        if (!c) return;
        var key = el.getAttribute('data-fmt-param');
        var val = el.value;
        if (!state.fmtParamOverride[c.id]) state.fmtParamOverride[c.id] = {};
        state.fmtParamOverride[c.id][key] = val;
        if (c.custom) {
          c.params.forEach(function (p) { if (p.key === key) p.value = val; });
          F.customSave(c);
          toast('参数已保存到本机');
        } else {
          toast('参数已调整（本次会话），保存为自定义格式可长期使用');
        }
        state.fmtOut = null;
        render();
      });
    });

    view.querySelectorAll('[data-fmt-add]').forEach(function (el) {
      el.addEventListener('click', function () {
        var F = g.WBFormats;
        var what = el.getAttribute('data-fmt-add');
        var c = F.get(state.fmtMode);
        if (!c || !c.custom) { toast('请先新建自定义格式'); return; }
        if (what === 'field') {
          openDrawerForm('新增字段', [
            { key: 'key', label: '字段键', required: true, placeholder: '例：customer' },
            { key: 'label', label: '显示名称', required: true, placeholder: '例：客户名称' },
            { key: 'type', label: '类型', type: 'select', options: F.TYPES.map(function (t) { return t.id; }) },
            { key: 'required', label: '是否必填', type: 'select', options: ['false', 'true'] },
            { key: 'hint', label: '说明', full: true }
          ], function (v) {
            if (!v.key || !v.label) { toast('字段键和名称必填'); return false; }
            c.fields.push({ key: v.key, label: v.label, type: v.type || 'text', required: v.required === 'true', hint: v.hint || '', width: 0 });
            c.output.include.push(v.key);
            F.customSave(c); toast('字段已添加'); state.fmtOut = null; render(); return true;
          });
        } else if (what === 'param') {
          openDrawerForm('新增参数', [
            { key: 'key', label: '参数键', required: true },
            { key: 'label', label: '显示名称', required: true },
            { key: 'type', label: '类型', type: 'select', options: ['text', 'number', 'boolean', 'select'] },
            { key: 'value', label: '默认值' },
            { key: 'hint', label: '说明', full: true }
          ], function (v) {
            if (!v.key || !v.label) { toast('参数键和名称必填'); return false; }
            c.params.push({ key: v.key, label: v.label, type: v.type || 'text', value: v.value, hint: v.hint || '' });
            F.customSave(c); toast('参数已添加'); state.fmtOut = null; render(); return true;
          });
        } else if (what === 'rule') {
          openDrawerForm('新增校验规则', [
            { key: 'field', label: '字段键', required: true, placeholder: '例：code' },
            { key: 'rule', label: '规则', type: 'select', options: F.RULES.map(function (r) { return r.id; }) },
            { key: 'value', label: '规则值', placeholder: 'min/max 填数字，pattern 填正则，enum 用 | 分隔' },
            { key: 'msg', label: '错误提示', required: true, full: true }
          ], function (v) {
            if (!v.field || !v.msg) { toast('字段键和提示必填'); return false; }
            var rule = { id: v.rule || 'required', msg: v.msg };
            if (v.value !== '') rule.value = v.value;
            c.validation.push({ field: v.field, rules: [rule] });
            F.customSave(c); toast('校验规则已添加'); state.fmtOut = null; render(); return true;
          });
        } else if (what === 'output') {
          openDrawerForm('编辑输出结构', [
            { key: 'envelope', label: '根键名', required: true, value: c.output.envelope },
            { key: 'include', label: '输出字段（逗号分隔）', required: true, full: true, value: (c.output.include || []).join(', ') },
            { key: 'rename', label: '改名映射 JSON', full: true, value: JSON.stringify(c.output.rename || {}) },
            { key: 'meta', label: '携带元信息', type: 'select', options: ['true', 'false'], value: String(!!c.output.meta) },
            { key: 'wrapValidation', label: '包裹校验结果', type: 'select', options: ['true', 'false'], value: String(!!c.output.wrapValidation) }
          ], function (v) {
            try {
              var rn = JSON.parse(v.rename || '{}');
              c.output = {
                envelope: v.envelope,
                include: v.include.split(',').map(function (x) { return x.trim(); }).filter(Boolean),
                rename: rn, meta: v.meta === 'true', wrapValidation: v.wrapValidation === 'true'
              };
              F.customSave(c); toast('输出结构已更新'); state.fmtOut = null; render(); return true;
            } catch (e) { toast('改名映射不是合法 JSON'); return false; }
          });
          var rnInput = document.querySelector('#wbDrawerBody [data-f="rename"]');
          if (rnInput) rnInput.style.minHeight = '100px';
        }
      });
    });

    view.querySelectorAll('[data-fmt-del]').forEach(function (el) {
      el.addEventListener('click', function () {
        var F = g.WBFormats;
        var c = F.get(state.fmtMode);
        if (!c || !c.custom) return;
        var type = el.getAttribute('data-fmt-del');
        var idx = Number(el.getAttribute('data-idx'));
        var list = type === 'field' ? c.fields : type === 'param' ? c.params : c.validation;
        if (!list || !list[idx]) return;
        var removed = list.splice(idx, 1)[0];
        if (type === 'field') {
          c.output.include = (c.output.include || []).filter(function (k) { return k !== removed.key; });
        }
        F.customSave(c); toast('已删除'); state.fmtOut = null; render();
      });
    });

    view.querySelectorAll('[data-tpl]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.tpl = el.getAttribute('data-tpl');
        state.pvals = {};
        state.output = null;
        render();
      });
    });

    view.querySelectorAll('[data-out]').forEach(function (el) {
      el.addEventListener('click', function () {
        var o = S().outputs().filter(function (x) { return String(x.id) === String(el.getAttribute('data-out')); })[0];
        if (!o) return;
        openDrawerForm('产出预览 · ' + o.title, [
          { key: 'content', label: '内容', type: 'textarea', full: true, value: o.text }
        ], function () { return true; });
        var ta = document.querySelector('#wbDrawerBody [data-f="content"]');
        if (ta) { ta.setAttribute('readonly', 'readonly'); ta.style.minHeight = '420px'; }
      });
    });

    view.querySelectorAll('[data-chip]').forEach(function (el) {
      el.addEventListener('click', function () { state.chip = Number(el.getAttribute('data-chip')); render(); });
    });

    var filter = view.querySelector('#wbFilter');
    if (filter) {
      var t;
      filter.addEventListener('input', function (e) {
        clearTimeout(t);
        t = setTimeout(function () {
          state.q = filter.value;
          var pos = filter.selectionStart;
          render();
          var f2 = document.getElementById('wbFilter');
          if (f2) { f2.focus(); f2.setSelectionRange(pos, pos); }
        }, 220);
      });
      filter.value = state.q;
    }

    view.querySelectorAll('[data-act]').forEach(function (el) {
      el.addEventListener('click', function () {
        var act = el.getAttribute('data-act');
        var store = S();

        if (act.indexOf('fmt-') === 0) {
          var F = g.WBFormats;
          var cfg = fmtCurrent();
          var rec = item || ((m.table && m.table.rows) || [])[0] || {};
          if (!F || !cfg) { toast('格式引擎未加载'); return; }

          if (act === 'fmt-generate') {
            state.fmtOut = F.buildOutput(cfg, rec, rec);
            render();
            toast('已按「' + cfg.name + '」输出结构生成');
            return;
          }
          if (act === 'fmt-copy') {
            if (!state.fmtOut) { toast('请先生成 API 输出'); return; }
            toast(F && g.WBProduce.copy(JSON.stringify(state.fmtOut, null, 2)) ? '已复制到剪贴板' : '复制失败');
            return;
          }
          if (act === 'fmt-download') {
            if (!state.fmtOut) { toast('请先生成 API 输出'); return; }
            var fname = '格式输出_' + cfg.id + '_' + stamp8() + '.json';
            toast(g.WBProduce.download(fname, JSON.stringify(state.fmtOut, null, 2)) ? '已下载 JSON' : '下载失败');
            return;
          }
          if (act === 'fmt-save') {
            if (!state.fmtOut) { toast('请先生成 API 输出'); return; }
            store.addOutput({ title: '格式输出 · ' + cfg.name + ' · ' + (rec.title || ''), text: JSON.stringify(state.fmtOut, null, 2), tpl: 'format:' + cfg.id });
            toast('已存入产出库'); render(); return;
          }
          if (act === 'fmt-new') {
            openDrawerForm('新建自定义格式', [
              { key: 'name', label: '格式名称', required: true, full: true, placeholder: '例：客户 API 格式' },
              { key: 'desc', label: '用途说明', type: 'textarea', full: true, placeholder: '说明这个格式对接哪个系统、字段含义…' }
            ], function (v) {
              if (!v.name) { toast('请填写格式名称'); return false; }
              var c = F.blank(v.name);
              c.desc = v.desc || '';
              if (!F.customSave(c)) { toast('保存失败，本机存储不可用'); return false; }
              state.fmtMode = c.id; state.fmtOut = null;
              toast('格式已创建，可增删字段与规则'); render(); return true;
            });
            return;
          }
          if (act === 'fmt-import') {
            openDrawerForm('导入格式配置', [
              { key: 'json', label: '粘贴格式配置 JSON', type: 'textarea', full: true, placeholder: '把导出的配置全文粘贴到这里' }
            ], function (v) {
              try {
                var c = F.parse(v.json);
                c.custom = true; c.badge = '自定义';
                if (!F.customSave(c)) { toast('保存失败'); return false; }
                state.fmtMode = c.id; state.fmtOut = null;
                toast('格式配置已导入'); render(); return true;
              } catch (e) { toast('导入失败：' + e.message); return false; }
            });
            var ta = document.querySelector('#wbDrawerBody [data-f="json"]');
            if (ta) ta.style.minHeight = '320px';
            return;
          }
          if (act === 'fmt-export') {
            var ok = g.WBProduce.download('格式配置_' + cfg.id + '_' + stamp8() + '.json', F.stringify(cfg));
            toast(ok ? '已导出格式配置（JSON）' : '下载失败');
            return;
          }
          if (act === 'fmt-del-cfg') {
            if (!cfg.custom) { toast('内置格式不可删除'); return; }
            if (!confirm('确认删除自定义格式「' + cfg.name + '」？')) return;
            F.customDelete(cfg.id);
            state.fmtMode = 'ese'; state.fmtOut = null;
            toast('已删除'); render(); return;
          }
        }

        if (act === 'new') { location.hash = '#/m/' + m.id + '/new'; return; }

        if (act === 'save') {
          if (m.kind === 'form') {
            var cfg = collectForm(view);
            Object.keys(cfg).forEach(function (k) { store.setSetting(k, cfg[k]); });
            toast('设置已保存到本机');
            return;
          }
          applyForm(m, item, collectForm(view));
          return;
        }

        if (act === 'cancel') { history.back(); return; }

        if (act === 'delete') {
          if (!item) return;
          if (!confirm('确认删除「' + item.title + '」？此操作不可撤销。')) return;
          store.deleteRow(m.id, item.id);
          toast('已删除');
          location.hash = '#/m/' + m.id;
          return;
        }

        if (act === 'archive' || act === 'advance') {
          if (!item) return;
          var next = act === 'archive' ? '已归档' : '已完成';
          store.updateRow(m.id, item.id, { stage: next, stageKind: kindOf(next), progress: 100, updated: '刚刚' });
          store.addRecord(m.id, item.id, act === 'archive' ? '归档' : '推进到下一阶段', now());
          toast(act === 'archive' ? '已归档，记录已留痕' : '已推进到下一阶段');
          render();
          return;
        }

        if (act === 'add-record') {
          if (!item) return;
          openDrawerForm('新增记录 · ' + item.title, [
            { key: 'title', label: '记录标题', required: true, full: true, placeholder: '例：完成终审' },
            { key: 'desc', label: '说明', type: 'textarea', full: true, placeholder: '补充上下文…' }
          ], function (v) {
            if (!v.title) { toast('请填写记录标题'); return false; }
            store.addRecord(m.id, item.id, v.title, v.desc);
            toast('记录已添加');
            render();
            return true;
          });
          return;
        }

        if (act === 'upload') {
          openDrawerForm('登记附件', [
            { key: 'name', label: '文件名或链接', required: true, full: true, placeholder: '例：成片_final.mp4' },
            { key: 'meta', label: '规格说明', placeholder: '例：1920×1080 · 3:12' },
            { key: 'size', label: '类型', type: 'select', options: ['MP4', 'DOCX', 'XLSX', 'PNG', 'PDF', '链接'] }
          ], function (v) {
            if (!v.name) { toast('请填写文件名'); return false; }
            if (item) {
              var files = item.files || [];
              files.unshift({ name: v.name, meta: v.meta || '', size: v.size || '文件' });
              store.updateRow(m.id, item.id, { files: files, updated: '刚刚' });
              store.addRecord(m.id, item.id, '登记附件 · ' + v.name, v.meta || '');
            } else {
              toast('附件信息已记录（需先保存所属条目）');
            }
            toast('附件已登记');
            render();
            return true;
          });
          return;
        }

        if (act === 'export') { exportMarkdown(m, item); return; }

        if (act === 'export-all') {
          var ok = g.WBProduce.download('工作台数据备份_' + stamp8(), store.exportJSON());
          toast(ok ? '已导出全部数据（JSON）' : '下载失败');
          return;
        }

        if (act === 'import') {
          openDrawerForm('导入数据', [
            { key: 'json', label: '粘贴之前导出的 JSON', type: 'textarea', full: true, placeholder: '把导出的 JSON 全文粘贴到这里' }
          ], function (v) {
            try { store.importJSON(v.json); toast('导入成功'); render(); return true; }
            catch (e) { toast('导入失败：' + e.message); return false; }
          });
          var t2 = document.querySelector('#wbDrawerBody [data-f="json"]');
          if (t2) t2.style.minHeight = '320px';
          return;
        }

        if (act === 'reset') {
          if (!confirm('确认重置为示例数据？你新增和修改的内容将被清除。')) return;
          store.reset();
          toast('已重置为示例数据');
          render();
          return;
        }

        if (act === 'produce-run') {
          var P = g.WBProduce;
          var vals = collectForm(view);
          state.pvals = vals;
          var res = P.run(state.tpl, vals);
          if (!res) { toast('请先选择一个模板'); return; }
          state.output = res;
          render();
          toast('内容已生成，可复制或下载');
          return;
        }

        if (act === 'copy-out') {
          if (!state.output) return;
          toast(g.WBProduce.copy(state.output.text) ? '已复制到剪贴板' : '复制失败，请手动选择文本');
          return;
        }

        if (act === 'download-out') {
          if (!state.output) return;
          toast(g.WBProduce.download(state.output.title, state.output.text) ? '已下载 Markdown 文件' : '下载失败');
          return;
        }

        if (act === 'save-out') {
          if (!state.output) return;
          store.addOutput({ title: state.output.title, text: state.output.text, tpl: state.tpl });
          toast('已存入产出库');
          render();
          return;
        }
      });
    });
  }

  var Router = {
    init: function (data) {
      DATA = data;
      try {
        var fm = new URLSearchParams(location.search).get('fmt');
        if (fm) state.fmtMode = fm;
      } catch (e) { /* 老浏览器忽略 */ }
      state.chip = 0; state.q = ''; state.sortKey = null;
      var P = g.WBProduce;
      if (P && P.templates().length) state.tpl = P.templates()[0].id;
      window.addEventListener('hashchange', function () { state.q = ''; render(); });
      if (!location.hash) location.hash = '#/m/' + ((data.modules[0] || {}).id || 'home');
      render();
    },
    render: render,
    go: function (h) { location.hash = h; },
    getData: function () { return DATA; }
  };

  g.WBRouter = Router;
})(window);
