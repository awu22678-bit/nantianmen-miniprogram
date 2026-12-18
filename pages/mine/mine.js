const { getPendingCount } = require("../../utils/orders.js");
const { ipAgent } = require("../../utils/cloud-assets.js");
const { getUrlMap, mapUrl } = require("../../utils/resolve-cloud-urls.js");

Page({
  data: {
    avatarUrl: ipAgent,
    pendingCount: 0
  },
  onLoad() {
    getUrlMap([ipAgent]).then((m) => {
      this.setData({ avatarUrl: mapUrl(m, ipAgent) });
    });
  },
  onShow() {
    this.setData({ pendingCount: getPendingCount() });
  },
  onNavigate(e) {
    const key = e.currentTarget.dataset.key;
    if (!key) return;
    if (key === "order-review") {
      wx.navigateTo({ url: "/pages/pending-review/pending-review" });
      return;
    }
    wx.navigateTo({
      url: `/pages/mine/mine-detail?key=${encodeURIComponent(key)}`
    });
  }
});
