<template>
	<view class="page-shell">
		<view class="page-card login-card">
			<text class="eyebrow">LOGIN REQUIRED</text>
			<text class="page-title">登录</text>
			<text class="page-copy">
				认证请求工具、Pinia 持久化与登录态恢复已接入。当前页面先作为登录拦截落点，后续再补验证码和真实表单。
			</text>

			<view class="login-actions">
				<view class="login-action primary" @click="backHome">
					<text class="login-action-text">先回首页</text>
				</view>
				<view class="login-action" @click="showComingSoon">
					<text class="login-action-text secondary">表单待接入</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
function backHome() {
	uni.reLaunch({
		url: '/pages/index/index'
	})
}

function showComingSoon() {
	uni.showToast({
		title: '登录表单下一步接入',
		icon: 'none'
	})
}
</script>

<style scoped>
	@import "../shared-page.scss";

	.login-card {
		margin-top: 60rpx;
	}

	.login-actions {
		display: flex;
		gap: 18rpx;
		margin-top: 28rpx;
	}

	.login-action {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: center;
		height: 82rpx;
		border-radius: 999rpx;
		border: 1rpx solid rgba(120, 209, 174, 0.36);
		background: rgba(255, 255, 255, 0.9);
	}

	.login-action.primary {
		background: linear-gradient(135deg, #63d7a8, #84d8d8);
		border-color: transparent;
		box-shadow: 0 16rpx 30rpx rgba(98, 205, 170, 0.28);
	}

	.login-action-text {
		font-size: 24rpx;
		font-weight: 600;
		color: #ffffff;
		font-family: "Lexend", "PingFang SC", sans-serif;
	}

	.login-action-text.secondary {
		color: #41997d;
	}
</style>
