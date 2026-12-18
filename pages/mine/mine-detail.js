const META = {
  profile: { title: "设置资料" },
  "stat-following": { title: "我的关注" },
  "stat-followers": { title: "我的粉丝" },
  "stat-likes": { title: "获赞与收藏" },
  "card-coupon": { title: "我的卡券" },
  "card-favorite": { title: "我的收藏" },
  "order-all": { title: "全部订单" },
  "order-ticket": { title: "门票预约" },
  "order-refund": { title: "退款售后" },
  "order-review": { title: "待评价" },
  "svc-account": { title: "账号设置" },
  "svc-create": { title: "我的创作" },
  "svc-activity": { title: "活动参与" },
  "svc-trip": { title: "我的行程" },
  "svc-msg": { title: "我的消息" },
  "svc-suggest": { title: "问题建议" },
  "svc-complaint": { title: "投诉反馈" },
  "svc-share": { title: "分享好友" },
};

Page({
  data: {
    key: "",
    titleText: "详情",
  },
  onLoad(query) {
    const key = query.key ? decodeURIComponent(query.key) : "";
    const m = META[key] || { title: "详情" };
    wx.setNavigationBarTitle({ title: m.title });
    this.setData({ key, titleText: m.title });
  },
  onShareAppMessage() {
    return {
      title: "南天门村",
      path: "/pages/index/index",
    };
  },
});
