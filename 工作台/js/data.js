/* 工作台蓝图数据 · 由 workbench-factory 生成
   改内容只需改这个文件，不用动引擎 */
window.WB_DATA = {
  "meta": {
    "title": "发票报销工作台",
    "shortTitle": "报销工作台",
    "subtitle": "识别 · 去重 · 台账 · 异常 · 汇总",
    "logo": "◈",
    "skin": "porcelain",
    "org": {
      "name": "示例科技",
      "role": "财务助理"
    },
    "health": [
      {
        "label": "有效票据",
        "value": "14 / 20"
      },
      {
        "label": "待处理异常",
        "value": "6 张",
        "warn": true
      },
      {
        "label": "台账金额",
        "value": "¥12,282.50"
      }
    ],
    "author": {
      "name": "",
      "github": "",
      "license": "个人自用免费 · 商业使用需授权"
    },
    "licenseNote": "个人自用免费；商业使用请联系作者获得授权。"
  },
  "modules": [
    {
      "id": "overview",
      "name": "总览",
      "icon": "◉",
      "group": "核心",
      "kind": "overview",
      "title": "报销总览",
      "desc": "本月票据、金额与异常的每日第一眼。",
      "kpis": [
        {
          "label": "本月报销",
          "value": "12,282.50",
          "unit": "元",
          "delta": "8.6%",
          "trend": "up",
          "note": "较上月 +972 元"
        },
        {
          "label": "有效票据",
          "value": "14",
          "unit": "张",
          "delta": "14 张",
          "trend": "flat",
          "note": "去重后入账"
        },
        {
          "label": "异常票据",
          "value": "6",
          "unit": "张",
          "delta": "3 张待退",
          "trend": "down",
          "note": "需单独处理"
        },
        {
          "label": "待审批",
          "value": "3",
          "unit": "单",
          "delta": "2 单超时",
          "trend": "warn",
          "note": "请尽快处理"
        }
      ],
      "table": {
        "title": "报销总览",
        "desc": "点击任意一条查看四级详情",
        "searchPlaceholder": "搜索编号、名称、报销人…",
        "columns": [
          {
            "key": "title",
            "label": "费用类别",
            "type": "strong"
          },
          {
            "key": "count",
            "label": "笔数",
            "type": "num"
          },
          {
            "key": "amount",
            "label": "金额",
            "type": "num",
            "suffix": " 元"
          },
          {
            "key": "ratio",
            "label": "占比",
            "type": "num",
            "suffix": "%"
          },
          {
            "key": "status",
            "label": "标准",
            "type": "tag"
          }
        ],
        "rows": [
          {
            "id": "ov-fp001",
            "title": "办公用品 · 报销人A",
            "subtitle": "2026-11-02 · ¥386.00",
            "fields": {
              "发票号码": "****************6781",
              "开票日期": "2026-11-02",
              "购买方": "示例科技有限公司",
              "销售方": "供应商甲",
              "费用类别": "办公用品",
              "发票类型": "增值税电子普通发票",
              "报销人": "报销人A"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥386.00"
              },
              {
                "label": "报销人",
                "value": "报销人A"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          },
          {
            "id": "ov-fp002",
            "title": "住宿费 · 报销人B",
            "subtitle": "2026-11-03 · ¥1280.00",
            "fields": {
              "发票号码": "****************6782",
              "开票日期": "2026-11-03",
              "购买方": "示例科技有限公司",
              "销售方": "杭州西湖国宾馆",
              "费用类别": "住宿费",
              "发票类型": "增值税专用发票",
              "报销人": "报销人B"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥1280.00"
              },
              {
                "label": "报销人",
                "value": "报销人B"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          },
          {
            "id": "ov-fp003",
            "title": "差旅交通 · 报销人A",
            "subtitle": "2026-11-05 · ¥245.50",
            "fields": {
              "发票号码": "****************6783",
              "开票日期": "2026-11-05",
              "购买方": "示例科技有限公司",
              "销售方": "中国铁路上海局集团",
              "费用类别": "差旅交通",
              "发票类型": "火车票",
              "报销人": "报销人A"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥245.50"
              },
              {
                "label": "报销人",
                "value": "报销人A"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          },
          {
            "id": "ov-fp004",
            "title": "餐饮招待 · 报销人C",
            "subtitle": "2026-11-06 · ¥880.00",
            "fields": {
              "发票号码": "****************6784",
              "开票日期": "2026-11-06",
              "购买方": "示例科技有限公司",
              "销售方": "杭州楼外楼餐饮",
              "费用类别": "餐饮招待",
              "发票类型": "增值税电子普通发票",
              "报销人": "报销人C"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥880.00"
              },
              {
                "label": "报销人",
                "value": "报销人C"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          },
          {
            "id": "ov-fp005",
            "title": "差旅交通 · 报销人D",
            "subtitle": "2026-11-08 · ¥156.00",
            "fields": {
              "发票号码": "****************6785",
              "开票日期": "2026-11-08",
              "购买方": "示例科技有限公司",
              "销售方": "杭州大众出租",
              "费用类别": "差旅交通",
              "发票类型": "出租车发票",
              "报销人": "报销人D"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥156.00"
              },
              {
                "label": "报销人",
                "value": "报销人D"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          },
          {
            "id": "ov-fp006",
            "title": "培训费 · 报销人E",
            "subtitle": "2026-11-10 · ¥3200.00",
            "fields": {
              "发票号码": "****************6786",
              "开票日期": "2026-11-10",
              "购买方": "示例科技有限公司",
              "销售方": "杭州智联培训中心",
              "费用类别": "培训费",
              "发票类型": "增值税专用发票",
              "报销人": "报销人E"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥3200.00"
              },
              {
                "label": "报销人",
                "value": "报销人E"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          }
        ],
        "filters": [
          {
            "label": "全部"
          }
        ]
      },
      "detailTabs": [
        {
          "id": "overview",
          "name": "概览",
          "render": "note"
        },
        {
          "id": "records",
          "name": "处理记录",
          "render": "timeline"
        },
        {
          "id": "files",
          "name": "附件",
          "render": "files"
        }
      ],
      "editFields": [
        {
          "key": "title",
          "label": "名称",
          "required": true,
          "full": true
        },
        {
          "key": "code",
          "label": "业务编号",
          "required": true
        },
        {
          "key": "owner",
          "label": "负责人"
        },
        {
          "key": "amount",
          "label": "金额",
          "type": "number"
        },
        {
          "key": "date",
          "label": "日期",
          "type": "date"
        },
        {
          "key": "status",
          "label": "状态",
          "type": "select",
          "options": [
            "待处理",
            "进行中",
            "已完成"
          ]
        },
        {
          "key": "note",
          "label": "备注",
          "type": "textarea",
          "full": true
        }
      ],
      "charts": [
        {
          "type": "line",
          "title": "近 6 个月报销金额",
          "desc": "单位：元",
          "height": 206,
          "data": [
            {
              "label": "6月",
              "value": 9860
            },
            {
              "label": "7月",
              "value": 11240
            },
            {
              "label": "8月",
              "value": 8730
            },
            {
              "label": "9月",
              "value": 13120
            },
            {
              "label": "10月",
              "value": 10860
            },
            {
              "label": "11月",
              "value": 12283
            }
          ]
        },
        {
          "type": "donut",
          "title": "费用结构",
          "desc": "按金额占比",
          "height": 206,
          "centerValue": "1.23 万",
          "centerLabel": "本月报销",
          "data": [
            {
              "label": "培训费",
              "value": 3200
            },
            {
              "label": "通讯费",
              "value": 2100
            },
            {
              "label": "住宿费",
              "value": 2040
            },
            {
              "label": "会议费",
              "value": 1580
            },
            {
              "label": "其他",
              "value": 3362
            }
          ]
        }
      ]
    },
    {
      "id": "todo",
      "name": "待办中心",
      "icon": "▥",
      "group": "核心",
      "kind": "board",
      "title": "待办中心",
      "desc": "从提交到付款，任务按阶段流转。",
      "kpis": [
        {
          "label": "待办总数",
          "value": "8",
          "unit": "项",
          "delta": "3 项超时",
          "trend": "down",
          "note": "今天需清 3 项"
        },
        {
          "label": "待审批",
          "value": "3",
          "unit": "单",
          "delta": "平均 1.2 天",
          "trend": "flat",
          "note": "审批中"
        },
        {
          "label": "已完成",
          "value": "2",
          "unit": "项",
          "delta": "100%",
          "trend": "up",
          "note": "本周完结"
        }
      ],
      "table": {
        "title": "待办中心",
        "desc": "点击任意一条查看四级详情",
        "searchPlaceholder": "搜索编号、名称、报销人…",
        "columns": [
          {
            "key": "title",
            "label": "任务",
            "type": "strong"
          },
          {
            "key": "status",
            "label": "阶段",
            "type": "tag"
          },
          {
            "key": "amount",
            "label": "金额",
            "type": "num"
          }
        ],
        "rows": [
          {
            "id": "t1",
            "title": "报销人A · 通讯费补充发票",
            "subtitle": "待提交 · 报销人A",
            "fields": {
              "任务": "报销人A · 通讯费补充发票",
              "阶段": "待提交",
              "负责人": "报销人A",
              "金额": "830.50"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥830.50"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "进行中"
          },
          {
            "id": "t2",
            "title": "报销人B · 跨期火车票说明",
            "subtitle": "待提交 · 报销人B",
            "fields": {
              "任务": "报销人B · 跨期火车票说明",
              "阶段": "待提交",
              "负责人": "报销人B",
              "金额": "450.00"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥450.00"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "进行中"
          },
          {
            "id": "t3",
            "title": "报销人E · 定额票换开",
            "subtitle": "待提交 · 报销人E",
            "fields": {
              "任务": "报销人E · 定额票换开",
              "阶段": "待提交",
              "负责人": "报销人E",
              "金额": "66.00"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥66.00"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "进行中"
          },
          {
            "id": "t4",
            "title": "报销人C · 培训费 3,200",
            "subtitle": "待审批 · 报销人C",
            "fields": {
              "任务": "报销人C · 培训费 3,200",
              "阶段": "待审批",
              "负责人": "报销人C",
              "金额": "3200.00"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥3200.00"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "进行中"
          },
          {
            "id": "t5",
            "title": "报销人D · 会议费 1,580",
            "subtitle": "待审批 · 报销人D",
            "fields": {
              "任务": "报销人D · 会议费 1,580",
              "阶段": "待审批",
              "负责人": "报销人D",
              "金额": "1580.00"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥1580.00"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "进行中"
          },
          {
            "id": "t6",
            "title": "报销人B · 住宿费 1,280",
            "subtitle": "待审批 · 报销人B",
            "fields": {
              "任务": "报销人B · 住宿费 1,280",
              "阶段": "待审批",
              "负责人": "报销人B",
              "金额": "1280.00"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥1280.00"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "进行中"
          },
          {
            "id": "t7",
            "title": "报销人C · 报销单 BX-003",
            "subtitle": "待付款 · 报销人C",
            "fields": {
              "任务": "报销人C · 报销单 BX-003",
              "阶段": "待付款",
              "负责人": "报销人C",
              "金额": "3740.00"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥3740.00"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "已完成"
          },
          {
            "id": "t8",
            "title": "报销人E · 报销单 BX-005",
            "subtitle": "待付款 · 报销人E",
            "fields": {
              "任务": "报销人E · 报销单 BX-005",
              "阶段": "待付款",
              "负责人": "报销人E",
              "金额": "3520.00"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥3520.00"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "已完成"
          }
        ],
        "filters": [
          {
            "label": "全部"
          }
        ]
      },
      "detailTabs": [
        {
          "id": "overview",
          "name": "概览",
          "render": "note"
        },
        {
          "id": "records",
          "name": "处理记录",
          "render": "timeline"
        },
        {
          "id": "files",
          "name": "附件",
          "render": "files"
        }
      ],
      "editFields": [
        {
          "key": "title",
          "label": "名称",
          "required": true,
          "full": true
        },
        {
          "key": "code",
          "label": "业务编号",
          "required": true
        },
        {
          "key": "owner",
          "label": "负责人"
        },
        {
          "key": "amount",
          "label": "金额",
          "type": "number"
        },
        {
          "key": "date",
          "label": "日期",
          "type": "date"
        },
        {
          "key": "status",
          "label": "状态",
          "type": "select",
          "options": [
            "待处理",
            "进行中",
            "已完成"
          ]
        },
        {
          "key": "note",
          "label": "备注",
          "type": "textarea",
          "full": true
        }
      ],
      "board": [
        {
          "title": "待提交",
          "items": [
            {
              "id": "t1",
              "title": "报销人A · 通讯费补充发票",
              "subtitle": "¥830.50 · 报销人A"
            },
            {
              "id": "t2",
              "title": "报销人B · 跨期火车票说明",
              "subtitle": "¥450.00 · 报销人B"
            },
            {
              "id": "t3",
              "title": "报销人E · 定额票换开",
              "subtitle": "¥66.00 · 报销人E"
            }
          ]
        },
        {
          "title": "待审批",
          "items": [
            {
              "id": "t4",
              "title": "报销人C · 培训费 3,200",
              "subtitle": "¥3200.00 · 报销人C"
            },
            {
              "id": "t5",
              "title": "报销人D · 会议费 1,580",
              "subtitle": "¥1580.00 · 报销人D"
            },
            {
              "id": "t6",
              "title": "报销人B · 住宿费 1,280",
              "subtitle": "¥1280.00 · 报销人B"
            }
          ]
        },
        {
          "title": "待付款",
          "items": [
            {
              "id": "t7",
              "title": "报销人C · 报销单 BX-003",
              "subtitle": "¥3740.00 · 报销人C"
            },
            {
              "id": "t8",
              "title": "报销人E · 报销单 BX-005",
              "subtitle": "¥3520.00 · 报销人E"
            }
          ]
        },
        {
          "title": "已完成",
          "items": [
            {
              "id": "b1",
              "title": "11 月报销单已归档",
              "subtitle": "14 张有效票"
            },
            {
              "id": "b2",
              "title": "重复票已剔除",
              "subtitle": "FP015"
            }
          ]
        }
      ]
    },
    {
      "id": "invoices",
      "name": "发票台账",
      "icon": "▤",
      "group": "报销业务",
      "kind": "list",
      "title": "发票台账",
      "desc": "14 张有效票据，按票号去重后入账。",
      "kpis": [
        {
          "label": "有效票据",
          "value": "14",
          "unit": "张",
          "delta": "20 张导入",
          "trend": "flat",
          "note": "剔除 1 张重复"
        },
        {
          "label": "入账金额",
          "value": "12,282.50",
          "unit": "元",
          "delta": "100%",
          "trend": "up",
          "note": "与汇总一致"
        },
        {
          "label": "票号唯一",
          "value": "14 / 14",
          "unit": "",
          "delta": "无重复",
          "trend": "up",
          "note": "去重校验通过"
        }
      ],
      "table": {
        "title": "发票台账",
        "desc": "点击任意一条查看四级详情",
        "searchPlaceholder": "搜索编号、名称、报销人…",
        "columns": [
          {
            "key": "title",
            "label": "票据",
            "type": "strong"
          },
          {
            "key": "date",
            "label": "开票日",
            "type": "mute"
          },
          {
            "key": "amount",
            "label": "金额",
            "type": "num",
            "suffix": " 元"
          },
          {
            "key": "owner",
            "label": "报销人",
            "type": "person"
          },
          {
            "key": "status",
            "label": "入账",
            "type": "tag"
          }
        ],
        "rows": [
          {
            "id": "fp-fp001",
            "title": "办公用品 · 报销人A",
            "subtitle": "2026-11-02 · 票号 6781",
            "fields": {
              "发票号码": "****************6781",
              "开票日期": "2026-11-02",
              "购买方名称": "示例科技有限公司",
              "销售方名称": "供应商甲",
              "费用类别": "办公用品",
              "发票类型": "增值税电子普通发票",
              "报销人": "报销人A",
              "备注": "A4纸、笔记本"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥386.00"
              },
              {
                "label": "类别",
                "value": "办公用品"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "已完成",
            "amount": 386.0,
            "date": "2026-11-02",
            "owner": "报销人A"
          },
          {
            "id": "fp-fp002",
            "title": "住宿费 · 报销人B",
            "subtitle": "2026-11-03 · 票号 6782",
            "fields": {
              "发票号码": "****************6782",
              "开票日期": "2026-11-03",
              "购买方名称": "示例科技有限公司",
              "销售方名称": "杭州西湖国宾馆",
              "费用类别": "住宿费",
              "发票类型": "增值税专用发票",
              "报销人": "报销人B",
              "备注": "上海出差住宿2晚"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥1280.00"
              },
              {
                "label": "类别",
                "value": "住宿费"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "已完成",
            "amount": 1280.0,
            "date": "2026-11-03",
            "owner": "报销人B"
          },
          {
            "id": "fp-fp003",
            "title": "差旅交通 · 报销人A",
            "subtitle": "2026-11-05 · 票号 6783",
            "fields": {
              "发票号码": "****************6783",
              "开票日期": "2026-11-05",
              "购买方名称": "示例科技有限公司",
              "销售方名称": "中国铁路上海局集团",
              "费用类别": "差旅交通",
              "发票类型": "火车票",
              "报销人": "报销人A",
              "备注": "杭州东-上海虹桥 G7302"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥245.50"
              },
              {
                "label": "类别",
                "value": "差旅交通"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "已完成",
            "amount": 245.5,
            "date": "2026-11-05",
            "owner": "报销人A"
          },
          {
            "id": "fp-fp004",
            "title": "餐饮招待 · 报销人C",
            "subtitle": "2026-11-06 · 票号 6784",
            "fields": {
              "发票号码": "****************6784",
              "开票日期": "2026-11-06",
              "购买方名称": "示例科技有限公司",
              "销售方名称": "杭州楼外楼餐饮",
              "费用类别": "餐饮招待",
              "发票类型": "增值税电子普通发票",
              "报销人": "报销人C",
              "备注": "客户招待"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥880.00"
              },
              {
                "label": "类别",
                "value": "餐饮招待"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "已完成",
            "amount": 880.0,
            "date": "2026-11-06",
            "owner": "报销人C"
          },
          {
            "id": "fp-fp005",
            "title": "差旅交通 · 报销人D",
            "subtitle": "2026-11-08 · 票号 6785",
            "fields": {
              "发票号码": "****************6785",
              "开票日期": "2026-11-08",
              "购买方名称": "示例科技有限公司",
              "销售方名称": "杭州大众出租",
              "费用类别": "差旅交通",
              "发票类型": "出租车发票",
              "报销人": "报销人D",
              "备注": "市内交通"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥156.00"
              },
              {
                "label": "类别",
                "value": "差旅交通"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "已完成",
            "amount": 156.0,
            "date": "2026-11-08",
            "owner": "报销人D"
          },
          {
            "id": "fp-fp006",
            "title": "培训费 · 报销人E",
            "subtitle": "2026-11-10 · 票号 6786",
            "fields": {
              "发票号码": "****************6786",
              "开票日期": "2026-11-10",
              "购买方名称": "示例科技有限公司",
              "销售方名称": "杭州智联培训中心",
              "费用类别": "培训费",
              "发票类型": "增值税专用发票",
              "报销人": "报销人E",
              "备注": "财务管理培训"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥3200.00"
              },
              {
                "label": "类别",
                "value": "培训费"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "已完成",
            "amount": 3200.0,
            "date": "2026-11-10",
            "owner": "报销人E"
          },
          {
            "id": "fp-fp007",
            "title": "办公用品 · 报销人B",
            "subtitle": "2026-11-12 · 票号 6787",
            "fields": {
              "发票号码": "****************6787",
              "开票日期": "2026-11-12",
              "购买方名称": "示例科技有限公司",
              "销售方名称": "杭州苏宁易购",
              "费用类别": "办公用品",
              "发票类型": "增值税电子普通发票",
              "报销人": "报销人B",
              "备注": "打印机墨盒"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥468.00"
              },
              {
                "label": "类别",
                "value": "办公用品"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "已完成",
            "amount": 468.0,
            "date": "2026-11-12",
            "owner": "报销人B"
          },
          {
            "id": "fp-fp008",
            "title": "住宿费 · 报销人C",
            "subtitle": "2026-11-14 · 票号 6788",
            "fields": {
              "发票号码": "****************6788",
              "开票日期": "2026-11-14",
              "购买方名称": "示例科技有限公司",
              "销售方名称": "宁波南苑饭店",
              "费用类别": "住宿费",
              "发票类型": "增值税电子普通发票",
              "报销人": "报销人C",
              "备注": "宁波出差住宿"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥760.00"
              },
              {
                "label": "类别",
                "value": "住宿费"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "已完成",
            "amount": 760.0,
            "date": "2026-11-14",
            "owner": "报销人C"
          },
          {
            "id": "fp-fp009",
            "title": "差旅交通 · 报销人A",
            "subtitle": "2026-11-16 · 票号 6789",
            "fields": {
              "发票号码": "****************6789",
              "开票日期": "2026-11-16",
              "购买方名称": "示例科技有限公司",
              "销售方名称": "浙江交通集团",
              "费用类别": "差旅交通",
              "发票类型": "通行费电子发票",
              "报销人": "报销人A",
              "备注": "高速通行费"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥199.00"
              },
              {
                "label": "类别",
                "value": "差旅交通"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "已完成",
            "amount": 199.0,
            "date": "2026-11-16",
            "owner": "报销人A"
          },
          {
            "id": "fp-fp010",
            "title": "会议费 · 报销人D",
            "subtitle": "2026-11-18 · 票号 6790",
            "fields": {
              "发票号码": "****************6790",
              "开票日期": "2026-11-18",
              "购买方名称": "示例科技有限公司",
              "销售方名称": "杭州国际会议中心",
              "费用类别": "会议费",
              "发票类型": "增值税专用发票",
              "报销人": "报销人D",
              "备注": "季度会议场地"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥1580.00"
              },
              {
                "label": "类别",
                "value": "会议费"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "已完成",
            "amount": 1580.0,
            "date": "2026-11-18",
            "owner": "报销人D"
          },
          {
            "id": "fp-fp011",
            "title": "餐饮招待 · 报销人E",
            "subtitle": "2026-11-20 · 票号 6791",
            "fields": {
              "发票号码": "****************6791",
              "开票日期": "2026-11-20",
              "购买方名称": "示例科技有限公司",
              "销售方名称": "杭州知味观",
              "费用类别": "餐饮招待",
              "发票类型": "增值税电子普通发票",
              "报销人": "报销人E",
              "备注": "团队聚餐"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥320.00"
              },
              {
                "label": "类别",
                "value": "餐饮招待"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "已完成",
            "amount": 320.0,
            "date": "2026-11-20",
            "owner": "报销人E"
          },
          {
            "id": "fp-fp012",
            "title": "差旅交通 · 报销人B",
            "subtitle": "2026-11-22 · 票号 6792",
            "fields": {
              "发票号码": "****************6792",
              "开票日期": "2026-11-22",
              "购买方名称": "示例科技有限公司",
              "销售方名称": "杭州大众出租",
              "费用类别": "差旅交通",
              "发票类型": "出租车发票",
              "报销人": "报销人B",
              "备注": "市内交通"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥88.00"
              },
              {
                "label": "类别",
                "value": "差旅交通"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "已完成",
            "amount": 88.0,
            "date": "2026-11-22",
            "owner": "报销人B"
          },
          {
            "id": "fp-fp013",
            "title": "通讯费 · 报销人C",
            "subtitle": "2026-11-25 · 票号 6793",
            "fields": {
              "发票号码": "****************6793",
              "开票日期": "2026-11-25",
              "购买方名称": "示例科技有限公司",
              "销售方名称": "中国移动杭州分公司",
              "费用类别": "通讯费",
              "发票类型": "增值税电子普通发票",
              "报销人": "报销人C",
              "备注": "年度宽带费"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥2100.00"
              },
              {
                "label": "类别",
                "value": "通讯费"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "已完成",
            "amount": 2100.0,
            "date": "2026-11-25",
            "owner": "报销人C"
          },
          {
            "id": "fp-fp014",
            "title": "办公用品 · 报销人D",
            "subtitle": "2026-11-28 · 票号 6794",
            "fields": {
              "发票号码": "****************6794",
              "开票日期": "2026-11-28",
              "购买方名称": "示例科技有限公司",
              "销售方名称": "杭州永辉超市",
              "费用类别": "办公用品",
              "发票类型": "增值税电子普通发票",
              "报销人": "报销人D",
              "备注": "茶水用品"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥620.00"
              },
              {
                "label": "类别",
                "value": "办公用品"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "已完成",
            "amount": 620.0,
            "date": "2026-11-28",
            "owner": "报销人D"
          }
        ],
        "filters": [
          {
            "label": "全部"
          },
          {
            "label": "办公用品",
            "field": "title",
            "equals": "办公用品 · 报销人A"
          },
          {
            "label": "差旅交通",
            "field": "title",
            "in": [
              "差旅交通 · 报销人A",
              "差旅交通 · 报销人D",
              "差旅交通 · 报销人B"
            ]
          }
        ]
      },
      "detailTabs": [
        {
          "id": "overview",
          "name": "概览",
          "render": "note"
        },
        {
          "id": "records",
          "name": "处理记录",
          "render": "timeline"
        },
        {
          "id": "files",
          "name": "附件",
          "render": "files"
        }
      ],
      "editFields": [
        {
          "key": "title",
          "label": "名称",
          "required": true,
          "full": true
        },
        {
          "key": "code",
          "label": "业务编号",
          "required": true
        },
        {
          "key": "owner",
          "label": "负责人"
        },
        {
          "key": "amount",
          "label": "金额",
          "type": "number"
        },
        {
          "key": "date",
          "label": "日期",
          "type": "date"
        },
        {
          "key": "status",
          "label": "状态",
          "type": "select",
          "options": [
            "待处理",
            "进行中",
            "已完成"
          ]
        },
        {
          "key": "note",
          "label": "备注",
          "type": "textarea",
          "full": true
        }
      ]
    },
    {
      "id": "abnormal",
      "name": "异常票据",
      "icon": "⚑",
      "group": "报销业务",
      "kind": "list",
      "title": "异常票据",
      "desc": "6 张问题票据单独列出，不进台账。",
      "kpis": [
        {
          "label": "异常票据",
          "value": "6",
          "unit": "张",
          "delta": "30%",
          "trend": "down",
          "note": "占导入票据"
        },
        {
          "label": "重复剔除",
          "value": "1",
          "unit": "张",
          "delta": "FP015",
          "trend": "flat",
          "note": "票号重复"
        },
        {
          "label": "待退回",
          "value": "4",
          "unit": "张",
          "delta": "2 张待补件",
          "trend": "warn",
          "note": "需联系报销人"
        }
      ],
      "table": {
        "title": "异常票据",
        "desc": "点击任意一条查看四级详情",
        "searchPlaceholder": "搜索编号、名称、报销人…",
        "columns": [
          {
            "key": "title",
            "label": "票据",
            "type": "strong"
          },
          {
            "key": "amount",
            "label": "金额",
            "type": "num",
            "suffix": " 元"
          },
          {
            "key": "subtitle",
            "label": "异常原因",
            "type": "text"
          },
          {
            "key": "status",
            "label": "处理",
            "type": "tag"
          }
        ],
        "rows": [
          {
            "id": "ab-fp015",
            "title": "办公用品 · 报销人A",
            "subtitle": "重复发票：与 FP001（票号 ****************6781）完全重复",
            "fields": {
              "原编号": "FP015",
              "发票号码": "****************6781",
              "开票日期": "2026-11-02",
              "抬头": "示例科技有限公司",
              "金额": "386.00",
              "异常原因": "重复发票：与 FP001（票号 ****************6781）完全重复",
              "处理建议": "剔除，不重复报销"
            },
            "metrics": [
              {
                "label": "异常类型",
                "value": "重复发票"
              },
              {
                "label": "处理",
                "value": "退回"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "待处理"
          },
          {
            "id": "ab-fp016",
            "title": "餐饮招待 · 报销人A",
            "subtitle": "抬头不符：报销人A（个人）",
            "fields": {
              "原编号": "FP016",
              "发票号码": "****************6795",
              "开票日期": "2026-11-09",
              "抬头": "报销人A（个人）",
              "金额": "580.00",
              "异常原因": "抬头不符：报销人A（个人）",
              "处理建议": "退回重开：抬头须为「示例科技有限公司」"
            },
            "metrics": [
              {
                "label": "异常类型",
                "value": "抬头不符"
              },
              {
                "label": "处理",
                "value": "退回"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "待处理"
          },
          {
            "id": "ab-fp017",
            "title": "餐饮招待 · 报销人C",
            "subtitle": "餐饮单笔超标：3800.00 元，超过 2000.00 元标准",
            "fields": {
              "原编号": "FP017",
              "发票号码": "****************6796",
              "开票日期": "2026-11-11",
              "抬头": "示例科技有限公司",
              "金额": "3800.00",
              "异常原因": "餐饮单笔超标：3800.00 元，超过 2000.00 元标准",
              "处理建议": "按制度退回超额部分或补充审批"
            },
            "metrics": [
              {
                "label": "异常类型",
                "value": "餐饮单笔超标"
              },
              {
                "label": "处理",
                "value": "退回"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "待处理"
          },
          {
            "id": "ab-fp018",
            "title": "差旅交通 · 报销人B",
            "subtitle": "日期超出报销周期（2025-08-15）",
            "fields": {
              "原编号": "FP018",
              "发票号码": "****************6797",
              "开票日期": "2025-08-15",
              "抬头": "示例科技有限公司",
              "金额": "450.00",
              "异常原因": "日期超出报销周期（2025-08-15）",
              "处理建议": "剔除或走跨期审批"
            },
            "metrics": [
              {
                "label": "异常类型",
                "value": "日期超出报销周期（2025-08-15）"
              },
              {
                "label": "处理",
                "value": "退回"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "待处理"
          },
          {
            "id": "ab-fp019",
            "title": "办公用品 · 报销人D",
            "subtitle": "金额缺失，无法入账",
            "fields": {
              "原编号": "FP019",
              "发票号码": "****************6798",
              "开票日期": "2026-11-19",
              "抬头": "示例科技有限公司",
              "金额": "—",
              "异常原因": "金额缺失，无法入账",
              "处理建议": "退回补件：提供完整清晰的票据"
            },
            "metrics": [
              {
                "label": "异常类型",
                "value": "金额缺失，无法入账"
              },
              {
                "label": "处理",
                "value": "退回"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "待处理"
          },
          {
            "id": "ab-fp020",
            "title": "差旅交通 · 报销人E",
            "subtitle": "抬头不符：供应商乙",
            "fields": {
              "原编号": "FP020",
              "发票号码": "****************6799",
              "开票日期": "2026-11-21",
              "抬头": "供应商乙",
              "金额": "66.00",
              "异常原因": "抬头不符：供应商乙",
              "处理建议": "退回重开：抬头须为「示例科技有限公司」"
            },
            "metrics": [
              {
                "label": "异常类型",
                "value": "抬头不符"
              },
              {
                "label": "处理",
                "value": "退回"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "待处理"
          }
        ],
        "filters": [
          {
            "label": "全部"
          },
          {
            "label": "抬头问题",
            "field": "subtitle",
            "equals": "抬头为个人"
          },
          {
            "label": "金额问题",
            "field": "subtitle",
            "in": [
              "单餐超标",
              "金额缺失"
            ]
          }
        ]
      },
      "detailTabs": [
        {
          "id": "overview",
          "name": "概览",
          "render": "note"
        },
        {
          "id": "records",
          "name": "处理记录",
          "render": "timeline"
        },
        {
          "id": "files",
          "name": "附件",
          "render": "files"
        }
      ],
      "editFields": [
        {
          "key": "title",
          "label": "名称",
          "required": true,
          "full": true
        },
        {
          "key": "code",
          "label": "业务编号",
          "required": true
        },
        {
          "key": "owner",
          "label": "负责人"
        },
        {
          "key": "amount",
          "label": "金额",
          "type": "number"
        },
        {
          "key": "date",
          "label": "日期",
          "type": "date"
        },
        {
          "key": "status",
          "label": "状态",
          "type": "select",
          "options": [
            "待处理",
            "进行中",
            "已完成"
          ]
        },
        {
          "key": "note",
          "label": "备注",
          "type": "textarea",
          "full": true
        }
      ]
    },
    {
      "id": "categories",
      "name": "费用分类",
      "icon": "▦",
      "group": "报销业务",
      "kind": "list",
      "title": "费用分类",
      "desc": "7 类费用的笔数、金额与报销标准。",
      "kpis": [
        {
          "label": "费用类别",
          "value": "7",
          "unit": "类",
          "delta": "覆盖全量",
          "trend": "flat",
          "note": "本月发生"
        },
        {
          "label": "最大支出",
          "value": "培训费",
          "unit": "",
          "delta": "26.05%",
          "trend": "up",
          "note": "3,200 元"
        },
        {
          "label": "票据最多",
          "value": "差旅交通",
          "unit": "",
          "delta": "4 笔",
          "trend": "flat",
          "note": "688.50 元"
        }
      ],
      "table": {
        "title": "费用分类",
        "desc": "点击任意一条查看四级详情",
        "searchPlaceholder": "搜索编号、名称、报销人…",
        "columns": [
          {
            "key": "title",
            "label": "费用类别",
            "type": "strong"
          },
          {
            "key": "count",
            "label": "笔数",
            "type": "num"
          },
          {
            "key": "amount",
            "label": "金额",
            "type": "num",
            "suffix": " 元"
          },
          {
            "key": "ratio",
            "label": "占比",
            "type": "num",
            "suffix": "%"
          },
          {
            "key": "status",
            "label": "标准",
            "type": "tag"
          }
        ],
        "rows": [
          {
            "id": "cat-1",
            "title": "办公用品",
            "subtitle": "标准 ≤ 2,000",
            "fields": {
              "费用类别": "办公用品",
              "笔数": "3",
              "金额": "1474.00",
              "占比": "12.00%",
              "报销标准": "≤ 2,000"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥1474.00"
              },
              {
                "label": "笔数",
                "value": "3"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "count": 3,
            "amount": 1474.0,
            "ratio": 12.0,
            "status": "已完成"
          },
          {
            "id": "cat-2",
            "title": "住宿费",
            "subtitle": "标准 ≤ 800/晚",
            "fields": {
              "费用类别": "住宿费",
              "笔数": "2",
              "金额": "2040.00",
              "占比": "16.61%",
              "报销标准": "≤ 800/晚"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥2040.00"
              },
              {
                "label": "笔数",
                "value": "2"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "count": 2,
            "amount": 2040.0,
            "ratio": 16.61,
            "status": "已完成"
          },
          {
            "id": "cat-3",
            "title": "差旅交通",
            "subtitle": "标准 实报实销",
            "fields": {
              "费用类别": "差旅交通",
              "笔数": "4",
              "金额": "688.50",
              "占比": "5.61%",
              "报销标准": "实报实销"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥688.50"
              },
              {
                "label": "笔数",
                "value": "4"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "count": 4,
            "amount": 688.5,
            "ratio": 5.61,
            "status": "已完成"
          },
          {
            "id": "cat-4",
            "title": "餐饮招待",
            "subtitle": "标准 ≤ 2,000/笔",
            "fields": {
              "费用类别": "餐饮招待",
              "笔数": "2",
              "金额": "1200.00",
              "占比": "9.77%",
              "报销标准": "≤ 2,000/笔"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥1200.00"
              },
              {
                "label": "笔数",
                "value": "2"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "count": 2,
            "amount": 1200.0,
            "ratio": 9.77,
            "status": "已完成"
          },
          {
            "id": "cat-5",
            "title": "培训费",
            "subtitle": "标准 需审批",
            "fields": {
              "费用类别": "培训费",
              "笔数": "1",
              "金额": "3200.00",
              "占比": "26.05%",
              "报销标准": "需审批"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥3200.00"
              },
              {
                "label": "笔数",
                "value": "1"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "count": 1,
            "amount": 3200.0,
            "ratio": 26.05,
            "status": "已完成"
          },
          {
            "id": "cat-6",
            "title": "会议费",
            "subtitle": "标准 需审批",
            "fields": {
              "费用类别": "会议费",
              "笔数": "1",
              "金额": "1580.00",
              "占比": "12.86%",
              "报销标准": "需审批"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥1580.00"
              },
              {
                "label": "笔数",
                "value": "1"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "count": 1,
            "amount": 1580.0,
            "ratio": 12.86,
            "status": "已完成"
          },
          {
            "id": "cat-7",
            "title": "通讯费",
            "subtitle": "标准 ≤ 2,400/年",
            "fields": {
              "费用类别": "通讯费",
              "笔数": "1",
              "金额": "2100.00",
              "占比": "17.10%",
              "报销标准": "≤ 2,400/年"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥2100.00"
              },
              {
                "label": "笔数",
                "value": "1"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "count": 1,
            "amount": 2100.0,
            "ratio": 17.1,
            "status": "已完成"
          }
        ],
        "filters": [
          {
            "label": "全部"
          }
        ]
      },
      "detailTabs": [
        {
          "id": "overview",
          "name": "概览",
          "render": "note"
        },
        {
          "id": "records",
          "name": "处理记录",
          "render": "timeline"
        },
        {
          "id": "files",
          "name": "附件",
          "render": "files"
        }
      ],
      "editFields": [
        {
          "key": "title",
          "label": "名称",
          "required": true,
          "full": true
        },
        {
          "key": "code",
          "label": "业务编号",
          "required": true
        },
        {
          "key": "owner",
          "label": "负责人"
        },
        {
          "key": "amount",
          "label": "金额",
          "type": "number"
        },
        {
          "key": "date",
          "label": "日期",
          "type": "date"
        },
        {
          "key": "status",
          "label": "状态",
          "type": "select",
          "options": [
            "待处理",
            "进行中",
            "已完成"
          ]
        },
        {
          "key": "note",
          "label": "备注",
          "type": "textarea",
          "full": true
        }
      ]
    },
    {
      "id": "claims",
      "name": "报销单",
      "icon": "◫",
      "group": "报销业务",
      "kind": "list",
      "title": "报销单管理",
      "desc": "按人汇总的报销单，状态可跟踪。",
      "kpis": [
        {
          "label": "报销单",
          "value": "6",
          "unit": "单",
          "delta": "5 单生效",
          "trend": "flat",
          "note": "1 单草稿"
        },
        {
          "label": "待付款",
          "value": "2",
          "unit": "单",
          "delta": "7,260 元",
          "trend": "warn",
          "note": "需排款"
        },
        {
          "label": "已归档",
          "value": "1",
          "unit": "单",
          "delta": "2,356 元",
          "trend": "up",
          "note": "报销人D"
        }
      ],
      "table": {
        "title": "报销单管理",
        "desc": "点击任意一条查看四级详情",
        "searchPlaceholder": "搜索编号、名称、报销人…",
        "columns": [
          {
            "key": "title",
            "label": "报销单",
            "type": "strong"
          },
          {
            "key": "owner",
            "label": "报销人",
            "type": "person"
          },
          {
            "key": "amount",
            "label": "金额",
            "type": "num",
            "suffix": " 元"
          },
          {
            "key": "status",
            "label": "状态",
            "type": "tag"
          }
        ],
        "rows": [
          {
            "id": "bx-001",
            "title": "报销人A · 报销单",
            "subtitle": "BX-001 · 3 张票据",
            "fields": {
              "单号": "BX-001",
              "报销人": "报销人A",
              "金额": "830.50",
              "票据数": "3",
              "状态": "待审批"
            },
            "metrics": [
              {
                "label": "报销金额",
                "value": "¥830.50"
              },
              {
                "label": "票据",
                "value": "3 张"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "待审批",
            "amount": 830.5,
            "owner": "报销人A"
          },
          {
            "id": "bx-002",
            "title": "报销人B · 报销单",
            "subtitle": "BX-002 · 3 张票据",
            "fields": {
              "单号": "BX-002",
              "报销人": "报销人B",
              "金额": "1836.00",
              "票据数": "3",
              "状态": "待审批"
            },
            "metrics": [
              {
                "label": "报销金额",
                "value": "¥1836.00"
              },
              {
                "label": "票据",
                "value": "3 张"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "待审批",
            "amount": 1836.0,
            "owner": "报销人B"
          },
          {
            "id": "bx-003",
            "title": "报销人C · 报销单",
            "subtitle": "BX-003 · 3 张票据",
            "fields": {
              "单号": "BX-003",
              "报销人": "报销人C",
              "金额": "3740.00",
              "票据数": "3",
              "状态": "待付款"
            },
            "metrics": [
              {
                "label": "报销金额",
                "value": "¥3740.00"
              },
              {
                "label": "票据",
                "value": "3 张"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "待付款",
            "amount": 3740.0,
            "owner": "报销人C"
          },
          {
            "id": "bx-004",
            "title": "报销人D · 报销单",
            "subtitle": "BX-004 · 3 张票据",
            "fields": {
              "单号": "BX-004",
              "报销人": "报销人D",
              "金额": "2356.00",
              "票据数": "3",
              "状态": "已完成"
            },
            "metrics": [
              {
                "label": "报销金额",
                "value": "¥2356.00"
              },
              {
                "label": "票据",
                "value": "3 张"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "已完成",
            "amount": 2356.0,
            "owner": "报销人D"
          },
          {
            "id": "bx-005",
            "title": "报销人E · 报销单",
            "subtitle": "BX-005 · 2 张票据",
            "fields": {
              "单号": "BX-005",
              "报销人": "报销人E",
              "金额": "3520.00",
              "票据数": "2",
              "状态": "待付款"
            },
            "metrics": [
              {
                "label": "报销金额",
                "value": "¥3520.00"
              },
              {
                "label": "票据",
                "value": "2 张"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "待付款",
            "amount": 3520.0,
            "owner": "报销人E"
          },
          {
            "id": "bx-006",
            "title": "财务集中 · 报销单",
            "subtitle": "BX-006 · 0 张票据",
            "fields": {
              "单号": "BX-006",
              "报销人": "财务集中",
              "金额": "0.00",
              "票据数": "0",
              "状态": "草稿"
            },
            "metrics": [
              {
                "label": "报销金额",
                "value": "¥0.00"
              },
              {
                "label": "票据",
                "value": "0 张"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "草稿",
            "amount": 0.0,
            "owner": "财务集中"
          }
        ],
        "filters": [
          {
            "label": "全部"
          }
        ]
      },
      "detailTabs": [
        {
          "id": "overview",
          "name": "概览",
          "render": "note"
        },
        {
          "id": "records",
          "name": "处理记录",
          "render": "timeline"
        },
        {
          "id": "files",
          "name": "附件",
          "render": "files"
        }
      ],
      "editFields": [
        {
          "key": "title",
          "label": "名称",
          "required": true,
          "full": true
        },
        {
          "key": "code",
          "label": "业务编号",
          "required": true
        },
        {
          "key": "owner",
          "label": "负责人"
        },
        {
          "key": "amount",
          "label": "金额",
          "type": "number"
        },
        {
          "key": "date",
          "label": "日期",
          "type": "date"
        },
        {
          "key": "status",
          "label": "状态",
          "type": "select",
          "options": [
            "待处理",
            "进行中",
            "已完成"
          ]
        },
        {
          "key": "note",
          "label": "备注",
          "type": "textarea",
          "full": true
        }
      ]
    },
    {
      "id": "approval",
      "name": "审批流转",
      "icon": "▷",
      "group": "报销业务",
      "kind": "list",
      "title": "审批流转",
      "desc": "审批节点与时效，超时自动提醒。",
      "kpis": [
        {
          "label": "审批中",
          "value": "3",
          "unit": "单",
          "delta": "2 单超时",
          "trend": "warn",
          "note": "需催办"
        },
        {
          "label": "已通过",
          "value": "3",
          "unit": "单",
          "delta": "100%",
          "trend": "up",
          "note": "本月"
        },
        {
          "label": "平均时效",
          "value": "1.2",
          "unit": "天",
          "delta": "-0.3 天",
          "trend": "up",
          "note": "较上月"
        }
      ],
      "table": {
        "title": "审批流转",
        "desc": "点击任意一条查看四级详情",
        "searchPlaceholder": "搜索编号、名称、报销人…",
        "columns": [
          {
            "key": "title",
            "label": "审批事项",
            "type": "strong"
          },
          {
            "key": "subtitle",
            "label": "当前节点",
            "type": "text"
          },
          {
            "key": "status",
            "label": "结果",
            "type": "tag"
          }
        ],
        "rows": [
          {
            "id": "ap1",
            "title": "报销人C · 培训费",
            "subtitle": "待财务经理 · ¥3200.00",
            "fields": {
              "事项": "报销人C · 培训费",
              "金额": "3200.00",
              "当前节点": "待财务经理",
              "提交日": "2026-11-28"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥3200.00"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "进行中"
          },
          {
            "id": "ap2",
            "title": "报销人D · 会议费",
            "subtitle": "待财务经理 · ¥1580.00",
            "fields": {
              "事项": "报销人D · 会议费",
              "金额": "1580.00",
              "当前节点": "待财务经理",
              "提交日": "2026-11-28"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥1580.00"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "进行中"
          },
          {
            "id": "ap3",
            "title": "报销人B · 住宿费",
            "subtitle": "待部门负责人 · ¥1280.00",
            "fields": {
              "事项": "报销人B · 住宿费",
              "金额": "1280.00",
              "当前节点": "待部门负责人",
              "提交日": "2026-11-28"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥1280.00"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "进行中"
          },
          {
            "id": "ap4",
            "title": "报销人A · 办公用品",
            "subtitle": "已通过 · ¥386.00",
            "fields": {
              "事项": "报销人A · 办公用品",
              "金额": "386.00",
              "当前节点": "已通过",
              "提交日": "2026-11-28"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥386.00"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "已完成"
          },
          {
            "id": "ap5",
            "title": "报销人E · 餐饮招待",
            "subtitle": "已通过 · ¥320.00",
            "fields": {
              "事项": "报销人E · 餐饮招待",
              "金额": "320.00",
              "当前节点": "已通过",
              "提交日": "2026-11-28"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥320.00"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "已完成"
          },
          {
            "id": "ap6",
            "title": "报销人D · 通讯费",
            "subtitle": "已通过 · ¥2100.00",
            "fields": {
              "事项": "报销人D · 通讯费",
              "金额": "2100.00",
              "当前节点": "已通过",
              "提交日": "2026-11-28"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥2100.00"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "已完成"
          }
        ],
        "filters": [
          {
            "label": "全部"
          }
        ]
      },
      "detailTabs": [
        {
          "id": "overview",
          "name": "概览",
          "render": "note"
        },
        {
          "id": "records",
          "name": "处理记录",
          "render": "timeline"
        },
        {
          "id": "files",
          "name": "附件",
          "render": "files"
        }
      ],
      "editFields": [
        {
          "key": "title",
          "label": "名称",
          "required": true,
          "full": true
        },
        {
          "key": "code",
          "label": "业务编号",
          "required": true
        },
        {
          "key": "owner",
          "label": "负责人"
        },
        {
          "key": "amount",
          "label": "金额",
          "type": "number"
        },
        {
          "key": "date",
          "label": "日期",
          "type": "date"
        },
        {
          "key": "status",
          "label": "状态",
          "type": "select",
          "options": [
            "待处理",
            "进行中",
            "已完成"
          ]
        },
        {
          "key": "note",
          "label": "备注",
          "type": "textarea",
          "full": true
        }
      ]
    },
    {
      "id": "payment",
      "name": "付款记录",
      "icon": "◈",
      "group": "报销业务",
      "kind": "list",
      "title": "付款记录",
      "desc": "已付款与待排款明细。",
      "kpis": [
        {
          "label": "本月已付",
          "value": "7,496.50",
          "unit": "元",
          "delta": "4 笔",
          "trend": "up",
          "note": "已到账"
        },
        {
          "label": "待排款",
          "value": "7,260.00",
          "unit": "元",
          "delta": "2 笔",
          "trend": "warn",
          "note": "12-02 排款"
        },
        {
          "label": "付款笔数",
          "value": "6",
          "unit": "笔",
          "delta": "4 已付",
          "trend": "flat",
          "note": "本月累计"
        }
      ],
      "table": {
        "title": "付款记录",
        "desc": "点击任意一条查看四级详情",
        "searchPlaceholder": "搜索编号、名称、报销人…",
        "columns": [
          {
            "key": "title",
            "label": "收款事项",
            "type": "strong"
          },
          {
            "key": "subtitle",
            "label": "付款日",
            "type": "mute"
          },
          {
            "key": "amount",
            "label": "金额",
            "type": "num",
            "suffix": " 元"
          },
          {
            "key": "status",
            "label": "状态",
            "type": "tag"
          }
        ],
        "rows": [
          {
            "id": "pay1",
            "title": "报销人D · BX-004",
            "subtitle": "2026-11-29 · 已付款",
            "fields": {
              "收款事项": "报销人D · BX-004",
              "金额": "2356.00",
              "付款日": "2026-11-29",
              "状态": "已付款"
            },
            "metrics": [
              {
                "label": "付款金额",
                "value": "¥2356.00"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "已付款",
            "amount": 2356.0
          },
          {
            "id": "pay2",
            "title": "报销人A · 11月差旅",
            "subtitle": "2026-11-26 · 已付款",
            "fields": {
              "收款事项": "报销人A · 11月差旅",
              "金额": "830.50",
              "付款日": "2026-11-26",
              "状态": "已付款"
            },
            "metrics": [
              {
                "label": "付款金额",
                "value": "¥830.50"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "已付款",
            "amount": 830.5
          },
          {
            "id": "pay3",
            "title": "报销人B · 11月住宿",
            "subtitle": "2026-11-24 · 已付款",
            "fields": {
              "收款事项": "报销人B · 11月住宿",
              "金额": "1836.00",
              "付款日": "2026-11-24",
              "状态": "已付款"
            },
            "metrics": [
              {
                "label": "付款金额",
                "value": "¥1836.00"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "已付款",
            "amount": 1836.0
          },
          {
            "id": "pay4",
            "title": "报销人C · BX-003",
            "subtitle": "2026-12-02 · 待付款",
            "fields": {
              "收款事项": "报销人C · BX-003",
              "金额": "3740.00",
              "付款日": "2026-12-02",
              "状态": "待付款"
            },
            "metrics": [
              {
                "label": "付款金额",
                "value": "¥3740.00"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "待付款",
            "amount": 3740.0
          },
          {
            "id": "pay5",
            "title": "报销人E · BX-005",
            "subtitle": "2026-12-02 · 待付款",
            "fields": {
              "收款事项": "报销人E · BX-005",
              "金额": "3520.00",
              "付款日": "2026-12-02",
              "状态": "待付款"
            },
            "metrics": [
              {
                "label": "付款金额",
                "value": "¥3520.00"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "待付款",
            "amount": 3520.0
          },
          {
            "id": "pay6",
            "title": "办公用品集中付",
            "subtitle": "2026-11-20 · 已付款",
            "fields": {
              "收款事项": "办公用品集中付",
              "金额": "1474.00",
              "付款日": "2026-11-20",
              "状态": "已付款"
            },
            "metrics": [
              {
                "label": "付款金额",
                "value": "¥1474.00"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "status": "已付款",
            "amount": 1474.0
          }
        ],
        "filters": [
          {
            "label": "全部"
          }
        ]
      },
      "detailTabs": [
        {
          "id": "overview",
          "name": "概览",
          "render": "note"
        },
        {
          "id": "records",
          "name": "处理记录",
          "render": "timeline"
        },
        {
          "id": "files",
          "name": "附件",
          "render": "files"
        }
      ],
      "editFields": [
        {
          "key": "title",
          "label": "名称",
          "required": true,
          "full": true
        },
        {
          "key": "code",
          "label": "业务编号",
          "required": true
        },
        {
          "key": "owner",
          "label": "负责人"
        },
        {
          "key": "amount",
          "label": "金额",
          "type": "number"
        },
        {
          "key": "date",
          "label": "日期",
          "type": "date"
        },
        {
          "key": "status",
          "label": "状态",
          "type": "select",
          "options": [
            "待处理",
            "进行中",
            "已完成"
          ]
        },
        {
          "key": "note",
          "label": "备注",
          "type": "textarea",
          "full": true
        }
      ]
    },
    {
      "id": "people",
      "name": "报销人",
      "icon": "◱",
      "group": "资产与系统",
      "kind": "list",
      "title": "报销人管理",
      "desc": "5 位报销人的票据与金额分布。",
      "kpis": [
        {
          "label": "报销人",
          "value": "5",
          "unit": "人",
          "delta": "全员已提交",
          "trend": "flat",
          "note": "本月"
        },
        {
          "label": "最高报销",
          "value": "报销人C",
          "unit": "",
          "delta": "3,740 元",
          "trend": "up",
          "note": "3 张票"
        },
        {
          "label": "人均报销",
          "value": "2,456.50",
          "unit": "元",
          "delta": "14 张票",
          "trend": "flat",
          "note": "按人折算"
        }
      ],
      "table": {
        "title": "报销人管理",
        "desc": "点击任意一条查看四级详情",
        "searchPlaceholder": "搜索编号、名称、报销人…",
        "columns": [
          {
            "key": "title",
            "label": "报销人",
            "type": "person"
          },
          {
            "key": "subtitle",
            "label": "票据",
            "type": "mute"
          },
          {
            "key": "amount",
            "label": "金额",
            "type": "num",
            "suffix": " 元"
          }
        ],
        "rows": [
          {
            "id": "p-1",
            "title": "报销人A",
            "subtitle": "3 张票据 · ¥830.50",
            "fields": {
              "姓名": "报销人A",
              "报销笔数": "3",
              "报销金额": "830.50",
              "部门": "业务部"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥830.50"
              },
              {
                "label": "票数",
                "value": "3"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "owner": "报销人A",
            "amount": 830.5
          },
          {
            "id": "p-2",
            "title": "报销人B",
            "subtitle": "3 张票据 · ¥1836.00",
            "fields": {
              "姓名": "报销人B",
              "报销笔数": "3",
              "报销金额": "1836.00",
              "部门": "业务部"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥1836.00"
              },
              {
                "label": "票数",
                "value": "3"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "owner": "报销人B",
            "amount": 1836.0
          },
          {
            "id": "p-3",
            "title": "报销人C",
            "subtitle": "3 张票据 · ¥3740.00",
            "fields": {
              "姓名": "报销人C",
              "报销笔数": "3",
              "报销金额": "3740.00",
              "部门": "业务部"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥3740.00"
              },
              {
                "label": "票数",
                "value": "3"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "owner": "报销人C",
            "amount": 3740.0
          },
          {
            "id": "p-4",
            "title": "报销人D",
            "subtitle": "3 张票据 · ¥2356.00",
            "fields": {
              "姓名": "报销人D",
              "报销笔数": "3",
              "报销金额": "2356.00",
              "部门": "业务部"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥2356.00"
              },
              {
                "label": "票数",
                "value": "3"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "owner": "报销人D",
            "amount": 2356.0
          },
          {
            "id": "p-5",
            "title": "报销人E",
            "subtitle": "2 张票据 · ¥3520.00",
            "fields": {
              "姓名": "报销人E",
              "报销笔数": "2",
              "报销金额": "3520.00",
              "部门": "业务部"
            },
            "metrics": [
              {
                "label": "金额",
                "value": "¥3520.00"
              },
              {
                "label": "票数",
                "value": "2"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ],
            "owner": "报销人E",
            "amount": 3520.0
          }
        ],
        "filters": [
          {
            "label": "全部"
          }
        ]
      },
      "detailTabs": [
        {
          "id": "overview",
          "name": "概览",
          "render": "note"
        },
        {
          "id": "records",
          "name": "处理记录",
          "render": "timeline"
        },
        {
          "id": "files",
          "name": "附件",
          "render": "files"
        }
      ],
      "editFields": [
        {
          "key": "title",
          "label": "名称",
          "required": true,
          "full": true
        },
        {
          "key": "code",
          "label": "业务编号",
          "required": true
        },
        {
          "key": "owner",
          "label": "负责人"
        },
        {
          "key": "amount",
          "label": "金额",
          "type": "number"
        },
        {
          "key": "date",
          "label": "日期",
          "type": "date"
        },
        {
          "key": "status",
          "label": "状态",
          "type": "select",
          "options": [
            "待处理",
            "进行中",
            "已完成"
          ]
        },
        {
          "key": "note",
          "label": "备注",
          "type": "textarea",
          "full": true
        }
      ]
    },
    {
      "id": "archive",
      "name": "发票归档",
      "icon": "⧉",
      "group": "资产与系统",
      "kind": "docs",
      "title": "发票归档",
      "desc": "原始票据与制度资料集中存放。",
      "kpis": [
        {
          "label": "归档档案",
          "value": "6",
          "unit": "项",
          "delta": "全部可追溯",
          "trend": "up",
          "note": "12-07 归档"
        },
        {
          "label": "原始票据",
          "value": "20",
          "unit": "张",
          "delta": "备份 1 份",
          "trend": "flat",
          "note": "处理前备份"
        },
        {
          "label": "异常单独存",
          "value": "6",
          "unit": "张",
          "delta": "未入账",
          "trend": "warn",
          "note": "待处理"
        }
      ],
      "table": {
        "title": "发票归档",
        "desc": "点击任意一条查看四级详情",
        "searchPlaceholder": "搜索编号、名称、报销人…",
        "columns": [
          {
            "key": "title",
            "label": "档案",
            "type": "strong"
          },
          {
            "key": "subtitle",
            "label": "说明",
            "type": "mute"
          }
        ],
        "rows": [
          {
            "id": "arc1",
            "title": "11 月有效发票包",
            "subtitle": "14 张有效票原始文件",
            "fields": {
              "档案": "11 月有效发票包",
              "说明": "14 张有效票原始文件",
              "归档日": "2026-12-07"
            },
            "metrics": [
              {
                "label": "条目",
                "value": "1 项"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          },
          {
            "id": "arc2",
            "title": "异常票据包",
            "subtitle": "6 张问题票据与处理建议",
            "fields": {
              "档案": "异常票据包",
              "说明": "6 张问题票据与处理建议",
              "归档日": "2026-12-07"
            },
            "metrics": [
              {
                "label": "条目",
                "value": "1 项"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          },
          {
            "id": "arc3",
            "title": "报销单存档",
            "subtitle": "6 张报销单状态记录",
            "fields": {
              "档案": "报销单存档",
              "说明": "6 张报销单状态记录",
              "归档日": "2026-12-07"
            },
            "metrics": [
              {
                "label": "条目",
                "value": "1 项"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          },
          {
            "id": "arc4",
            "title": "制度文件",
            "subtitle": "餐饮 2,000 元/笔等标准",
            "fields": {
              "档案": "制度文件",
              "说明": "餐饮 2,000 元/笔等标准",
              "归档日": "2026-12-07"
            },
            "metrics": [
              {
                "label": "条目",
                "value": "1 项"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          },
          {
            "id": "arc5",
            "title": "操作手册",
            "subtitle": "工作台四级页面使用说明",
            "fields": {
              "档案": "操作手册",
              "说明": "工作台四级页面使用说明",
              "归档日": "2026-12-07"
            },
            "metrics": [
              {
                "label": "条目",
                "value": "1 项"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          },
          {
            "id": "arc6",
            "title": "审计留痕",
            "subtitle": "导入、去重、异常判定记录",
            "fields": {
              "档案": "审计留痕",
              "说明": "导入、去重、异常判定记录",
              "归档日": "2026-12-07"
            },
            "metrics": [
              {
                "label": "条目",
                "value": "1 项"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          }
        ],
        "filters": [
          {
            "label": "全部"
          }
        ]
      },
      "detailTabs": [
        {
          "id": "overview",
          "name": "概览",
          "render": "note"
        },
        {
          "id": "records",
          "name": "处理记录",
          "render": "timeline"
        },
        {
          "id": "files",
          "name": "附件",
          "render": "files"
        }
      ],
      "editFields": [
        {
          "key": "title",
          "label": "名称",
          "required": true,
          "full": true
        },
        {
          "key": "code",
          "label": "业务编号",
          "required": true
        },
        {
          "key": "owner",
          "label": "负责人"
        },
        {
          "key": "amount",
          "label": "金额",
          "type": "number"
        },
        {
          "key": "date",
          "label": "日期",
          "type": "date"
        },
        {
          "key": "status",
          "label": "状态",
          "type": "select",
          "options": [
            "待处理",
            "进行中",
            "已完成"
          ]
        },
        {
          "key": "note",
          "label": "备注",
          "type": "textarea",
          "full": true
        }
      ],
      "docs": [
        {
          "icon": "◫",
          "title": "11 月有效发票包",
          "desc": "14 张有效票原始文件",
          "tags": [
            "JSON",
            "14 张"
          ]
        },
        {
          "icon": "⚑",
          "title": "异常票据包",
          "desc": "6 张问题票据与处理建议",
          "tags": [
            "待退回"
          ]
        },
        {
          "icon": "▤",
          "title": "报销单存档",
          "desc": "6 张报销单状态记录",
          "tags": [
            "6 单"
          ]
        },
        {
          "icon": "◈",
          "title": "制度文件",
          "desc": "餐饮 2,000 元/笔等标准",
          "tags": [
            "制度"
          ]
        },
        {
          "icon": "✎",
          "title": "操作手册",
          "desc": "工作台四级页面使用说明",
          "tags": [
            "手册"
          ]
        },
        {
          "icon": "⧉",
          "title": "审计留痕",
          "desc": "导入、去重、异常判定记录",
          "tags": [
            "留痕"
          ]
        }
      ]
    },
    {
      "id": "stats",
      "name": "统计报表",
      "icon": "▦",
      "group": "资产与系统",
      "kind": "list",
      "title": "统计报表",
      "desc": "按类别、类型、人员三个维度交叉统计。",
      "kpis": [
        {
          "label": "报表数",
          "value": "6",
          "unit": "份",
          "delta": "三维度",
          "trend": "flat",
          "note": "可导出"
        },
        {
          "label": "总金额",
          "value": "12,282.50",
          "unit": "元",
          "delta": "与台账一致",
          "trend": "up",
          "note": "已校验"
        },
        {
          "label": "维度",
          "value": "3",
          "unit": "个",
          "delta": "类别/类型/人",
          "trend": "flat",
          "note": "交叉可查"
        }
      ],
      "table": {
        "title": "统计报表",
        "desc": "点击任意一条查看四级详情",
        "searchPlaceholder": "搜索编号、名称、报销人…",
        "columns": [
          {
            "key": "title",
            "label": "报表",
            "type": "strong"
          },
          {
            "key": "subtitle",
            "label": "口径",
            "type": "mute"
          }
        ],
        "rows": [
          {
            "id": "rep1",
            "title": "月度报销汇总",
            "subtitle": "14 张 / 12,282.50 元",
            "fields": {
              "报表": "月度报销汇总",
              "口径": "14 张 / 12,282.50 元",
              "周期": "2026-11"
            },
            "metrics": [
              {
                "label": "周期",
                "value": "11 月"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          },
          {
            "id": "rep2",
            "title": "费用结构分析",
            "subtitle": "7 类占比",
            "fields": {
              "报表": "费用结构分析",
              "口径": "7 类占比",
              "周期": "2026-11"
            },
            "metrics": [
              {
                "label": "周期",
                "value": "11 月"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          },
          {
            "id": "rep3",
            "title": "报销人排行",
            "subtitle": "报销人C 3,740 元居首",
            "fields": {
              "报表": "报销人排行",
              "口径": "报销人C 3,740 元居首",
              "周期": "2026-11"
            },
            "metrics": [
              {
                "label": "周期",
                "value": "11 月"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          },
          {
            "id": "rep4",
            "title": "异常票据分析",
            "subtitle": "6 张 / 抬头问题 2 张",
            "fields": {
              "报表": "异常票据分析",
              "口径": "6 张 / 抬头问题 2 张",
              "周期": "2026-11"
            },
            "metrics": [
              {
                "label": "周期",
                "value": "11 月"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          },
          {
            "id": "rep5",
            "title": "发票类型分布",
            "subtitle": "电子普票 7 张",
            "fields": {
              "报表": "发票类型分布",
              "口径": "电子普票 7 张",
              "周期": "2026-11"
            },
            "metrics": [
              {
                "label": "周期",
                "value": "11 月"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          },
          {
            "id": "rep6",
            "title": "审批时效报表",
            "subtitle": "平均 1.2 天",
            "fields": {
              "报表": "审批时效报表",
              "口径": "平均 1.2 天",
              "周期": "2026-11"
            },
            "metrics": [
              {
                "label": "周期",
                "value": "11 月"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          }
        ],
        "filters": [
          {
            "label": "全部"
          }
        ]
      },
      "detailTabs": [
        {
          "id": "overview",
          "name": "概览",
          "render": "note"
        },
        {
          "id": "records",
          "name": "处理记录",
          "render": "timeline"
        },
        {
          "id": "files",
          "name": "附件",
          "render": "files"
        }
      ],
      "editFields": [
        {
          "key": "title",
          "label": "名称",
          "required": true,
          "full": true
        },
        {
          "key": "code",
          "label": "业务编号",
          "required": true
        },
        {
          "key": "owner",
          "label": "负责人"
        },
        {
          "key": "amount",
          "label": "金额",
          "type": "number"
        },
        {
          "key": "date",
          "label": "日期",
          "type": "date"
        },
        {
          "key": "status",
          "label": "状态",
          "type": "select",
          "options": [
            "待处理",
            "进行中",
            "已完成"
          ]
        },
        {
          "key": "note",
          "label": "备注",
          "type": "textarea",
          "full": true
        }
      ]
    },
    {
      "id": "guide",
      "name": "使用说明",
      "icon": "◎",
      "group": "资产与系统",
      "kind": "docs",
      "title": "使用说明",
      "desc": "图文引导、常见问题与操作演示。",
      "kpis": [
        {
          "label": "说明条目",
          "value": "6",
          "unit": "篇",
          "delta": "覆盖全流程",
          "trend": "flat",
          "note": "可在线编辑"
        },
        {
          "label": "页面层级",
          "value": "4",
          "unit": "级",
          "delta": "模块→详情→子页→操作",
          "trend": "up",
          "note": "逐级可回"
        },
        {
          "label": "皮肤",
          "value": "5",
          "unit": "套",
          "delta": "右上角切换",
          "trend": "flat",
          "note": "本机记忆"
        }
      ],
      "table": {
        "title": "使用说明",
        "desc": "点击任意一条查看四级详情",
        "searchPlaceholder": "搜索编号、名称、报销人…",
        "columns": [
          {
            "key": "title",
            "label": "主题",
            "type": "strong"
          },
          {
            "key": "subtitle",
            "label": "说明",
            "type": "mute"
          }
        ],
        "rows": [
          {
            "id": "g1",
            "title": "快速开始",
            "subtitle": "双击 index.html，注册账号后登录",
            "fields": {
              "主题": "快速开始",
              "说明": "双击 index.html，注册账号后登录"
            },
            "metrics": [
              {
                "label": "类型",
                "value": "说明"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          },
          {
            "id": "g2",
            "title": "发票台账怎么用",
            "subtitle": "点表格任意一行进入四级详情",
            "fields": {
              "主题": "发票台账怎么用",
              "说明": "点表格任意一行进入四级详情"
            },
            "metrics": [
              {
                "label": "类型",
                "value": "说明"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          },
          {
            "id": "g3",
            "title": "去重与异常规则",
            "subtitle": "按票号去重；抬头/日期/金额/超标校验",
            "fields": {
              "主题": "去重与异常规则",
              "说明": "按票号去重；抬头/日期/金额/超标校验"
            },
            "metrics": [
              {
                "label": "类型",
                "value": "说明"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          },
          {
            "id": "g4",
            "title": "编辑与留痕",
            "subtitle": "第 4 级操作页改什么、记什么",
            "fields": {
              "主题": "编辑与留痕",
              "说明": "第 4 级操作页改什么、记什么"
            },
            "metrics": [
              {
                "label": "类型",
                "value": "说明"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          },
          {
            "id": "g5",
            "title": "导出与备份",
            "subtitle": "导出 JSON/Markdown，原始数据已备份",
            "fields": {
              "主题": "导出与备份",
              "说明": "导出 JSON/Markdown，原始数据已备份"
            },
            "metrics": [
              {
                "label": "类型",
                "value": "说明"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          },
          {
            "id": "g6",
            "title": "常见问题",
            "subtitle": "换肤、搜索、手机端、登录态",
            "fields": {
              "主题": "常见问题",
              "说明": "换肤、搜索、手机端、登录态"
            },
            "metrics": [
              {
                "label": "类型",
                "value": "说明"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          }
        ],
        "filters": [
          {
            "label": "全部"
          }
        ]
      },
      "detailTabs": [
        {
          "id": "overview",
          "name": "概览",
          "render": "note"
        },
        {
          "id": "records",
          "name": "处理记录",
          "render": "timeline"
        },
        {
          "id": "files",
          "name": "附件",
          "render": "files"
        }
      ],
      "editFields": [
        {
          "key": "title",
          "label": "名称",
          "required": true,
          "full": true
        },
        {
          "key": "code",
          "label": "业务编号",
          "required": true
        },
        {
          "key": "owner",
          "label": "负责人"
        },
        {
          "key": "amount",
          "label": "金额",
          "type": "number"
        },
        {
          "key": "date",
          "label": "日期",
          "type": "date"
        },
        {
          "key": "status",
          "label": "状态",
          "type": "select",
          "options": [
            "待处理",
            "进行中",
            "已完成"
          ]
        },
        {
          "key": "note",
          "label": "备注",
          "type": "textarea",
          "full": true
        }
      ],
      "docs": [
        {
          "icon": "◉",
          "title": "快速开始",
          "desc": "双击 index.html，注册账号后登录",
          "tags": [
            "入门"
          ]
        },
        {
          "icon": "▤",
          "title": "发票台账怎么用",
          "desc": "点表格任意一行进入四级详情",
          "tags": [
            "台账"
          ]
        },
        {
          "icon": "⚑",
          "title": "去重与异常规则",
          "desc": "按票号去重；抬头/日期/金额/超标校验",
          "tags": [
            "规则"
          ]
        },
        {
          "icon": "✎",
          "title": "编辑与留痕",
          "desc": "第 4 级操作页改什么、记什么",
          "tags": [
            "操作"
          ]
        },
        {
          "icon": "⧉",
          "title": "导出与备份",
          "desc": "导出 JSON/Markdown，原始数据已备份",
          "tags": [
            "数据"
          ]
        },
        {
          "icon": "◎",
          "title": "常见问题",
          "desc": "换肤、搜索、手机端、登录态",
          "tags": [
            "FAQ"
          ]
        }
      ]
    },
    {
      "id": "settings",
      "name": "设置",
      "icon": "⚙",
      "group": "资产与系统",
      "kind": "form",
      "title": "系统设置",
      "desc": "报销主体、周期、校验规则与默认皮肤。",
      "kpis": [
        {
          "label": "主体",
          "value": "星澜科技",
          "unit": "",
          "delta": "已校验",
          "trend": "up",
          "note": "抬头基准"
        },
        {
          "label": "餐饮标准",
          "value": "2,000",
          "unit": "元/笔",
          "delta": "1 张超标",
          "trend": "warn",
          "note": "FP017"
        },
        {
          "label": "去重规则",
          "value": "票号",
          "unit": "",
          "delta": "14/14 唯一",
          "trend": "up",
          "note": "已启用"
        }
      ],
      "table": {
        "title": "系统设置",
        "desc": "点击任意一条查看四级详情",
        "searchPlaceholder": "搜索编号、名称、报销人…",
        "columns": [
          {
            "key": "title",
            "label": "参数",
            "type": "strong"
          },
          {
            "key": "subtitle",
            "label": "当前值",
            "type": "mute"
          }
        ],
        "rows": [
          {
            "id": "set1",
            "title": "报销主体",
            "subtitle": "示例科技有限公司",
            "fields": {
              "参数": "报销主体",
              "当前值": "示例科技有限公司"
            },
            "metrics": [
              {
                "label": "状态",
                "value": "生效"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          },
          {
            "id": "set2",
            "title": "报销周期",
            "subtitle": "2026-11-01 至 2026-11-30",
            "fields": {
              "参数": "报销周期",
              "当前值": "2026-11-01 至 2026-11-30"
            },
            "metrics": [
              {
                "label": "状态",
                "value": "生效"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          },
          {
            "id": "set3",
            "title": "餐饮标准",
            "subtitle": "2,000 元/笔",
            "fields": {
              "参数": "餐饮标准",
              "当前值": "2,000 元/笔"
            },
            "metrics": [
              {
                "label": "状态",
                "value": "生效"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          },
          {
            "id": "set4",
            "title": "去重规则",
            "subtitle": "按发票号码",
            "fields": {
              "参数": "去重规则",
              "当前值": "按发票号码"
            },
            "metrics": [
              {
                "label": "状态",
                "value": "生效"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          },
          {
            "id": "set5",
            "title": "抬头校验",
            "subtitle": "必须为本公司全称",
            "fields": {
              "参数": "抬头校验",
              "当前值": "必须为本公司全称"
            },
            "metrics": [
              {
                "label": "状态",
                "value": "生效"
              },
              {
                "label": "数据来源",
                "value": "原始票据"
              },
              {
                "label": "登记日期",
                "value": "2026-12-07"
              }
            ],
            "checks": [
              {
                "title": "关键字段已核验",
                "ok": true,
                "desc": "日期、金额、抬头、类型与原件一致"
              },
              {
                "title": "复核未完成",
                "ok": false,
                "desc": "需财务二次确认后归档"
              }
            ],
            "records": [
              {
                "title": "台账登记完成",
                "time": "12-07 15:16",
                "desc": "清洗结果写入台账"
              },
              {
                "title": "票据识别完成",
                "time": "12-07 15:15",
                "desc": "提取日期、金额、抬头、类型"
              }
            ],
            "files": [
              {
                "name": "原始票据.json",
                "meta": "来源文件",
                "size": "JSON"
              }
            ]
          }
        ],
        "filters": [
          {
            "label": "全部"
          }
        ]
      },
      "detailTabs": [
        {
          "id": "overview",
          "name": "概览",
          "render": "note"
        },
        {
          "id": "records",
          "name": "处理记录",
          "render": "timeline"
        },
        {
          "id": "files",
          "name": "附件",
          "render": "files"
        }
      ],
      "editFields": [
        {
          "key": "title",
          "label": "工作台名称",
          "required": true,
          "full": true
        },
        {
          "key": "org",
          "label": "报销主体",
          "required": true
        },
        {
          "key": "period",
          "label": "报销周期",
          "required": true
        },
        {
          "key": "limit",
          "label": "餐饮标准（元/笔）",
          "type": "number"
        },
        {
          "key": "dedup",
          "label": "去重规则",
          "type": "select",
          "options": [
            "按发票号码",
            "按票号+金额"
          ]
        },
        {
          "key": "skin",
          "label": "默认皮肤",
          "type": "select",
          "options": [
            "obsidian",
            "aurora",
            "porcelain",
            "jade",
            "moss"
          ]
        },
        {
          "key": "author",
          "label": "署名",
          "full": true
        }
      ],
      "fields": [
        {
          "key": "title",
          "label": "工作台名称",
          "required": true,
          "full": true
        },
        {
          "key": "org",
          "label": "报销主体",
          "required": true
        },
        {
          "key": "period",
          "label": "报销周期",
          "required": true
        },
        {
          "key": "limit",
          "label": "餐饮标准（元/笔）",
          "type": "number"
        },
        {
          "key": "dedup",
          "label": "去重规则",
          "type": "select",
          "options": [
            "按发票号码",
            "按票号+金额"
          ]
        },
        {
          "key": "skin",
          "label": "默认皮肤",
          "type": "select",
          "options": [
            "obsidian",
            "aurora",
            "porcelain",
            "jade",
            "moss"
          ]
        },
        {
          "key": "author",
          "label": "署名",
          "full": true
        }
      ]
    },
    {
      "id": "formats",
      "name": "格式中心",
      "icon": "⧉",
      "group": "智能工具",
      "kind": "formats",
      "title": "格式中心",
      "desc": "一份数据四种视图：ESE、网页、手机、自定义 API 格式。切换模式不改底层数据。",
      "actions": [
        {
          "label": "＋ 新建记录",
          "kind": "primary",
          "to": "#/m/formats/new"
        }
      ],
      "table": {
        "title": "格式数据台账",
        "desc": "点击任意一条，在四种模式间切换预览",
        "searchPlaceholder": "搜索名称或编码…",
        "columns": [
          {
            "key": "title",
            "label": "名称",
            "type": "strong"
          },
          {
            "key": "code",
            "label": "业务编码",
            "type": "text"
          },
          {
            "key": "owner",
            "label": "责任人",
            "type": "person"
          },
          {
            "key": "amount",
            "label": "金额",
            "type": "num"
          },
          {
            "key": "status",
            "label": "状态",
            "type": "tag"
          }
        ],
        "rows": [
          {
            "id": "fmt-01",
            "title": "我的工作台主数据",
            "code": "OR-202601",
            "owner": "林澈",
            "qty": 128,
            "amount": 12800,
            "status": "进行中",
            "updated": "2026-12-04",
            "note": "示例数据，可直接编辑或替换"
          },
          {
            "id": "fmt-02",
            "title": "我的工作台周期核对",
            "code": "ST-202602",
            "owner": "周野",
            "qty": 64,
            "amount": 9460,
            "status": "已完成",
            "updated": "2026-12-03",
            "note": "示例数据，可直接编辑或替换"
          },
          {
            "id": "fmt-03",
            "title": "我的工作台跟进处理",
            "code": "CR-202603",
            "owner": "陈默",
            "qty": 36,
            "amount": 3200,
            "status": "待处理",
            "updated": "2026-12-02",
            "note": "示例数据，可直接编辑或替换"
          },
          {
            "id": "fmt-04",
            "title": "我的工作台资料归档",
            "code": "SU-202604",
            "owner": "张启",
            "qty": 18,
            "amount": 5600,
            "status": "已完成",
            "updated": "2026-12-01",
            "note": "示例数据，可直接编辑或替换"
          },
          {
            "id": "fmt-05",
            "title": "我的工作台异常核销",
            "code": "EX-202605",
            "owner": "林澈",
            "qty": 7,
            "amount": 880,
            "status": "待处理",
            "updated": "2026-11-30",
            "note": "示例数据，可直接编辑或替换"
          },
          {
            "id": "fmt-06",
            "title": "我的工作台统一结算",
            "code": "CH-202606",
            "owner": "周野",
            "qty": 42,
            "amount": 21800,
            "status": "进行中",
            "updated": "2026-11-29",
            "note": "示例数据，可直接编辑或替换"
          }
        ]
      },
      "editFields": [
        {
          "key": "title",
          "label": "名称",
          "required": true,
          "full": true
        },
        {
          "key": "code",
          "label": "业务编码",
          "required": true,
          "hint": "如 OR-20261204"
        },
        {
          "key": "owner",
          "label": "责任人"
        },
        {
          "key": "qty",
          "label": "数量",
          "type": "number"
        },
        {
          "key": "amount",
          "label": "金额",
          "type": "number"
        },
        {
          "key": "status",
          "label": "状态",
          "type": "select",
          "options": [
            "待处理",
            "进行中",
            "已完成"
          ]
        },
        {
          "key": "updated",
          "label": "更新日期",
          "type": "date"
        },
        {
          "key": "note",
          "label": "备注",
          "type": "textarea",
          "full": true
        }
      ],
      "detailTabs": [
        {
          "id": "overview",
          "name": "概览",
          "render": "note",
          "note": "同一条记录，可在四种模式间切换查看。"
        },
        {
          "id": "records",
          "name": "记录",
          "render": "timeline"
        },
        {
          "id": "files",
          "name": "附件",
          "render": "files"
        }
      ]
    }
  ]
};
