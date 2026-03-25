<template>
	<view class="page-shell auth-page">
		<view class="page-card auth-card">
			<view class="auth-mark">
				<view class="auth-mark-icon">
					<AppIcon name="person" size="34rpx" />
				</view>
				<text class="auth-mark-text">CREATE PROFILE</text>
			</view>
			<text class="eyebrow">CREATE ACCOUNT</text>
			<text class="page-title">注册</text>
			<text class="page-copy">
				通过邮箱验证码完成注册。接口字段已按 ApiFox 定义对齐，注册成功后会跳转到登录页。
			</text>

			<view class="form-block">
				<view class="field">
					<text class="field-label">用户名</text>
					<input
						v-model="form.userName"
						class="field-input"
						placeholder="请输入用户名"
						placeholder-class="field-placeholder"
					/>
				</view>

				<view class="field">
					<text class="field-label">昵称</text>
					<input
						v-model="form.nickName"
						class="field-input"
						placeholder="请输入昵称"
						placeholder-class="field-placeholder"
					/>
				</view>

				<view class="field">
					<text class="field-label">邮箱</text>
					<input
						v-model="form.email"
						class="field-input"
						placeholder="请输入邮箱"
						placeholder-class="field-placeholder"
					/>
				</view>

				<view class="field">
					<text class="field-label">密码</text>
					<input
						v-model="form.password"
						class="field-input"
						type="password"
						password
						placeholder="请输入 6-20 位密码"
						placeholder-class="field-placeholder"
					/>
				</view>

				<view class="field">
					<text class="field-label">邮箱验证码</text>
					<view class="captcha-row">
						<input
							v-model="form.code"
							class="field-input field-input-captcha"
							placeholder="请输入邮箱验证码"
							placeholder-class="field-placeholder"
						/>
						<view
							class="send-code"
							:class="{ disabled: sendingCode || countdown > 0 }"
							@click="handleSendCode"
						>
							<text class="send-code-text">{{ sendCodeText }}</text>
						</view>
					</view>
				</view>
			</view>

			<view class="auth-actions">
				<view class="auth-action primary" :class="{ disabled: submitting }" @click="handleRegister">
					<text class="auth-action-text">{{ submitting ? '注册中...' : '注册' }}</text>
				</view>
				<view class="auth-action" @click="goLogin">
					<AppIcon name="mail" size="24rpx" />
					<text class="auth-action-text secondary">去登录</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { computed, onBeforeUnmount, reactive, ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import AppIcon from '@/components/base/AppIcon.vue'
import { register, sendEmailCode } from '@/api/auth.js'

const submitting = ref(false)
const sendingCode = ref(false)
const countdown = ref(0)
const redirectUrl = ref('/pages/index/index')
let timer = null

const form = reactive({
	userName: '',
	nickName: '',
	email: '',
	password: '',
	code: ''
})

const sendCodeText = computed(() => {
	if (countdown.value > 0) {
		return `${countdown.value}s`
	}
	return sendingCode.value ? '发送中...' : '发送验证码'
})

onLoad((options) => {
	redirectUrl.value = options?.redirect ? decodeURIComponent(options.redirect) : '/pages/index/index'
})

function isValidEmail(email) {
	return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function startCountdown() {
	countdown.value = 60
	timer = setInterval(() => {
		countdown.value -= 1
		if (countdown.value <= 0) {
			clearInterval(timer)
			timer = null
		}
	}, 1000)
}

async function handleSendCode() {
	if (sendingCode.value || countdown.value > 0) {
		return
	}

	if (!isValidEmail(form.email)) {
		uni.showToast({
			title: '请先输入正确邮箱',
			icon: 'none'
		})
		return
	}

	sendingCode.value = true

	try {
		await sendEmailCode({
			email: form.email,
			scene: 'REGISTER'
		})

		uni.showToast({
			title: '验证码已发送',
			icon: 'success'
		})
		startCountdown()
	} catch (error) {
		uni.showToast({
			title: error.message || '发送失败',
			icon: 'none'
		})
	} finally {
		sendingCode.value = false
	}
}

async function handleRegister() {
	if (submitting.value) {
		return
	}

	if (!form.userName || !form.nickName || !isValidEmail(form.email) || !form.password || !form.code) {
		uni.showToast({
			title: '请完整填写注册信息',
			icon: 'none'
		})
		return
	}

	if (form.password.length < 6 || form.password.length > 20) {
		uni.showToast({
			title: '密码长度需为 6-20 位',
			icon: 'none'
		})
		return
	}

	submitting.value = true

	try {
		await register({
			userName: form.userName,
			nickName: form.nickName,
			email: form.email,
			password: form.password,
			code: form.code
		})

		uni.showToast({
			title: '注册成功',
			icon: 'success'
		})

		setTimeout(() => {
			uni.redirectTo({
				url: `/pages/auth/login?redirect=${encodeURIComponent(redirectUrl.value)}`
			})
		}, 400)
	} catch (error) {
		uni.showToast({
			title: error.message || '注册失败',
			icon: 'none'
		})
	} finally {
		submitting.value = false
	}
}

function goLogin() {
	uni.navigateBack({
		fail() {
			uni.redirectTo({
				url: `/pages/auth/login?redirect=${encodeURIComponent(redirectUrl.value)}`
			})
		}
	})
}

onBeforeUnmount(() => {
	if (timer) {
		clearInterval(timer)
		timer = null
	}
})
</script>

<style scoped>
	@import "../shared-page.scss";

	.auth-page {
		padding-bottom: 48rpx;
	}

	.auth-card {
		margin-top: 40rpx;
	}

	.auth-mark {
		display: inline-flex;
		align-items: center;
		gap: 10rpx;
		padding: 10rpx 18rpx 10rpx 12rpx;
		border-radius: 999rpx;
		background: rgba(255, 255, 255, 0.84);
		border: 1rpx solid rgba(217, 238, 229, 0.96);
		box-shadow: 0 10rpx 24rpx rgba(90, 150, 131, 0.08);
	}

	.auth-mark-icon {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 48rpx;
		height: 48rpx;
		border-radius: 999rpx;
		background: linear-gradient(135deg, rgba(99, 215, 168, 0.16), rgba(141, 215, 255, 0.2));
	}

	.auth-mark-text {
		font-size: 20rpx;
		letter-spacing: 2rpx;
		color: #4d6c63;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.form-block {
		margin-top: 28rpx;
	}

	.field {
		margin-bottom: 22rpx;
	}

	.field-label {
		display: block;
		margin-bottom: 12rpx;
		font-size: 24rpx;
		color: #55716a;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.field-input {
		width: 100%;
		height: 88rpx;
		padding: 0 24rpx;
		border-radius: 26rpx;
		background: rgba(255, 255, 255, 0.92);
		border: 1rpx solid rgba(215, 238, 229, 0.96);
		box-sizing: border-box;
		font-size: 26rpx;
		color: #203330;
	}

	.field-placeholder {
		color: #9db0aa;
	}

	.captcha-row {
		display: flex;
		gap: 16rpx;
	}

	.field-input-captcha {
		flex: 1;
	}

	.send-code {
		width: 220rpx;
		height: 88rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 24rpx;
		background: linear-gradient(135deg, rgba(99, 215, 168, 0.15), rgba(132, 216, 216, 0.16));
		border: 1rpx solid rgba(120, 209, 174, 0.3);
	}

	.send-code.disabled {
		opacity: 0.6;
	}

	.send-code-text {
		font-size: 22rpx;
		color: #2f7b66;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.auth-actions {
		display: flex;
		gap: 18rpx;
		margin-top: 18rpx;
	}

	.auth-action {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8rpx;
		height: 84rpx;
		border-radius: 999rpx;
		border: 1rpx solid rgba(120, 209, 174, 0.36);
		background: rgba(255, 255, 255, 0.9);
	}

	.auth-action.primary {
		background: linear-gradient(135deg, #63d7a8, #84d8d8);
		border-color: transparent;
		box-shadow: 0 16rpx 30rpx rgba(98, 205, 170, 0.28);
	}

	.auth-action.disabled {
		opacity: 0.6;
	}

	.auth-action-text {
		font-size: 24rpx;
		font-weight: 600;
		color: #ffffff;
		font-family: "Lexend", "PingFang SC", sans-serif;
	}

	.auth-action-text.secondary {
		color: #41997d;
	}
</style>
