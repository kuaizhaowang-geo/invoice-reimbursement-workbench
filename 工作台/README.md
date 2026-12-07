# 发票报销工作台

一个纯静态工作台，**双击 index.html 即可使用**，零依赖、可离线、可整个目录拷给别人。

## 结构

```
发票报销工作台/
├── index.html          入口（双击打开）
├── css/
│   ├── engine.css      结构样式（一般不用改）
│   └── skins.css       5 套皮肤（改这里换配色）
└── js/
    ├── data.js         ★ 唯一需要按主题改的文件
    ├── charts.js       SVG 图表
    ├── components.js   组件
    ├── theme.js        皮肤切换
    ├── router.js       四级路由
    └── app.js          外壳
```

## 怎么改

| 想改什么 | 改哪里 |
|---|---|
| 标题、模块、数据 | `js/data.js`（整体替换 window.WB_DATA） |
| 配色 / 新增皮肤 | `css/skins.css`，复制一段 `html[data-skin="xxx"]{...}` |
| 默认皮肤 | `js/data.js` 里 `meta.skin` |
| 新增模块 | `js/data.js` 的 `modules` 数组加一项，`id` 唯一即可 |

## 页面层级

1. 模块页 `#/m/{moduleId}`
2. 条目详情 `#/m/{moduleId}/d/{itemId}`
3. 详情子页 `#/m/{moduleId}/d/{itemId}/{tabId}`
4. 操作页 `#/m/{moduleId}/d/{itemId}/{tabId}/edit`

## 皮肤

右上角 ◐ 或右下角按钮切换：暗黑曜石 / 极光深蓝 / 瓷白商务 / 青玉草绿，选择会记忆在本机。

> 本工作台数据为示例数据，接入真实数据时替换 `js/data.js` 或改为请求接口。
