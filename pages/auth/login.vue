<template>
	<view class="page-shell auth-page">
		<view class="page-card auth-card">
			<view class="auth-mark">
				<view class="auth-mark-icon">
					<AppIcon :name="loginMode === 'email' ? 'mail' : 'person'" size="34rpx" />
				</view>
				<text class="auth-mark-text">{{ loginMode === 'email' ? 'EMAIL FIRST' : 'PASSWORD ACCESS' }}</text>
			</view>
			<text class="eyebrow">ACCOUNT ACCESS</text>
			<text class="page-title">登录</text>
			<text class="page-copy">
				默认使用邮箱验证码登录，适合移动端快速进入。也可以切换到账号密码登录。
			</text>

			<view class="mode-switch">
				<view
					class="mode-chip"
					:class="{ active: loginMode === 'email' }"
					@click="setMode('email')"
				>
					<AppIcon name="mail" size="28rpx" />
					<text class="mode-chip-text">邮箱登录</text>
				</view>
				<view
					class="mode-chip"
					:class="{ active: loginMode === 'password' }"
					@click="setMode('password')"
				>
					<AppIcon name="person" size="28rpx" />
					<text class="mode-chip-text">账号登录</text>
				</view>
			</view>

			<view class="form-block" v-if="loginMode === 'email'">
				<view class="field">
					<text class="field-label">邮箱</text>
					<input
						v-model="emailForm.email"
						class="field-input"
						placeholder="请输入邮箱"
						placeholder-class="field-placeholder"
					/>
				</view>

				<view class="field">
					<text class="field-label">邮箱验证码</text>
					<view class="captcha-row">
						<input
							v-model="emailForm.code"
							class="field-input field-input-captcha"
							placeholder="请输入邮箱验证码"
							placeholder-class="field-placeholder"
						/>
						<view
							class="send-code"
							:class="{ disabled: sendingCode || countdown > 0 }"
							@click="handleSendLoginCode"
						>
							<text class="send-code-text">{{ sendCodeText }}</text>
						</view>
					</view>
				</view>
			</view>

			<view class="form-block" v-else>
				<view class="field">
					<text class="field-label">账号</text>
					<input
						v-model="passwordForm.userName"
						class="field-input"
						placeholder="请输入用户名"
						placeholder-class="field-placeholder"
					/>
				</view>

				<view class="field">
					<text class="field-label">密码</text>
					<input
						v-model="passwordForm.password"
						class="field-input"
						type="password"
						password
						placeholder="请输入密码"
						placeholder-class="field-placeholder"
					/>
				</view>

				<view class="field">
					<text class="field-label">图形验证码</text>
					<view class="captcha-row">
						<input
							v-model="passwordForm.captchaCode"
							class="field-input field-input-captcha"
							placeholder="请输入验证码"
							placeholder-class="field-placeholder"
						/>
						<image
							v-if="captchaImage"
							class="captcha-image"
							:src="captchaImage"
							mode="aspectFill"
							@click="loadCaptcha"
						/>
						<view v-else class="captcha-image captcha-image-empty" @click="loadCaptcha">
							<text class="captcha-text">加载验证码</text>
						</view>
					</view>
				</view>
			</view>

			<view class="helper-row">
				<view class="helper-link" @click="goForgotPassword">
					<AppIcon name="lock_reset" size="24rpx" />
					<text class="helper-link-text">忘记密码</text>
				</view>
				<view class="helper-link" @click="goRegister">
					<text class="helper-link-text">注册账号</text>
				</view>
			</view>

			<view class="auth-actions">
				<view class="auth-action primary" :class="{ disabled: submitting }" @click="handleLogin">
					<text class="auth-action-text">{{ submitting ? '提交中...' : '登录' }}</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { computed, onBeforeUnmount, reactive, ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import AppIcon from '@/components/base/AppIcon.vue'
import { getCaptcha, sendEmailCode } from '@/api/auth.js'
import { useAuthStore } from '@/store/modules/auth'
import { resolveCaptchaImage } from '@/utils/base64Image.js'

const authStore = useAuthStore()

const loginMode = ref('email')
const submitting = ref(false)
const sendingCode = ref(false)
const countdown = ref(0)
const captchaImage = ref('')
const redirectUrl = ref('/pages/index/index')
let timer = null

const emailForm = reactive({
	email: '',
	code: ''
})

const passwordForm = reactive({
	userName: '',
	password: '',
	captchaKey: '',
	captchaCode: ''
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

function setMode(mode) {
	loginMode.value = mode
	if (mode === 'password' && !passwordForm.captchaKey) {
		loadCaptcha()
	}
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

async function loadCaptcha() {
	try {
		const result = await getCaptcha()
		passwordForm.captchaKey = result.captchaKey || ''
		passwordForm.captchaCode = ''
		captchaImage.value = await resolveCaptchaImage(result.captchaImage || '')
	} catch (error) {
		uni.showToast({
			title: error.message || '验证码加载失败',
			icon: 'none'
		})
	}
}

async function handleSendLoginCode() {
	if (sendingCode.value || countdown.value > 0) {
		return
	}

	if (!isValidEmail(emailForm.email)) {
		uni.showToast({
			title: '请先输入正确邮箱',
			icon: 'none'
		})
		return
	}

	sendingCode.value = true

	try {
		await sendEmailCode({
			email: emailForm.email,
			scene: 'LOGIN'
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

async function handleLogin() {
	if (submitting.value) {
		return
	}

	submitting.value = true

	try {
		if (loginMode.value === 'email') {
			if (!isValidEmail(emailForm.email) || !emailForm.code) {
				throw new Error('请完整填写邮箱登录信息')
			}

			await authStore.loginByEmailAction({
				email: emailForm.email,
				code: emailForm.code
			})
		} else {
			if (!passwordForm.userName || !passwordForm.password || !passwordForm.captchaKey || !passwordForm.captchaCode) {
				throw new Error('请完整填写账号登录信息')
			}

			await authStore.loginByPasswordAction({
				userName: passwordForm.userName,
				password: passwordForm.password,
				captchaKey: passwordForm.captchaKey,
				captchaCode: passwordForm.captchaCode
			})
		}

		uni.showToast({
			title: '登录成功',
			icon: 'success'
		})

		setTimeout(() => {
			uni.reLaunch({
				url: redirectUrl.value || '/pages/index/index'
			})
		}, 300)
	} catch (error) {
		uni.showToast({
			title: error.message || '登录失败',
			icon: 'none'
		})

		if (loginMode.value === 'password') {
			loadCaptcha()
		}
	} finally {
		submitting.value = false
	}
}

function goRegister() {
	uni.navigateTo({
		url: `/pages/auth/register?redirect=${encodeURIComponent(redirectUrl.value)}`
	})
}

function goForgotPassword() {
	uni.navigateTo({
		url: `/pages/auth/forgot-password?redirect=${encodeURIComponent(redirectUrl.value)}`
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

	.mode-switch {
		display: flex;
		gap: 14rpx;
		margin-top: 28rpx;
	}

	.mode-chip {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 10rpx;
		height: 84rpx;
		border-radius: 999rpx;
		background: rgba(255, 255, 255, 0.8);
		border: 1rpx solid rgba(217, 238, 229, 0.96);
	}

	.mode-chip.active {
		background: linear-gradient(135deg, rgba(99, 215, 168, 0.18), rgba(141, 215, 255, 0.16));
		border-color: rgba(120, 209, 174, 0.44);
		box-shadow: 0 12rpx 26rpx rgba(98, 205, 170, 0.12);
	}

	.mode-chip-text {
		font-size: 24rpx;
		color: #35544c;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.form-block {
		margin-top: 24rpx;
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

	.captcha-image,
	.send-code {
		width: 220rpx;
		height: 88rpx;
		border-radius: 24rpx;
		border: 1rpx solid rgba(215, 238, 229, 0.96);
		background: #ffffff;
	}

	.captcha-image-empty,
	.send-code {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.send-code {
		background: linear-gradient(135deg, rgba(99, 215, 168, 0.15), rgba(132, 216, 216, 0.16));
		border-color: rgba(120, 209, 174, 0.3);
	}

	.send-code.disabled {
		opacity: 0.6;
	}

	.captcha-text,
	.send-code-text {
		font-size: 22rpx;
		color: #2f7b66;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.helper-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-top: 2rpx;
	}

	.helper-link {
		display: flex;
		align-items: center;
		gap: 8rpx;
		height: 56rpx;
	}

	.helper-link-text {
		font-size: 22rpx;
		color: #5b7a71;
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
