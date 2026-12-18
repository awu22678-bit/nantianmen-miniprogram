const { getCatalogItem } = require("./catalog.js");
const { computeOrder } = require("./commerce.js");

function ensureCart(app) {
  const g = app.globalData;
  if (!Array.isArray(g.cart)) g.cart = [];
}

function syncCount(app) {
  const g = app.globalData;
  g.cartCount = g.cart.reduce((s, x) => s + x.qty, 0);
}

function addToCart(id, qty) {
  const app = getApp();
  ensureCart(app);
  const g = app.globalData;
  const n = qty || 1;
  const row = g.cart.find((x) => x.id === id);
  if (row) row.qty += n;
  else g.cart.push({ id, qty: n });
  syncCount(app);
}

function setQty(id, qty) {
  const app = getApp();
  ensureCart(app);
  const g = app.globalData;
  const row = g.cart.find((x) => x.id === id);
  if (!row) return;
  row.qty = qty;
  if (row.qty <= 0) g.cart = g.cart.filter((x) => x.id !== id);
  syncCount(app);
}

function removeLine(id) {
  const app = getApp();
  ensureCart(app);
  const g = app.globalData;
  g.cart = g.cart.filter((x) => x.id !== id);
  syncCount(app);
}

function getLines() {
  const app = getApp();
  ensureCart(app);
  return app.globalData.cart.map((row) => {
    const p = getCatalogItem(row.id);
    return {
      id: row.id,
      qty: row.qty,
      title: p.title,
      price: parseFloat(p.price),
      img: p.img
    };
  });
}

function totalYuan() {
  return getLines().reduce((s, x) => s + x.price * x.qty, 0);
}

function getOrderSummary() {
  return computeOrder(getLines());
}

module.exports = {
  addToCart,
  setQty,
  removeLine,
  getLines,
  totalYuan,
  getOrderSummary,
  syncCount,
  ensureCart
};
