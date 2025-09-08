"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  __name: "end",
  setup(__props) {
    const endscore = common_vendor.ref(0);
    common_vendor.onMounted(() => {
      const pages = common_vendor.index.getCurrentPages();
      const currentPage = pages[pages.length - 1];
      const query = currentPage.options;
      console.log("Received query:", query);
      endscore.value = query.endscore ? Number(decodeURIComponent(query.endscore)) : 0;
    });
    return (_ctx, _cache) => {
      return {
        a: common_assets._imports_0$2,
        b: common_vendor.t(endscore.value),
        c: common_vendor.t(endscore.value)
      };
    };
  }
};
wx.createPage(_sfc_main);
