"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  __name: "answer",
  setup(__props) {
    const questions = [
      {
        title: "“银信”又称?",
        options: ["A.侨批", "B.侨信", "C.书信"],
        correct: 0
      },
      {
        title: "“银信”主要出现在哪些地区",
        options: ["A.陕西、甘肃省西北一带", "B.上海、江苏等江浙一带", "C.福建、广东省潮汕地区及海南等地"],
        correct: 2
      },
      {
        title: "“银信”信封的收信人信息写在：",
        options: ["A.信封左侧区域", "B.信封红色区域", "C.信封右侧区域"],
        correct: 1
      },
      {
        title: "“银信”信封的寄信人信息写在",
        options: ["A.信封左下角", "B.信封红色区域", "C.信封右下角"],
        correct: 0
      },
      {
        title: "“银信”信封的汇款款项信息写在",
        options: ["A.信封左上角", "B.信封红色区域", "C.信封右侧"],
        correct: 0
      },
      {
        title: "以下属于“银信”主要汇出地的是：",
        options: ["A.北美地区", "B.北非地区", "C.东欧地区"],
        correct: 0
      },
      {
        title: "广东银信约（）万件",
        options: ["A.1", "B.2", "C.15"],
        correct: 2
      },
      {
        title: "“银信”没有反映出海外侨胞的()精神",
        options: ["A.热爱祖国", "B.吃苦耐劳", "C.懒惰懈怠"],
        correct: 2
      }
    ];
    const currentIndex = common_vendor.ref(0);
    const currentQuestion = common_vendor.ref(questions[0]);
    const xh = common_vendor.ref("第1题");
    const score = common_vendor.ref(0);
    const commitFlag = common_vendor.ref(true);
    const endvisual = common_vendor.ref(true);
    const color = common_vendor.ref([0, 0, 0]);
    let usrans = null;
    function xz(x) {
      commitFlag.value = false;
      usrans = x;
      color.value = [0, 0, 0];
      color.value[x] = 1;
    }
    function commit() {
      if (usrans === questions[currentIndex.value].correct) {
        score.value += 12.5;
      }
      if (currentIndex.value === questions.length - 1) {
        common_vendor.index.navigateTo({
          url: `/pages/end/end?endscore=${encodeURIComponent(String(score.value))}`
        });
        return;
      }
      currentIndex.value++;
      currentQuestion.value = questions[currentIndex.value];
      xh.value = `第${currentIndex.value + 1}题`;
      commitFlag.value = true;
      color.value = [0, 0, 0];
      usrans = null;
    }
    return (_ctx, _cache) => {
      return {
        a: common_assets._imports_0$1,
        b: common_vendor.t(xh.value),
        c: common_vendor.t(score.value),
        d: endvisual.value,
        e: common_vendor.t(currentQuestion.value.title),
        f: common_vendor.f(currentQuestion.value.options, (opt, index, i0) => {
          return {
            a: common_vendor.t(opt),
            b: common_vendor.o(($event) => xz(index), index),
            c: color.value[index] == 1 ? "blue" : "black",
            d: index
          };
        }),
        g: commitFlag.value,
        h: common_vendor.o(commit),
        i: endvisual.value
      };
    };
  }
};
wx.createPage(_sfc_main);
