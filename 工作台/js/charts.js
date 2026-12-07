/* ==========================================================================
   工作台引擎 · 零依赖 SVG 图表
   全部返回 HTML 字符串，颜色走 CSS 变量，自动跟随皮肤
   用法：WBC.line({data:[{label:'1月',value:12}...]})
   ========================================================================== */
(function (g) {
  'use strict';
  var _uid = 0;
  function uid(p) { return p + '_' + (++_uid); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function num(v) { var n = Number(v); return isNaN(n) ? 0 : n; }

  /* Catmull-Rom → 三次贝塞尔，得到平滑曲线 */
  function smoothPath(pts, tension) {
    if (!pts.length) return '';
    if (pts.length === 1) return 'M' + pts[0][0] + ',' + pts[0][1];
    var t = tension == null ? 0.36 : tension;
    var d = 'M' + pts[0][0].toFixed(2) + ',' + pts[0][1].toFixed(2);
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      var c1x = p1[0] + (p2[0] - p0[0]) * t / 2, c1y = p1[1] + (p2[1] - p0[1]) * t / 2;
      var c2x = p2[0] - (p3[0] - p1[0]) * t / 2, c2y = p2[1] - (p3[1] - p1[1]) * t / 2;
      d += 'C' + c1x.toFixed(2) + ',' + c1y.toFixed(2) + ' ' + c2x.toFixed(2) + ',' + c2y.toFixed(2) + ' ' + p2[0].toFixed(2) + ',' + p2[1].toFixed(2);
    }
    return d;
  }

  function axisLabels(data, every) {
    every = every || Math.ceil(data.length / 8);
    var out = [];
    for (var i = 0; i < data.length; i++) {
      if (i % every === 0 || i === data.length - 1) out.push('<span>' + esc(data[i].label) + '</span>');
    }
    return '<div class="wbc-axis">' + out.join('') + '</div>';
  }

  var WBC = {};

  /* ---------------- 折线 / 面积图 ---------------- */
  WBC.line = function (o) {
    o = o || {};
    var data = (o.data || []).map(function (d) { return { label: d.label, value: num(d.value) }; });
    if (!data.length) return '<div class="wb-empty"><div class="wb-empty-d">暂无数据</div></div>';
    var W = 800, H = 240, PAD_T = 14, PAD_B = 8;
    var vals = data.map(function (d) { return d.value; });
    var max = Math.max.apply(null, vals), min = Math.min.apply(null, vals);
    if (o.baseZero) min = Math.min(0, min);
    var span = (max - min) || 1;
    max = max + span * 0.14; min = min - span * 0.06;
    span = (max - min) || 1;
    var n = data.length;
    var pts = data.map(function (d, i) {
      var x = n === 1 ? W / 2 : (i / (n - 1)) * W;
      var y = PAD_T + (1 - (d.value - min) / span) * (H - PAD_T - PAD_B);
      return [x, y];
    });
    var path = smoothPath(pts);
    var area = path + 'L' + W + ',' + H + ' L0,' + H + ' Z';
    var gid = uid('wbcl'), aid = uid('wbca');
    var gridLines = '';
    for (var k = 0; k <= 3; k++) {
      var gy = PAD_T + (k / 3) * (H - PAD_T - PAD_B);
      gridLines += '<line x1="0" y1="' + gy.toFixed(1) + '" x2="' + W + '" y2="' + gy.toFixed(1) + '" style="stroke:var(--line-2);stroke-width:1;stroke-dasharray:3 5"/>';
    }
    var dots = '';
    if (o.dots !== false) {
      dots = pts.map(function (p, i) {
        return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3.2" style="fill:var(--panel);stroke:var(--brand);stroke-width:2"/>' +
          '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="8" style="fill:var(--brand);opacity:0" class="wbc-hit"><title>' +
          esc(data[i].label) + '：' + data[i].value + '</title></circle>';
      }).join('');
    }
    var svg =
      '<div class="wbc wbc-line">' +
      '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" class="wbc-svg" style="height:' + (o.height || 200) + 'px">' +
      '<defs>' +
      '<linearGradient id="' + gid + '" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0%" style="stop-color:var(--brand-2)"/><stop offset="100%" style="stop-color:var(--brand)"/></linearGradient>' +
      '<linearGradient id="' + aid + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" style="stop-color:var(--brand);stop-opacity:.30"/>' +
      '<stop offset="100%" style="stop-color:var(--brand);stop-opacity:0"/></linearGradient>' +
      '</defs>' + gridLines +
      '<path d="' + area + '" fill="url(#' + aid + ')"/>' +
      '<path d="' + path + '" fill="none" stroke="url(#' + gid + ')" stroke-width="2.4" stroke-linecap="round" vector-effect="non-scaling-stroke"/>' +
      dots + '</svg>' +
      (o.labels === false ? '' : axisLabels(data)) +
      '</div>';
    return svg;
  };

  /* ---------------- 柱状图 ---------------- */
  WBC.bar = function (o) {
    o = o || {};
    var data = (o.data || []).map(function (d) { return { label: d.label, value: num(d.value) }; });
    if (!data.length) return '<div class="wb-empty"><div class="wb-empty-d">暂无数据</div></div>';
    var max = Math.max.apply(null, data.map(function (d) { return d.value; })) || 1;
    var bars = data.map(function (d, i) {
      var h = Math.max(2, (d.value / max) * 100);
      var hl = (o.highlight != null && i === o.highlight);
      return '<div class="wbc-bar-col" title="' + esc(d.label) + '：' + d.value + '">' +
        '<div class="wbc-bar-wrap"><div class="wbc-bar-fill' + (hl ? ' is-hl' : '') + '" style="height:' + h + '%"></div></div>' +
        '<div class="wbc-bar-lb">' + esc(d.label) + '</div>' +
        '</div>';
    }).join('');
    return '<div class="wbc wbc-bar" style="height:' + (o.height || 200) + 'px">' + bars + '</div>';
  };

  /* ---------------- 环形图 ---------------- */
  WBC.donut = function (o) {
    o = o || {};
    var data = (o.data || []).filter(function (d) { return num(d.value) > 0; });
    if (!data.length) return '<div class="wb-empty"><div class="wb-empty-d">暂无数据</div></div>';
    var total = data.reduce(function (s, d) { return s + num(d.value); }, 0) || 1;
    var R = 54, C = 2 * Math.PI * R, off = 0;
    var colors = ['var(--brand)', 'color-mix(in srgb,var(--brand) 58%,var(--brand-2))', 'var(--brand-2)', 'var(--info)', 'var(--warn)', 'var(--danger)'];
    var segs = data.map(function (d, i) {
      var frac = num(d.value) / total;
      var len = frac * C;
      var seg = '<circle cx="70" cy="70" r="' + R + '" fill="none" stroke-width="15" stroke-linecap="butt" ' +
        'style="stroke:' + (d.color || colors[i % colors.length]) + '" ' +
        'stroke-dasharray="' + len.toFixed(2) + ' ' + (C - len).toFixed(2) + '" ' +
        'stroke-dashoffset="' + (-off).toFixed(2) + '" transform="rotate(-90 70 70)">' +
        '<title>' + esc(d.label) + '：' + num(d.value) + '（' + Math.round(frac * 100) + '%）</title></circle>';
      off += len;
      return seg;
    }).join('');
    var legend = data.map(function (d, i) {
      var pct = Math.round(num(d.value) / total * 100);
      return '<div class="wbc-lg-row"><i style="background:' + (d.color || colors[i % colors.length]) + '"></i>' +
        '<span class="wbc-lg-lb">' + esc(d.label) + '</span>' +
        '<span class="wbc-lg-v">' + pct + '%</span></div>';
    }).join('');
    return '<div class="wbc wbc-donut">' +
      '<div class="wbc-donut-chart"><svg viewBox="0 0 140 140" class="wbc-donut-svg">' +
      '<circle cx="70" cy="70" r="' + R + '" fill="none" stroke-width="15" style="stroke:var(--progress-bg)"/>' +
      segs + '</svg>' +
      '<div class="wbc-donut-c"><div class="wbc-donut-v">' + esc(o.centerValue != null ? o.centerValue : total) + '</div>' +
      '<div class="wbc-donut-k">' + esc(o.centerLabel || '合计') + '</div></div></div>' +
      '<div class="wbc-legend">' + legend + '</div></div>';
  };

  /* ---------------- 雷达图 ---------------- */
  WBC.radar = function (o) {
    o = o || {};
    var axes = o.axes || [];
    if (!axes.length) return '<div class="wb-empty"><div class="wb-empty-d">暂无数据</div></div>';
    var n = axes.length, CX = 130, CY = 108, R = 66;
    var max = o.max || Math.max.apply(null, axes.map(function (a) { return num(a.value); })) || 100;
    function pt(i, v) {
      var ang = (Math.PI * 2 * i / n) - Math.PI / 2;
      var r = (v / max) * R;
      return [CX + Math.cos(ang) * r, CY + Math.sin(ang) * r];
    }
    var rings = '';
    for (var k = 1; k <= 4; k++) {
      var poly = [];
      for (var i = 0; i < n; i++) { var p = pt(i, max * k / 4); poly.push(p[0].toFixed(1) + ',' + p[1].toFixed(1)); }
      rings += '<polygon points="' + poly.join(' ') + '" fill="none" style="stroke:var(--line);stroke-width:1"/>';
    }
    var spokes = axes.map(function (a, i) {
      var p = pt(i, max);
      return '<line x1="' + CX + '" y1="' + CY + '" x2="' + p[0].toFixed(1) + '" y2="' + p[1].toFixed(1) + '" style="stroke:var(--line);stroke-width:1"/>';
    }).join('');
    var shape = axes.map(function (a, i) { var p = pt(i, num(a.value)); return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
    var dots = axes.map(function (a, i) {
      var p = pt(i, num(a.value));
      return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3" style="fill:var(--brand)"/>';
    }).join('');
    var labels = axes.map(function (a, i) {
      var p = pt(i, max * 1.30);
      var anchor = Math.abs(p[0] - CX) < 8 ? 'middle' : (p[0] > CX ? 'start' : 'end');
      return '<text x="' + p[0].toFixed(1) + '" y="' + (p[1] + 3.5).toFixed(1) + '" text-anchor="' + anchor + '" ' +
        'style="fill:var(--ink-3);font-size:10.5px;font-weight:600">' + esc(a.label) + '</text>';
    }).join('');
    return '<div class="wbc wbc-radar"><svg viewBox="0 0 260 216" class="wbc-radar-svg">' +
      rings + spokes +
      '<polygon points="' + shape + '" style="fill:var(--brand-soft);stroke:var(--brand);stroke-width:1.8"/>' +
      dots + labels + '</svg></div>';
  };

  /* ---------------- 迷你趋势线 ---------------- */
  WBC.spark = function (vals, o) {
    o = o || {};
    vals = (vals || []).map(num);
    if (vals.length < 2) return '';
    var W = 90, H = 26, max = Math.max.apply(null, vals), min = Math.min.apply(null, vals);
    var span = (max - min) || 1;
    var pts = vals.map(function (v, i) { return [i / (vals.length - 1) * W, H - 3 - ((v - min) / span) * (H - 6)]; });
    var d = smoothPath(pts, 0.3);
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="wbc-spark" style="width:' + (o.width || 90) + 'px;height:' + (o.height || 26) + 'px">' +
      '<path d="' + d + '" fill="none" style="stroke:' + (o.color || 'var(--brand)') + ';stroke-width:1.8;stroke-linecap:round" vector-effect="non-scaling-stroke"/></svg>';
  };

  /* ---------------- 横向条 ---------------- */
  WBC.hbars = function (o) {
    o = o || {};
    var data = o.data || [];
    if (!data.length) return '<div class="wb-empty"><div class="wb-empty-d">暂无数据</div></div>';
    var max = Math.max.apply(null, data.map(function (d) { return num(d.value); })) || 1;
    var rows = data.map(function (d, i) {
      var w = (num(d.value) / max) * 100;
      return '<div class="wbc-hrow">' +
        '<div class="wbc-hlb">' + esc(d.label) + '</div>' +
        '<div class="wbc-htrack"><div class="wbc-hfill" style="width:' + w.toFixed(1) + '%;' +
        (d.color ? 'background:' + d.color : (i === 0 ? 'background:var(--grad-brand)' : '')) + '"></div></div>' +
        '<div class="wbc-hv">' + esc(d.display != null ? d.display : num(d.value)) + '</div>' +
        '</div>';
    }).join('');
    return '<div class="wbc wbc-hbars">' + rows + '</div>';
  };

  /* ---------------- 热力格子 ---------------- */
  WBC.heat = function (o) {
    o = o || {};
    var weeks = o.weeks || 16, days = 7, data = o.data || [];
    var max = Math.max.apply(null, data.map(function (v) { return num(v); })) || 1;
    var cells = '';
    for (var i = 0; i < weeks * days; i++) {
      var v = num(data[i]);
      var a = v === 0 ? 0 : 0.14 + (v / max) * 0.86;
      var bg = v === 0 ? 'var(--progress-bg)' : 'color-mix(in srgb, var(--brand) ' + Math.round(a * 100) + '%, transparent)';
      cells += '<i class="wbc-heat-c" style="background:' + bg + '" title="' + (o.tipPrefix || '') + v + '"></i>';
    }
    return '<div class="wbc wbc-heat" style="grid-template-columns:repeat(' + weeks + ',1fr)">' + cells + '</div>';
  };

  g.WBC = WBC;
})(window);
