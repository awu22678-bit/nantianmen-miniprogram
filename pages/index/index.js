const {
  heroGuofeng,
  homeMenuHomestay,
  homeMenuWenchuang,
  homeMenuNongchan,
  homeMenuListen,
  homeMenuTravelbook,
  homeMenuSmartpath,
  homeGuideFamily,
  homeGuideCouple,
  homeGuideSolo,
  homeGuidePublic,
  homeActIcefest,
  homeActCuiniaogu,
  homeActFlowerBugu,
  homeActPeach,
  homeActHavoc,
  homeActBone,
  homeActFlame,
  homeActCave,
  homeActDaughter
} = require("../../utils/cloud-assets.js");
const { getUrlMap, mapUrl } = require("../../utils/resolve-cloud-urls.js");

const INDEX_CLOUD_IDS = [
  heroGuofeng,
  homeActIcefest,
  homeActFlowerBugu,
  homeMenuHomestay,
  homeMenuWenchuang,
  homeMenuNongchan,
  homeMenuListen,
  homeMenuTravelbook,
  homeMenuSmartpath,
  homeGuideFamily,
  homeGuideCouple,
  homeGuideSolo,
  homeGuidePublic,
  homeActPeach,
  homeActHavoc,
  homeActBone,
  homeActFlame,
  homeActCave,
  homeActDaughter
];

Page({
  data: {
    parkName: "南天门村",
    heroImg: heroGuofeng,
    menus: [
      { name: "精品民宿", img: homeMenuHomestay },
      { name: "甄选文创", img: homeMenuWenchuang },
      { name: "甄选农产品", img: homeMenuNongchan },
      { name: "聆听南天门", img: homeMenuListen },
      { name: "旅游攻略", img: homeMenuTravelbook },
      { name: "智慧步道", img: homeMenuSmartpath }
    ],
    guides: [
      { slug: "family", title: "亲子家庭区", img: homeGuideFamily },
      { slug: "couple", title: "情侣疗愈区", img: homeGuideCouple },
      { slug: "solo", title: "单人/写生/养生区", img: homeGuideSolo },
      { slug: "public", title: "全域公共服务区", img: homeGuidePublic }
    ],
    activities: [
      {
        slug: "icefest",
        title: "天宫冰境·西游寻踪",
        sub: "冰瀑天宫意境、西游主题寻迹打卡与弱光夜景 · 冬季主打",
        date: "12月—2月",
        img: homeActIcefest
      },
      {
        slug: "cuiniaogu",
        title: "日游翠鸟谷、夜宿南天门",
        sub: "日间谷地亲水徒步与观鸟，入夜南天门村民宿与夜游配套 · 联动体验",
        date: "全年可约",
        img: homeActCuiniaogu
      },
      {
        slug: "buguflower",
        title: "天宫花海·布谷文化季",
        sub: "梯田花海、筋斗云打卡与生态步道 · 春夏主打",
        date: "3月—8月",
        img: homeActFlowerBugu
      },
      {
        slug: "peach",
        title: "蟠桃盛会",
        sub: "体验王母娘娘的蟠桃宴",
        date: "4月15日",
        img: homeActPeach
      },
      {
        slug: "havoc",
        title: "大闹天宫",
        sub: "沉浸式西游主题活动",
        date: "5月1日",
        img: homeActHavoc
      },
      {
        slug: "bone",
        title: "三打白骨精",
        sub: "剧情演绎与光影互动体验",
        date: "4月22日",
        img: homeActBone
      },
      {
        slug: "flame",
        title: "火焰山历险",
        sub: "绕行芭蕉扇主题的探秘闯关",
        date: "5月10日",
        img: homeActFlame
      },
      {
        slug: "cave",
        title: "水帘洞探秘",
        sub: "花果山洞天实景轻探险",
        date: "5月18日",
        img: homeActCave
      },
      {
        slug: "daughter",
        title: "女儿国奇遇",
        sub: "古渡口情景剧与汉服游园",
        date: "6月1日",
        img: homeActDaughter
      }
    ]
  },
  onLoad() {
    getUrlMap(INDEX_CLOUD_IDS).then((m) => {
      this.setData({
        heroImg: mapUrl(m, heroGuofeng),
        menus: this.data.menus.map((x) => ({
          ...x,
          img: mapUrl(m, x.img)
        })),
        guides: this.data.guides.map((x) => ({
          ...x,
          img: mapUrl(m, x.img)
        })),
        activities: this.data.activities.map((x) => ({
          ...x,
          img: mapUrl(m, x.img)
        }))
      });
    });
  },
  onMenuTap(e) {
    const name = e.currentTarget.dataset.name;
    if (name === "精品民宿") {
      wx.navigateTo({ url: "/pages/homestay/homestay" });
      return;
    }
    if (name === "甄选文创") {
      getApp().globalData.mallScrollTo = "mall-wc";
      wx.switchTab({ url: "/pages/mall/mall" });
      return;
    }
    if (name === "甄选农产品") {
      getApp().globalData.mallScrollTo = "mall-farm";
      wx.switchTab({ url: "/pages/mall/mall" });
      return;
    }
    if (name === "旅游攻略") {
      wx.navigateTo({
        url: "/pages/content-detail/content-detail?kind=guide&slug=hub"
      });
      return;
    }
    wx.showToast({ title: "敬请期待", icon: "none" });
  },
  onGuideTap(e) {
    const slug = e.currentTarget.dataset.slug;
    if (!slug) return;
    wx.navigateTo({
      url: `/pages/guide-poster/guide-poster?type=${slug}`
    });
  },
  onGuideMore() {
    wx.navigateTo({
      url: "/pages/content-detail/content-detail?kind=guide&slug=hub"
    });
  },
  onActivityTap(e) {
    const slug = e.currentTarget.dataset.slug;
    if (!slug) return;
    wx.navigateTo({
      url: `/pages/content-detail/content-detail?kind=act&slug=${slug}`
    });
  },
});
