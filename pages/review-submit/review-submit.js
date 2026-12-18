const { getPendingByRid, markReviewed, addExtraReview } = require("../../utils/orders.js");
const { getUrlMap, mapUrl } = require("../../utils/resolve-cloud-urls.js");

Page({
  data: {
    rid: "",
    item: null,
    stars: 5,
    text: "",
    starArr: [1, 2, 3, 4, 5]
  },
  onLoad(q) {
    const rid = q.rid ? decodeURIComponent(q.rid) : "";
    const item = getPendingByRid(rid);
    if (!item) {
      wx.showToast({ title: "订单已评价或不存在", icon: "none" });
      setTimeout(() => wx.navigateBack(), 1500);
      return;
    }
    this.setData({ rid, item });
    getUrlMap([item.img]).then((m) => {
      this.setData({
        item: { ...item, img: mapUrl(m, item.img) }
      });
    });
  },
  onStar(e) {
    const n = Number(e.currentTarget.dataset.n) || 5;
    this.setData({ stars: n });
  },
  onInput(e) {
    this.setData({ text: e.detail.value });
  },
  onSubmit() {
    const { rid, item, stars, text } = this.data;
    if (!item) return;
    const t = (text || "").trim();
    if (!t) {
      wx.showToast({ title: "请填写评价内容", icon: "none" });
      return;
    }
    addExtraReview(item.productId, {
      user: "我",
      stars,
      text: t
    });
    markReviewed(rid);
    wx.showToast({ title: "感谢评价", icon: "success" });
    setTimeout(() => {
      wx.navigateBack({ delta: 1 });
    }, 800);
  }
});
