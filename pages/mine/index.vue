<template>
	<view class="page-shell mine-page">
		<view class="hero-card">
			<view class="hero-topbar">
				<view class="hero-label">
					<text class="hero-label-text">MY SPACE</text>
				</view>
				<view class="ghost-button" @click="openProfilePanel">
					<AppIcon name="settings" size="26rpx" />
					<text class="ghost-button-text">编辑资料</text>
				</view>
			</view>

			<view class="hero-main">
				<view class="avatar-shell" @click="handleChooseAvatar">
					<view class="avatar-glow"></view>
					<image v-if="profile.avatar" class="avatar-image" :src="profile.avatar" mode="aspectFill" />
					<text v-else class="avatar-text">{{ userInitial }}</text>
				</view>

				<view class="hero-copy">
					<text class="hero-name">{{ displayName }}</text>
					<text class="hero-handle">@{{ profile.userName || 'traveler' }}</text>
					<text class="hero-bio">把资料、头像和账户设置留在一个轻盈安静的小角落。</text>
				</view>
			</view>
		</view>

		<view class="frost-group">
			<view class="section-head frost-head">
				<view class="frost-head-main">
					<AppIcon name="auto_stories" size="28rpx" />
					<text class="section-title-cn">我的创作</text>
				</view>
				<text class="frost-link" @click="goCreator">进入</text>
			</view>
			<view class="frost-grid">
				<view class="frost-card" @click="handleComingSoon('收藏')">
					<AppIcon name="bookmark" size="40rpx" />
					<text class="frost-title">收藏</text>
					<text class="frost-copy">把喜欢的文章和灵感片段收拢起来。</text>
				</view>
				<view class="frost-card" @click="handleComingSoon('历史')">
					<AppIcon name="schedule" size="40rpx" />
					<text class="frost-title">历史</text>
					<text class="frost-copy">继续上次阅读的节奏，保留浏览轨迹。</text>
				</view>
			</view>
		</view>

		<view class="frost-group social-group">
			<view class="section-head frost-head">
				<AppIcon name="chat" size="28rpx" />
				<text class="section-title-cn">互动关系</text>
			</view>
			<view class="frost-grid compact-grid">
				<view class="frost-card compact-card" @click="handleComingSoon('关注')">
					<AppIcon name="person" size="38rpx" />
					<text class="frost-title">关注</text>
					<text class="frost-meta">{{ socialStats.following }} 人</text>
				</view>
				<view class="frost-card compact-card" @click="handleComingSoon('粉丝')">
					<AppIcon name="notifications" size="38rpx" />
					<text class="frost-title">粉丝</text>
					<text class="frost-meta">{{ socialStats.followers }} 人</text>
				</view>
				<view class="frost-card compact-card" @click="handleComingSoon('日记')">
					<AppIcon name="history_edu" size="38rpx" />
					<text class="frost-title">日记</text>
					<text class="frost-meta">{{ socialStats.journals }} 篇</text>
				</view>
			</view>
		</view>

		<view class="info-card">
			<view class="section-head">
				<AppIcon name="person" size="28rpx" />
				<text class="section-title-cn">个人资料</text>
			</view>
			<view class="info-list">
				<view class="info-row">
					<text class="info-key">昵称</text>
					<text class="info-value">{{ profile.nickName || '未设置' }}</text>
				</view>
				<view class="info-row">
					<text class="info-key">邮箱</text>
					<text class="info-value">{{ profile.email || '未设置' }}</text>
				</view>
				<view class="info-row">
					<text class="info-key">手机号</text>
					<text class="info-value">{{ profile.phonenumber || '未设置' }}</text>
				</view>
				<view class="info-row">
					<text class="info-key">性别</text>
					<text class="info-value">{{ sexText }}</text>
				</view>
			</view>
		</view>

		<view class="info-card">
			<view class="section-head">
				<AppIcon name="settings" size="28rpx" />
				<text class="section-title-cn">账户设置</text>
			</view>
			<view class="setting-list">
				<view class="setting-row" @click="openProfilePanel">
					<text class="setting-label">编辑个人资料</text>
					<text class="setting-value">昵称、邮箱、手机号、性别</text>
				</view>
				<view class="setting-row" @click="openPasswordPanel">
					<text class="setting-label">修改密码</text>
					<text class="setting-value">更新登录密码，保持账户安全</text>
				</view>
				<view class="setting-row" @click="handleChooseAvatar">
					<text class="setting-label">更换头像</text>
					<text class="setting-value">上传新头像并同步到个人资料</text>
				</view>
			</view>
		</view>

		<view class="logout-card" @click="handleLogout">
			<view class="logout-icon-shell">
				<AppIcon name="lock_reset" size="34rpx" />
			</view>
			<view class="logout-copy">
				<text class="logout-text">退出登录</text>
				<text class="logout-subtext">结束当前会话并返回登录页</text>
			</view>
		</view>

		<view v-if="showProfilePanel" class="sheet-mask" @click="closeSheets">
			<view class="sheet-card" @click.stop>
				<view class="sheet-head">
					<text class="sheet-title">编辑个人资料</text>
					<view class="sheet-close" @click="closeSheets">
						<text class="sheet-close-text">关闭</text>
					</view>
				</view>

				<view class="sheet-form">
					<view class="sheet-field">
						<text class="sheet-label">昵称</text>
						<input v-model="profileForm.nickName" class="sheet-input" placeholder="请输入昵称" />
					</view>
					<view class="sheet-field">
						<text class="sheet-label">邮箱</text>
						<input v-model="profileForm.email" class="sheet-input" placeholder="请输入邮箱" />
					</view>
					<view class="sheet-field">
						<text class="sheet-label">手机号</text>
						<input v-model="profileForm.phonenumber" class="sheet-input" placeholder="请输入手机号" />
					</view>
					<view class="sheet-field">
						<text class="sheet-label">性别</text>
						<view class="segmented">
							<view
								v-for="item in sexOptions"
								:key="item.value"
								class="segmented-item"
								:class="{ active: profileForm.sex === item.value }"
								@click="profileForm.sex = item.value"
							>
								<text class="segmented-text">{{ item.label }}</text>
							</view>
						</view>
					</view>
				</view>

				<view class="sheet-actions">
					<view class="sheet-button secondary" @click="closeSheets">
						<text class="sheet-button-text secondary-text">取消</text>
					</view>
					<view class="sheet-button primary" :class="{ disabled: savingProfile }" @click="handleSaveProfile">
						<text class="sheet-button-text">{{ savingProfile ? '保存中...' : '保存资料' }}</text>
					</view>
				</view>
			</view>
		</view>

		<view v-if="showPasswordPanel" class="sheet-mask" @click="closeSheets">
			<view class="sheet-card" @click.stop>
				<view class="sheet-head">
					<text class="sheet-title">修改密码</text>
					<view class="sheet-close" @click="closeSheets">
						<text class="sheet-close-text">关闭</text>
					</view>
				</view>

				<view class="sheet-form">
					<view class="sheet-field">
						<text class="sheet-label">旧密码</text>
						<input v-model="passwordForm.oldPassword" class="sheet-input" password type="password" placeholder="请输入旧密码" />
					</view>
					<view class="sheet-field">
						<text class="sheet-label">新密码</text>
						<input v-model="passwordForm.newPassword" class="sheet-input" password type="password" placeholder="请输入 6-20 位新密码" />
					</view>
					<view class="sheet-field">
						<text class="sheet-label">确认新密码</text>
						<input v-model="passwordForm.confirmPassword" class="sheet-input" password type="password" placeholder="请再次输入新密码" />
					</view>
				</view>

				<view class="sheet-actions">
					<view class="sheet-button secondary" @click="closeSheets">
						<text class="sheet-button-text secondary-text">取消</text>
					</view>
					<view class="sheet-button primary" :class="{ disabled: savingPassword }" @click="handleSavePassword">
						<text class="sheet-button-text">{{ savingPassword ? '提交中...' : '更新密码' }}</text>
					</view>
				</view>
			</view>
		</view>

		<AppTabBar current="mine" />
	</view>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import AppIcon from '@/components/base/AppIcon.vue'
import AppTabBar from '@/components/base/AppTabBar.vue'
import {
	getProfile,
	updateProfile,
	updateProfileAvatar,
	updateProfilePassword,
	uploadAvatar
} from '@/api/profile.js'
import { useAuthStore } from '@/store/modules/auth'

const authStore = useAuthStore()

const loading = ref(false)
const savingProfile = ref(false)
const savingPassword = ref(false)
const uploadingAvatar = ref(false)
const showProfilePanel = ref(false)
const showPasswordPanel = ref(false)

const sexOptions = [
	{ label: '保密', value: '0' },
	{ label: '男', value: '1' },
	{ label: '女', value: '2' }
]

const profile = reactive({
	userId: '',
	userName: '',
	nickName: '',
	email: '',
	phonenumber: '',
	avatar: '',
	sex: '0',
	status: '',
	roles: [],
	permissions: []
})

const profileForm = reactive({
	nickName: '',
	email: '',
	phonenumber: '',
	sex: '0'
})

const passwordForm = reactive({
	oldPassword: '',
	newPassword: '',
	confirmPassword: ''
})

const displayName = computed(() => profile.nickName || profile.userName || 'Young Explorer')
const userInitial = computed(() => (displayName.value || 'Y').slice(0, 1).toUpperCase())
const sexText = computed(() => {
	if (profile.sex === '1') {
		return '男'
	}
	if (profile.sex === '2') {
		return '女'
	}
	return '保密'
})
const socialStats = computed(() => ({
	following: 0,
	followers: 0,
	journals: 0
}))

function fillProfile(nextProfile = {}) {
	profile.userId = nextProfile.userId || ''
	profile.userName = nextProfile.userName || ''
	profile.nickName = nextProfile.nickName || ''
	profile.email = nextProfile.email || ''
	profile.phonenumber = nextProfile.phonenumber || ''
	profile.avatar = nextProfile.avatar || ''
	profile.sex = nextProfile.sex || '0'
	profile.status = nextProfile.status || ''
	profile.roles = nextProfile.roles || []
	profile.permissions = nextProfile.permissions || []

	profileForm.nickName = profile.nickName
	profileForm.email = profile.email
	profileForm.phonenumber = profile.phonenumber
	profileForm.sex = profile.sex || '0'
}

async function fetchProfile() {
	if (loading.value) {
		return
	}

	loading.value = true

	try {
		const data = await getProfile()
		fillProfile(data)
		authStore.updateUserInfo(data)
	} catch (error) {
		uni.showToast({
			title: error.message || '个人资料加载失败',
			icon: 'none'
		})
	} finally {
		loading.value = false
	}
}

function openProfilePanel() {
	profileForm.nickName = profile.nickName
	profileForm.email = profile.email
	profileForm.phonenumber = profile.phonenumber
	profileForm.sex = profile.sex || '0'
	showProfilePanel.value = true
	showPasswordPanel.value = false
}

function openPasswordPanel() {
	passwordForm.oldPassword = ''
	passwordForm.newPassword = ''
	passwordForm.confirmPassword = ''
	showPasswordPanel.value = true
	showProfilePanel.value = false
}

function closeSheets() {
	showProfilePanel.value = false
	showPasswordPanel.value = false
}

function isValidEmail(email) {
	return !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function isValidPhone(phone) {
	return !phone || /^1[3-9]\d{9}$/.test(phone)
}

async function handleSaveProfile() {
	if (savingProfile.value) {
		return
	}

	if (!profileForm.nickName) {
		uni.showToast({
			title: '昵称不能为空',
			icon: 'none'
		})
		return
	}

	if (!isValidEmail(profileForm.email)) {
		uni.showToast({
			title: '邮箱格式不正确',
			icon: 'none'
		})
		return
	}

	if (!isValidPhone(profileForm.phonenumber)) {
		uni.showToast({
			title: '手机号格式不正确',
			icon: 'none'
		})
		return
	}

	savingProfile.value = true

	try {
		await updateProfile({
			nickName: profileForm.nickName,
			email: profileForm.email,
			phonenumber: profileForm.phonenumber,
			sex: profileForm.sex
		})
		fillProfile({
			...profile,
			nickName: profileForm.nickName,
			email: profileForm.email,
			phonenumber: profileForm.phonenumber,
			sex: profileForm.sex
		})
		authStore.updateUserInfo({
			...authStore.userInfo,
			nickName: profile.nickName,
			email: profile.email,
			phonenumber: profile.phonenumber,
			sex: profile.sex,
			avatar: profile.avatar
		})
		closeSheets()
		uni.showToast({
			title: '资料已更新',
			icon: 'success'
		})
	} catch (error) {
		uni.showToast({
			title: error.message || '保存失败',
			icon: 'none'
		})
	} finally {
		savingProfile.value = false
	}
}

async function handleSavePassword() {
	if (savingPassword.value) {
		return
	}

	if (!passwordForm.oldPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
		uni.showToast({
			title: '请完整填写密码信息',
			icon: 'none'
		})
		return
	}

	if (passwordForm.newPassword.length < 6 || passwordForm.newPassword.length > 20) {
		uni.showToast({
			title: '新密码长度需为 6-20 位',
			icon: 'none'
		})
		return
	}

	if (passwordForm.newPassword !== passwordForm.confirmPassword) {
		uni.showToast({
			title: '两次输入的新密码不一致',
			icon: 'none'
		})
		return
	}

	savingPassword.value = true

	try {
		await updateProfilePassword({
			oldPassword: passwordForm.oldPassword,
			newPassword: passwordForm.newPassword,
			confirmPassword: passwordForm.confirmPassword
		})
		closeSheets()
		passwordForm.oldPassword = ''
		passwordForm.newPassword = ''
		passwordForm.confirmPassword = ''
		uni.showToast({
			title: '密码已更新',
			icon: 'success'
		})
	} catch (error) {
		uni.showToast({
			title: error.message || '更新失败',
			icon: 'none'
		})
	} finally {
		savingPassword.value = false
	}
}

async function handleChooseAvatar() {
	if (uploadingAvatar.value) {
		return
	}

	try {
		const chooseResult = await new Promise((resolve, reject) => {
			uni.chooseImage({
				count: 1,
				sizeType: ['compressed'],
				sourceType: ['album', 'camera'],
				success: resolve,
				fail: reject
			})
		})

		const filePath = chooseResult.tempFilePaths?.[0]
		if (!filePath) {
			return
		}

		uploadingAvatar.value = true
		const uploadResult = await uploadAvatar(filePath)
		await updateProfileAvatar({
			avatar: uploadResult.url
		})

		profile.avatar = uploadResult.url || ''
		authStore.updateUserInfo({
			...authStore.userInfo,
			avatar: profile.avatar,
			nickName: profile.nickName,
			email: profile.email,
			phonenumber: profile.phonenumber,
			sex: profile.sex
		})

		uni.showToast({
			title: '头像已更新',
			icon: 'success'
		})
	} catch (error) {
		if (error?.errMsg?.includes('cancel')) {
			return
		}

		uni.showToast({
			title: error.message || '头像上传失败',
			icon: 'none'
		})
	} finally {
		uploadingAvatar.value = false
	}
}

function handleLogout() {
	uni.showModal({
		title: '退出登录',
		content: '确定退出当前账号吗？',
		success: async (res) => {
			if (!res.confirm) {
				return
			}

			await authStore.logoutAction()
			uni.reLaunch({
				url: '/pages/auth/login?redirect=%2Fpages%2Fmine%2Findex'
			})
		}
	})
}

function handleComingSoon(label) {
	uni.showToast({
		title: `${label}功能开发中`,
		icon: 'none'
	})
}

function goCreator() {
	uni.navigateTo({
		url: '/pages/creator/index'
	})
}

onShow(async () => {
	const allowed = authStore.requireLogin({
		redirect: '/pages/mine/index'
	})

	if (!allowed) {
		return
	}

	await fetchProfile()
})
</script>

<style scoped>
	@import "../shared-page.scss";

	.mine-page {
		padding-top: 28rpx;
		background:
			radial-gradient(circle at top left, rgba(141, 215, 255, 0.16), transparent 34%),
			radial-gradient(circle at top right, rgba(191, 231, 214, 0.22), transparent 30%),
			linear-gradient(180deg, #fdfcf8, #f2f8f3);
	}

	.hero-card {
		padding: 30rpx 28rpx 26rpx;
		border-radius: 36rpx;
		background:
			radial-gradient(circle at top left, rgba(222, 243, 233, 0.8), transparent 34%),
			radial-gradient(circle at bottom right, rgba(232, 240, 255, 0.72), transparent 30%),
			linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(247, 251, 248, 0.96));
		border: 1rpx solid rgba(224, 239, 231, 0.98);
		box-shadow: 0 20rpx 44rpx rgba(125, 164, 145, 0.1);
	}

	.hero-topbar {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.hero-label {
		padding: 10rpx 18rpx;
		border-radius: 999rpx;
		background: rgba(238, 247, 242, 0.96);
	}

	.hero-label-text {
		font-size: 20rpx;
		letter-spacing: 3rpx;
		color: #7a9f91;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.ghost-button {
		display: flex;
		align-items: center;
		gap: 8rpx;
		padding: 14rpx 20rpx;
		border-radius: 999rpx;
		background: rgba(255, 255, 255, 0.92);
		border: 1rpx solid rgba(225, 239, 231, 0.96);
	}

	.ghost-button-text {
		font-size: 22rpx;
		color: #58766d;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.hero-main {
		display: flex;
		align-items: center;
		gap: 22rpx;
		margin-top: 28rpx;
	}

	.avatar-shell {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 136rpx;
		height: 136rpx;
		border-radius: 42rpx;
		background: linear-gradient(145deg, #eef9f2, #edf5ff);
		box-shadow: inset 0 2rpx 10rpx rgba(255, 255, 255, 0.5);
		overflow: hidden;
		border: 1rpx solid rgba(223, 239, 231, 0.96);
	}

	.avatar-glow {
		position: absolute;
		inset: 16rpx;
		border-radius: 30rpx;
		background: linear-gradient(135deg, rgba(255, 255, 255, 0.72), rgba(255, 255, 255, 0.18));
		pointer-events: none;
	}

	.avatar-image {
		position: relative;
		z-index: 1;
		width: 100%;
		height: 100%;
	}

	.avatar-text {
		position: relative;
		z-index: 1;
		font-size: 54rpx;
		color: #4f7569;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 700;
	}

	.hero-copy {
		flex: 1;
	}

	.hero-name {
		display: block;
		font-size: 46rpx;
		line-height: 1.06;
		color: #203330;
		font-family: "Times New Roman", Georgia, serif;
		font-weight: 600;
	}

	.hero-handle {
		display: block;
		margin-top: 10rpx;
		font-size: 22rpx;
		letter-spacing: 1rpx;
		color: #7a968d;
		font-family: "Lexend", "PingFang SC", sans-serif;
	}

	.hero-bio {
		display: block;
		margin-top: 14rpx;
		font-size: 23rpx;
		line-height: 1.8;
		color: #68847b;
	}

	.frost-group {
		margin-top: 20rpx;
		padding: 24rpx;
		border-radius: 32rpx;
		background: linear-gradient(180deg, rgba(255, 255, 255, 0.72), rgba(247, 251, 248, 0.58));
		border: 1rpx solid rgba(233, 243, 238, 0.98);
		box-shadow: 0 16rpx 26rpx rgba(127, 165, 148, 0.06);
		backdrop-filter: blur(18rpx);
	}

	.frost-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 16rpx;
	}

	.frost-head-main {
		display: flex;
		align-items: center;
		gap: 10rpx;
	}

	.frost-link {
		font-size: 22rpx;
		color: #7fa194;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.frost-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 16rpx;
	}

	.compact-grid {
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}

	.frost-card {
		padding: 22rpx 20rpx;
		border-radius: 26rpx;
		background: linear-gradient(180deg, rgba(255, 255, 255, 0.62), rgba(240, 247, 244, 0.46));
		border: 1rpx solid rgba(234, 242, 238, 0.96);
		box-shadow: inset 0 1rpx 0 rgba(255, 255, 255, 0.8);
		backdrop-filter: blur(14rpx);
	}

	.compact-card {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		min-height: 168rpx;
		padding: 20rpx 12rpx;
	}

	.frost-title {
		display: block;
		margin-top: 14rpx;
		font-size: 25rpx;
		color: #243a36;
		font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
		font-weight: 700;
	}

	.frost-copy {
		display: block;
		margin-top: 8rpx;
		font-size: 21rpx;
		line-height: 1.72;
		color: #6b857d;
	}

	.frost-meta {
		display: block;
		margin-top: 8rpx;
		font-size: 20rpx;
		color: #86a098;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.info-card {
		margin-top: 20rpx;
		padding: 28rpx;
		border-radius: 30rpx;
		background: rgba(255, 255, 255, 0.88);
		border: 1rpx solid rgba(223, 243, 234, 0.96);
		box-shadow: 0 14rpx 24rpx rgba(91, 154, 130, 0.05);
	}

	.section-head {
		display: flex;
		align-items: center;
		gap: 10rpx;
		margin-bottom: 18rpx;
	}

	.section-title-cn {
		font-size: 30rpx;
		color: #28423c;
		font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
		font-weight: 700;
	}

	.info-list {
		display: flex;
		flex-direction: column;
		gap: 18rpx;
	}

	.info-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 18rpx;
		padding-bottom: 18rpx;
		border-bottom: 1rpx solid rgba(224, 240, 232, 0.88);
	}

	.info-row:last-child {
		padding-bottom: 0;
		border-bottom: none;
	}

	.info-key {
		font-size: 23rpx;
		color: #6b8a81;
	}

	.info-value {
		flex: 1;
		text-align: right;
		font-size: 23rpx;
		line-height: 1.6;
		color: #243a36;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.setting-list {
		display: flex;
		flex-direction: column;
		gap: 18rpx;
	}

	.setting-row {
		padding-bottom: 18rpx;
		border-bottom: 1rpx solid rgba(224, 240, 232, 0.88);
	}

	.setting-row:last-child {
		padding-bottom: 0;
		border-bottom: none;
	}

	.setting-label {
		display: block;
		font-size: 24rpx;
		color: #243a36;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.setting-value {
		display: block;
		margin-top: 8rpx;
		font-size: 21rpx;
		line-height: 1.75;
		color: #6a847c;
	}

	.social-group {
		margin-top: 18rpx;
	}

	.logout-card {
		display: flex;
		align-items: center;
		gap: 18rpx;
		margin-top: 20rpx;
		margin-bottom: 8rpx;
		padding: 24rpx;
		border-radius: 28rpx;
		background: linear-gradient(180deg, rgba(255, 255, 255, 0.72), rgba(248, 242, 242, 0.56));
		border: 1rpx solid rgba(238, 229, 229, 0.98);
		box-shadow: 0 12rpx 22rpx rgba(164, 125, 125, 0.06);
		backdrop-filter: blur(18rpx);
	}

	.logout-icon-shell {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 72rpx;
		height: 72rpx;
		border-radius: 22rpx;
		background: linear-gradient(135deg, rgba(255, 255, 255, 0.72), rgba(255, 241, 241, 0.44));
		border: 1rpx solid rgba(241, 226, 226, 0.98);
		box-shadow: inset 0 1rpx 0 rgba(255, 255, 255, 0.86);
	}

	.logout-copy {
		flex: 1;
	}

	.logout-text {
		display: block;
		font-size: 26rpx;
		color: #bb6d6d;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 700;
	}

	.logout-subtext {
		display: block;
		margin-top: 6rpx;
		font-size: 21rpx;
		line-height: 1.7;
		color: #9f8383;
	}

	.sheet-mask {
		position: fixed;
		inset: 0;
		z-index: 1200;
		display: flex;
		align-items: flex-end;
		background: rgba(19, 42, 36, 0.32);
	}

	.sheet-card {
		width: 100%;
		padding: 30rpx 28rpx calc(36rpx + env(safe-area-inset-bottom));
		border-radius: 36rpx 36rpx 0 0;
		background: linear-gradient(180deg, #ffffff, #f4fbf7);
		box-shadow: 0 -20rpx 50rpx rgba(33, 70, 60, 0.14);
	}

	.sheet-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 18rpx;
	}

	.sheet-title {
		font-size: 34rpx;
		color: #203330;
		font-family: "Times New Roman", Georgia, serif;
		font-weight: 600;
	}

	.sheet-close {
		padding: 12rpx 18rpx;
		border-radius: 999rpx;
		background: rgba(237, 245, 240, 0.92);
	}

	.sheet-close-text {
		font-size: 22rpx;
		color: #597670;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.sheet-form {
		display: flex;
		flex-direction: column;
		gap: 18rpx;
	}

	.sheet-field {
		display: flex;
		flex-direction: column;
		gap: 10rpx;
	}

	.sheet-label {
		font-size: 24rpx;
		color: #58756d;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.sheet-input {
		width: 100%;
		height: 88rpx;
		padding: 0 24rpx;
		border-radius: 24rpx;
		background: rgba(255, 255, 255, 0.96);
		border: 1rpx solid rgba(215, 238, 229, 0.96);
		box-sizing: border-box;
		font-size: 26rpx;
		color: #203330;
	}

	.segmented {
		display: flex;
		gap: 12rpx;
	}

	.segmented-item {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: center;
		height: 82rpx;
		border-radius: 22rpx;
		background: rgba(255, 255, 255, 0.88);
		border: 1rpx solid rgba(217, 238, 229, 0.96);
	}

	.segmented-item.active {
		background: linear-gradient(135deg, rgba(99, 215, 168, 0.18), rgba(141, 215, 255, 0.16));
		border-color: rgba(120, 209, 174, 0.4);
	}

	.segmented-text {
		font-size: 24rpx;
		color: #37544d;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.sheet-actions {
		display: flex;
		gap: 16rpx;
		margin-top: 26rpx;
	}

	.sheet-button {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: center;
		height: 84rpx;
		border-radius: 999rpx;
	}

	.sheet-button.secondary {
		background: rgba(239, 245, 241, 0.98);
	}

	.sheet-button.primary {
		background: linear-gradient(135deg, #63d7a8, #84d8d8);
		box-shadow: 0 16rpx 30rpx rgba(98, 205, 170, 0.24);
	}

	.sheet-button.disabled {
		opacity: 0.6;
	}

	.sheet-button-text {
		font-size: 24rpx;
		color: #ffffff;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 700;
	}

	.secondary-text {
		color: #46665d;
	}
</style>
