const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const root = path.join(__dirname, "..");
const appConfig = require("../app.json");
const projectConfig = require("../project.config.json");
const storage = new Map();
const app = { globalData: { cart: [], cartCount: 0 } };

global.getApp = () => app;
global.wx = {
  getStorageSync: (key) => storage.get(key),
  setStorageSync: (key, value) => storage.set(key, value)
};
global.Page = () => {};
global.App = () => {};

async function main() {
  for (const route of appConfig.pages) {
    for (const ext of ["js", "json", "wxml", "wxss"]) {
      assert.ok(fs.existsSync(path.join(root, `${route}.${ext}`)), `${route}.${ext}`);
    }
    require(path.join(root, `${route}.json`));
    require(path.join(root, `${route}.js`));
  }
  for (const tab of appConfig.tabBar.list) {
    assert.ok(appConfig.pages.includes(tab.pagePath));
    assert.ok(fs.existsSync(path.join(root, tab.iconPath)));
    assert.ok(fs.existsSync(path.join(root, tab.selectedIconPath)));
  }
  require("../app.js");

  const { computeOrder } = require("../utils/commerce.js");
  assert.equal(computeOrder([]).pay, 0);
  for (const [price, shipping, discount] of [[98.99, 8, 0], [99, 0, 0], [129, 0, 10], [199, 0, 20]]) {
    const order = computeOrder([{ price, qty: 1 }]);
    assert.equal(order.shipping, shipping);
    assert.equal(order.discount, discount);
    assert.equal(order.pay, Math.round((price + shipping - discount) * 100) / 100);
  }
  const cart = require("../utils/cart.js");
  const orders = require("../utils/orders.js");
  const { fetchReviews } = require("../utils/reviews.js");
  cart.addToCart("wc-canvas-bag", 2);
  assert.equal(app.globalData.cartCount, 2);
  cart.setQty("wc-canvas-bag", 1);
  const lines = cart.getLines();
  assert.equal(lines.length, 1);
  assert.ok(Number.isFinite(lines[0].price));
  orders.addPendingFromCheckout(lines, cart.getOrderSummary().pay);
  const [pending] = orders.getPendingList();
  orders.addExtraReview(pending.productId, { stars: 5, text: "冒烟测试" });
  orders.markReviewed(pending.rid);
  assert.equal(orders.getPendingCount(), 0);
  assert.equal((await fetchReviews(pending.productId)).reviews[0].text, "冒烟测试");

  const { findKnowledgeAnswer } = require("../utils/agent-kb.js");
  const { resolveKnowledge } = require("../utils/cloud-kb.js");
  assert.match(await resolveKnowledge("南天门的线路推荐", findKnowledgeAnswer), /资料库/);
  assert.equal(await resolveKnowledge("南天门现在的天气", findKnowledgeAnswer), null);
  const { chatCompletion } = require("../utils/deepseek.js");
  await assert.rejects(chatCompletion([{ role: "user", content: "你好" }]), /本地展示模式/);

  assert.ok(projectConfig.packOptions.ignore.some((item) => item.type === "folder" && item.value === "docs"));
  for (const file of ["assets/cloud-placeholder.png", "docs/media/nantianmen-cover.jpg", "docs/media/nantianmen-demo.mp4"]) {
    assert.ok(fs.statSync(path.join(root, file)).size > 0);
  }
  for (const entry of ["chatCompletion", "speechToText"]) {
    const target = path.join(root, "cloudfunctions", entry, "index.js");
    const result = spawnSync(process.execPath, ["--check", target], { encoding: "utf8" });
    assert.equal(result.status, 0, result.stderr || String(result.error));
  }
  console.log("发布检查通过：页面入口、导航图标、金额边界、评价、本地问答和演示文件。");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
