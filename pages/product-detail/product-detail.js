const { getCatalogItem } = require("../../utils/catalog.js");
const { addToCart } = require("../../utils/cart.js");
const { fetchReviews } = require("../../utils/reviews.js");
const { getUrlMap, mapUrl } = require("../../utils/resolve-cloud-urls.js");

Page({
  data: {
    product: null,
    pid: ""
  },
  onLoad(q) {
    const id = q.id || "canvas_bag";
    const p = getCatalogItem(id);
    const rawImgs = p.imgs || [p.img];
    const product = {
      title: p.title,
      price: p.price,
      img: p.img,
      imgs: rawImgs,
      desc: p.desc,
      sold: p.sold,
      goodRate: p.goodRate,
      reviewCount: p.reviewCount,
      reviews: []
    };
    this.setData({ pid: id, product });
    getUrlMap(rawImgs).then((m) => {
      this.setData({
        "product.imgs": rawImgs.map((u) => mapUrl(m, u)),
        "product.img": mapUrl(m, p.img)
      });
    });
    fetchReviews(id).then((data) => {
      const reviews = (data.reviews || []).map((r) => ({
        user: r.user,
        text: r.text,
        starsText: "★".repeat(r.stars) + "☆".repeat(5 - r.stars)
      }));
      const patch = { "product.reviews": reviews };
      if (data.goodRate != null) patch["product.goodRate"] = String(data.goodRate);
      if (data.reviewCount != null) patch["product.reviewCount"] = data.reviewCount;
      this.setData(patch);
    });
  },
  onAddCart() {
    addToCart(this.data.pid, 1);
    wx.showToast({ title: "已加入购物车", icon: "success" });
  },
  onBuy() {
    addToCart(this.data.pid, 1);
    wx.navigateTo({ url: "/pages/cart/cart" });
  }
});
