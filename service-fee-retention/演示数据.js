/* 固定模拟数据；平台合作方身份、合作机构与商品店铺分别维护。 */
window.初始演示数据 = () => ({
  "ips": [
    {
      "id": "luo",
      "name": "洛哥AP",
      "mcn": "乔恩",
      "matrix": "AP·宋火火",
      "mode": "自主绑定KOC", "bindingType": "签约达人", "retainEnabled": true, "retainRate": 2.5
    },
    {
      "id": "sample",
      "name": "示例IP",
      "mcn": "乔恩",
      "matrix": "示例主账号",
      "mode": "自主绑定KOC", "bindingType": "矩阵达人", "retainEnabled": false, "retainRate": null
    }
  ],
  "companies": [
    {
      "id": "jiu",
      "name": "九一坊"
    },
    {
      "id": "new",
      "name": "新合作机构"
    }
  ],
  "relations": [
    {
      "ip": "luo",
      "company": "jiu",
      "actorIds": [],
      "shopIds": [
        "shop-1",
        "shop-2"
      ]
    },
    {
      "ip": "luo",
      "company": "new",
      "actorIds": [
        "source-new"
      ],
      "shopIds": [
        "shop-1",
        "shop-2"
      ]
    },
    {
      "ip": "sample",
      "company": "jiu",
      "actorIds": [],
      "shopIds": []
    }
  ],
  "catalog": [
    {
      "id": "738102600001",
      "name": "AP 冬日羊毛呢外套",
      "price": "399",
      "icon": "♧",
      "shop": "shop-1"
    },
    {
      "id": "738102600002",
      "name": "AP 经典针织开衫",
      "price": "299",
      "icon": "♧",
      "shop": "shop-1"
    },
    {
      "id": "738102600003",
      "name": "AP 气质连衣裙",
      "price": "599",
      "icon": "♧",
      "shop": "shop-2"
    },
    {
      "id": "738102600004",
      "name": "AP 日常直筒休闲裤",
      "price": "239",
      "icon": "♧",
      "shop": "shop-1"
    }
  ],
  "plans": [
    {
      "id": "plan-a1",
      "ip": "luo",
      "company": "jiu",
      "product": "738102600001",
      "source": "站外导入",
      "applicant": "",
      "status": "已上架",
      "url": "https://example.invalid/jiu/738102600001",
      "rate": "12%",
      "fee": "4%",
      "end": "2026-12-31",
      "submit": "2026-12-01 10:30"
    },
    {
      "id": "plan-b1",
      "ip": "luo",
      "company": "new",
      "product": "738102600001",
      "source": "站内报名",
      "applicant": "新机构团长",
      "status": "已上架",
      "url": "https://example.invalid/new/738102600001",
      "rate": "12%",
      "fee": "3%",
      "end": "2026-12-31",
      "submit": "2026-12-02 09:20"
    },
    {
      "id": "plan-a2",
      "ip": "luo",
      "company": "jiu",
      "product": "738102600002",
      "source": "站外导入",
      "applicant": "",
      "status": "已上架",
      "url": "https://example.invalid/jiu/738102600002",
      "rate": "15%",
      "fee": "4%",
      "end": "2026-12-31",
      "submit": "2026-12-01 10:30"
    },
    {
      "id": "plan-b2",
      "ip": "luo",
      "company": "new",
      "product": "738102600002",
      "source": "站内报名",
      "applicant": "新机构团长",
      "status": "待上架",
      "url": "https://example.invalid/new/738102600002",
      "rate": "15%",
      "fee": "3%",
      "end": "2026-12-31",
      "submit": "2026-12-02 09:20"
    },
    {
      "id": "plan-a3",
      "ip": "luo",
      "company": "jiu",
      "product": "738102600003",
      "source": "站外导入",
      "applicant": "",
      "status": "已上架",
      "url": "https://example.invalid/jiu/738102600003",
      "rate": "10%",
      "fee": "4%",
      "end": "2026-12-31",
      "submit": "2026-12-01 10:30"
    },
    {
      "id": "plan-b4",
      "ip": "luo",
      "company": "new",
      "product": "738102600004",
      "source": "站内报名",
      "applicant": "新机构团长",
      "status": "已下架",
      "url": "https://example.invalid/new/738102600004",
      "rate": "10%",
      "fee": "3%",
      "end": "2026-12-31",
      "submit": "2026-12-02 09:20"
    }
  ],
  "accounts": [
    {
      "id": "a0",
      "ip": "luo",
      "company": "jiu",
      "name": "小北的衣橱",
      "douyin": "style_jiu_1",
      "uid": "739910000000000000",
      "phone": "138****2020",
      "status": "已绑定",
      "time": "2026-11-25 10:00:00",
      "unbindTime": "",
      "gmv30": "12800.00"
    },
    {
      "id": "a1",
      "ip": "luo",
      "company": "jiu",
      "name": "阿沫穿搭",
      "douyin": "style_jiu_2",
      "uid": "739910000000000001",
      "phone": "138****2021",
      "status": "已合作",
      "time": "2026-11-24 10:00:00",
      "unbindTime": "",
      "gmv30": "16000.00"
    },
    {
      "id": "a2",
      "ip": "luo",
      "company": "jiu",
      "name": "晴川日记",
      "douyin": "style_jiu_3",
      "uid": "739910000000000002",
      "phone": "138****2022",
      "status": "已合作",
      "time": "2026-11-23 10:00:00",
      "unbindTime": "",
      "gmv30": "19200.00"
    },
    {
      "id": "a3",
      "ip": "luo",
      "company": "jiu",
      "name": "小麦衣橱",
      "douyin": "style_jiu_4",
      "uid": "739910000000000003",
      "phone": "138****2023",
      "status": "已合作",
      "time": "2026-11-22 10:00:00",
      "unbindTime": "",
      "gmv30": "22400.00"
    },
    {
      "id": "a4",
      "ip": "luo",
      "company": "jiu",
      "name": "清风穿搭",
      "douyin": "style_jiu_5",
      "uid": "739910000000000004",
      "phone": "138****2024",
      "status": "已合作",
      "time": "2026-11-21 10:00:00",
      "unbindTime": "",
      "gmv30": "25600.00"
    },
    {
      "id": "b0",
      "ip": "luo",
      "company": "new",
      "name": "一禾穿搭",
      "douyin": "style_new_1",
      "uid": "739920000000000000",
      "phone": "139****3020",
      "status": "已绑定",
      "time": "2026-12-02 11:00:00",
      "unbindTime": "",
      "gmv30": "8600.00"
    },
    {
      "id": "b1",
      "ip": "luo",
      "company": "new",
      "name": "可可衣橱",
      "douyin": "style_new_2",
      "uid": "739920000000000001",
      "phone": "139****3021",
      "status": "已合作",
      "time": "2026-12-01 11:00:00",
      "unbindTime": "",
      "gmv30": "10400.00"
    },
    {
      "id": "b2",
      "ip": "luo",
      "company": "new",
      "name": "阿梨日记",
      "douyin": "style_new_3",
      "uid": "739920000000000002",
      "phone": "139****3022",
      "status": "已合作",
      "time": "2026-12-02 11:00:00",
      "unbindTime": "",
      "gmv30": "12200.00"
    },
    {
      "id": "pending",
      "ip": "luo",
      "company": "",
      "name": "小雨穿搭",
      "douyin": "xiaoyu_style",
      "uid": "739930000000000001",
      "phone": "137****4101",
      "status": "待IP审核",
      "time": "",
      "unbindTime": "",
      "gmv30": "—"
    },
    {
      "id": "waiting",
      "ip": "luo",
      "company": "new",
      "name": "南风衣橱",
      "douyin": "nanfeng_style",
      "uid": "739930000000000002",
      "phone": "137****4102",
      "status": "待账号绑定",
      "time": "",
      "unbindTime": "",
      "gmv30": "—"
    },
    {
      "id": "old",
      "ip": "luo",
      "company": "jiu",
      "name": "冬日穿搭",
      "douyin": "winter_style",
      "uid": "739930000000000003",
      "phone": "137****4103",
      "status": "已解绑",
      "time": "2026-09-20 12:00:00",
      "unbindTime": "2026-11-30 14:00:00",
      "gmv30": "9200.00"
    },
    {
      "id": "sample-account",
      "ip": "sample",
      "company": "jiu",
      "name": "示例账号",
      "douyin": "sample_style",
      "uid": "739940000000000001",
      "phone": "137****4104",
      "status": "已合作",
      "time": "2026-11-20 12:00:00",
      "unbindTime": "",
      "gmv30": "—"
    }
  ],
  "logs": [],
  "inbox": [
    {
      "id": "incoming1",
      "sourceId": "source-new",
      "product": "738102600004",
      "applicant": "新机构团长",
      "url": "https://example.invalid/new/738102600004"
    },
    {
      "id": "incoming2",
      "sourceId": "source-unmatched",
      "product": "738102600003",
      "applicant": "未配置的报名团长",
      "url": "https://example.invalid/unmatched/738102600003"
    }
  ],
  "shops": [
    {
      "id": "shop-1",
      "name": "AP女装旗舰店"
    },
    {
      "id": "shop-2",
      "name": "AP精品服饰店"
    }
  ],
  "actors": [
    {
      "id": "source-new",
      "name": "新机构团长",
      "type": "团长"
    },
    {
      "id": "source-merchant",
      "name": "示例报名商家",
      "type": "商家"
    }
  ],
  "registrationPlans": [
    {
      "id": "registration-0",
      "ip": "luo",
      "company": "new",
      "actorId": "source-new",
      "product": "738102600001",
      "activity": "洛哥合作活动",
      "status": "推广中",
      "url": "https://example.invalid/new/738102600001",
      "linkedPlan": "plan-b1"
    },
    {
      "id": "registration-1",
      "ip": "luo",
      "company": "new",
      "actorId": "source-new",
      "product": "738102600002",
      "activity": "洛哥合作活动",
      "status": "推广中",
      "url": "https://example.invalid/new/738102600002",
      "linkedPlan": "plan-b2"
    },
    {
      "id": "registration-2",
      "ip": "luo",
      "company": "new",
      "actorId": "source-new",
      "product": "738102600004",
      "activity": "洛哥合作活动",
      "status": "推广中",
      "url": "https://example.invalid/new/738102600004",
      "linkedPlan": "plan-b4"
    },
    {
      "id": "registration-pending",
      "ip": "luo",
      "company": "new",
      "actorId": "source-new",
      "product": "738102600003",
      "activity": "洛哥合作活动",
      "status": "待审核",
      "url": "https://example.invalid/new?id=738102600003"
    },
    {
      "id": "registration-merchant",
      "ip": "",
      "company": "",
      "actorId": "source-merchant",
      "product": "738102600002",
      "activity": "示例合作活动",
      "status": "待审核",
      "url": "https://example.invalid/merchant?id=738102600002"
    },
    {
      "id": "registration-reject",
      "ip": "luo",
      "company": "new",
      "actorId": "source-new",
      "product": "738102600002",
      "activity": "洛哥合作活动",
      "status": "申请未通过",
      "url": "https://example.invalid/new?id=738102600002"
    },
    {
      "id": "registration-stop",
      "ip": "luo",
      "company": "new",
      "actorId": "source-new",
      "product": "738102600004",
      "activity": "洛哥合作活动",
      "status": "合作已终止",
      "url": "https://example.invalid/new?id=738102600004"
    },
    {
      "id": "registration-expired",
      "ip": "luo",
      "company": "new",
      "actorId": "source-new",
      "product": "738102600001",
      "activity": "洛哥合作活动",
      "status": "合作已到期",
      "url": "https://example.invalid/new?id=738102600001"
    }
  ]
});
