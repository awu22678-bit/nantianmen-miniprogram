const { ensureCart, syncCount } = require("./utils/cart.js");
const { warmImageCache } = require("./utils/resolve-cloud-urls.js");
const { cloudEnvId } = require("./utils/project-env.js");

App({
  globalData: {
    cart: [],
    cartCount: 0,
    mallScrollTo: ""
  },
  onLaunch() {
    if (wx.cloud && cloudEnvId) {
      wx.cloud.init({
        env: cloudEnvId,
        traceUser: true
      });
      warmImageCache();
    }
    ensureCart(this);
    syncCount(this);
  }
});
