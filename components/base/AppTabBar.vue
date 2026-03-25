<template>
	<view class="tabbar-shell">
		<view class="tabbar">
			<view
				v-for="item in tabs"
				:key="item.key"
				class="tabbar-item"
				:class="{ active: item.key === current }"
				@click="switchTab(item.path)"
			>
				<view class="tabbar-icon-wrap">
					<AppIcon :name="item.icon" size="40rpx" />
				</view>
				<text class="tabbar-label">{{ item.label }}</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import AppIcon from '@/components/base/AppIcon.vue'

defineProps({
	current: {
		type: String,
		default: 'home'
	}
})

const tabs = [
	{ key: 'home', label: '首页', icon: 'home', path: '/pages/index/index' },
	{ key: 'study', label: '学习', icon: 'school', path: '/pages/study/index' },
	{ key: 'assistant', label: 'AI助手', icon: 'auto_awesome', path: '/pages/assistant/index' },
	{ key: 'notice', label: '通知', icon: 'notifications', path: '/pages/notice/index' },
	{ key: 'mine', label: '我', icon: 'person', path: '/pages/mine/index' }
]

function switchTab(path) {
	uni.reLaunch({
		url: path
	})
}
</script>

<style scoped>
	.tabbar-shell {
		height: calc(156rpx + env(safe-area-inset-bottom));
	}

	.tabbar {
		position: fixed;
		left: 24rpx;
		right: 24rpx;
		bottom: 24rpx;
		z-index: 999;
		display: flex;
		align-items: center;
		padding: 14rpx 10rpx calc(14rpx + env(safe-area-inset-bottom));
		border-radius: 36rpx;
		background: rgba(255, 255, 255, 0.96);
		border: 1rpx solid rgba(216, 240, 230, 0.96);
		box-shadow: 0 22rpx 46rpx rgba(91, 154, 130, 0.16);
		backdrop-filter: blur(18rpx);
	}

	.tabbar-item {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 8rpx;
		height: 104rpx;
		border-radius: 28rpx;
		color: #7f9a92;
	}

	.tabbar-item.active {
		background: linear-gradient(180deg, rgba(221, 247, 239, 0.96), rgba(248, 245, 238, 0.96));
		color: #2f7b66;
	}

	.tabbar-icon-wrap {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 52rpx;
		height: 52rpx;
		border-radius: 18rpx;
	}

	.tabbar-item.active .tabbar-icon-wrap {
		background: linear-gradient(135deg, rgba(99, 215, 168, 0.2), rgba(141, 215, 255, 0.18));
	}

	.tabbar-icon {
		font-size: 40rpx;
	}

	.tabbar-label {
		font-size: 20rpx;
		font-family: "Lexend", "PingFang SC", "Microsoft YaHei", sans-serif;
		font-weight: 600;
	}
</style>
