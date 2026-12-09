/* ==========================================================================
   登录 / 注册 / 退出 · 零依赖，localStorage 存档，未登录仅可见公开页
   ========================================================================== */
(function (g) {
  'use strict';

  var USERS_KEY = 'wb.auth.users';
  var SESSION_KEY = 'wb.auth.session';
  var DEF_USERS = [
    { user: '高老师 AI', pass: hash('123456'), role: '管理员', name: '高老师 AI' },
    { user: 'demo', pass: hash('demo123'), role: '普通用户', name: '报销专员' }
  ];

  function $(id) { return document.getElementById(id); }
  function hash(s) {
    var h = 5381, i = 0, str = String(s);
    for (; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) >>> 0;
    return 'h' + h.toString(36);
  }
  function readUsers() {
    try {
      var raw = JSON.parse(localStorage.getItem(USERS_KEY) || 'null');
      if (Array.isArray(raw) && raw.length) return raw;
    } catch (e) { }
    return DEF_USERS.slice();
  }
  function saveUsers(list) {
    try { localStorage.setItem(USERS_KEY, JSON.stringify(list)); } catch (e) { }
  }
  function session() {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); } catch (e) { return null; }
  }
  function lock() { document.documentElement.classList.add('wb-locked'); }
  function unlock() { document.documentElement.classList.remove('wb-locked'); }
  function toast(msg) {
    if (g.WBApp && g.WBApp.toast) g.WBApp.toast(msg);
  }

  function tab(which) {
    var login = $('wbAuthFormLogin'), reg = $('wbAuthFormReg');
    if (!login || !reg) return;
    login.style.display = which === 'login' ? '' : 'none';
    reg.style.display = which === 'reg' ? '' : 'none';
    var a = $('wbAuthTabLogin'), b = $('wbAuthTabReg');
    if (a) a.classList.toggle('is-active', which === 'login');
    if (b) b.classList.toggle('is-active', which === 'reg');
  }

  function enter(u, silent) {
    try { localStorage.setItem(SESSION_KEY, JSON.stringify(u)); } catch (e) { }
    unlock();
    var nameEl = $('wbUserName'), roleEl = $('wbUserRole');
    if (nameEl) nameEl.textContent = u.name || u.user;
    if (roleEl) roleEl.textContent = u.role || '普通用户';
    setAdminNav(u.role);
    /* 普通用户若停在管理端路由，立即踢回工作台，防止上一账号内容残留 */
    if (u.role !== '管理员' && (location.hash || '').indexOf('#/m/admin') === 0) {
      location.hash = '#/m/overview';
      if (g.WBApp && g.WBApp.toast) g.WBApp.toast('管理端仅管理员可访问');
    }
    if (!silent) toast('欢迎回来，' + (u.name || u.user));
  }
  /* 管理端入口由蓝图模块渲染，这里只按角色控制显隐 */
  function setAdminNav(role) {
    document.querySelectorAll('[data-mod="admin"]').forEach(function (a) {
      a.style.display = role === '管理员' ? '' : 'none';
    });
  }

  function onSubmit(which) {
    return function (e) {
      e.preventDefault();
      var p = which === 'login' ? $('wbAuthFormLogin') : $('wbAuthFormReg');
      var user = p.querySelector('[name=user]').value.trim();
      var pass = p.querySelector('[name=pass]').value;
      if (!user || !pass) { toast('账号和密码都要填'); return; }
      /* 有后端走 JWT 鉴权；file:// 双击时沿用本地账号，保证阶段一离线可用 */
      if (g.WBAPI && g.WBAPI.online) {
        var task = which === 'reg'
          ? g.WBAPI.register(user, pass, p.querySelector('[name=name]').value.trim())
          : g.WBAPI.login(user, pass);
        task.then(function (r) {
          if (!r || !r.ok || !r.data) { toast((r && r.msg) || '登录失败，请重试'); return; }
          enter(r.data.user);
          if (g.WBAPI.sync) g.WBAPI.sync();
          toast(which === 'reg' ? '注册成功，已自动登录' : '已连接后端，登录成功');
        });
        return;
      }
      var users = readUsers();
      if (which === 'reg') {
        var name = p.querySelector('[name=name]').value.trim() || user;
        if (users.some(function (u) { return u.user === user; })) { toast('账号已存在，请直接登录'); return; }
        users.push({ user: user, pass: hash(pass), role: '普通用户', name: name });
        saveUsers(users);
        toast('注册成功，已自动登录');
        enter({ user: user, name: name, role: '普通用户' });
      } else {
        var found = users.filter(function (u) { return u.user === user && u.pass === hash(pass); })[0];
        if (!found) { toast('账号或密码不对'); return; }
        enter(found);
      }
    };
  }

  function showGuide() {
    var box = $('wbAuthGuide');
    if (!box) return;
    var mods = (g.WB_DATA && g.WB_DATA.modules) || [];
    var guide = mods.filter(function (m) { return m.id === 'guide'; })[0];
    var items = (guide && guide.docs) || [
      { title: '快速开始', desc: '双击 index.html，注册账号后登录' },
      { title: '四级页面', desc: '模块 → 详情 → 子页 → 操作页，面包屑逐级可回' },
      { title: '数据说明', desc: '14 张有效票 / 6 张异常票，金额 12,282.50 元' }
    ];
    $('wbAuthGuideBody').innerHTML = items.map(function (d) {
      return '<div class="wb-auth-guide-item"><b>' + esc(d.title) + '</b><p>' + esc(d.desc) + '</p></div>';
    }).join('');
    box.classList.add('is-open');
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function addLogout() {
    var top = document.querySelector('.wb-top-right');
    if (!top || $('wbLogoutBtn')) return;
    var b = document.createElement('button');
    b.id = 'wbLogoutBtn';
    b.className = 'wb-icon-btn';
    b.title = '退出登录';
    b.textContent = '⇥';
    b.addEventListener('click', function () {
      try { localStorage.removeItem(SESSION_KEY); } catch (e) { }
      if (g.WBAPI && g.WBAPI.logout) g.WBAPI.logout();
      lock();
      tab('login');
      toast('已退出登录');
    });
    top.appendChild(b);
  }

  function addMenu() {
    var btn = $('wbMenuBtn'), mask = $('wbMenuMask'), root = $('wbRoot');
    if (!btn || !mask || !root) return;
    function close() { root.classList.remove('is-collapsed'); mask.classList.remove('is-open'); }
    btn.addEventListener('click', function () {
      var open = !root.classList.contains('is-collapsed');
      root.classList.toggle('is-collapsed', open);
      mask.classList.toggle('is-open', open);
    });
    mask.addEventListener('click', close);
    document.addEventListener('click', function (e) {
      if (e.target.closest('.wb-nav-item') && window.innerWidth <= 900) close();
    });
  }

  function init() {
    /* 作者署名保留「高老师 AI」，避免首次启动反复弹署名抽屉遮挡导航 */
    try {
      var author = JSON.parse(localStorage.getItem('wb.author') || '{}');
      if (!author.name) {
        author.name = '高老师 AI';
        localStorage.setItem('wb.author', JSON.stringify(author));
      }
    } catch (e) { }

    var f1 = $('wbAuthFormLogin'), f2 = $('wbAuthFormReg');
    if (f1) f1.addEventListener('submit', onSubmit('login'));
    if (f2) f2.addEventListener('submit', onSubmit('reg'));
    var t1 = $('wbAuthTabLogin'), t2 = $('wbAuthTabReg');
    if (t1) t1.addEventListener('click', function () { tab('login'); });
    if (t2) t2.addEventListener('click', function () { tab('reg'); });
    var gb = $('wbAuthGuideBtn'), gc = $('wbAuthGuideClose');
    if (gb) gb.addEventListener('click', showGuide);
    if (gc) gc.addEventListener('click', function () { $('wbAuthGuide').classList.remove('is-open'); });

    addLogout();
    addMenu();

    var s = session();
    if (s) {
      unlock();
      var nameEl = $('wbUserName'), roleEl = $('wbUserRole');
      if (nameEl) nameEl.textContent = s.name || s.user;
      if (roleEl) roleEl.textContent = s.role || '普通用户';
      setAdminNav(s.role);
      /* 后端模式：JWT 过期自动跳登录页；同时把后端数据同步进工作台 */
      if (g.WBAPI && g.WBAPI.online) {
        g.WBAPI.me().then(function (r) {
          if (r && r.ok && r.data && r.data.user) {
            enter(r.data.user, true);
            if (g.WBAPI.sync) g.WBAPI.sync();
          } else {
            try { localStorage.removeItem(SESSION_KEY); } catch (e) { }
            if (g.WBAPI.logout) g.WBAPI.logout();
            lock(); tab('login'); toast('登录已失效，请重新登录');
          }
        });
      }
    } else {
      lock();
      /* 未登录时压掉首次署名提示，避免盖住登录卡片 */
      setTimeout(function () {
        if (g.WBApp && g.WBApp.closeDrawer) g.WBApp.closeDrawer();
      }, 900);
    }
  }

  g.WBAuth = { lock: lock, unlock: unlock, session: session };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(window);
