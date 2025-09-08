"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  __name: "end",
  setup(__props) {
    const endscore = common_vendor.ref(5);
    common_vendor.onLoad((query) => {
      endscore.value = query && query.endscore ? Number(decodeURIComponent(String(query.endscore))) : 0;
    });
    return (_ctx, _cache) => {
      return {
        a: common_assets._imports_0$1,
        b: common_vendor.t(endscore.value)
      };
    };
  }
};
wx.createPage(_sfc_main);
