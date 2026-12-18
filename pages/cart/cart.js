const { getLines, setQty, removeLine, getOrderSummary } = require("../../utils/cart.js");
const { addPendingFromCheckout } = require("../../utils/orders.js");
const { cartPageHeader } = require("../../utils/cloud-assets.js");
const { getUrlMap, mapUrl } = require("../../utils/resolve-cloud-urls.js");

Page({
  data: {
    headBg: cartPageHeader,
    lines: [],
    goodsStr: "0.00",
    shippingStr: "0.00",
    shipNote: "",
    discountStr: "",
    discountLabel: "",
    totalStr: "0.00"
  },
  onShow() {
    this.refresh();
  },
  refresh() {
    const lines = getLines();
    const o = getOrderSummary();
    const imgIds = [...new Set(lines.map((x) => x.img))];
    getUrlMap([cartPageHeader, ...imgIds]).then((m) => {
      this.setData({
        headBg: mapUrl(m, cartPageHeader),
        lines: lines.map((x) => ({
          ...x,
          img: mapUrl(m, x.img)
        })),
        goodsStr: o.goods.toFixed(2),
        shippingStr: o.shipping.toFixed(2),
        shipNote: o.shipNote,
        discountStr: o.discount > 0 ? o.discount.toFixed(2) : "",
        discountLabel: o.discountLabel,
        totalStr: o.pay.toFixed(2)
      });
    });
  },
  onMinus(e) {
    const id = e.currentTarget.dataset.id;
    const row = this.data.lines.find((x) => x.id === id);
    if (!row) return;
    setQty(id, row.qty - 1);
    this.refresh();
  },
  onPlus(e) {
    const id = e.currentTarget.dataset.id;
    const row = this.data.lines.find((x) => x.id === id);
    if (!row) return;
    setQty(id, row.qty + 1);
    this.refresh();
  },
  onRemove(e) {
    removeLine(e.currentTarget.dataset.id);
    this.refresh();
  },
  onCheckout() {
    if (!this.data.lines.length) {
      wx.showToast({ title: "购物车是空的", icon: "none" });
      return;
    }
    const o = getOrderSummary();
    const parts = [`商品¥${o.goods.toFixed(2)}`];
    if (o.shipping > 0) parts.push(`运费¥${o.shipping.toFixed(2)}`);
    if (o.discount > 0) parts.push(`${o.discountLabel}-¥${o.discount.toFixed(2)}`);
    parts.push(`实付¥${o.pay.toFixed(2)}（演示）`);
    wx.showModal({
      title: "模拟结算",
      content: parts.join("\n"),
      confirmText: "确认",
      success: (r) => {
        if (r.confirm) {
          const lines = getLines();
          addPendingFromCheckout(lines, o.pay);
          const app = getApp();
          app.globalData.cart = [];
          app.globalData.cartCount = 0;
          this.refresh();
          wx.showToast({ title: "已下单（演示）", icon: "success" });
        }
      }
    });
  },
  goMall() {
    wx.switchTab({ url: "/pages/mall/mall" });
  },
  onProduct(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/product-detail/product-detail?id=${id}` });
  }
});
