"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  __name: "answer",
  setup(__props) {
    let m = 8;
    common_vendor.ref([]);
    common_vendor.ref([]);
    const commitFlag = common_vendor.ref(true);
    const endvisual = common_vendor.ref(true);
    let number = 1;
    const arr = common_vendor.ref("“银信”又称?");
    const ansa = common_vendor.ref("A.侨批");
    const ansb = common_vendor.ref("B.侨信");
    const ansc = common_vendor.ref("C.书信");
    const ansd = common_vendor.ref("");
    const xh = common_vendor.ref("第1题");
    const end = common_vendor.ref("");
    const endtext = common_vendor.ref("");
    const score = common_vendor.ref(0);
    let xhh = [];
    let arrr = [];
    let ansaa = [];
    let ansbb = [];
    let anscc = [];
    let ansdd = [];
    let corans = [];
    let usrans;
    let endscore = 0;
    const color = common_vendor.ref([0, 0, 0, 0]);
    arrr[1] = "“银信”又称?";
    arrr[2] = "“银信”主要出现在哪些地区";
    arrr[3] = "“银信”信封的收信人信息写在：";
    arrr[4] = "“银信”信封的寄信人信息写在";
    arrr[5] = "“银信”信封的汇款款项信息写在";
    arrr[6] = "以下属于“银信”主要汇出地的是：";
    arrr[7] = "广东银信约（）万件";
    arrr[8] = "“银信”没有反映出海外侨胞的()精神";
    ansaa[1] = "A.侨批";
    ansaa[2] = "A.陕西、甘肃省西北一带";
    ansaa[3] = "A.信封左侧区域";
    ansaa[4] = "A.信封左下角";
    ansaa[5] = "A.信封左上角";
    ansaa[6] = "A.北美地区";
    ansaa[7] = "A.1";
    ansaa[8] = "A.热爱祖国";
    ansbb[1] = "B.侨信";
    ansbb[2] = "B.上海、江苏等江浙一带";
    ansbb[3] = "B.信封红色区域";
    ansbb[4] = "B.信封红色区域";
    ansbb[5] = "B.信封红色区域";
    ansbb[6] = "B.北非地区";
    ansbb[7] = "B.2";
    ansbb[8] = "B.吃苦耐劳";
    anscc[1] = "C.书信";
    anscc[2] = "C.福建、广东省潮汕地区及海南等地";
    anscc[3] = "C.信封右侧区域";
    anscc[4] = "C.信封右下角";
    anscc[5] = "C.信封右侧";
    anscc[6] = "C.东欧地区";
    anscc[7] = "C.15";
    anscc[8] = "C.懒惰懈怠";
    ansdd[1] = "";
    ansdd[2] = "";
    ansdd[3] = "";
    corans[1] = 1;
    corans[2] = 3;
    corans[3] = 2;
    corans[4] = 1;
    corans[5] = 1;
    corans[6] = 1;
    corans[7] = 3;
    corans[8] = 3;
    for (let i = 0; i <= m; i++) {
      xhh[i] = "第" + i + "题";
    }
    xhh[9] = "";
    function xz(x) {
      commitFlag.value = false;
      usrans = x;
      color.value = [0, 0, 0, 0];
      color.value[x] = 1;
    }
    function commit() {
      if (number == 8) {
        if (usrans == corans[number]) {
          score.value = score.value + 20;
        }
        end.value = "查看成绩";
        endtext.value = "本次答题成绩";
        endscore = score.value;
        endvisual.value = false;
      }
      if (usrans == corans[number]) {
        score.value = score.value + 20;
      }
      number++;
      arr.value = arrr[number];
      ansa.value = ansaa[number];
      ansb.value = ansbb[number];
      ansc.value = anscc[number];
      ansd.value = ansdd[number];
      xh.value = xhh[number];
      commitFlag.value = true;
      color.value = [0, 0, 0, 0];
    }
    return (_ctx, _cache) => {
      return {
        a: common_assets._imports_0$1,
        b: common_vendor.t(arr.value),
        c: common_vendor.t(ansa.value),
        d: common_vendor.o(($event) => xz(1)),
        e: color.value[1] == 1 ? "blue" : "black",
        f: common_vendor.t(ansb.value),
        g: common_vendor.o(($event) => xz(2)),
        h: color.value[2] == 1 ? "blue" : "black",
        i: common_vendor.t(ansc.value),
        j: common_vendor.o(($event) => xz(3)),
        k: color.value[3] == 1 ? "blue" : "black",
        l: common_vendor.t(endtext.value),
        m: !endvisual.value,
        n: common_vendor.t(common_vendor.unref(endscore)),
        o: !endvisual.value,
        p: commitFlag.value,
        q: common_vendor.o(commit),
        r: endvisual.value,
        s: common_vendor.t(score.value),
        t: endvisual.value,
        v: common_vendor.t(xh.value)
      };
    };
  }
};
wx.createPage(_sfc_main);
