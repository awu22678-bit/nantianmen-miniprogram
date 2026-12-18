const WEEK = ["日", "一", "二", "三", "四", "五", "六"];

function pad2(n) {
  return String(n).padStart(2, "0");
}

function dateToKey(dt) {
  return `${dt.getFullYear()}-${pad2(dt.getMonth() + 1)}-${pad2(dt.getDate())}`;
}

function parseKey(key) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function startOfTodayKey() {
  const t = new Date();
  return `${t.getFullYear()}-${pad2(t.getMonth() + 1)}-${pad2(t.getDate())}`;
}

function addDayKey(key, n) {
  const dt = parseKey(key);
  dt.setDate(dt.getDate() + n);
  return dateToKey(dt);
}

function lineFromKey(key) {
  const dt = parseKey(key);
  return `${pad2(dt.getMonth() + 1)}月${pad2(dt.getDate())}日 周${WEEK[dt.getDay()]}`;
}

function bottomFromKey(key) {
  const dt = parseKey(key);
  return `${pad2(dt.getMonth() + 1)}-${pad2(dt.getDate())}`;
}

function mdFromKey(key) {
  const dt = parseKey(key);
  return `${pad2(dt.getMonth() + 1)}月${pad2(dt.getDate())}日`;
}

function nightsFromKeys(inK, outK) {
  const a = parseKey(inK).getTime();
  const b = parseKey(outK).getTime();
  return Math.max(1, Math.round((b - a) / 86400000));
}

function defaultStayKeys() {
  const now = new Date();
  const inDt = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const outDt = new Date(inDt);
  outDt.setDate(outDt.getDate() + 1);
  return { checkInKey: dateToKey(inDt), checkOutKey: dateToKey(outDt) };
}

const {
  homestayListCover,
  homestayDetailBedroom,
  homestayNearD,
  homestayNear2,
  landlordAvatar,
  reviewP1,
  reviewP2,
  reviewP3
} = require("../../utils/cloud-assets.js");
const { getUrlMap, mapUrl } = require("../../utils/resolve-cloud-urls.js");

const DETAIL_CLOUD_IDS = [
  homestayListCover,
  homestayDetailBedroom,
  homestayNearD,
  homestayNear2,
  landlordAvatar,
  reviewP1,
  reviewP2,
  reviewP3
];

Page({
  data: {
    statusBarH: 20,
    navH: 44,
    menuRightGap: 100,
    galleryIdx: 0,
    gallery: [homestayListCover, homestayDetailBedroom],
    heroTabs: ["封面", "WOW亮点!", "客厅", "卧室", "厨房", "相册 >"],
    heartCount: 70,
    title: "春归有觅处 南山·晓翌 三居fusion古村落独院",
    subBanner: "经济型，干净卫生设施齐全",
    tags: [
      "中式风",
      "乡村民宿类",
      "山景",
      "卡拉OK",
      "私家花园",
      "可带宠物"
    ],
    rating: "4.9",
    ratingTxt: "超棒",
    reviewCount: "2",
    quote: "颇有世外桃源的气韵",
    district: "北京·延庆区",
    addrShort: "延庆区·古村落景区旁（详见地图）",
    checkInLine: "",
    checkOutLine: "",
    nights: 1,
    suiteTitle: "山景三室二厅套房A",
    suiteSpec: "3居 3张大床·1张单人床 7人 整套 160㎡",
    suitePerks: "7份早餐 30分钟内免费取消",
    suiteThumb: homestayListCover,
    price: "3372",
    save: "1516",
    bottomIn: "",
    bottomOut: "",
    checkInKey: "",
    checkOutKey: "",
    checkOutKeyMin: "",
    todayKey: "",
    heartChar: "\u2661",
    giftChar: "\uD83C\uDF81",
    pinChar: "\uD83D\uDCCD",
    backChar: "\u2190",
    camChar: "\uD83D\uDCF7",
    infoChar: "\u24D8",
    reviewDimRows: [
      [
        { k: "描述", v: "4.9" },
        { k: "位置", v: "4.9" },
        { k: "便捷", v: "4.9" }
      ],
      [
        { k: "服务", v: "4.9" },
        { k: "卫生", v: "4.9" },
        { k: "性价比", v: "4.9" }
      ]
    ],
    reviewUser: {
      name: "E***6",
      avatar: homestayListCover,
      stayDate: "2024-04-21入住",
      tags: [
        "有Wifi",
        "床上用品干净",
        "房东热情",
        "超高性价比",
        "房东回复快"
      ],
      text:
        "平日来的最大好处就是独享整条河道。水太干净了！晚上星空简直震撼！房间装修很见心思，…",
      photos: [reviewP1, reviewP2, reviewP3, homestayDetailBedroom],
      photoMore: 7
    },
    otherListings: [
      {
        id: "d",
        thumb: homestayNearD,
        ribbon: "",
        title: "山景二室一厅套房D",
        spec: "2居 1张1.8米大床·1张大通铺榻榻米 4-6人 整套 80㎡",
        perk: "",
        showSave: false,
        saveAmt: "",
        price: "1464"
      },
      {
        id: "e",
        thumb: homestayNear2,
        ribbon: "严选民宿",
        title: "山景一室一厅套房E",
        spec: "1居 1张1.8米大床 2-3人 整套 45㎡",
        perk: "",
        showSave: true,
        saveAmt: "338",
        price: "1288"
      }
    ],
    landlord: {
      avatar: landlordAvatar,
      name: "Rachel Lee",
      tag1: "自然人房东",
      tag2: "实名验证",
      tag3: "14套房屋",
      goodRate: "100%",
      reviewHint: "共313条点评",
      confirmRate: "100%"
    },
    rules: {
      disclaimer: "以下规则由房东制定，请仔细阅读并遵守",
      checkInOut: "14:00-(次日)3:00入住，12:00前退房",
      cancelFree: "30分钟内免费取消",
      cancelNote: "订单确认30分钟后，取消订单将扣除全部房费",
      tableRow1Tag: "当前阶段",
      tableRow1Left: "预订成功后30分钟内",
      tableRow1Right: "免费取消",
      tableRow2Left: "",
      tableRow2Right: "取消扣全款"
    },
    reqItems: [
      { label: "接待婴儿", ok: false, sym: "\u2715" },
      { label: "接待儿童", ok: true, sym: "\u2713" },
      { label: "接待老人", ok: true, sym: "\u2713" },
      { label: "接待海外", ok: true, sym: "\u2713" },
      { label: "接待港澳台", ok: true, sym: "\u2713" },
      { label: "带宠物", ok: true, sym: "\u2713" }
    ],
    fee: {
      disclaimer: "以下规则由房东制定，请仔细阅读并遵守",
      deposit:
        "¥500，下单后入住前通过平台支付，离店后如房屋无污染/损坏全额退还。",
      extraPeople: "标准入住7人，不可加人"
    },
    facilitySections: [
      {
        title: "服务",
        grid: false,
        items: [
          { name: "免费停车位", ok: true, sym: "\u2713" },
          { name: "行李寄存", ok: true, sym: "\u2713" },
          { name: "前台接待", ok: true, sym: "\u2713" }
        ]
      },
      {
        title: "基础",
        grid: true,
        items: [
          { name: "无线网络", ok: true, sym: "\u2713" },
          { name: "电梯", ok: false, sym: "\u00D7" },
          { name: "落地窗", ok: true, sym: "\u2713" },
          { name: "空调-冷暖", ok: true, sym: "\u2713" },
          { name: "暖气", ok: true, sym: "\u2713" },
          { name: "晾衣架", ok: true, sym: "\u2713" }
        ]
      },
      {
        title: "卫浴",
        grid: true,
        items: [
          { name: "热水", ok: true, sym: "\u2713" },
          { name: "独立卫浴", ok: true, sym: "\u2713" },
          { name: "电吹风", ok: true, sym: "\u2713" }
        ]
      }
    ],
    reviewPhotoLast: 3
  },

  onLoad() {
    const sys = wx.getSystemInfoSync();
    let menuRightGap = 100;
    try {
      const m = wx.getMenuButtonBoundingClientRect();
      if (m && m.width) {
        menuRightGap = sys.windowWidth - m.left + 8;
      }
    } catch (e) {}
    const statusBarH = sys.statusBarHeight || 20;
    const navH = 44;
    getUrlMap(DETAIL_CLOUD_IDS).then((m) => {
      const r = (id) => mapUrl(m, id);
      const { checkInKey, checkOutKey } = defaultStayKeys();
      this.setData(
        {
          statusBarH,
          navH,
          menuRightGap,
          gallery: [r(homestayListCover), r(homestayDetailBedroom)],
          suiteThumb: r(homestayListCover),
          reviewUser: {
            ...this.data.reviewUser,
            avatar: r(homestayListCover),
            photos: [
              r(reviewP1),
              r(reviewP2),
              r(reviewP3),
              r(homestayDetailBedroom)
            ]
          },
          otherListings: this.data.otherListings.map((x) => ({
            ...x,
            thumb: r(x.id === "d" ? homestayNearD : homestayNear2)
          })),
          landlord: {
            ...this.data.landlord,
            avatar: r(landlordAvatar)
          }
        },
        () => this.applyStayKeys(checkInKey, checkOutKey)
      );
    });
  },

  applyStayKeys(checkInKey, checkOutKey) {
    const todayKey = startOfTodayKey();
    let inK = checkInKey;
    let outK = checkOutKey;
    if (inK < todayKey) inK = todayKey;
    if (outK <= inK) outK = addDayKey(inK, 1);
    const outMd = mdFromKey(outK);
    const cut = `${outMd}12:26前`;
    const perkLine = (i) =>
      `${i === 0 ? "4" : "2"}份早餐 ${cut}可免费取消`;
    this.setData({
      todayKey,
      checkInKey: inK,
      checkOutKey: outK,
      checkOutKeyMin: addDayKey(inK, 1),
      checkInLine: `${lineFromKey(inK)} 入住`,
      checkOutLine: `${lineFromKey(outK)} 离开`,
      nights: nightsFromKeys(inK, outK),
      bottomIn: bottomFromKey(inK),
      bottomOut: bottomFromKey(outK),
      otherListings: this.data.otherListings.map((x, i) => ({
        ...x,
        perk: perkLine(i)
      })),
      "rules.tableRow2Left": `${outMd}12:33后`
    });
  },

  onCheckInPick(e) {
    const v = e.detail.value;
    if (v < this.data.todayKey) return;
    let out = this.data.checkOutKey;
    if (out <= v) out = addDayKey(v, 1);
    this.applyStayKeys(v, out);
  },

  onCheckOutPick(e) {
    const v = e.detail.value;
    const inn = this.data.checkInKey;
    if (v <= inn) {
      wx.showToast({ title: "离店须晚于入住", icon: "none" });
      return;
    }
    this.applyStayKeys(inn, v);
  },

  onBack() {
    const pages = getCurrentPages();
    if (pages.length <= 1) {
      wx.redirectTo({ url: "/pages/homestay/homestay" });
      return;
    }
    wx.navigateBack({
      delta: 1,
      fail: () => {
        wx.redirectTo({ url: "/pages/homestay/homestay" });
      }
    });
  },

  onSwiperChange(e) {
    this.setData({ galleryIdx: e.detail.current });
  },

  onBookTap() {
    wx.showToast({ title: "预订流程敬请期待", icon: "none" });
  },

  onConsultTap() {
    wx.showToast({ title: "咨询房东敬请期待", icon: "none" });
  },

  onContactHost() {
    wx.showToast({ title: "联系房东敬请期待", icon: "none" });
  },

  onShareAppMessage() {
    return {
      title: this.data.title,
      path: "/pages/homestay-detail/homestay-detail"
    };
  },

  onExpandListings() {
    wx.showToast({ title: "全部房源敬请期待", icon: "none" });
  },

  onAllReviews() {
    wx.showToast({ title: "全部点评", icon: "none" });
  },

  onAllFacilities() {
    wx.showToast({ title: "全部设施", icon: "none" });
  },

  onNearRoomTap() {
    wx.showToast({ title: "房型详情敬请期待", icon: "none" });
  },

  onLandlordHome() {
    wx.showToast({ title: "房东主页", icon: "none" });
  },

  onAllRules() {
    wx.showToast({ title: "全部须知", icon: "none" });
  },

  onAllFeeRules() {
    wx.showToast({ title: "费用全部须知", icon: "none" });
  }
});
