<template>
	<view>
			<image src="../../static/程序首页面背景.jpg" mode="" class="picture1"></image>
			<view class="start">
				<navigator url="/pages/answer/answer">
					<text class="text1">开\n始\n答\n题\n</text>
				</navigator>
			</view>
			<view class="exit">
				<!-- <navigator open-type="exit"> -->
				<text class="text2">退\n出\n答\n题\n</text>
				<!-- </navigator> -->
			</view>
			<view class="title">
					<text class="text3">银\n信\n文\n化\n答\n题</text>				
			</view>
	</view>
</template>

<script setup>

</script>

<style lang="scss">
		.picture1{
			width: 100vw;
			height: 100vh;
		}
		.start{
			position:absolute;
			top: 300px;
			left: 45px;
			.text1{
				font-size: 40px;
			}
		}
		.exit{
			position:absolute;
			top: 300px;
			left: 350px;
			.text2{		
				font-size: 40px;
			}
		}
		.title{
			position:absolute;
			top: 200px;
			left: 190px;
			.text3{
				font-size: 60px;
			}
		}
</style>
