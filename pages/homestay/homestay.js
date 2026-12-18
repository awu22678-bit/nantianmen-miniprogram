const WEEK = ["日", "一", "二", "三", "四", "五", "六"];

function pad2(n) {
  return String(n).padStart(2, "0");
}

function formatKey(y, m, d) {
  return `${y}-${pad2(m)}-${pad2(d)}`;
}

function parseKey(key) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function keyFromDate(dt) {
  return formatKey(dt.getFullYear(), dt.getMonth() + 1, dt.getDate());
}

function startOfTodayKey() {
  const t = new Date();
  return formatKey(t.getFullYear(), t.getMonth() + 1, t.getDate());
}

function addDaysKey(key, n) {
  const dt = parseKey(key);
  dt.setDate(dt.getDate() + n);
  return keyFromDate(dt);
}

function headlineFromKey(key) {
  const dt = parseKey(key);
  const m = pad2(dt.getMonth() + 1);
  const d = pad2(dt.getDate());
  return `${m}月${d}日 周${WEEK[dt.getDay()]}`;
}

function shortMd(key) {
  const dt = parseKey(key);
  return `${pad2(dt.getMonth() + 1)}.${pad2(dt.getDate())}`;
}

function nightsBetween(inKey, outKey) {
  const a = parseKey(inKey).getTime();
  const b = parseKey(outKey).getTime();
  return Math.max(0, Math.round((b - a) / 86400000));
}

function buildMonth(year, month0, todayKey, checkInKey, checkOutKey) {
  const first = new Date(year, month0, 1);
  const lastDay = new Date(year, month0 + 1, 0).getDate();
  const startPad = first.getDay();
  const weeks = [];
  let row = [];
  for (let i = 0; i < startPad; i++) row.push(null);
  for (let d = 1; d <= lastDay; d++) {
    const key = formatKey(year, month0 + 1, d);
    const dt = new Date(year, month0, d);
    const wd = dt.getDay();
    const disabled = key < todayKey;
    const isWeekend = wd === 0 || wd === 6;
    const isCheckIn = key === checkInKey;
    const isCheckOut = key === checkOutKey;
    const inRange = key > checkInKey && key < checkOutKey;
    const isToday = key === todayKey;
    row.push({
      key,
      d,
      disabled,
      isWeekend,
      isCheckIn,
      isCheckOut,
      inRange,
      isToday
    });
    if (row.length === 7) {
      weeks.push(row);
      row = [];
    }
  }
  if (row.length) {
    while (row.length < 7) row.push(null);
    weeks.push(row);
  }
  return {
    title: `${year}年${month0 + 1}月`,
    weeks
  };
}

const {
  homestayListCover,
  homestayNear1,
  homestayNear2
} = require("../../utils/cloud-assets.js");
const { getUrlMap, mapUrl } = require("../../utils/resolve-cloud-urls.js");

const LISTING_COVER_IDS = [homestayListCover, homestayNear1, homestayNear2];

const SORT_OPTIONS = [
  "欢迎度排序",
  "好评优先",
  "点评数多→少",
  "低价优先",
  "高价优先"
];
const LOC_OPTIONS = ["不限位置", "延庆区", "密云区", "怀柔区", "近地铁"];
const PRICE_OPTIONS = ["不限", "¥300以下", "¥300-600", "¥600-1000", "¥1000以上"];
const GUEST_OPTIONS = ["不限", "1人", "2人·1居", "3-4人", "5-7人", "8人以上"];
const FILTER_OPTIONS = ["优选民宿", "即时确认", "免费取消", "有厨房", "可停车"];

function buildCalendarMonths(checkInKey, checkOutKey) {
  const todayKey = startOfTodayKey();
  const base = parseKey(checkInKey);
  const y = base.getFullYear();
  const m0 = base.getMonth();
  const months = [];
  for (let i = 0; i < 3; i++) {
    const dt = new Date(y, m0 + i, 1);
    months.push(
      buildMonth(dt.getFullYear(), dt.getMonth(), todayKey, checkInKey, checkOutKey)
    );
  }
  return months;
}

Page({
  data: {
    city: "北京市",
    checkInKey: "2026-04-10",
    checkOutKey: "2026-04-11",
    checkInShort: "04.10",
    checkOutShort: "04.11",
    checkInHeadline: "04月10日 周五",
    checkOutHeadline: "04月11日 周六",
    nights: 1,
    searchPh: "关键字/位置/品牌/楼宇",
    searchQuery: "",
    listingCount: 420,
    sortLabel: "欢迎度排序",
    locationLabel: "位置",
    guestLabel: "人数",
    priceLabel: "价格",
    filterSel: "",
    filterOpen: "",
    dropItems: [],
    caretUp: "\u25B2",
    caretDown: "\u25BC",
    showCalendar: false,
    calendarPickEnd: false,
    calendarMonths: [],
    giftChar: "\uD83C\uDF81",
    heartChar: "\u2661",
    pinChar: "\uD83D\uDCCD",
    chipTags: [
      {
        id: "grade",
        text: "房屋等级",
        arrow: true,
        sym: "\uD83C\uDFE0",
        picked: false
      },
      {
        id: "tonight",
        text: "今夜特价",
        sym: "\uD83D\uDD25",
        picked: false
      },
      {
        id: "self",
        text: "自助入住",
        sym: "\uD83D\uDD11",
        picked: false
      },
      { id: "metro", text: "近地铁", sym: "", picked: false }
    ],
    listings: [
      {
        id: "1",
        cover: homestayListCover,
        imgTotal: 30,
        badgeStyle: "diamond",
        badgeText: "钻石民宿",
        rating: "4.9",
        ratingTxt: "超棒",
        reviewCount: "193",
        quote: "装修有特色，在村里算很好的；房东很热情",
        title: "春归有觅处 南山·晓翌 三居fusion古村落独家院",
        tags: [
          { type: "orange", text: "优选民宿", sym: "\uD83D\uDC4D" },
          { type: "plain", text: "中式风", sym: "" },
          { type: "plain", text: "乡村民宿类", sym: "" },
          { type: "plain", text: "花园", sym: "" },
          { type: "plain", text: "卡拉OK", sym: "" },
          { type: "plain", text: "私家花园", sym: "" }
        ],
        spec: "3居3床4人·整套160㎡·近百里山水画廊核心区",
        loc: "北京·延庆区·百里山水画廊核心区",
        price: "3372",
        save: "1516"
      },
      {
        id: "2",
        cover: homestayNear1,
        imgTotal: 22,
        badgeStyle: "strict",
        badgeText: "严选民宿",
        rating: "4.8",
        ratingTxt: "棒",
        reviewCount: "128",
        quote: "房东热情，卫生干净，周边安静适合度假",
        title: "水云间·延庆轻奢独栋小院近龙庆峡",
        tags: [
          { type: "orange", text: "优选民宿", sym: "\uD83D\uDC4D" },
          { type: "yellow", text: "经济型", sym: "" },
          { type: "outline", text: "房东服务赞", sym: "" },
          { type: "plain", text: "可停车", sym: "" },
          { type: "plain", text: "近景区", sym: "" }
        ],
        spec: "2居2床4人·整套90㎡·带小院",
        loc: "北京·延庆区·旧县镇",
        price: "1288",
        save: "420"
      },
      {
        id: "3",
        cover: homestayNear2,
        imgTotal: 18,
        badgeStyle: "gold",
        badgeText: "金民宿",
        rating: "4.9",
        ratingTxt: "超棒",
        reviewCount: "86",
        quote: "房东回复及时，设施齐全，下次还来",
        title: "云上院子·复式LOFT 观景露台 可做饭",
        tags: [
          { type: "orange", text: "优选民宿", sym: "\uD83D\uDC4D" },
          { type: "plain", text: "复式loft", sym: "" },
          { type: "plain", text: "可做饭", sym: "" },
          { type: "plain", text: "近高速", sym: "" }
        ],
        spec: "1居1床2人·LOFT 55㎡",
        loc: "北京·怀柔区·雁栖湖片区",
        price: "856",
        save: "200"
      }
    ]
  },

  onLoad() {
    const checkInKey = startOfTodayKey();
    const checkOutKey = addDaysKey(checkInKey, 1);
    const nights = nightsBetween(checkInKey, checkOutKey) || 1;
    this.setData({
      checkInKey,
      checkOutKey,
      checkInShort: shortMd(checkInKey),
      checkOutShort: shortMd(checkOutKey),
      checkInHeadline: headlineFromKey(checkInKey),
      checkOutHeadline: headlineFromKey(checkOutKey),
      nights
    });
    getUrlMap(LISTING_COVER_IDS).then((m) => {
      const listings = this.data.listings.map((row, idx) =>
        idx < LISTING_COVER_IDS.length
          ? { ...row, cover: mapUrl(m, LISTING_COVER_IDS[idx]) }
          : row
      );
      this.setData({ listings });
    });
  },

  syncDateDisplay() {
    const { checkInKey, checkOutKey } = this.data;
    const nights = nightsBetween(checkInKey, checkOutKey) || 1;
    this.setData({
      checkInShort: shortMd(checkInKey),
      checkOutShort: shortMd(checkOutKey),
      checkInHeadline: headlineFromKey(checkInKey),
      checkOutHeadline: headlineFromKey(checkOutKey),
      nights
    });
  },

  refreshCalendar() {
    const { checkInKey, checkOutKey } = this.data;
    this.setData({
      calendarMonths: buildCalendarMonths(checkInKey, checkOutKey)
    });
  },

  onCityTap() {
    wx.showActionSheet({
      itemList: ["北京", "上海", "杭州", "成都"],
      success: (r) => {
        const list = ["北京市", "上海市", "杭州市", "成都市"];
        if (r.tapIndex >= 0) {
          const city = list[r.tapIndex];
          this.setData({
            city,
            searchQuery: ""
          });
        }
      }
    });
  },

  onDateRowTap() {
    this.refreshCalendar();
    this.setData({
      showCalendar: true,
      calendarPickEnd: false,
      filterOpen: "",
      dropItems: []
    });
  },

  closeCalendar() {
    this.syncDateDisplay();
    this.setData({ showCalendar: false });
  },

  onCalendarDayTap(e) {
    const key = e.currentTarget.dataset.key;
    if (!key) return;
    const todayKey = startOfTodayKey();
    if (key < todayKey) return;

    let checkInKey = this.data.checkInKey;
    let checkOutKey = this.data.checkOutKey;
    let calendarPickEnd = this.data.calendarPickEnd;

    if (!calendarPickEnd) {
      checkInKey = key;
      if (checkOutKey <= checkInKey) checkOutKey = addDaysKey(checkInKey, 1);
      calendarPickEnd = true;
    } else if (key <= checkInKey) {
      checkInKey = key;
      checkOutKey = addDaysKey(checkInKey, 1);
    } else {
      checkOutKey = key;
    }

    const nights = nightsBetween(checkInKey, checkOutKey) || 1;
    this.setData({
      checkInKey,
      checkOutKey,
      calendarPickEnd,
      nights,
      checkInShort: shortMd(checkInKey),
      checkOutShort: shortMd(checkOutKey),
      checkInHeadline: headlineFromKey(checkInKey),
      checkOutHeadline: headlineFromKey(checkOutKey),
      calendarMonths: buildCalendarMonths(checkInKey, checkOutKey)
    });
  },

  noop() {},

  onSearchInput(e) {
    this.setData({ searchQuery: e.detail.value || "" });
  },

  onSearchConfirm(e) {
    const q = (e.detail.value || "").trim() || this.data.searchPh;
    wx.showToast({ title: `搜索：${q}`, icon: "none" });
  },

  onFilterBarTap(e) {
    const kind = e.currentTarget.dataset.kind;
    if (this.data.filterOpen === kind) {
      this.setData({ filterOpen: "", dropItems: [] });
      return;
    }
    let labels = [];
    let cur = "";
    if (kind === "sort") {
      labels = SORT_OPTIONS;
      cur = this.data.sortLabel;
    } else if (kind === "location") {
      labels = LOC_OPTIONS;
      cur =
        this.data.locationLabel === "位置"
          ? "不限位置"
          : this.data.locationLabel;
    } else if (kind === "guest") {
      labels = GUEST_OPTIONS;
      cur = this.data.guestLabel === "人数" ? "不限" : this.data.guestLabel;
    } else if (kind === "price") {
      labels = PRICE_OPTIONS;
      cur = this.data.priceLabel === "价格" ? "不限" : this.data.priceLabel;
    } else if (kind === "filter") {
      labels = FILTER_OPTIONS;
      cur = this.data.filterSel;
    }
    const dropItems = labels.map((l) => ({ l, on: cur === l }));
    this.setData({ filterOpen: kind, dropItems });
  },

  closeFilter() {
    this.setData({ filterOpen: "", dropItems: [] });
  },

  onDropPick(e) {
    const l = e.currentTarget.dataset.l;
    const t = this.data.filterOpen;
    if (t === "sort") {
      this.setData({ sortLabel: l, filterOpen: "", dropItems: [] });
    } else if (t === "location") {
      this.setData({
        locationLabel: l === "不限位置" ? "位置" : l,
        filterOpen: "",
        dropItems: []
      });
    } else if (t === "guest") {
      this.setData({
        guestLabel: l === "不限" ? "人数" : l,
        filterOpen: "",
        dropItems: []
      });
    } else if (t === "price") {
      this.setData({
        priceLabel: l === "不限" ? "价格" : l,
        filterOpen: "",
        dropItems: []
      });
    } else if (t === "filter") {
      this.setData({ filterSel: l, filterOpen: "", dropItems: [] });
      wx.showToast({ title: `筛选：${l}`, icon: "none" });
    }
  },

  onChipTap(e) {
    const id = e.currentTarget.dataset.id;
    const chipTags = this.data.chipTags.map((c) =>
      c.id === id ? { ...c, picked: !c.picked } : c
    );
    const hit = chipTags.find((c) => c.id === id);
    this.setData({ chipTags });
    wx.showToast({ title: `${hit.text}${hit.picked ? "·已选" : "·取消"}`, icon: "none" });
  },

  onPromoTap() {
    wx.showToast({ title: "连住专享券·已领取", icon: "none" });
  },

  onListingTap(e) {
    const id = e.currentTarget.dataset.id || "";
    wx.navigateTo({
      url: `/pages/homestay-detail/homestay-detail?id=${encodeURIComponent(id)}`
    });
  },

  onHeartTap(e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({ title: id ? "已收藏" : "收藏", icon: "none" });
  }
});
