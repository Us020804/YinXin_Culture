<template>
  <view class="container">
    <image src="../../static/背景图片.jpg"></image>
	<text class="content">你本次答题得分: {{ endscore }} 分！</text>
  </view>
</template>

<script setup>
import { ref } from 'vue';
import { onLoad } from '@dcloudio/uni-app';

const endscore = ref(5);
onLoad((query) => {
	endscore.value = query && query.endscore ? Number(decodeURIComponent(String(query.endscore))) : 0;
});
	
</script>

<style lang="scss">
/* 添加你需要的样式 */
	.container {
	  position: relative;
	  width: 100vw;
	  height: 100vh;
	  display: flex;
	  justify-content: center;
	  align-items: center;
	}
	
	image {
	  position: absolute;
	  width: 100%;
	  height: 100%;
	}
	
	.content {
	    font-size: 60rpx;
	    color :red;
	    font-weight: bold;
	    z-index: 2;
	}
	
</style>
