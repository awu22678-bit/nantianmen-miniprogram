const { getPendingList } = require("../../utils/orders.js");
const { getUrlMap, mapUrl } = require("../../utils/resolve-cloud-urls.js");

Page({
  data: {
    list: []
  },
  onShow() {
    this.load();
  },
  load() {
    const list = getPendingList();
    const ids = [...new Set(list.map((x) => x.img))];
    getUrlMap(ids).then((m) => {
      this.setData({
        list: list.map((x) => ({ ...x, img: mapUrl(m, x.img) }))
      });
    });
  },
  onReview(e) {
    const rid = e.currentTarget.dataset.rid;
    wx.navigateTo({
      url: `/pages/review-submit/review-submit?rid=${encodeURIComponent(rid)}`
    });
  },
  goMall() {
    wx.switchTab({ url: "/pages/mall/mall" });
  }
});
