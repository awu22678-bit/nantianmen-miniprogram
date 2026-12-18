const { cloudEnvId, cloudStorageRoot } = require("./project-env.js");
const root = cloudEnvId ? cloudStorageRoot.replace(/\/+$/, "") : "";
const placeholder = "/assets/cloud-placeholder.png";
const BASE = root ? `${root}/assets` : "";

function u(name) {
  return root ? `${BASE}/${name}` : placeholder;
}

function ic(name) {
  return root ? `${root}/images/${name}` : placeholder;
}

function c413(name) {
  return root ? `${root}/4.13/${name}` : placeholder;
}

module.exports = {
  BASE,
  u,
  cartPageHeader: u("cart-page-header.png"),
  heroBeach: u("hero-beach.png"),
  heroGuofeng: u("hero-guofeng.png"),
  homeActBone: u("home-act-bone.png"),
  homeActCave: u("home-act-cave.png"),
  homeActDaughter: u("home-act-daughter.png"),
  homeActFlame: u("home-act-flame.png"),
  homeActHavoc: u("home-act-havoc.png"),
  homeActIcefest: u("home-act-icefest.png"),
  homeActCuiniaogu: ic("home-act-cuiniaogu.png"),
  homeActFlowerBugu: u("home-act-flower-bugu.png"),
  homeActPeach: u("home-act-peach.png"),
  homeGuideFamily: c413("家庭.jpg"),
  homeGuideCouple: c413("情侣.jpg"),
  homeGuideSolo: c413("个人.jpg"),
  homeGuidePublic: c413("公共服务.jpg"),
  homeHero: u("home-hero.png"),
  homeMenuHomestay: u("home-menu-homestay.png"),
  homeMenuListen: u("home-menu-listen.png"),
  homeMenuNongchan: u("home-menu-nongchan.png"),
  homeMenuSmartpath: u("home-menu-smartpath.png"),
  homeMenuTravelbook: u("home-menu-travelbook.png"),
  homeMenuWenchuang: u("home-menu-wenchuang.png"),
  homeQuickBroadcast: u("home-quick-broadcast.png"),
  homeQuickGuide: u("home-quick-guide.png"),
  homeQuickLost: u("home-quick-lost.png"),
  homeQuickTrail: u("home-quick-trail.png"),
  homeQuickVenue: u("home-quick-venue.png"),
  ipAgent: u("ip-agent.png"),
  mallBannerXiyou: u("mall-banner-xiyou.png"),
  mallNavCart: u("mall-nav-cart.png"),
  mallNavClock: u("mall-nav-clock.png"),
  mallNavDiamond: u("mall-nav-diamond.png"),
  mallNavGift: u("mall-nav-gift.png"),
  mallNavStore: u("mall-nav-store.png"),
  productDuckEgg: u("product-duck-egg.png"),
  productGiftbox: u("product-giftbox.png"),
  productHoney: u("product-honey.png"),
  productMuer: u("product-muer.png"),
  heavenBlindbox: u("heaven-blindbox.png"),
  homestayListCover: u("homestay-list-cover.png"),
  homestayDetailBedroom: u("homestay-detail-bedroom.png"),
  homestayNear1: u("homestay-near-1.png"),
  homestayNear2: u("homestay-near-2.png"),
  homestayNearD: u("homestay-near-d.png"),
  landlordAvatar: u("landlord-avatar.png"),
  reviewP1: u("review-p1.png"),
  reviewP2: u("review-p2.png"),
  reviewP3: u("review-p3.png"),
  guidePosterFamily: c413("qinzi.jpg"),
  guidePosterCouple: ic("guide-couple.png"),
  guidePosterSolo: ic("guide-solo.png"),
  guidePosterPublic: ic("guide-public.png"),
  funcTiangongMap: ic("func-tiangong-map.png")
};
