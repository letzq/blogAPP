<template>
	<view class="page-shell">
		<view class="page-card page-card-accent">
			<text class="eyebrow">AI STUDIO</text>
			<text class="page-title">AI 助手</text>
			<text class="page-copy">
				这里先作为全局入口与占位页，后续可逐步接入博客问答、文章总结、写作灵感和相关推荐能力。
			</text>

			<view class="assistant-panel">
				<view v-for="item in features" :key="item.title" class="assistant-row">
					<AppIcon :name="item.icon" size="38rpx" />
					<view class="assistant-copy">
						<text class="assistant-title">{{ item.title }}</text>
						<text class="assistant-text">{{ item.copy }}</text>
					</view>
				</view>
			</view>
		</view>

		<AppTabBar current="assistant" />
	</view>
</template>

<script setup>
import AppIcon from '@/components/base/AppIcon.vue'
import AppTabBar from '@/components/base/AppTabBar.vue'

const features = [
	{ icon: 'chat', title: '博客问答', copy: '基于站内内容回答问题，统一语气与知识范围。' },
	{ icon: 'summarize', title: '文章总结', copy: '为长文生成摘要、要点卡片与阅读建议。' },
	{ icon: 'lightbulb', title: '写作灵感', copy: '提供选题延展、提纲建议和表达优化。' }
]
</script>

<style scoped>
	@import "../shared-page.scss";

	.page-card-accent {
		background: linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(232, 240, 255, 0.9));
	}

	.assistant-panel {
		margin-top: 28rpx;
		display: flex;
		flex-direction: column;
		gap: 18rpx;
	}

	.assistant-row {
		display: flex;
		gap: 18rpx;
		padding: 24rpx;
		border-radius: 26rpx;
		background: rgba(255, 255, 255, 0.84);
		border: 1rpx solid rgba(216, 235, 255, 0.92);
	}

	.assistant-icon {
		width: 64rpx;
		height: 64rpx;
		border-radius: 20rpx;
		font-size: 38rpx;
		color: #2d76a8;
		background: rgba(141, 215, 255, 0.16);
	}

	.assistant-copy {
		flex: 1;
	}

	.assistant-title {
		display: block;
		margin-bottom: 8rpx;
		font-size: 28rpx;
		font-weight: 600;
	}

	.assistant-text {
		display: block;
		font-size: 24rpx;
		line-height: 1.7;
		color: #55716a;
	}
</style>
