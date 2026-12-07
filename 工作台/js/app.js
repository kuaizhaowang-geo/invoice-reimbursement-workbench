/* ==========================================================================
   工作台引擎 · 应用外壳（导航、时钟、命令面板、抽屉、提示）
   ========================================================================== */
(function (g) {
  'use strict';

  var DATA = null;
  var cmdItems = [];
  var cmdSel = 0;

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  /* ---------------- Toast ---------------- */
  function toast(msg) {
    var root = $('wbToastRoot');
    if (!root) return;
    var el = document.createElement('div');
    el.className = 'wb-toast';
    el.textContent = msg;
    root.appendChild(el);
    setTimeout(function () {
      el.style.transition = 'opacity .22s, transform .22s';
      el.style.opacity = '0';
      el.style.transform = 'translateX(20px)';
      setTimeout(function () { el.remove(); }, 240);
    }, 2400);
  }

  /* ---------------- 导航 ---------------- */
  function renderNav() {
    var nav = $('wbNav');
    var groups = {};
    var order = [];
    DATA.modules.forEach(function (m) {
      var gname = m.group || '功能';
      if (!groups[gname]) { groups[gname] = []; order.push(gname); }
      groups[gname].push(m);
    });
    var html = order.map(function (gname) {
      return '<div class="wb-nav-group">' + esc(gname) + '</div>' +
        groups[gname].map(function (m) {
          return '<a class="wb-nav-item" href="#/m/' + m.id + '" data-mod="' + m.id + '" title="' + esc(m.name) + '">' +
            '<span class="wb-nav-ico">' + esc(m.icon || '◈') + '</span>' +
            '<span class="wb-nav-label">' + esc(m.name) + '</span>' +
            (m.badge != null ? '<span class="wb-nav-badge">' + esc(m.badge) + '</span>' : '') +
            '</a>';
        }).join('');
    }).join('');
    nav.innerHTML = html;
  }

  function renderBrand() {
    var meta = DATA.meta || {};
    $('wbLogo').textContent = meta.logo || '◈';
    $('wbTitle').textContent = meta.title || '工作台';
    $('wbSub').textContent = meta.subtitle || 'Workbench';
    document.title = (meta.title || '工作台') + (meta.titleSuffix ? ' · ' + meta.titleSuffix : '');
    var org = meta.org || {};
    $('wbAvatar').textContent = (org.name || '运').slice(0, 1);
    $('wbUserName').textContent = org.name || '运营者';
    $('wbUserRole').textContent = org.role || '管理员';
    $('wbHealth').innerHTML = (meta.health || []).map(function (h) {
      return '<div class="wb-health-row"><i class="wb-dot' + (h.warn ? ' warn' : '') + '"></i>' +
        '<span>' + esc(h.label) + '</span><span class="wb-health-val">' + esc(h.value) + '</span></div>';
    }).join('');
  }

  /* ---------------- 时钟 ---------------- */
  function tick() {
    var el = $('wbClock');
    if (!el) return;
    var d = new Date();
    var p = function (n) { return String(n).padStart(2, '0'); };
    el.textContent = d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + '  ' + p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
  }

  /* ---------------- 皮肤面板定位 ---------------- */
  function placePop(pop, anchor) {
    var r = anchor.getBoundingClientRect();
    var pad = 9;
    /* 面板约 190px 高：下方空间不足时向上弹，避免贴底按钮把面板挤出视口 */
    var ph = 200;
    var top = r.bottom + pad;
    if (top + ph > window.innerHeight - 8) top = Math.max(8, r.top - ph - pad);
    pop.style.top = top + 'px';
    pop.style.right = Math.max(14, window.innerWidth - r.right) + 'px';
    pop.style.left = 'auto';
  }

  function initSkinPop() {
    var pop = $('wbSkinPop');
    var btns = [$('wbSkinBtn'), $('wbSkinPicker')].filter(Boolean);
    btns.forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = pop.classList.contains('is-open');
        if (open) { pop.classList.remove('is-open'); return; }
        placePop(pop, b);
        pop.classList.add('is-open');
      });
    });
    document.addEventListener('click', function (e) {
      if (!pop.contains(e.target)) pop.classList.remove('is-open');
    });
  }

  /* ---------------- 命令面板 ---------------- */
  function buildCmdIndex() {
    cmdItems = [];
    DATA.modules.forEach(function (m) {
      cmdItems.push({ icon: m.icon || '◈', label: '前往 · ' + m.name, kind: m.group || '模块', to: '#/m/' + m.id });
      (m.table && m.table.rows || []).slice(0, 12).forEach(function (r) {
        cmdItems.push({ icon: '›', label: r.title, kind: m.name, to: '#/m/' + m.id + '/d/' + encodeURIComponent(r.id) });
      });
    });
    ['切换下一套皮肤', '切换导航收起/展开', '回到首页', '作者与许可'].forEach(function (a) {
      cmdItems.push({ icon: '⌘', label: a, kind: '操作', act: a });
    });
  }

  function renderCmd(q) {
    var list = $('wbCmdList');
    var items = cmdItems.filter(function (c) {
      if (!q) return true;
      return (c.label + c.kind).toLowerCase().indexOf(q.toLowerCase()) >= 0;
    }).slice(0, 20);
    if (!items.length) { list.innerHTML = '<div class="wb-cmd-empty">没有匹配结果</div>'; return; }
    if (cmdSel >= items.length) cmdSel = 0;
    list.innerHTML = items.map(function (c, i) {
      return '<div class="wb-cmd-item' + (i === cmdSel ? ' is-sel' : '') + '" data-i="' + i + '">' +
        '<span class="wb-cmd-ico-s">' + esc(c.icon) + '</span>' +
        '<span>' + esc(c.label) + '</span>' +
        '<span class="wb-cmd-k">' + esc(c.kind) + '</span></div>';
    }).join('');
    list.querySelectorAll('[data-i]').forEach(function (el) {
      el.addEventListener('click', function () { runCmd(items[Number(el.getAttribute('data-i'))]); });
    });
    list._items = items;
  }

  function runCmd(c) {
    if (!c) return;
    closeCmd();
    if (c.to) { location.hash = c.to; return; }
    if (c.act === '切换下一套皮肤') g.WBTheme.next();
    else if (c.act === '切换导航收起/展开') toggleCollapse();
    else if (c.act === '回到首页') location.hash = '#/m/' + DATA.modules[0].id;
    else if (c.act === '作者与许可') showLicense();
  }

  function openCmd() {
    $('wbCmdOverlay').classList.add('is-open');
    var input = $('wbCmdInput');
    input.value = '';
    cmdSel = 0;
    renderCmd('');
    setTimeout(function () { input.focus(); }, 60);
  }
  function closeCmd() { $('wbCmdOverlay').classList.remove('is-open'); }

  function initCmd() {
    $('wbSearchBtn').addEventListener('click', openCmd);
    $('wbCmdBtn').addEventListener('click', openCmd);
    $('wbCmdOverlay').addEventListener('click', function (e) {
      if (e.target.id === 'wbCmdOverlay') closeCmd();
    });
    $('wbCmdInput').addEventListener('input', function (e) {
      cmdSel = 0;
      renderCmd(e.target.value);
    });
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openCmd();
      }
      var overlay = $('wbCmdOverlay');
      if (!overlay.classList.contains('is-open')) return;
      var items = $('wbCmdList')._items || [];
      if (e.key === 'Escape') closeCmd();
      else if (e.key === 'ArrowDown') { e.preventDefault(); cmdSel = Math.min(cmdSel + 1, items.length - 1); renderCmd($('wbCmdInput').value); $('wbCmdList')._items = items; }
      else if (e.key === 'ArrowUp') { e.preventDefault(); cmdSel = Math.max(cmdSel - 1, 0); renderCmd($('wbCmdInput').value); }
      else if (e.key === 'Enter') { e.preventDefault(); runCmd(items[cmdSel]); }
    });
  }

  /* ---------------- 折叠 ---------------- */
  function toggleCollapse() {
    var root = $('wbRoot');
    root.classList.toggle('is-collapsed');
    try { localStorage.setItem('wb.collapsed', root.classList.contains('is-collapsed') ? '1' : '0'); } catch (e) { }
  }

  /* ---------------- 抽屉 ---------------- */
  function drawer(title, html) {
    $('wbDrawerTitle').textContent = title || '详情';
    $('wbDrawerBody').innerHTML = html || '';
    $('wbDrawer').classList.add('is-open');
    $('wbDrawerMask').classList.add('is-open');
  }
  function closeDrawer() {
    $('wbDrawer').classList.remove('is-open');
    $('wbDrawerMask').classList.remove('is-open');
  }

  /* ---------------- 作者与许可 ---------------- */
  function licenseInfo() {
    var m = (DATA && DATA.meta) || {};
    var a = m.author || {};
    var saved = {};
    try { saved = JSON.parse(localStorage.getItem('wb.author') || '{}'); } catch (e) { }
    return {
      name: saved.name || a.name || '',
      github: saved.github || a.github || '',
      license: a.license || '个人自用免费 · 商业使用需授权',
      note: m.licenseNote || '个人自用免费；商业使用请联系作者获得授权。'
    };
  }
  function saveAuthor(o) {
    try { localStorage.setItem('wb.author', JSON.stringify(o)); } catch (e) { }
    renderLicense();
  }
  function renderLicense() {
    var el = $('wbLicenseText');
    if (!el) return;
    var info = licenseInfo();
    var who = info.name ? ('作者：' + info.name) : '作者待填写';
    el.textContent = who + ' · ' + info.license;
  }
  function showLicense() {
    var info = licenseInfo();
    var body = '<div class="wb-note" style="margin-bottom:14px">' + esc(info.note) + '</div>' +
      '<div class="wb-dl" style="grid-template-columns:1fr">' +
      '<div class="wb-dl-item"><div class="wb-dl-k">作者</div><div class="wb-dl-v">' + esc(info.name || '未填写') + '</div></div>' +
      '<div class="wb-dl-item"><div class="wb-dl-k">GitHub</div><div class="wb-dl-v">' + (info.github ? '<a href="' + esc(info.github) + '" target="_blank" rel="noopener" style="color:var(--brand)">' + esc(info.github) + '</a>' : '未填写') + '</div></div>' +
      '<div class="wb-dl-item"><div class="wb-dl-k">许可</div><div class="wb-dl-v">' + esc(info.license) + '</div></div>' +
      '</div>' +
      '<div style="margin-top:18px"><div class="wb-card-title" style="margin-bottom:12px">编辑署名信息</div>' +
      '<div class="wb-form" style="display:grid;grid-template-columns:1fr 1fr">' +
      '<div class="wb-field"><label class="wb-label">作者名字</label><input class="wb-input" data-f="name" value="' + esc(info.name) + '" placeholder="你的名字或团队名"></div>' +
      '<div class="wb-field"><label class="wb-label">GitHub 地址</label><input class="wb-input" data-f="github" value="' + esc(info.github) + '" placeholder="https://github.com/你的账号"></div>' +
      '</div><div class="wb-form-foot"><button class="wb-btn is-primary" id="wbAuthorSave">保存署名</button></div></div>';
    drawer('作者与开源许可', body);
    var btn = $('wbAuthorSave');
    if (btn) btn.addEventListener('click', function () {
      var name = document.querySelector('#wbDrawerBody [data-f="name"]').value.trim();
      var github = document.querySelector('#wbDrawerBody [data-f="github"]').value.trim();
      if (!name) { toast('请填写作者名字'); return; }
      saveAuthor({ name: name, github: github });
      closeDrawer();
      toast('署名已保存');
    });
  }
  function maybeAskAuthor() {
    var info = licenseInfo();
    if (info.name) return;
    setTimeout(function () {
      showLicense();
      toast('首次使用：请填写作者名字与 GitHub');
    }, 800);
  }

  /* ---------------- 启动 ---------------- */
  function boot() {
    /* ?static=1 关闭全部动画与过渡：用于截图、打印、低性能设备 */
    if (/[?&]static=1/.test(location.search)) document.documentElement.classList.add('is-static');
    DATA = g.WB_DATA || { meta: { title: '工作台' }, modules: [] };
    /* 状态层接管可变数据：localStorage 存档覆盖种子数据 */
    if (g.WBStore) DATA = g.WBStore.init(DATA);
    if (!DATA.modules || !DATA.modules.length) {
      $('wbView').innerHTML = '<div class="wb-page"><div class="wb-empty"><div class="wb-empty-ico">◌</div>' +
        '<div class="wb-empty-t">缺少数据</div><div class="wb-empty-d">请检查 js/data.js 是否存在并正确导出 window.WB_DATA</div></div></div>';
      return;
    }

    renderBrand();
    renderNav();
    g.WBTheme.init((DATA.meta || {}).skin || 'obsidian');
    initSkinPop();
    initCmd();

    renderLicense();
    var lb = $('wbLicenseBtn');
    if (lb) lb.addEventListener('click', showLicense);

    $('wbCollapse').addEventListener('click', toggleCollapse);
    $('wbDrawerClose').addEventListener('click', closeDrawer);
    $('wbDrawerMask').addEventListener('click', closeDrawer);
    $('wbBellBtn').addEventListener('click', function () {
      drawer('通知中心',
        '<div class="wb-timeline">' +
        ['审批待办：3 条新申请等待处理', '数据同步：昨日指标已入库', '风险提醒：1 项指标低于阈值']
          .map(function (t) {
            return '<div class="wb-tl-item"><div class="wb-tl-time">刚刚</div><div class="wb-tl-title">' + esc(t) + '</div></div>';
          }).join('') + '</div>');
    });

    try { if (localStorage.getItem('wb.collapsed') === '1') $('wbRoot').classList.add('is-collapsed'); } catch (e) { }

    g.WBRouter.init(DATA);
    buildCmdIndex();

    tick();
    setInterval(tick, 1000);
    maybeAskAuthor();

    document.addEventListener('click', function (e) {
      var crumb = e.target.closest('[data-crumb]');
      if (crumb) location.hash = crumb.getAttribute('data-crumb');
    });
  }

  g.WBApp = { toast: toast, drawer: drawer, closeDrawer: closeDrawer, openCmd: openCmd };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);
