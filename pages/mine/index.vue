<template>
	<view class="page-shell">
		<view class="page-card">
			<text class="eyebrow">PROFILE</text>
			<text class="page-title">我</text>
			<text class="page-copy">
				这里作为个人中心入口，后续可逐步接入收藏、阅读历史、主题偏好、资料维护和内容管理能力。
			</text>

			<view class="profile-card">
				<view class="profile-avatar">M</view>
				<view class="profile-copy">
					<text class="profile-name">Mist & Code</text>
					<text class="profile-text">用更克制的节奏记录技术、阅读与生活。</text>
				</view>
			</view>

			<view class="profile-grid">
				<view v-for="item in sections" :key="item.title" class="profile-item">
					<AppIcon :name="item.icon" size="40rpx" />
					<text class="profile-item-title">{{ item.title }}</text>
				</view>
			</view>
		</view>

		<AppTabBar current="mine" />
	</view>
</template>

<script setup>
import { onShow } from '@dcloudio/uni-app'
import AppIcon from '@/components/base/AppIcon.vue'
import AppTabBar from '@/components/base/AppTabBar.vue'
import { useAuthStore } from '@/store/modules/auth'

const authStore = useAuthStore()

const sections = [
	{ icon: 'bookmark', title: '收藏' },
	{ icon: 'schedule', title: '最近阅读' },
	{ icon: 'palette', title: '主题偏好' },
	{ icon: 'settings', title: '设置' }
]

onShow(() => {
	authStore.requireLogin()
})
</script>

<style scoped>
	@import "../shared-page.scss";

	.profile-card {
		display: flex;
		align-items: center;
		gap: 18rpx;
		margin-top: 28rpx;
		padding: 24rpx;
		border-radius: 28rpx;
		background: rgba(255, 255, 255, 0.84);
		border: 1rpx solid rgba(223, 243, 234, 0.96);
	}

	.profile-avatar {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 96rpx;
		height: 96rpx;
		border-radius: 28rpx;
		background: linear-gradient(135deg, #63d7a8, #8dd7ff);
		color: #ffffff;
		font-size: 40rpx;
		font-family: "Lexend", Arial, sans-serif;
		font-weight: 700;
	}

	.profile-copy {
		flex: 1;
	}

	.profile-name {
		display: block;
		margin-bottom: 8rpx;
		font-size: 30rpx;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 700;
	}

	.profile-text {
		display: block;
		font-size: 24rpx;
		line-height: 1.7;
		color: #55716a;
	}

	.profile-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 18rpx;
		margin-top: 24rpx;
	}

	.profile-item {
		display: flex;
		flex-direction: column;
		gap: 12rpx;
		padding: 24rpx;
		border-radius: 24rpx;
		background: rgba(255, 255, 255, 0.84);
		border: 1rpx solid rgba(223, 243, 234, 0.96);
	}

	.profile-icon {
		font-size: 40rpx;
		color: #41997d;
	}

	.profile-item-title {
		font-size: 24rpx;
		font-weight: 600;
	}
</style>
