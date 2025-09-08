<template>
	<view>
		<view>
			<image src="../../static/背景图片.jpg" mode=""></image>
		</view>
		<view class="question" style="white-space: pre-wrap;">
			<text style="font-size: 160%;">{{arr}}</text>	
		</view>
		<view class="answer"  style="white-space: pre-wrap;">
			<!-- <navigator url="/pages/end/end?endscore=${endscore}">{{end}}</navigator> -->
			<button @click="xz(1)" :style="{color: color[1]==1?'blue':'black'}">{{ansa}}</button><br><br>
			<button @click="xz(2)" :style="{color: color[2]==1?'blue':'black'}">{{ansb}}</button><br><br>
			<button @click="xz(3)" :style="{color: color[3]==1?'blue':'black'}">{{ansc}}</button><br><br>
			<!-- <button @click="xz(4)" :style="{color: color[4]==1?'blue':'black'}">{{ansd}}</button> --><br><br>
			<br>
			<view class="parent" v-show="!endvisual">
				<text class="child">{{endtext}}</text>
			</view>
			<view v-show="!endvisual" class="score1">
				<text>{{endscore}}</text>
			</view>
			<button :disabled="commitFlag" @click="commit" v-show="endvisual">提交</button>
		</view>
		<view class="score">
			<text style="font-size: 300%;" v-show="endvisual">当前得分:{{score}}</text>
		</view>
		<view class="number">
			<text style="font-size: 280%;">{{xh}}</text>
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
let m=8;//题目数量-1
const flag=ref([]);
const background=ref([]);
const commitFlag=ref(true);
const endvisual=ref(true);
let number=1;

const arr=ref("“银信”又称?");
const ansa=ref("A.侨批");
const ansb=ref("B.侨信");
const ansc=ref("C.书信");
const ansd=ref("");//响应式和非响应式都可?
const xh=ref("第1题");
const end=ref("");
const endtext=ref("");
const score=ref(0);

let xhh=[];
let arrr=[];
let ansaa=[];
let ansbb=[];
let anscc=[];
let ansdd=[];
let corans=[];
let usrans;
let endscore=0;
const color=ref([0,0,0,0]);
arrr[1]='“银信”又称?';
arrr[2]='“银信”主要出现在哪些地区';
arrr[3]='“银信”信封的收信人信息写在：';
arrr[4]='“银信”信封的寄信人信息写在';
arrr[5]='“银信”信封的汇款款项信息写在';
arrr[6]='以下属于“银信”主要汇出地的是：';
arrr[7]='广东银信约（）万件';
arrr[8]='“银信”没有反映出海外侨胞的()精神';

ansaa[1]='A.侨批';
ansaa[2]='A.陕西、甘肃省西北一带';
ansaa[3]='A.信封左侧区域';
ansaa[4]='A.信封左下角';
ansaa[5]='A.信封左上角';
ansaa[6]='A.北美地区';
ansaa[7]='A.1';
ansaa[8]='A.热爱祖国';

ansbb[1]='B.侨信';
ansbb[2]='B.上海、江苏等江浙一带';
ansbb[3]='B.信封红色区域';
ansbb[4]='B.信封红色区域';
ansbb[5]='B.信封红色区域';
ansbb[6]='B.北非地区';
ansbb[7]='B.2';
ansbb[8]='B.吃苦耐劳';


anscc[1]='C.书信';
anscc[2]='C.福建、广东省潮汕地区及海南等地';
anscc[3]='C.信封右侧区域';
anscc[4]='C.信封右下角';
anscc[5]='C.信封右侧';
anscc[6]='C.东欧地区';
anscc[7]='C.15';
anscc[8]='C.懒惰懈怠';

ansdd[1]='';
ansdd[2]='';
ansdd[3]='';//文本导入？

corans[1]=1;
corans[2]=3;
corans[3]=2;
corans[4]=1;
corans[5]=1;
corans[6]=1;
corans[7]=3;
corans[8]=3;

for(let i=0;i<=m;i++){
	xhh[i]='第'+i+'题';
	// console.log(xhh[i]);
}
xhh[9]='';
function xz(x){
	commitFlag.value=false;
	usrans=x;
	color.value=[0,0,0,0];
	color.value[x]=1;
	// console.log(color.value);
}

function commit(){
	if(usrans==corans[number])
	{
		score.value=score.value+12.5;
	}
	if(number==8){
		uni.navigateTo({
					url: `/pages/end/end?endscore=${encodeURIComponent(String(score.value))}`
				});
				return;
	}
	//number表示当前第几题
	number++;//写下一题的界面
	arr.value=arrr[number];
	ansa.value=ansaa[number];
	ansb.value=ansbb[number];
	ansc.value=anscc[number];
	ansd.value=ansdd[number];
	xh.value=xhh[number];
	commitFlag.value=true;
	color.value=[0,0,0,0];
}

</script>

<style lang="scss">
	.question{
		position: absolute;
		top: 160px;
		left: 40px;
		//border: 1px solid red;
		height: 50px;
	}
	.answer{
		position: absolute;
		top: 250px;
		left: 130px;
		//border: 1px solid red;
	}
	image{
		width: 100vw;
		height: 100vh;
	}
	.score{
		position: absolute;
		top: 0px;
		left: 0px		
	}
	.number{
		position: absolute;
		top:100px;
		left:150px;
	}
	.parent {
		position: absolute;
		top: -300px;
		left: -85px;
		display: flex;
		align-items: center; /* 竖直居中 */
		justify-content: center; /* 水平居中 */
		height: 500px; /* 父级高度设为100%，或指定一个固定高度 */
		  // border:1px solid black;
		}
	.child {
		writing-mode: vertical-rl; /* 文字竖直排列，从右向左 */
		text-orientation: upright; /* 文字保持正常方向 */
		font-size: 40px;
		  // border:1px solid red;
		}
	.score1{
		position: absolute;
		top:-120px;
		left:33px;
		font-size: 100px;
	}
</style>
