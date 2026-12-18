const STORAGE_PENDING = "nantian_pending_review";
const STORAGE_EXTRA = "nantian_extra_reviews";

function readPending() {
  try {
    return wx.getStorageSync(STORAGE_PENDING) || [];
  } catch (e) {
    return [];
  }
}

function writePending(arr) {
  wx.setStorageSync(STORAGE_PENDING, arr);
}

function addPendingFromCheckout(lines, payYuan) {
  if (!lines || !lines.length) return;
  const orderId = `ORD${Date.now()}`;
  const list = readPending();
  lines.forEach((l) => {
    list.push({
      rid: `${orderId}_${l.id}_${Math.random().toString(36).slice(2, 9)}`,
      orderId,
      productId: l.id,
      title: l.title,
      img: l.img,
      qty: l.qty,
      payYuan,
      reviewed: false,
      createdAt: Date.now()
    });
  });
  writePending(list);
}

function getPendingList() {
  return readPending().filter((x) => !x.reviewed);
}

function getPendingByRid(rid) {
  return readPending().find((x) => x.rid === rid && !x.reviewed);
}

function getPendingCount() {
  return getPendingList().length;
}

function markReviewed(rid) {
  const list = readPending();
  const t = list.find((x) => x.rid === rid);
  if (t) t.reviewed = true;
  writePending(list);
}

function readExtra() {
  try {
    return wx.getStorageSync(STORAGE_EXTRA) || {};
  } catch (e) {
    return {};
  }
}

function addExtraReview(productId, row) {
  const raw = readExtra();
  const arr = raw[productId] || [];
  arr.unshift(row);
  raw[productId] = arr;
  wx.setStorageSync(STORAGE_EXTRA, raw);
}

function getExtraReviews(productId) {
  return readExtra()[productId] || [];
}

module.exports = {
  addPendingFromCheckout,
  getPendingList,
  getPendingByRid,
  getPendingCount,
  markReviewed,
  addExtraReview,
  getExtraReviews
};
