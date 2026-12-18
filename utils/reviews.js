const { getCatalogItem } = require("./catalog.js");
const { getExtraReviews } = require("./orders.js");

const USE_REAL_REVIEWS_API = false;
const REVIEWS_API = "https://your-domain.com/api/mini/reviews";

function normalizeRows(list) {
  return (list || []).map((r) => ({
    user: r.user || r.nickname || "匿**",
    stars: Math.min(5, Math.max(1, Number(r.stars) || 5)),
    text: r.text || r.content || ""
  }));
}

function fetchReviews(productId) {
  if (USE_REAL_REVIEWS_API) {
    return new Promise((resolve, reject) => {
      wx.request({
        url: REVIEWS_API,
        method: "GET",
        data: { productId },
        success: (res) => {
          const d = res.data || {};
          resolve({
            reviews: normalizeRows(d.list || d.reviews || []),
            goodRate: d.goodRate != null ? String(d.goodRate) : null,
            reviewCount: d.reviewCount != null ? Number(d.reviewCount) : null
          });
        },
        fail: reject
      });
    });
  }
  const p = getCatalogItem(productId);
  const extraRaw = getExtraReviews(productId);
  const extra = normalizeRows(
    extraRaw.map((r) => ({
      user: r.user || "游**",
      stars: r.stars,
      text: r.text || ""
    }))
  );
  const base = normalizeRows(p.reviews || []);
  const merged = [...extra, ...base];
  const extraN = extra.length;
  return Promise.resolve({
    reviews: merged,
    goodRate: p.goodRate,
    reviewCount: (Number(p.reviewCount) || 0) + extraN
  });
}

module.exports = {
  fetchReviews,
  USE_REAL_REVIEWS_API,
  REVIEWS_API
};
