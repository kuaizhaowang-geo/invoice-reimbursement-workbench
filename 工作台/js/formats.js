/* ==========================================================================
   工作台引擎 · 多格式适配模块
   目标：同一份底层数据，用不同格式配置渲染成 ESE / 网页 / 手机 / 自定义视图
   设计原则：
     1. 数据层统一：所有模式共用 record.values，切换模式不改动数据
     2. 配置层独立：每种格式有独立的 layout / fields / params / validation / output
     3. 可扩展：register() 注册新格式；自定义格式存本机并可导入导出 JSON
     4. 可复用：格式配置是纯 JSON，导出后可在任意工作台导入
   ========================================================================== */
(function (g) {
  'use strict';

  var CUSTOM_KEY = 'wb.formats.custom';

  /* ---------------- 统一字段类型（数据层兼容契约） ---------------- */
  var TYPES = [
    { id: 'text', name: '单行文本' },
    { id: 'textarea', name: '多行文本' },
    { id: 'number', name: '数字' },
    { id: 'select', name: '选项' },
    { id: 'date', name: '日期' },
    { id: 'boolean', name: '布尔' }
  ];

  var RULES = [
    { id: 'required', name: '必填', hint: '值不能为空' },
    { id: 'number', name: '数字', hint: '必须是数字' },
    { id: 'min', name: '最小值', hint: '数字/长度下限，配合 value 使用' },
    { id: 'max', name: '最大值', hint: '数字/长度上限，配合 value 使用' },
    { id: 'pattern', name: '正则', hint: '正则表达式字符串，如 ^[A-Z]{2}-' },
    { id: 'enum', name: '枚举', hint: '用 | 分隔的候选值，如 待处理|进行中|已完成' }
  ];

  /* ---------------- 三套内置格式预设 ----------------
     说明：ESE 是一套「紧凑结构化视图」预设，字段/参数/规则全部是配置，
     若接入方有具体 ESE 规范，直接改这个配置对象即可，无需改引擎代码。
  -------------------------------------------------- */
  var BUILTINS = [
    {
      id: 'ese',
      name: 'ESE 格式',
      icon: '▤',
      badge: '内置',
      desc: '紧凑结构化视图：定宽列、等宽数字、状态编码，适合系统对接与批量核对。',
      layout: {
        kind: 'compact',
        cols: 4,
        rowDensity: 'dense',
        showCode: true,
        showIndex: true,
        frame: 'terminal'
      },
      fields: [
        { key: 'code', label: '业务编码', type: 'text', width: 150, required: true, hint: '系统唯一标识' },
        { key: 'title', label: '名称', type: 'text', width: 220, required: true },
        { key: 'owner', label: '责任人', type: 'text', width: 100 },
        { key: 'qty', label: '数量', type: 'number', width: 90, align: 'right' },
        { key: 'amount', label: '金额', type: 'number', width: 120, align: 'right' },
        { key: 'status', label: '状态', type: 'select', width: 110, options: ['待处理', '进行中', '已完成'] },
        { key: 'updated', label: '更新时间', type: 'date', width: 130 }
      ],
      params: [
        { key: 'pageSize', label: '每页条数', type: 'number', value: 20, min: 1, max: 200, hint: '单次返回记录数' },
        { key: 'dateFormat', label: '日期格式', type: 'select', value: 'YYYY-MM-DD', options: ['YYYY-MM-DD', 'YYYY/MM/DD', '时间戳'] },
        { key: 'zeroFill', label: '数字补零', type: 'boolean', value: true, hint: '金额固定两位小数' }
      ],
      validation: [
        { field: 'code', rules: [{ id: 'required', msg: '业务编码不能为空' }, { id: 'pattern', value: '^[A-Z]{2}-', msg: '编码需以两位大写字母加短横线开头' }] },
        { field: 'qty', rules: [{ id: 'number', msg: '数量必须是数字' }, { id: 'min', value: 0, msg: '数量不能为负' }] },
        { field: 'amount', rules: [{ id: 'number', msg: '金额必须是数字' }] },
        { field: 'status', rules: [{ id: 'enum', value: '待处理|进行中|已完成', msg: '状态值不在允许范围内' }] }
      ],
      output: {
        envelope: 'records',
        include: ['code', 'title', 'owner', 'qty', 'amount', 'status', 'updated'],
        rename: { code: 'bizCode', qty: 'quantity' },
        meta: true,
        wrapValidation: true
      }
    },
    {
      id: 'web',
      name: '网页格式',
      icon: '◈',
      badge: '内置',
      desc: '宽屏卡片 + 数据表格：适合桌面端阅读、筛选与操作，支持鼠标悬停反馈。',
      layout: {
        kind: 'card-table',
        cols: 3,
        rowDensity: 'comfortable',
        showCode: false,
        showIndex: false,
        frame: 'browser'
      },
      fields: [
        { key: 'title', label: '名称', type: 'text', width: 0, required: true },
        { key: 'code', label: '业务编码', type: 'text', width: 0 },
        { key: 'owner', label: '责任人', type: 'text', width: 0 },
        { key: 'amount', label: '金额', type: 'number', width: 0, align: 'right' },
        { key: 'status', label: '状态', type: 'select', width: 0, options: ['待处理', '进行中', '已完成'] },
        { key: 'updated', label: '更新时间', type: 'date', width: 0 },
        { key: 'note', label: '备注', type: 'textarea', width: 0 }
      ],
      params: [
        { key: 'columns', label: '列表列数', type: 'number', value: 3, min: 1, max: 6 },
        { key: 'hover', label: '悬停高亮', type: 'boolean', value: true },
        { key: 'pageSize', label: '每页条数', type: 'number', value: 12, min: 1, max: 100 }
      ],
      validation: [
        { field: 'title', rules: [{ id: 'required', msg: '名称不能为空' }] },
        { field: 'amount', rules: [{ id: 'number', msg: '金额必须是数字' }, { id: 'min', value: 0, msg: '金额不能为负' }] }
      ],
      output: {
        envelope: 'data',
        include: ['title', 'code', 'owner', 'amount', 'status', 'updated', 'note'],
        rename: {},
        meta: false,
        wrapValidation: false
      }
    },
    {
      id: 'mobile',
      name: '手机格式',
      icon: '▯',
      badge: '内置',
      desc: '单列卡片流：大触控区、关键字段优先、次要字段折叠，适合手机端浏览。',
      layout: {
        kind: 'card-list',
        cols: 1,
        rowDensity: 'comfortable',
        showCode: false,
        showIndex: false,
        frame: 'phone'
      },
      fields: [
        { key: 'title', label: '名称', type: 'text', width: 0, required: true, primary: true },
        { key: 'status', label: '状态', type: 'select', width: 0, options: ['待处理', '进行中', '已完成'], primary: true },
        { key: 'amount', label: '金额', type: 'number', width: 0, align: 'right', primary: true },
        { key: 'owner', label: '责任人', type: 'text', width: 0 },
        { key: 'updated', label: '更新时间', type: 'date', width: 0 },
        { key: 'code', label: '业务编码', type: 'text', width: 0 },
        { key: 'note', label: '备注', type: 'textarea', width: 0 }
      ],
      params: [
        { key: 'primaryCount', label: '首屏字段数', type: 'number', value: 3, min: 1, max: 6, hint: '其余字段折叠' },
        { key: 'fontScale', label: '字号倍率', type: 'number', value: 1, min: 0.8, max: 1.6 },
        { key: 'infinite', label: '上拉加载', type: 'boolean', value: true }
      ],
      validation: [
        { field: 'title', rules: [{ id: 'required', msg: '名称不能为空' }] },
        { field: 'amount', rules: [{ id: 'number', msg: '金额必须是数字' }] }
      ],
      output: {
        envelope: 'list',
        include: ['title', 'status', 'amount', 'owner', 'updated', 'code', 'note'],
        rename: {},
        meta: false,
        wrapValidation: false
      }
    }
  ];

  /* ---------------- 自定义格式：空白模板 ---------------- */
  function blankConfig(name) {
    return {
      id: 'custom-' + Date.now().toString(36),
      name: name || '自定义格式',
      icon: '✦',
      badge: '自定义',
      desc: 'API 对接用可配置格式：字段、参数、输出结构与校验规则均可定义。',
      custom: true,
      layout: { kind: 'json', cols: 2, rowDensity: 'normal', showCode: true, showIndex: false, frame: 'api' },
      fields: [
        { key: 'code', label: '业务编码', type: 'text', width: 0, required: true },
        { key: 'title', label: '名称', type: 'text', width: 0, required: true },
        { key: 'amount', label: '金额', type: 'number', width: 0 }
      ],
      params: [
        { key: 'endpoint', label: '接口地址', type: 'text', value: '/api/v1/records', hint: '仅作配置记录' },
        { key: 'method', label: '请求方法', type: 'select', value: 'POST', options: ['GET', 'POST', 'PUT', 'PATCH'] }
      ],
      validation: [
        { field: 'code', rules: [{ id: 'required', msg: '业务编码不能为空' }] }
      ],
      output: {
        envelope: 'data',
        include: ['code', 'title', 'amount'],
        rename: {},
        meta: true,
        wrapValidation: true
      }
    };
  }

  /* ---------------- 配置规范化：容错，保证可扩展 ---------------- */
  function normalize(cfg) {
    var c = JSON.parse(JSON.stringify(cfg || {}));
    c.id = c.id || 'custom-' + Date.now().toString(36);
    c.name = c.name || '未命名格式';
    c.icon = c.icon || '✦';
    c.desc = c.desc || '';
    c.custom = !!c.custom;
    c.layout = c.layout || {};
    c.layout.kind = c.layout.kind || 'json';
    c.layout.cols = c.layout.cols || 2;
    c.layout.rowDensity = c.layout.rowDensity || 'normal';
    c.layout.frame = c.layout.frame || 'api';
    c.fields = Array.isArray(c.fields) ? c.fields : [];
    c.params = Array.isArray(c.params) ? c.params : [];
    c.validation = Array.isArray(c.validation) ? c.validation : [];
    c.output = c.output || {};
    c.output.envelope = c.output.envelope || 'data';
    c.output.include = Array.isArray(c.output.include) ? c.output.include : c.fields.map(function (f) { return f.key; });
    c.output.rename = c.output.rename || {};
    c.output.meta = !!c.output.meta;
    c.output.wrapValidation = !!c.output.wrapValidation;
    return c;
  }

  function safeParse(text) {
    var o = JSON.parse(text);
    if (!o || typeof o !== 'object') throw new Error('配置必须是 JSON 对象');
    return normalize(o);
  }
  function safeStringify(cfg) { return JSON.stringify(normalize(cfg), null, 2); }

  /* ---------------- 自定义格式存取（走 store.settings） ---------------- */
  function customList() {
    try {
      var raw = localStorage.getItem(CUSTOM_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.map(normalize) : [];
    } catch (e) { return []; }
  }
  function customSave(cfg) {
    var arr = customList();
    var c = normalize(cfg);
    c.custom = true;
    c.badge = '自定义';
    var i = -1;
    arr.forEach(function (x, idx) { if (x.id === c.id) i = idx; });
    if (i >= 0) arr[i] = c; else arr.unshift(c);
    try { localStorage.setItem(CUSTOM_KEY, JSON.stringify(arr)); return c; }
    catch (e) { return null; }
  }
  function customDelete(id) {
    var arr = customList().filter(function (x) { return x.id !== id; });
    try { localStorage.setItem(CUSTOM_KEY, JSON.stringify(arr)); return true; }
    catch (e) { return false; }
  }
  function all() { return BUILTINS.concat(customList()); }
  function get(id) { return all().filter(function (c) { return c.id === id; })[0] || null; }

  /* ---------------- 校验引擎 ---------------- */
  function checkRule(rule, value) {
    var v = value == null ? '' : String(value);
    var ok = true;
    if (rule.id === 'required') ok = v.trim() !== '';
    else if (rule.id === 'number') ok = v === '' || !isNaN(Number(v));
    else if (rule.id === 'min') {
      if (v !== '') {
        var n = Number(rule.value);
        ok = !isNaN(Number(v)) && !isNaN(n) ? Number(v) >= n : v.length >= n;
      }
    } else if (rule.id === 'max') {
      if (v !== '') {
        var mx = Number(rule.value);
        ok = !isNaN(Number(v)) && !isNaN(mx) ? Number(v) <= mx : v.length <= mx;
      }
    } else if (rule.id === 'pattern') {
      if (v !== '') { try { ok = new RegExp(rule.value).test(v); } catch (e) { ok = false; } }
    } else if (rule.id === 'enum') {
      if (v !== '') ok = String(rule.value || '').split('|').map(function (s) { return s.trim(); }).indexOf(v) >= 0;
    }
    return ok ? null : (rule.msg || ('字段不满足规则：' + rule.id));
  }

  function validate(cfg, values) {
    var errs = [];
    (cfg.validation || []).forEach(function (group) {
      var val = (values || {})[group.field];
      (group.rules || []).forEach(function (rule) {
        var msg = checkRule(rule, val);
        if (msg) errs.push({ field: group.field, rule: rule.id, msg: msg });
      });
    });
    return errs;
  }

  /* ---------------- 输出结构生成（API 对接） ---------------- */
  function buildOutput(cfg, record, values) {
    var c = normalize(cfg);
    if (!values) values = (record && record.values) || record || {};
    var payload = {};
    (c.output.include || []).forEach(function (key) {
      var outKey = c.output.rename && c.output.rename[key] ? c.output.rename[key] : key;
      payload[outKey] = values[key] == null ? '' : values[key];
    });
    var result = {};
    result[c.output.envelope || 'data'] = payload;
    if (c.output.meta) {
      result.meta = {
        format: c.id,
        formatName: c.name,
        recordId: (record && record.id) || '',
        generatedAt: new Date().toISOString()
      };
    }
    if (c.output.wrapValidation) {
      var errs = validate(c, values);
      result.validation = { valid: errs.length === 0, errors: errs };
    }
    return result;
  }

  /* ---------------- 格式预览渲染 ---------------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch];
    });
  }
  function valText(f, v) {
    if (v == null || v === '') return '—';
    if (f.type === 'boolean') return v ? '是' : '否';
    return String(v);
  }
  function statusTag(v) {
    var k = /已完成/.test(v) ? 'ok' : /进行中/.test(v) ? 'brand' : /待处理/.test(v) ? 'warn' : '';
    return '<span class="wb-tag ' + k + '">' + esc(v) + '</span>';
  }

  function preview(cfg, record, opts) {
    opts = opts || {};
    var c = normalize(cfg);
    var values = (record && record.values) || record || {};
    var primaryN = 0;
    (c.params || []).forEach(function (p) { if (p.key === 'primaryCount') primaryN = Number(p.value) || 3; });
    var fields = c.fields.filter(function (f) {
      return !(c.output.include && c.output.include.length && c.output.include.indexOf(f.key) < 0);
    });

    var head = '<div class="wf-frame-head">' +
      '<span class="wf-dots"><i></i><i></i><i></i></span>' +
      '<span class="wf-frame-name">' + esc(c.name) + ' · ' + esc(c.layout.kind || 'view') + '</span>' +
      '<span class="wf-frame-badge">' + esc(c.badge || '格式') + '</span></div>';

    var body = '';

    if (c.layout.kind === 'compact') {
      body = '<div class="wf-compact">' +
        fields.map(function (f, i) {
          var v = values[f.key];
          var cls = f.align === 'right' ? ' is-num' : '';
          return '<div class="wf-compact-row' + (f.align === 'right' ? ' is-right' : '') + '">' +
            (c.layout.showIndex ? '<span class="wf-idx">' + String(i + 1).padStart(2, '0') + '</span>' : '') +
            '<span class="wf-compact-k">' + esc(f.label) + '</span>' +
            '<span class="wf-compact-v' + cls + '">' + (f.key === 'status' ? statusTag(v) : esc(valText(f, v))) + '</span>' +
            (c.layout.showCode ? '<span class="wf-code">' + esc(f.key) + '</span>' : '') +
            '</div>';
        }).join('') + '</div>';
    } else if (c.layout.kind === 'card-list') {
      var shown = 0;
      body = '<div class="wf-phone-body">' + fields.map(function (f) {
        var v = values[f.key];
        var isPrimary = f.primary || shown < primaryN;
        if (isPrimary) shown++;
        return '<div class="wf-phone-item' + (isPrimary ? ' is-primary' : ' is-secondary') + '">' +
          '<span class="wf-phone-k">' + esc(f.label) + '</span>' +
          '<span class="wf-phone-v">' + (f.key === 'status' ? statusTag(v) : esc(valText(f, v))) + '</span>' +
          '</div>';
      }).join('') + '</div>';
    } else if (c.layout.kind === 'json') {
      var out = buildOutput(c, record, values);
      body = '<pre class="wf-json">' + esc(JSON.stringify(out, null, 2)) + '</pre>';
    } else {
      body = '<div class="wf-web-grid">' + fields.map(function (f) {
        var v = values[f.key];
        return '<div class="wf-web-cell"><div class="wb-card-desc">' + esc(f.label) + '</div>' +
          '<div class="wf-web-val">' + (f.key === 'status' ? statusTag(v) : esc(valText(f, v))) + '</div></div>';
      }).join('') + '</div>';
    }

    var errs = validate(c, values);
    var foot = '<div class="wf-frame-foot">' +
      '<span>字段 ' + fields.length + ' · 输出键 ' + (c.output.include || []).length + '</span>' +
      (errs.length ? '<span class="wf-bad">校验 ' + errs.length + ' 项未通过</span>' : '<span class="wf-good">校验通过</span>') +
      '</div>';

    return '<div class="wf-frame is-' + esc(c.layout.frame || 'api') + '">' + head + body + foot + '</div>';
  }

  var Formats = {
    TYPES: TYPES,
    RULES: RULES,
    builtins: function () { return BUILTINS.map(normalize); },
    all: all,
    get: get,
    blank: blankConfig,
    normalize: normalize,
    customList: customList,
    customSave: customSave,
    customDelete: customDelete,
    validate: validate,
    buildOutput: buildOutput,
    preview: preview,
    stringify: safeStringify,
    parse: safeParse,
    register: function (cfg) {
      var c = normalize(cfg);
      c.badge = c.badge || '扩展';
      return customSave(c);
    }
  };

  g.WBFormats = Formats;
})(window);
