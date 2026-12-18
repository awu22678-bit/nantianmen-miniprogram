const {
  productCulturalList,
  productFarmList,
  culturalImgUrls
} = require("../../utils/catalog.js");
const { addToCart } = require("../../utils/cart.js");
const {
  mallBannerXiyou,
  mallNavStore,
  mallNavGift,
  mallNavDiamond,
  mallNavCart,
  mallNavClock
} = require("../../utils/cloud-assets.js");
const { getUrlMap, mapUrl } = require("../../utils/resolve-cloud-urls.js");

const MALL_CLOUD_IDS = [
  mallBannerXiyou,
  mallNavStore,
  mallNavGift,
  mallNavDiamond,
  mallNavCart,
  mallNavClock,
  ...culturalImgUrls(),
  ...productFarmList.map((p) => p.img)
];

function mapProducts(m, list) {
  return list.map((p) => ({
    ...p,
    img: mapUrl(m, p.img),
    imgs: (p.imgs || [p.img]).map((u) => mapUrl(m, u))
  }));
}

Page({
  data: {
    productsCultural: productCulturalList,
    productsFarm: productFarmList,
    bannerBg: mallBannerXiyou,
    navs: [
      { name: "在线商城", img: mallNavStore },
      { name: "最新活动", img: mallNavGift },
      { name: "上新专区", img: mallNavDiamond },
      { name: "购物车", img: mallNavCart },
      { name: "浏览记录", img: mallNavClock }
    ]
  },
  onLoad() {
    getUrlMap(MALL_CLOUD_IDS).then((m) => {
      this.setData({
        bannerBg: mapUrl(m, mallBannerXiyou),
        navs: this.data.navs.map((x) => ({
          ...x,
          img: mapUrl(m, x.img)
        })),
        productsCultural: mapProducts(m, productCulturalList),
        productsFarm: mapProducts(m, productFarmList)
      });
    });
  },
  onShow() {
    const app = getApp();
    const id = app.globalData.mallScrollTo;
    if (!id) return;
    app.globalData.mallScrollTo = "";
    const scroll = () => {
      wx.createSelectorQuery()
        .select(`#${id}`)
        .boundingClientRect()
        .selectViewport()
        .scrollOffset()
        .exec((res) => {
          const rect = res[0];
          const vo = res[1];
          if (!rect || !vo) return;
          const top = rect.top + vo.scrollTop - 16;
          wx.pageScrollTo({
            scrollTop: Math.max(0, top),
            duration: 280
          });
        });
    };
    wx.nextTick(scroll);
    setTimeout(scroll, 120);
  },
  onBannerTap() {
    wx.showToast({ title: "南天门甄选", icon: "none" });
  },
  onBannerCta() {
    wx.showToast({ title: "喜茶馆", icon: "none" });
  },
  onNavTap(e) {
    const i = e.currentTarget.dataset.i;
    if (i === 3) {
      wx.navigateTo({ url: "/pages/cart/cart" });
      return;
    }
    wx.showToast({ title: "敬请期待", icon: "none" });
  },
  onProductTap(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/product-detail/product-detail?id=${id}` });
  },
  onAddTap(e) {
    const id = e.currentTarget.dataset.id;
    addToCart(id, 1);
    wx.showToast({ title: "已加入购物车", icon: "success" });
  }
});
