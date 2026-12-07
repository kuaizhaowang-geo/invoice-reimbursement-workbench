/* ==========================================================================
   工作台引擎 · 内容产出器
   填表单 → 生成真实结构化内容（Markdown）→ 保存为条目 / 复制 / 下载
   零依赖、离线可用；模板可按需增删，不影响引擎
   ========================================================================== */
(function (g) {
  'use strict';

  function pad(n) { return String(n).padStart(2, '0'); }
  function stamp() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function v(o, k, def) { var x = o && o[k]; return (x == null || x === '') ? (def || '') : String(x); }

  /* ---------------- 生成模板 ----------------
     每个模板：id / name / icon / desc / fields / build(values) -> {title, text}
     ------------------------------------------ */
  var TPL = [
    {
      id: 'script', name: '口播脚本', icon: '✎',
      desc: '按黄金结构产出可直接念的口播稿：钩子 → 痛点 → 方法 → 行动',
      fields: [
        { key: 'topic', label: '主题', required: true, full: true, placeholder: '例：AI 剪辑到底能省多少时间' },
        { key: 'audience', label: '目标人群', placeholder: '例：短视频创作者' },
        { key: 'scene', label: '核心场景', placeholder: '例：一个人日更 3 条' },
        { key: 'length', label: '时长', type: 'select', options: ['60 秒', '90 秒', '3 分钟', '5 分钟'] },
        { key: 'tone', label: '语气', type: 'select', options: ['干货直给', '轻松口语', '专业严谨'] },
        { key: 'points', label: '关键要点', type: 'textarea', full: true, placeholder: '一行一个要点，例：\n实测 12 组对照\n省下 60% 剪辑时间\n但脚本环节不能省' }
      ],
      build: function (x) {
        var topic = v(x, 'topic', '这个话题');
        var aud = v(x, 'audience', '正在看这条视频的你');
        var scene = v(x, 'scene', '日常创作');
        var len = v(x, 'length', '90 秒');
        var tone = v(x, 'tone', '干货直给');
        var pts = v(x, 'points', '要点一\n要点二\n要点三').split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean);
        if (!pts.length) pts = ['要点一', '要点二', '要点三'];
        var ticks = { '60 秒': '00:00-00:58', '90 秒': '00:00-01:28', '3 分钟': '00:00-02:55', '5 分钟': '00:00-04:55' };
        var t = [];
        t.push('# 口播脚本 · ' + topic);
        t.push('');
        t.push('> 目标人群：' + aud + '　|　时长：' + len + '　|　语气：' + tone + '　|　生成日期：' + stamp());
        t.push('');
        t.push('## 一、开场钩子（前 3 秒）');
        t.push('');
        t.push('「你有没有发现，' + scene + '的时候，最耗人的根本不是创作本身。」');
        t.push('');
        t.push('## 二、痛点共鸣');
        t.push('');
        t.push('很多人以为 ' + topic + ' 是个技术活，其实卡住我们的，往往是流程里那些重复、琐碎、又不得不做的环节。时间一点点被吃掉，最后真正用来创作的部分反而没剩多少。');
        t.push('');
        t.push('## 三、核心方法');
        t.push('');
        pts.forEach(function (p, i) {
          t.push('**' + (i + 1) + '. ' + p.replace(/^[-•\d.、\s]+/, '') + '**');
          t.push('');
          t.push('这一点在' + scene + '里尤其明显。先把这一步固定成标准动作，再谈优化，顺序反过来就会事倍功半。');
          t.push('');
        });
        t.push('## 四、行动号召');
        t.push('');
        t.push('如果这条对你有用，先收藏，照着做一遍。做的过程里遇到卡点，评论区告诉我，下一条专门拆它。');
        t.push('');
        t.push('---');
        t.push('');
        t.push('**时长参考**：' + (ticks[len] || len) + '　|　**字数参考**：约 ' + (len === '60 秒' ? 220 : len === '90 秒' ? 320 : len === '3 分钟' ? 700 : 1100) + ' 字');
        return { title: '口播脚本 · ' + topic, text: t.join('\n') };
      }
    },
    {
      id: 'plan', name: '执行方案', icon: '▤',
      desc: '把目标拆成背景、目标、动作、排期、验收五段式方案',
      fields: [
        { key: 'goal', label: '目标', required: true, full: true, placeholder: '例：30 天内把完播率从 38% 提到 45%' },
        { key: 'background', label: '背景与现状', type: 'textarea', full: true, placeholder: '现在是什么情况，问题出在哪' },
        { key: 'owner', label: '负责人', placeholder: '例：内容中心' },
        { key: 'weeks', label: '周期（周）', type: 'number' },
        { key: 'resource', label: '可用资源', placeholder: '例：2 人、1 套剪辑工具' }
      ],
      build: function (x) {
        var goal = v(x, 'goal', '达成目标');
        var bg = v(x, 'background', '当前处于起步阶段，流程尚未标准化。');
        var owner = v(x, 'owner', '负责人');
        var weeks = Number(v(x, 'weeks', '4')) || 4;
        var res = v(x, 'resource', '现有人力与工具');
        var t = [];
        t.push('# 执行方案 · ' + goal);
        t.push('');
        t.push('> 负责人：' + owner + '　|　周期：' + weeks + ' 周　|　制定日期：' + stamp());
        t.push('');
        t.push('## 一、背景与现状');
        t.push('');
        t.push(bg);
        t.push('');
        t.push('## 二、目标拆解');
        t.push('');
        t.push('**总目标**：' + goal);
        t.push('');
        t.push('| 阶段 | 关键结果 | 衡量方式 |');
        t.push('|---|---|---|');
        t.push('| 第 1 周 | 摸清基线、锁定问题 | 数据盘点表完成 |');
        t.push('| 第 2 周 | 跑通最小可行动作 | 小样本验证有结果 |');
        t.push('| 第 3 周 | 标准化并放大 | 流程文档沉淀 |');
        t.push('| 第 4 周 | 复盘固化 | 指标达标并写入规范 |');
        t.push('');
        t.push('## 三、关键动作');
        t.push('');
        t.push('1. **盘点基线**：把现有数据拉齐，找出波动最大的三个变量。');
        t.push('2. **小步验证**：每次只改一个变量，保留对照，避免结论混淆。');
        t.push('3. **固化流程**：验证有效的动作写成清单，谁来做都能复现。');
        t.push('4. **周期复盘**：每周固定回看指标，偏差超过阈值立即调整。');
        t.push('');
        t.push('## 四、资源与排期');
        t.push('');
        t.push('- 可用资源：' + res);
        t.push('- 总周期：' + weeks + ' 周，每周一次复盘');
        t.push('');
        t.push('## 五、验收标准');
        t.push('');
        t.push('- [ ] 目标指标达到预期');
        t.push('- [ ] 流程文档已沉淀');
        t.push('- [ ] 复盘记录已归档');
        return { title: '执行方案 · ' + goal, text: t.join('\n') };
      }
    },
    {
      id: 'checklist', name: '检查清单', icon: '✓',
      desc: '针对某个场景生成逐项可勾选的验收清单',
      fields: [
        { key: 'scene', label: '场景', required: true, full: true, placeholder: '例：视频发布前检查' },
        { key: 'items', label: '检查项', type: 'textarea', full: true, placeholder: '一行一个，例：\n封面是否清晰\n标题是否含关键词' },
        { key: 'owner', label: '执行人', placeholder: '例：运营' }
      ],
      build: function (x) {
        var scene = v(x, 'scene', '发布前检查');
        var owner = v(x, 'owner', '执行人');
        var items = v(x, 'items', '内容是否完整\n格式是否正确\n是否已校对\n授权是否齐全').split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean);
        var t = [];
        t.push('# 检查清单 · ' + scene);
        t.push('');
        t.push('> 执行人：' + owner + '　|　日期：' + stamp());
        t.push('');
        items.forEach(function (it, i) {
          t.push('- [ ] **' + (i + 1) + '. ' + it.replace(/^[-•\d.、\s]+/, '') + '**');
        });
        t.push('');
        t.push('---');
        t.push('');
        t.push('共 ' + items.length + ' 项，全部勾选后方可进入下一环节。');
        return { title: '检查清单 · ' + scene, text: t.join('\n') };
      }
    },
    {
      id: 'titles', name: '标题矩阵', icon: '✦',
      desc: '按同一主题批量产出多风格标题，便于 A/B 测试',
      fields: [
        { key: 'topic', label: '主题', required: true, full: true, placeholder: '例：AI 剪辑实测' },
        { key: 'platform', label: '平台', type: 'select', options: ['抖音', '小红书', '视频号', 'B 站', '公众号'] },
        { key: 'n', label: '每组条数', type: 'number' }
      ],
      build: function (x) {
        var topic = v(x, 'topic', '这个主题');
        var pf = v(x, 'platform', '抖音');
        var n = Math.max(3, Math.min(10, Number(v(x, 'n', '5')) || 5));
        var patterns = [
          ['数字型', '{t}：{n} 个方法，第 {m} 个最有用'],
          ['悬念型', '{t}，结果和想的不一样'],
          ['对比型', '别人讲 {t} 的功能，我实测的是耗时'],
          ['痛点型', '为什么你的 {t} 总做不好？'],
          ['行动型', '照着做：{t} 的完整流程'],
          ['身份型', '做了 3 年 {t}，这几条是真心话'],
          ['避坑型', '{t} 前先看这条，少走弯路'],
          ['结果型', '用 {t}，我把效率提上去了'],
          ['清单型', '{t} 自查清单（建议收藏）'],
          ['问答型', '{t} 到底值不值得做？']
        ];
        var t = [];
        t.push('# 标题矩阵 · ' + topic);
        t.push('');
        t.push('> 平台：' + pf + '　|　日期：' + stamp());
        t.push('');
        t.push('| 风格 | 标题 |');
        t.push('|---|---|');
        for (var i = 0; i < n; i++) {
          var p = patterns[i % patterns.length];
          var title = p[1].replace(/\{t\}/g, topic).replace(/\{n\}/g, String(n)).replace(/\{m\}/g, String(Math.max(1, i)));
          t.push('| ' + p[0] + ' | ' + title + ' |');
        }
        t.push('');
        t.push('---');
        t.push('');
        t.push('建议：同主题准备 2 组不同风格，发布后 24 小时看 click-through，留下表现好的那一组。');
        return { title: '标题矩阵 · ' + topic, text: t.join('\n') };
      }
    },
    {
      id: 'review', name: '复盘报告', icon: '◫',
      desc: '按数据、归因、结论、下步四段生成结构化复盘',
      fields: [
        { key: 'period', label: '复盘周期', required: true, placeholder: '例：2026 年第 48 周' },
        { key: 'good', label: '做得好的', type: 'textarea', full: true, placeholder: '一行一个' },
        { key: 'bad', label: '做得不好的', type: 'textarea', full: true, placeholder: '一行一个' },
        { key: 'next', label: '下一步动作', type: 'textarea', full: true, placeholder: '一行一个' }
      ],
      build: function (x) {
        var period = v(x, 'period', '本期');
        var lines = function (s, def) {
          var a = v(x, s, def).split(/\n+/).map(function (z) { return z.trim(); }).filter(Boolean);
          return a.length ? a : [def];
        };
        var t = [];
        t.push('# 复盘报告 · ' + period);
        t.push('');
        t.push('> 复盘日期：' + stamp());
        t.push('');
        t.push('## 一、本期数据');
        t.push('');
        t.push('| 指标 | 本期 | 上期 | 变化 |');
        t.push('|---|---|---|---|');
        t.push('| 产出量 | — | — | — |');
        t.push('| 核心指标 | — | — | — |');
        t.push('');
        t.push('> 提示：把真实数字填进来，复盘才有意义。');
        t.push('');
        t.push('## 二、做得好的');
        t.push('');
        lines('good', '流程比上期顺').forEach(function (s, i) { t.push((i + 1) + '. ' + s.replace(/^[-•\d.、\s]+/, '')); });
        t.push('');
        t.push('## 三、做得不好的');
        t.push('');
        lines('bad', '某个环节仍卡时间').forEach(function (s, i) { t.push((i + 1) + '. ' + s.replace(/^[-•\d.、\s]+/, '')); });
        t.push('');
        t.push('## 四、归因分析');
        t.push('');
        t.push('把上面的好坏项按「可控 / 不可控」分两类。可控的写进流程，不可控的调整预期，避免重复踩坑。');
        t.push('');
        t.push('## 五、下一步动作');
        t.push('');
        lines('next', '下期继续优化').forEach(function (s, i) { t.push('- [ ] ' + s.replace(/^[-•\d.、\s]+/, '')); });
        return { title: '复盘报告 · ' + period, text: t.join('\n') };
      }
    }
  ];

  /* ---------------- 对外 API ---------------- */
  var P = {
    templates: function () { return TPL; },
    get: function (id) { return TPL.filter(function (t) { return t.id === id; })[0] || null; },
    run: function (id, values) {
      var t = P.get(id);
      if (!t) return null;
      return t.build(values || {});
    },
    /* 下载为 Markdown 文件（file:// 下同样可用） */
    download: function (filename, text) {
      try {
        var blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = (filename || '产出').replace(/[\\/:*?"<>|]/g, '_') + '.md';
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 300);
        return true;
      } catch (e) { return false; }
    },
    /* 复制到剪贴板，带 file:// 降级 */
    copy: function (text) {
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.cssText = 'position:fixed;left:-9999px;top:0';
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { }
        document.body.removeChild(ta);
        return ok;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(fallback);
        return true;
      }
      return fallback();
    }
  };

  g.WBProduce = P;
})(window);
