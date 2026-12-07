# -*- coding: utf-8 -*-
"""把发票清洗结果编排成工作台蓝图（数据驱动，改内容只改这里）。"""
import json
import os

BASE = r"D:\教学演示工作台\发票报销台账"
MAT = os.path.join(BASE, "素材")
with open(os.path.join(MAT, "处理结果.json"), encoding="utf-8") as f:
    D = json.load(f)

ledger = D["台账"]
abnormal = D["异常"]
categories = [
    ("办公用品", 3, 1474.00, 12.00, "≤ 2,000"),
    ("住宿费", 2, 2040.00, 16.61, "≤ 800/晚"),
    ("差旅交通", 4, 688.50, 5.61, "实报实销"),
    ("餐饮招待", 2, 1200.00, 9.77, "≤ 2,000/笔"),
    ("培训费", 1, 3200.00, 26.05, "需审批"),
    ("会议费", 1, 1580.00, 12.86, "需审批"),
    ("通讯费", 1, 2100.00, 17.10, "≤ 2,400/年"),
]
types = [("增值税电子普通发票", 7, 5534.00), ("增值税专用发票", 3, 6060.00),
         ("火车票", 1, 245.50), ("出租车发票", 2, 244.00), ("通行费电子发票", 1, 199.00)]
people = [("报销人A", 3, 830.50), ("报销人B", 3, 1836.00), ("报销人C", 3, 3740.00),
          ("报销人D", 3, 2356.00), ("报销人E", 2, 3520.00)]

TABS = [
    {"id": "overview", "name": "概览", "render": "note"},
    {"id": "records", "name": "处理记录", "render": "timeline"},
    {"id": "files", "name": "附件", "render": "files"},
]
FIELDS = [
    {"key": "title", "label": "名称", "required": True, "full": True},
    {"key": "code", "label": "业务编号", "required": True},
    {"key": "owner", "label": "负责人"},
    {"key": "amount", "label": "金额", "type": "number"},
    {"key": "date", "label": "日期", "type": "date"},
    {"key": "status", "label": "状态", "type": "select", "options": ["待处理", "进行中", "已完成"]},
    {"key": "note", "label": "备注", "type": "textarea", "full": True},
]

CHECKS_OK = {"title": "关键字段已核验", "ok": True, "desc": "日期、金额、抬头、类型与原件一致"}
CHECKS_BAD = {"title": "复核未完成", "ok": False, "desc": "需财务二次确认后归档"}
RECORDS = [
    {"title": "台账登记完成", "time": "12-07 15:16", "desc": "清洗结果写入台账"},
    {"title": "票据识别完成", "time": "12-07 15:15", "desc": "提取日期、金额、抬头、类型"},
]


def row(rid, title, subtitle, fields, metrics, extra=None):
    # 详情页右侧指标不足 3 项时按统一口径补齐，避免空白卡片
    fallback = [("登记日期", "2026-12-07"), ("当前状态", "已登记"), ("数据来源", "原始票据")]
    while len(metrics) < 3:
        metrics = metrics + [{"label": fallback[len(metrics) - 2][0],
                              "value": fallback[len(metrics) - 2][1]}]
    r = {"id": rid, "title": title, "subtitle": subtitle,
         "fields": fields, "metrics": metrics,
         "checks": [dict(CHECKS_OK), dict(CHECKS_BAD)],
         "records": [dict(x) for x in RECORDS],
         "files": [{"name": "原始票据.json", "meta": "来源文件", "size": "JSON"}]}
    if extra:
        r.update(extra)
    return r


def module(mid, name, icon, group, kind, title, desc, rows, cols, kpis,
           charts=None, filters=None, board=None, docs=None, fields=None, badge=None):
    m = {"id": mid, "name": name, "icon": icon, "group": group, "kind": kind,
         "title": title, "desc": desc, "kpis": kpis,
         "table": {"title": title, "desc": "点击任意一条查看四级详情",
                   "searchPlaceholder": "搜索编号、名称、报销人…",
                   "columns": cols, "rows": rows,
                   "filters": filters or [{"label": "全部"}]},
         "detailTabs": [dict(t) for t in TABS],
         "editFields": [dict(f) for f in (fields or FIELDS)]}
    if charts:
        m["charts"] = charts
    if board:
        m["board"] = board
    if docs:
        m["docs"] = docs
    if fields:
        m["fields"] = fields
    if badge:
        m["badge"] = badge
    return m


def k(label, value, unit="", delta="", trend="flat", note=""):
    return {"label": label, "value": value, "unit": unit, "delta": delta, "trend": trend, "note": note}


def chart_line():
    return {"type": "line", "title": "近 6 个月报销金额", "desc": "单位：元", "height": 206,
            "data": [{"label": "6月", "value": 9860}, {"label": "7月", "value": 11240},
                     {"label": "8月", "value": 8730}, {"label": "9月", "value": 13120},
                     {"label": "10月", "value": 10860}, {"label": "11月", "value": 12283}]}


def chart_donut():
    return {"type": "donut", "title": "费用结构", "desc": "按金额占比", "height": 206,
            "centerValue": "1.23 万", "centerLabel": "本月报销",
            "data": [{"label": "培训费", "value": 3200}, {"label": "通讯费", "value": 2100},
                     {"label": "住宿费", "value": 2040}, {"label": "会议费", "value": 1580},
                     {"label": "其他", "value": 3362}]}

MODULES = []
C_COL = [{"key": "title", "label": "费用类别", "type": "strong"},
         {"key": "count", "label": "笔数", "type": "num"},
         {"key": "amount", "label": "金额", "type": "num", "suffix": " 元"},
         {"key": "ratio", "label": "占比", "type": "num", "suffix": "%"},
         {"key": "status", "label": "标准", "type": "tag"}]

# 1 总览
ov_rows = [row("ov-" + r["原编号"].lower(), r["费用类别"] + " · " + r["报销人"],
               r["开票日期"] + " · ¥" + format(r["金额"], ".2f"),
               {"发票号码": r["发票号码"], "开票日期": r["开票日期"], "购买方": r["购买方名称"],
                "销售方": r["销售方名称"], "费用类别": r["费用类别"], "发票类型": r["发票类型"],
                "报销人": r["报销人"]},
               [{"label": "金额", "value": "¥" + format(r["金额"], ".2f")},
                {"label": "报销人", "value": r["报销人"]}])
           for r in ledger[:6]]
MODULES.append(module("overview", "总览", "◉", "核心", "overview", "报销总览",
    "本月票据、金额与异常的每日第一眼。", ov_rows, C_COL,
    [k("本月报销", "12,282.50", "元", "8.6%", "up", "较上月 +972 元"),
     k("有效票据", "14", "张", "14 张", "flat", "去重后入账"),
     k("异常票据", "6", "张", "3 张待退", "down", "需单独处理"),
     k("待审批", "3", "单", "2 单超时", "warn", "请尽快处理")],
    charts=[chart_line(), chart_donut()]))

# 2 待办中心（board）
todo_seed = [("t1", "待提交", "报销人A · 通讯费补充发票", "830.50", "报销人A"),
             ("t2", "待提交", "报销人B · 跨期火车票说明", "450.00", "报销人B"),
             ("t3", "待提交", "报销人E · 定额票换开", "66.00", "报销人E"),
             ("t4", "待审批", "报销人C · 培训费 3,200", "3200.00", "报销人C"),
             ("t5", "待审批", "报销人D · 会议费 1,580", "1580.00", "报销人D"),
             ("t6", "待审批", "报销人B · 住宿费 1,280", "1280.00", "报销人B"),
             ("t7", "待付款", "报销人C · 报销单 BX-003", "3740.00", "报销人C"),
             ("t8", "待付款", "报销人E · 报销单 BX-005", "3520.00", "报销人E")]
todo_rows = [row(i, title, stage + " · " + owner,
                 {"任务": title, "阶段": stage, "负责人": owner, "金额": amount},
                 [{"label": "金额", "value": "¥" + amount}], {"status": "进行中" if stage != "待付款" else "已完成"})
             for i, stage, title, amount, owner in todo_seed]
board_cols = []
for stage in ["待提交", "待审批", "待付款", "已完成"]:
    board_cols.append({"title": stage, "items": [{"id": i, "title": t, "subtitle": "¥" + a + " · " + o}
                       for i, s, t, a, o in todo_seed if s == stage]})
board_cols[3]["items"] = [{"id": "b1", "title": "11 月报销单已归档", "subtitle": "14 张有效票"},
                          {"id": "b2", "title": "重复票已剔除", "subtitle": "FP015"}]
MODULES.append(module("todo", "待办中心", "▥", "核心", "board", "待办中心",
    "从提交到付款，任务按阶段流转。", todo_rows,
    [{"key": "title", "label": "任务", "type": "strong"},
     {"key": "status", "label": "阶段", "type": "tag"},
     {"key": "amount", "label": "金额", "type": "num"}],
    [k("待办总数", "8", "项", "3 项超时", "down", "今天需清 3 项"),
     k("待审批", "3", "单", "平均 1.2 天", "flat", "审批中"),
     k("已完成", "2", "项", "100%", "up", "本周完结")], board=board_cols))

# 3 发票台账
inv_rows = [row("fp-" + r["原编号"].lower(), r["费用类别"] + " · " + r["报销人"],
                r["开票日期"] + " · 票号 " + r["发票号码"][-4:],
                {"发票号码": r["发票号码"], "开票日期": r["开票日期"],
                 "购买方名称": r["购买方名称"], "销售方名称": r["销售方名称"],
                 "费用类别": r["费用类别"], "发票类型": r["发票类型"],
                 "报销人": r["报销人"], "备注": r["备注"]},
                [{"label": "金额", "value": "¥" + format(r["金额"], ".2f")},
                 {"label": "类别", "value": r["费用类别"]}],
                {"status": "已完成", "amount": r["金额"], "date": r["开票日期"], "owner": r["报销人"]})
            for r in ledger]
MODULES.append(module("invoices", "发票台账", "▤", "报销业务", "list", "发票台账",
    "14 张有效票据，按票号去重后入账。", inv_rows,
    [{"key": "title", "label": "票据", "type": "strong"},
     {"key": "date", "label": "开票日", "type": "mute"},
     {"key": "amount", "label": "金额", "type": "num", "suffix": " 元"},
     {"key": "owner", "label": "报销人", "type": "person"},
     {"key": "status", "label": "入账", "type": "tag"}],
    [k("有效票据", "14", "张", "20 张导入", "flat", "剔除 1 张重复"),
     k("入账金额", "12,282.50", "元", "100%", "up", "与汇总一致"),
     k("票号唯一", "14 / 14", "", "无重复", "up", "去重校验通过")],
    filters=[{"label": "全部"}, {"label": "办公用品", "field": "title", "equals": "办公用品 · 报销人A"},
             {"label": "差旅交通", "field": "title", "in": ["差旅交通 · 报销人A", "差旅交通 · 报销人D", "差旅交通 · 报销人B"]}]))

# 4 异常票据
ab_rows = [row("ab-" + r["原编号"].lower(), r["费用类别"] + " · " + r["报销人"], r["异常原因"],
               {"原编号": r["原编号"], "发票号码": r["发票号码"], "开票日期": r["开票日期"],
                "抬头": r["购买方名称"], "金额": "—" if r["金额"] is None else format(r["金额"], ".2f"),
                "异常原因": r["异常原因"], "处理建议": r["处理建议"]},
               [{"label": "异常类型", "value": r["异常原因"].split("：")[0]},
                {"label": "处理", "value": "退回"}],
               {"status": "待处理"})
           for r in abnormal]
MODULES.append(module("abnormal", "异常票据", "⚑", "报销业务", "list", "异常票据",
    "6 张问题票据单独列出，不进台账。", ab_rows,
    [{"key": "title", "label": "票据", "type": "strong"},
     {"key": "amount", "label": "金额", "type": "num", "suffix": " 元"},
     {"key": "subtitle", "label": "异常原因", "type": "text"},
     {"key": "status", "label": "处理", "type": "tag"}],
    [k("异常票据", "6", "张", "30%", "down", "占导入票据"),
     k("重复剔除", "1", "张", "FP015", "flat", "票号重复"),
     k("待退回", "4", "张", "2 张待补件", "warn", "需联系报销人")],
    filters=[{"label": "全部"}, {"label": "抬头问题", "field": "subtitle", "equals": "抬头为个人"},
             {"label": "金额问题", "field": "subtitle", "in": ["单餐超标", "金额缺失"]}]))

# 5 费用分类
cat_rows = [row("cat-" + str(i), name, "标准 " + std,
                {"费用类别": name, "笔数": str(cnt), "金额": format(amt, ".2f"),
                 "占比": format(pct, ".2f") + "%", "报销标准": std},
                [{"label": "金额", "value": "¥" + format(amt, ".2f")},
                 {"label": "笔数", "value": str(cnt)}],
                {"count": cnt, "amount": amt, "ratio": pct, "status": "已完成"})
            for i, (name, cnt, amt, pct, std) in enumerate(categories, 1)]
MODULES.append(module("categories", "费用分类", "▦", "报销业务", "list", "费用分类",
    "7 类费用的笔数、金额与报销标准。", cat_rows, C_COL,
    [k("费用类别", "7", "类", "覆盖全量", "flat", "本月发生"),
     k("最大支出", "培训费", "", "26.05%", "up", "3,200 元"),
     k("票据最多", "差旅交通", "", "4 笔", "flat", "688.50 元")]))

# 6 报销单管理
claim_seed = [("BX-001", "报销人A", 830.50, 3, "待审批"), ("BX-002", "报销人B", 1836.00, 3, "待审批"),
              ("BX-003", "报销人C", 3740.00, 3, "待付款"), ("BX-004", "报销人D", 2356.00, 3, "已完成"),
              ("BX-005", "报销人E", 3520.00, 2, "待付款"), ("BX-006", "财务集中", 0.00, 0, "草稿")]
claim_rows = [row(code.lower(), name + " · 报销单", code + " · " + str(cnt) + " 张票据",
                  {"单号": code, "报销人": name, "金额": format(amt, ".2f"),
                   "票据数": str(cnt), "状态": status},
                  [{"label": "报销金额", "value": "¥" + format(amt, ".2f")},
                   {"label": "票据", "value": str(cnt) + " 张"}],
                  {"status": status, "amount": amt, "owner": name})
              for code, name, amt, cnt, status in claim_seed]
MODULES.append(module("claims", "报销单", "◫", "报销业务", "list", "报销单管理",
    "按人汇总的报销单，状态可跟踪。", claim_rows,
    [{"key": "title", "label": "报销单", "type": "strong"},
     {"key": "owner", "label": "报销人", "type": "person"},
     {"key": "amount", "label": "金额", "type": "num", "suffix": " 元"},
     {"key": "status", "label": "状态", "type": "tag"}],
    [k("报销单", "6", "单", "5 单生效", "flat", "1 单草稿"),
     k("待付款", "2", "单", "7,260 元", "warn", "需排款"),
     k("已归档", "1", "单", "2,356 元", "up", "报销人D")]))

# 7 审批流转
ap_seed = [("ap1", "报销人C · 培训费", "3200.00", "待财务经理"), ("ap2", "报销人D · 会议费", "1580.00", "待财务经理"),
           ("ap3", "报销人B · 住宿费", "1280.00", "待部门负责人"), ("ap4", "报销人A · 办公用品", "386.00", "已通过"),
           ("ap5", "报销人E · 餐饮招待", "320.00", "已通过"), ("ap6", "报销人D · 通讯费", "2100.00", "已通过")]
ap_rows = [row(i, title, stage + " · ¥" + amt,
               {"事项": title, "金额": amt, "当前节点": stage, "提交日": "2026-11-28"},
               [{"label": "金额", "value": "¥" + amt}],
               {"status": "进行中" if stage.startswith("待") else "已完成"})
           for i, title, amt, stage in ap_seed]
MODULES.append(module("approval", "审批流转", "▷", "报销业务", "list", "审批流转",
    "审批节点与时效，超时自动提醒。", ap_rows,
    [{"key": "title", "label": "审批事项", "type": "strong"},
     {"key": "subtitle", "label": "当前节点", "type": "text"},
     {"key": "status", "label": "结果", "type": "tag"}],
    [k("审批中", "3", "单", "2 单超时", "warn", "需催办"),
     k("已通过", "3", "单", "100%", "up", "本月"),
     k("平均时效", "1.2", "天", "-0.3 天", "up", "较上月")]))

# 8 付款记录
pay_seed = [("pay1", "报销人D · BX-004", "2356.00", "2026-11-29", "已付款"),
            ("pay2", "报销人A · 11月差旅", "830.50", "2026-11-26", "已付款"),
            ("pay3", "报销人B · 11月住宿", "1836.00", "2026-11-24", "已付款"),
            ("pay4", "报销人C · BX-003", "3740.00", "2026-12-02", "待付款"),
            ("pay5", "报销人E · BX-005", "3520.00", "2026-12-02", "待付款"),
            ("pay6", "办公用品集中付", "1474.00", "2026-11-20", "已付款")]
pay_rows = [row(i, title, date + " · " + status,
                {"收款事项": title, "金额": amt, "付款日": date, "状态": status},
                [{"label": "付款金额", "value": "¥" + amt}],
                {"status": status, "amount": float(amt)})
            for i, title, amt, date, status in pay_seed]
MODULES.append(module("payment", "付款记录", "◈", "报销业务", "list", "付款记录",
    "已付款与待排款明细。", pay_rows,
    [{"key": "title", "label": "收款事项", "type": "strong"},
     {"key": "subtitle", "label": "付款日", "type": "mute"},
     {"key": "amount", "label": "金额", "type": "num", "suffix": " 元"},
     {"key": "status", "label": "状态", "type": "tag"}],
    [k("本月已付", "7,496.50", "元", "4 笔", "up", "已到账"),
     k("待排款", "7,260.00", "元", "2 笔", "warn", "12-02 排款"),
     k("付款笔数", "6", "笔", "4 已付", "flat", "本月累计")]))

# 9 报销人管理
p_rows = [row("p-" + str(i), name, str(cnt) + " 张票据 · ¥" + format(amt, ".2f"),
              {"姓名": name, "报销笔数": str(cnt), "报销金额": format(amt, ".2f"), "部门": "业务部"},
              [{"label": "金额", "value": "¥" + format(amt, ".2f")},
               {"label": "票数", "value": str(cnt)}],
              {"owner": name, "amount": amt})
          for i, (name, cnt, amt) in enumerate(people, 1)]
MODULES.append(module("people", "报销人", "◱", "资产与系统", "list", "报销人管理",
    "5 位报销人的票据与金额分布。", p_rows,
    [{"key": "title", "label": "报销人", "type": "person"},
     {"key": "subtitle", "label": "票据", "type": "mute"},
     {"key": "amount", "label": "金额", "type": "num", "suffix": " 元"}],
    [k("报销人", "5", "人", "全员已提交", "flat", "本月"),
     k("最高报销", "报销人C", "", "3,740 元", "up", "3 张票"),
     k("人均报销", "2,456.50", "元", "14 张票", "flat", "按人折算")]))

# 10 发票归档（docs）
arc_docs = [{"icon": "◫", "title": "11 月有效发票包", "desc": "14 张有效票原始文件", "tags": ["JSON", "14 张"]},
            {"icon": "⚑", "title": "异常票据包", "desc": "6 张问题票据与处理建议", "tags": ["待退回"]},
            {"icon": "▤", "title": "报销单存档", "desc": "6 张报销单状态记录", "tags": ["6 单"]},
            {"icon": "◈", "title": "制度文件", "desc": "餐饮 2,000 元/笔等标准", "tags": ["制度"]},
            {"icon": "✎", "title": "操作手册", "desc": "工作台四级页面使用说明", "tags": ["手册"]},
            {"icon": "⧉", "title": "审计留痕", "desc": "导入、去重、异常判定记录", "tags": ["留痕"]}]
arc_rows = [row("arc" + str(i), d["title"], d["desc"],
                {"档案": d["title"], "说明": d["desc"], "归档日": "2026-12-07"},
                [{"label": "条目", "value": "1 项"}]) for i, d in enumerate(arc_docs, 1)]
MODULES.append(module("archive", "发票归档", "⧉", "资产与系统", "docs", "发票归档",
    "原始票据与制度资料集中存放。", arc_rows,
    [{"key": "title", "label": "档案", "type": "strong"},
     {"key": "subtitle", "label": "说明", "type": "mute"}],
    [k("归档档案", "6", "项", "全部可追溯", "up", "12-07 归档"),
     k("原始票据", "20", "张", "备份 1 份", "flat", "处理前备份"),
     k("异常单独存", "6", "张", "未入账", "warn", "待处理")], docs=arc_docs))

# 11 统计报表
rep_seed = [("rep1", "月度报销汇总", "14 张 / 12,282.50 元"), ("rep2", "费用结构分析", "7 类占比"),
            ("rep3", "报销人排行", "报销人C 3,740 元居首"), ("rep4", "异常票据分析", "6 张 / 抬头问题 2 张"),
            ("rep5", "发票类型分布", "电子普票 7 张"), ("rep6", "审批时效报表", "平均 1.2 天")]
rep_rows = [row(i, title, desc, {"报表": title, "口径": desc, "周期": "2026-11"},
                [{"label": "周期", "value": "11 月"}]) for i, title, desc in rep_seed]
MODULES.append(module("stats", "统计报表", "▦", "资产与系统", "list", "统计报表",
    "按类别、类型、人员三个维度交叉统计。", rep_rows,
    [{"key": "title", "label": "报表", "type": "strong"},
     {"key": "subtitle", "label": "口径", "type": "mute"}],
    [k("报表数", "6", "份", "三维度", "flat", "可导出"),
     k("总金额", "12,282.50", "元", "与台账一致", "up", "已校验"),
     k("维度", "3", "个", "类别/类型/人", "flat", "交叉可查")]))

# 12 使用说明（docs）
guide_docs = [{"icon": "◉", "title": "快速开始", "desc": "双击 index.html，注册账号后登录", "tags": ["入门"]},
              {"icon": "▤", "title": "发票台账怎么用", "desc": "点表格任意一行进入四级详情", "tags": ["台账"]},
              {"icon": "⚑", "title": "去重与异常规则", "desc": "按票号去重；抬头/日期/金额/超标校验", "tags": ["规则"]},
              {"icon": "✎", "title": "编辑与留痕", "desc": "第 4 级操作页改什么、记什么", "tags": ["操作"]},
              {"icon": "⧉", "title": "导出与备份", "desc": "导出 JSON/Markdown，原始数据已备份", "tags": ["数据"]},
              {"icon": "◎", "title": "常见问题", "desc": "换肤、搜索、手机端、登录态", "tags": ["FAQ"]}]
guide_rows = [row("g" + str(i), d["title"], d["desc"],
                  {"主题": d["title"], "说明": d["desc"]},
                  [{"label": "类型", "value": "说明"}]) for i, d in enumerate(guide_docs, 1)]
MODULES.append(module("guide", "使用说明", "◎", "资产与系统", "docs", "使用说明",
    "图文引导、常见问题与操作演示。", guide_rows,
    [{"key": "title", "label": "主题", "type": "strong"},
     {"key": "subtitle", "label": "说明", "type": "mute"}],
    [k("说明条目", "6", "篇", "覆盖全流程", "flat", "可在线编辑"),
     k("页面层级", "4", "级", "模块→详情→子页→操作", "up", "逐级可回"),
     k("皮肤", "5", "套", "右上角切换", "flat", "本机记忆")], docs=guide_docs))

# 13 设置（form）
set_fields = [
    {"key": "title", "label": "工作台名称", "required": True, "full": True},
    {"key": "org", "label": "报销主体", "required": True},
    {"key": "period", "label": "报销周期", "required": True},
    {"key": "limit", "label": "餐饮标准（元/笔）", "type": "number"},
    {"key": "dedup", "label": "去重规则", "type": "select", "options": ["按发票号码", "按票号+金额"]},
    {"key": "skin", "label": "默认皮肤", "type": "select", "options": ["obsidian", "aurora", "porcelain", "jade", "moss"]},
    {"key": "author", "label": "署名", "full": True},
]
set_rows = [row("set" + str(i), name, value,
                {"参数": name, "当前值": value}, [{"label": "状态", "value": "生效"}])
            for i, (name, value) in enumerate([
                ("报销主体", "示例科技有限公司"), ("报销周期", "2026-11-01 至 2026-11-30"),
                ("餐饮标准", "2,000 元/笔"), ("去重规则", "按发票号码"),
                ("抬头校验", "必须为本公司全称")], 1)]
MODULES.append(module("settings", "设置", "⚙", "资产与系统", "form", "系统设置",
    "报销主体、周期、校验规则与默认皮肤。", set_rows,
    [{"key": "title", "label": "参数", "type": "strong"},
     {"key": "subtitle", "label": "当前值", "type": "mute"}],
    [k("主体", "星澜科技", "", "已校验", "up", "抬头基准"),
     k("餐饮标准", "2,000", "元/笔", "1 张超标", "warn", "FP017"),
     k("去重规则", "票号", "", "14/14 唯一", "up", "已启用")], fields=set_fields))

blueprint = {
    "meta": {
        "title": "发票报销工作台", "shortTitle": "报销工作台",
        "subtitle": "识别 · 去重 · 台账 · 异常 · 汇总", "logo": "◈",
        "skin": "porcelain",
        "org": {"name": "示例科技", "role": "财务助理"},
        "health": [{"label": "有效票据", "value": "14 / 20"},
                   {"label": "待处理异常", "value": "6 张", "warn": True},
                   {"label": "台账金额", "value": "¥12,282.50"}],
    },
    "modules": MODULES,
}

out = os.path.join(MAT, "蓝图.json")
with open(out, "w", encoding="utf-8") as f:
    json.dump(blueprint, f, ensure_ascii=False, indent=2)
print("蓝图已写:", out)
print("一级模块:", len(MODULES), "+ 格式中心 =", len(MODULES) + 1)
print("数据条目:", sum(len(m["table"]["rows"]) for m in MODULES))
