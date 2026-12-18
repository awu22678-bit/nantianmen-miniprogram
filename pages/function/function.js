const { funcTiangongMap } = require("../../utils/cloud-assets.js");
const { getUrlMap, mapUrl } = require("../../utils/resolve-cloud-urls.js");
const { getGuideHubItems } = require("../../utils/guide-hub.js");

const HUB_TITLES = {
  family: "亲子家庭区·童趣天宫",
  couple: "情侣疗愈区·星河仙侣",
  solo: "单人/写生/养生区·禅境泉修",
  public: "全域公共服务区·天宫入口"
};

Page({
  data: {
    hubItems: [],
    mapSrc: ""
  },
  onLoad() {
    const hubItems = getGuideHubItems((s) => HUB_TITLES[s]);
    this.setData({ hubItems });
    const mapId = funcTiangongMap;
    this.setData({ mapSrc: mapId });
    const ids = hubItems.map((x) => x.img).concat([mapId]);
    getUrlMap(ids).then((m) => {
      this.setData({
        hubItems: hubItems.map((x) => ({
          ...x,
          img: mapUrl(m, x.img)
        })),
        mapSrc: mapUrl(m, mapId)
      });
    });
  },
  onOpenHubItem(e) {
    const slug = e.currentTarget.dataset.slug;
    if (!slug) return;
    wx.navigateTo({
      url: `/pages/guide-poster/guide-poster?type=${slug}`
    });
  }
});
