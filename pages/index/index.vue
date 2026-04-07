<template>
	<view class="page">
			<image src="../../static/程序首页面背景.jpg" mode="" class="picture1"></image>
			<view class="content">
				<view class="start">
					<navigator url="/pages/answer/answer">
						<text class="text1" style="font-size: 40px;">开\n始\n答\n题\n</text>
					</navigator>
				</view>
				<view class="title" style="font-size: 40px;">
						<text class="text3">银\n信\n文\n化\n答\n题</text>				
				</view>
				<view class="exit">
					<!-- <navigator open-type="exit"> -->
					<text class="text2" style="font-size: 40px;">退\n出\n答\n题\n</text>
					<!-- </navigator> -->
				</view>
				
			</view>		
	</view>
</template>

<script setup>

</script>

<style lang="scss">
		.pgae{
			position: relative;
			min-height: 100vh;
		}
		.picture1{
			position: absolute;
			inset: 0;
			width: 100%;
			height: 100%;
		}
		.content{
			position: relative;
			z-index: 1;
			display: flex;
			min-height: 100vh;   
			justify-content: space-between;
			align-items: center;
		}

</style>
