const {
  homeGuideFamily,
  homeGuideCouple,
  homeGuideSolo,
  homeGuidePublic
} = require("./cloud-assets.js");

const IMG_BY_SLUG = {
  family: homeGuideFamily,
  couple: homeGuideCouple,
  solo: homeGuideSolo,
  public: homeGuidePublic
};

const HUB_SUMMARIES = {
  family: "安全、自然、低噪；萌宠、浅滩戏水、喂宠捡蛋与便民设施。",
  couple: "浪漫治愈；观星祈福、河畔露营、慢行打卡与私密约会氛围。",
  solo: "禅意书社、草药区、冥想茶室、写生点与康养足浴等疗愈体验。",
  public: "村口牌坊至展销区；导览问询、接驳与应急医疗等综合保障。"
};

const HUB_SLUGS = ["family", "couple", "solo", "public"];

function getGuideHubItems(titleBySlug) {
  return HUB_SLUGS.map((slug) => ({
    slug,
    title: titleBySlug(slug),
    summary: HUB_SUMMARIES[slug],
    img: IMG_BY_SLUG[slug]
  }));
}

function getGuideHubImageIds() {
  return HUB_SLUGS.map((s) => IMG_BY_SLUG[s]);
}

module.exports = {
  getGuideHubItems,
  getGuideHubImageIds,
  HUB_SUMMARIES,
  HUB_SLUGS
};
