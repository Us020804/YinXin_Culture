<template>
	<view class="page">
		<image class="bg" src="../../static/背景图片.jpg" mode="aspectFill"></image>

		<view class="content">
			<view class="top-bar">
				<text style="font-size: 280%;">{{xh}}</text>
				<text style="font-size: 300%;" v-show="endvisual">当前得分:{{score}}</text>
			</view>
			
			<view class="question" style="white-space: pre-wrap;text-align:center;" >
				<text style="font-size: 160%;">{{currentQuestion.title}}</text>	
			</view>
			
			<view class="answer-list"  style="white-space: pre-wrap;">
				<view v-for="(opt, index) in currentQuestion.options" :key="index">
					<button @click="xz(index)" :style="{color: color[index] == 1 ? 'blue' : 'black'}">
						{{ opt }}
					</button>
					<br>
				</view>
				<br>
			</view>
			
			<view class="submit-wrap">
				<button :disabled="commitFlag" @click="commit" v-show="endvisual">提交</button>
			</view>
		</view>	
	</view>
</template>

<script setup>
import {ref} from 'vue';
// const commitIs=ref(false);
// function canCommit(){
// 	commitIs.value=true;
// }//选择abcd任意选项后变成可提交状态
//@事件监听，disabled值变化，对象的使用等等，看视频
//7.26 题目序号改变?
const questions = [
	{
		title: '“银信”又称?',
		options: ['A.侨批', 'B.侨信', 'C.书信'],
		correct: 0
	},
	{
		title: '“银信”主要出现在哪些地区',
		options: ['A.陕西、甘肃省西北一带', 'B.上海、江苏等江浙一带', 'C.福建、广东省潮汕地区及海南等地'],
		correct: 2
	},
	{
		title: '“银信”信封的收信人信息写在：',
		options: ['A.信封左侧区域', 'B.信封红色区域', 'C.信封右侧区域'],
		correct: 1
	},
	{
		title: '“银信”信封的寄信人信息写在',
		options: ['A.信封左下角', 'B.信封红色区域', 'C.信封右下角'],
		correct: 0
	},
	{
		title: '“银信”信封的汇款款项信息写在',
		options: ['A.信封左上角', 'B.信封红色区域', 'C.信封右侧'],
		correct: 0
	},
	{
		title: '以下属于“银信”主要汇出地的是：',
		options: ['A.北美地区', 'B.北非地区', 'C.东欧地区'],
		correct: 0
	},
	{
		title: '广东银信约（）万件',
		options: ['A.1', 'B.2', 'C.15'],
		correct: 2
	},
	{
		title: '“银信”没有反映出海外侨胞的()精神',
		options: ['A.热爱祖国', 'B.吃苦耐劳', 'C.懒惰懈怠'],
		correct: 2
	}
];

const currentIndex = ref(0); // 当前题目索引 (0-7)
const currentQuestion = ref(questions[0]);
const xh = ref("第1题");
const score = ref(0);
const commitFlag = ref(true);
const endvisual = ref(true);
const color = ref([0, 0, 0]);
let usrans = null;

function xz(x) {
	commitFlag.value = false;
	usrans = x;
	color.value = [0, 0, 0,];
	color.value[x] = 1;
}

function commit() {
	if (usrans === questions[currentIndex.value].correct) {
		score.value += 12.5;
	}

	if (currentIndex.value === questions.length - 1) {
		uni.navigateTo({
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

</script>

<style lang="scss">
	.page {
		  position: relative;
		  min-height: 100vh;
	}
	.bg {
	  position: absolute;
	  inset: 0;
	  width: 100%;
	  height: 100%;
	}
	.content {
	  position: relative;
	  z-index: 1;
	  min-height: 100vh;
	  box-sizing: border-box;
	  padding: 80rpx 40rpx 60rpx;
	  display: flex;
	  flex-direction: column;
	  gap: 40rpx;
	}
	.top-bar {
	  display: flex;
	  justify-content: space-between;
	  align-items: center;
	}
	.answer-list {
	  display: flex;
	  flex-direction: column;
	  gap: 24rpx;
	}
	.submit-wrap {
	  margin-top: 20rpx;
	  display: flex;
	  justify-content: center;
	}

</style>
