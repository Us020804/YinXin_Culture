<template>
  <view>
    <image src="../../static/J9xjxe1jIg_small.jpg"></image>
    <text style="font-size: 200%; white-space: pre-wrap; position: absolute; top: 400px; left: 300px; color: aqua;">
      你本次答题得分: {{ endscore }} 分！<br> 本次答题正确率: {{ endscore }}%!
    </text>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const endscore = ref(0);

onMounted(() => {
  // 获取当前页面栈
  const pages = uni.getCurrentPages();
  const currentPage = pages[pages.length - 1];
  const query = currentPage.options;
  console.log('Received query:', query);
  // 确保 endscore 是数字
  endscore.value = query.endscore ? Number(decodeURIComponent(query.endscore)) : 0;
});
</script>

<style lang="scss">
/* 添加你需要的样式 */
</style>
