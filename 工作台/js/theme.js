/* ==========================================================================
   工作台引擎 · 皮肤管理（5 套皮肤，localStorage 记忆）
   ========================================================================== */
(function (g) {
  'use strict';

  var SKINS = [
    { id: 'obsidian', name: '暗黑曜石', desc: '深空黑 + 荧光青绿', swatch: ['#080B0F', '#2EE6A8', '#38C7FF'] },
    { id: 'aurora', name: '极光深蓝', desc: '靛蓝夜空 + 紫青渐变', swatch: ['#070919', '#8B7CFF', '#35D6ED'] },
    { id: 'porcelain', name: '瓷白商务', desc: '冷白瓷面 + 宝石蓝', swatch: ['#F4F6FA', '#2563EB', '#0EA5E9'] },
    { id: 'jade', name: '青玉草绿', desc: '玉白底 + 品牌草绿', swatch: ['#F3F7F4', '#1F9D55', '#0FB5A0'] },
    { id: 'moss', name: '墨绿科技', desc: '墨绿黑底 + 荧光草绿', swatch: ['#0f1512', '#2ee6a6', '#39d98a'] }
  ];

  var KEY = 'wb.skin';

  function store(v) {
    try { if (v === undefined) return localStorage.getItem(KEY); localStorage.setItem(KEY, v); } catch (e) { return null; }
  }

  var Theme = {
    skins: SKINS,
    current: 'obsidian',

    init: function (fallback) {
      var saved = store();
      var def = fallback || 'obsidian';
      /* URL 参数优先：index.html?skin=aurora 可直接指定皮肤并记忆 */
      var q = (location.search.match(/[?&]skin=([\w-]+)/) || [])[1];
      if (q && SKINS.some(function (s) { return s.id === q; })) { Theme.apply(q, true); Theme.renderPicker(); return; }
      var valid = SKINS.some(function (s) { return s.id === saved; });
      Theme.apply(valid ? saved : def, true);
      Theme.renderPicker();
    },

    apply: function (id, silent) {
      if (!SKINS.some(function (s) { return s.id === id; })) id = 'obsidian';
      Theme.current = id;
      document.documentElement.setAttribute('data-skin', id);
      store(id);
      Theme.syncPicker();
      if (!silent && g.WBApp && g.WBApp.toast) {
        var s = SKINS.filter(function (x) { return x.id === id; })[0];
        g.WBApp.toast('已切换皮肤：' + s.name);
      }
    },

    next: function () {
      var i = SKINS.findIndex(function (s) { return s.id === Theme.current; });
      Theme.apply(SKINS[(i + 1) % SKINS.length].id);
    },

    renderPicker: function () {
      var list = document.getElementById('wbSkinList');
      if (!list) return;
      list.innerHTML = SKINS.map(function (s) {
        return '<button class="wb-skin-opt" data-skin-id="' + s.id + '" title="' + s.desc + '">' +
          '<div class="wb-skin-swatch">' + s.swatch.map(function (c) {
            return '<i style="background:' + c + '"></i>';
          }).join('') + '</div>' +
          '<div class="wb-skin-name">' + s.name + '</div></button>';
      }).join('');
      list.querySelectorAll('[data-skin-id]').forEach(function (b) {
        b.addEventListener('click', function () { Theme.apply(b.getAttribute('data-skin-id')); });
      });
      Theme.syncPicker();
    },

    syncPicker: function () {
      var list = document.getElementById('wbSkinList');
      if (!list) return;
      list.querySelectorAll('[data-skin-id]').forEach(function (b) {
        b.classList.toggle('is-on', b.getAttribute('data-skin-id') === Theme.current);
      });
    }
  };

  g.WBTheme = Theme;
})(window);
