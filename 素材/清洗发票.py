# -*- coding: utf-8 -*-
"""读取原始发票 JSON，识别/去重/异常判定，输出结构化处理结果。"""
import glob
import json
import os
from datetime import date

BASE = r"D:\教学演示工作台\发票报销台账"
RAW = os.path.join(BASE, "原始发票")
MAT = os.path.join(BASE, "素材")

COMPANY = "示例科技有限公司"
PERIOD_START, PERIOD_END = "2026-11-01", "2026-11-30"
DINING_LIMIT = 2000.00

files = sorted(glob.glob(os.path.join(RAW, "*.json")))
invoices = []
for fp in files:
    with open(fp, encoding="utf-8") as f:
        invoices.append(json.load(f))

# --- 去重：按发票号码，首次出现有效 ---
first_seen = {}
dup_ids = set()
dup_of = {}
for inv in invoices:
    no = inv["发票号码"]
    if no in first_seen:
        dup_ids.add(inv["编号"])
        dup_of[inv["编号"]] = first_seen[no]
    else:
        first_seen[no] = inv["编号"]

# --- 异常判定 ---
def parse_amount(raw):
    if raw is None or str(raw).strip() == "":
        return None
    return float(str(raw).replace(",", ""))

abnormals = []
for inv in invoices:
    reasons = []
    nid = inv["编号"]
    if nid in dup_ids:
        reasons.append("重复发票：与 %s（票号 %s）完全重复" % (dup_of[nid], inv["发票号码"]))
    if inv["购买方名称"] != COMPANY:
        reasons.append("抬头不符：%s" % inv["购买方名称"])
    if not (PERIOD_START <= inv["开票日期"] <= PERIOD_END):
        reasons.append("日期超出报销周期（%s）" % inv["开票日期"])
    amt = parse_amount(inv["价税合计"])
    if amt is None:
        reasons.append("金额缺失，无法入账")
    elif inv["费用类别"] == "餐饮招待" and amt > DINING_LIMIT:
        reasons.append("餐饮单笔超标：%.2f 元，超过 %.2f 元标准" % (amt, DINING_LIMIT))
    if reasons:
        if "抬头不符" in "".join(reasons):
            action = "退回重开：抬头须为「%s」" % COMPANY
        elif "金额缺失" in "".join(reasons):
            action = "退回补件：提供完整清晰的票据"
        elif "重复发票" in "".join(reasons):
            action = "剔除，不重复报销"
        elif "日期超出" in "".join(reasons):
            action = "剔除或走跨期审批"
        else:
            action = "按制度退回超额部分或补充审批"
        abnormals.append({
            "原编号": nid,
            "发票号码": inv["发票号码"],
            "开票日期": inv["开票日期"],
            "购买方名称": inv["购买方名称"],
            "金额": amt,
            "发票类型": inv["发票类型"],
            "费用类别": inv["费用类别"],
            "报销人": inv["报销人"],
            "异常原因": "；".join(reasons),
            "处理建议": action,
        })

abnormal_ids = {a["原编号"] for a in abnormals}

# --- 有效台账：去重后且无异常 ---
ledger = []
for inv in invoices:
    nid = inv["编号"]
    if nid in dup_ids or nid in abnormal_ids:
        continue
    ledger.append({
        "序号": len(ledger) + 1,
        "原编号": nid,
        "发票号码": inv["发票号码"],
        "开票日期": inv["开票日期"],
        "购买方名称": inv["购买方名称"],
        "销售方名称": inv["销售方名称"],
        "费用类别": inv["费用类别"],
        "发票类型": inv["发票类型"],
        "报销人": inv["报销人"],
        "金额": parse_amount(inv["价税合计"]),
        "备注": inv["备注"],
    })

# --- 汇总维度（值由建表脚本用公式引用明细，这里只给维度清单） ---
def uniq(key):
    seen, out = set(), []
    for r in ledger:
        v = r[key]
        if v not in seen:
            seen.add(v)
            out.append(v)
    return out

result = {
    "报销主体": COMPANY,
    "报销周期": PERIOD_START + " 至 " + PERIOD_END,
    "原始票据数": len(invoices),
    "有效票据数": len(ledger),
    "异常票据数": len(abnormals),
    "重复剔除数": len(dup_ids),
    "有效金额": round(sum(r["金额"] for r in ledger), 2),
    "台账": ledger,
    "异常": abnormals,
    "费用类别": uniq("费用类别"),
    "发票类型": uniq("发票类型"),
    "报销人": uniq("报销人"),
}

with open(os.path.join(MAT, "处理结果.json"), "w", encoding="utf-8") as f:
    json.dump(result, f, ensure_ascii=False, indent=2)

with open(os.path.join(MAT, "index.md"), "w", encoding="utf-8") as f:
    f.write("# 素材清单\n\n")
    f.write("| 数据文件 | 来源 | 内容 | 数字写法 |\n|---|---|---|---|\n")
    f.write("| 处理结果.json | 由 `原始发票/*.json` 共 20 张模拟发票经 `清洗发票.py` 识别/去重/异常判定生成 | 台账 14 张、异常 6 张、汇总维度及总数 | 金额用数字（如 1280.0 表示 1280.00 元），日期 `YYYY-MM-DD` 字符串 |\n\n")
    f.write("## 口径\n\n")
    f.write("- 报销主体：%s；报销周期：%s\n" % (COMPANY, PERIOD_START + " 至 " + PERIOD_END))
    f.write("- 去重规则：按发票号码，首次出现有效，重复票进异常清单\n")
    f.write("- 异常规则：重复票 / 抬头非本公司 / 日期超周期 / 金额缺失 / 餐饮单笔超 %.2f 元\n" % DINING_LIMIT)
    f.write("- 有效金额：%.2f 元（由台账明细金额求和）\n" % result["有效金额"])

print("原始 %d 张 -> 有效 %d 张 / 异常 %d 张 / 重复剔除 %d 张" % (
    len(invoices), len(ledger), len(abnormals), len(dup_ids)))
print("有效金额合计: %.2f" % result["有效金额"])
for a in abnormals:
    print("  异常 %s: %s" % (a["原编号"], a["异常原因"]))
