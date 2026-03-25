<template>
	<view class="page-shell">
		<view class="page-card">
			<text class="eyebrow">UPDATES</text>
			<text class="page-title">通知</text>
			<text class="page-copy">
				这里用于承接系统通知、文章互动提醒和后续的 AI 助手反馈状态。当前先补齐页面骨架和视觉基线。
			</text>

			<view class="notice-list">
				<view v-for="item in notices" :key="item.title" class="notice-item">
					<view class="notice-dot"></view>
					<view class="notice-content">
						<text class="notice-title">{{ item.title }}</text>
						<text class="notice-copy">{{ item.copy }}</text>
						<text class="notice-time">{{ item.time }}</text>
					</view>
				</view>
			</view>
		</view>

		<AppTabBar current="notice" />
	</view>
</template>

<script setup>
import AppTabBar from '@/components/base/AppTabBar.vue'

const notices = [
	{ title: '评论提醒占位', copy: '后续这里可接入文章评论、点赞和留言通知。', time: 'Just now' },
	{ title: '内容更新占位', copy: '支持展示新文章发布、专题更新和推荐变动。', time: 'Today' }
]
</script>

<style scoped>
	@import "../shared-page.scss";

	.notice-list {
		margin-top: 28rpx;
		display: flex;
		flex-direction: column;
		gap: 18rpx;
	}

	.notice-item {
		display: flex;
		gap: 18rpx;
		padding: 24rpx;
		border-radius: 26rpx;
		background: rgba(255, 255, 255, 0.84);
		border: 1rpx solid rgba(223, 243, 234, 0.96);
	}

	.notice-dot {
		flex-shrink: 0;
		width: 16rpx;
		height: 16rpx;
		margin-top: 14rpx;
		border-radius: 50%;
		background: #63d7a8;
		box-shadow: 0 0 0 8rpx rgba(99, 215, 168, 0.12);
	}

	.notice-content {
		flex: 1;
	}

	.notice-title {
		display: block;
		margin-bottom: 8rpx;
		font-size: 28rpx;
		font-weight: 600;
	}

	.notice-copy {
		display: block;
		font-size: 24rpx;
		line-height: 1.7;
		color: #55716a;
	}

	.notice-time {
		display: block;
		margin-top: 12rpx;
		font-size: 20rpx;
		color: #7f9a92;
		font-family: "Lexend", "Avenir Next", Arial, sans-serif;
	}
</style>
