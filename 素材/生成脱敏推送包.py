# -*- coding: utf-8 -*-
"""生成 GitHub 推送用的脱敏副本：不碰原件，敏感信息全替换，默认账号保留。"""
import os, re, json, shutil

SRC = r"D:/教学演示工作台/发票报销台账"
DST = r"D:/教学演示工作台/发票报销台账/GitHub脱敏版"

# 不推送：密钥、运行时数据库/进程、备份冗余
EXCLUDE_DIRS = {'备份', 'run', 'data', '.git', '__pycache__'}
EXCLUDE_FILES = {'.env', 'db.json', 'db.backup.json', 'pids.json'}

# 实体映射（长名优先，避免子串误替换）
ENTITY = {
    '示例科技有限公司': '示例科技有限公司',
    '示例科技': '示例科技',
    '供应商甲': '供应商甲',
    '供应商乙': '供应商乙',
    '报销人A': '报销人A', '报销人B': '报销人B', '报销人C': '报销人C',
    '报销人D': '报销人D', '报销人E': '报销人E', '报销人F': '报销人F',
    'wx****01': 'wx****01', 'wx****02': 'wx****02', 'wx****03': 'wx****03',
    'wx****04': 'wx****04', 'wx****05': 'wx****05',
    'alipay_****': 'alipay_****', 'alipay_****': 'alipay_****',
    'alipay_****': 'alipay_****', 'alipay_****': 'alipay_****',
    'alipay_****': 'alipay_****',
    'union_****': 'union_****', 'union_****': 'union_****', 'union_****': 'union_****',
    'DEV-***': 'DEV-***', 'DEV-***': 'DEV-***', 'DEV-***': 'DEV-***',
}

def mask(text):
    for k in sorted(ENTITY, key=len, reverse=True):
        text = text.replace(k, ENTITY[k])
    # 文件名/清单里的 FP001_20位票号 引用 → 只留编号
    text = re.sub(r'(FP\d+)_\d{18,20}', r'\1', text)
    # 18~20 位发票号：只留尾 4 位
    text = re.sub(r'(?<!\d)\d{18,20}(?!\d)', lambda m: '*' * (len(m.group()) - 4) + m.group()[-4:], text)
    return text

TEXT_EXT = {'.json', '.js', '.html', '.css', '.md', '.py', '.txt', '.yml', '.yaml'}

def main():
    if os.path.exists(DST):
        shutil.rmtree(DST)
    os.makedirs(DST)
    copied = masked = 0
    for root, dirs, files in os.walk(SRC):
        dirs[:] = [d for d in dirs if d not in EXCLUDE_DIRS and not d.startswith('.')]
        for f in files:
            if f in EXCLUDE_FILES or f.endswith('.tmp'):
                continue
            sp = os.path.join(root, f)
            # 文件名里的 20 位票号也脱敏（只改目标名，源文件用原名）
            safe_name = re.sub(r'_\d{18,20}(?=\.)', '', f)
            rel = os.path.join(os.path.relpath(root, SRC), safe_name)
            if rel == '.':
                rel = safe_name
            dp = os.path.join(DST, rel)
            os.makedirs(os.path.dirname(dp), exist_ok=True)
            ext = os.path.splitext(f)[1].lower()
            if ext in TEXT_EXT:
                raw = open(sp, encoding='utf-8').read()
                out = mask(raw)
                open(dp, 'w', encoding='utf-8', newline='').write(out)
                copied += 1
                if out != raw:
                    masked += 1
            else:
                shutil.copy2(sp, dp)
                copied += 1
    # xlsx 逐单元格脱敏
    xlsx = os.path.join(DST, '交付物', '发票报销台账.xlsx')
    if os.path.exists(xlsx):
        import openpyxl
        wb = openpyxl.load_workbook(xlsx)
        n = 0
        for ws in wb:
            for row in ws.iter_rows():
                for c in row:
                    if isinstance(c.value, str):
                        v = mask(c.value)
                        if v != c.value:
                            c.value = v
                            n += 1
        wb.save(xlsx)
        print('xlsx 脱敏单元格:', n)
    print('复制文件:', copied, '| 文本脱敏文件:', masked)

if __name__ == '__main__':
    main()
