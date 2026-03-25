import { defineStore } from 'pinia'
import {
	getCurrentUserInfo,
	loginByEmail as loginByEmailRequest,
	loginByPassword as loginByPasswordRequest,
	logout as logoutRequest
} from '@/api/auth.js'
import {
	AUTH_STORAGE_KEY,
	clearPersistedAuth,
	persistAuth,
	readStoredAuth
} from '@/utils/authStorage.js'

export const useAuthStore = defineStore('auth', {
	state: () => readStoredAuth(),
	getters: {
		userId: (state) => state.userInfo?.userId || '',
		displayName: (state) => state.userInfo?.nickName || state.userInfo?.userName || state.userName || ''
	},
	actions: {
		setAuthToken(payload = {}) {
			this.token = payload.token || ''
			this.header = payload.header || 'Authorization'
			this.prefix = payload.prefix || 'Bearer'
			this.expireTime = payload.expireTime || 0
			this.userName = payload.userName || ''
			this.isLoggedIn = Boolean(this.token)
			persistAuth(this)
		},
		updateUserInfo(userInfo = null) {
			this.userInfo = userInfo
			this.isLoggedIn = Boolean(this.token)
			persistAuth(this)
		},
		restoreLogin() {
			const nextState = readStoredAuth()
			this.$patch(nextState)
		},
		clearAuth() {
			this.$reset()
			clearPersistedAuth()
		},
		async fetchCurrentUser() {
			if (!this.token) {
				return null
			}

			try {
				const userInfo = await getCurrentUserInfo()
				this.updateUserInfo(userInfo)
				return userInfo
			} catch (error) {
				this.clearAuth()
				throw error
			}
		},
		async initAuth() {
			this.restoreLogin()
			if (!this.token) {
				return
			}

			try {
				await this.fetchCurrentUser()
			} catch (error) {
				console.warn('init auth failed', error)
			}
		},
		async loginByPasswordAction(payload) {
			const loginData = await loginByPasswordRequest(payload)
			this.setAuthToken(loginData)
			await this.fetchCurrentUser()
			return loginData
		},
		async loginByEmailAction(payload) {
			const loginData = await loginByEmailRequest(payload)
			this.setAuthToken(loginData)
			await this.fetchCurrentUser()
			return loginData
		},
		requireLogin(options = {}) {
			if (this.isLoggedIn && this.token) {
				return true
			}

			const redirect = options.redirect || '/pages/mine/index'

			uni.showToast({
				title: options.message || 'Please login',
				icon: 'none'
			})

			uni.navigateTo({
				url: `/pages/auth/login?redirect=${encodeURIComponent(redirect)}`
			})

			return false
		},
		async logoutAction() {
			try {
				if (this.token) {
					await logoutRequest()
				}
			} catch (error) {
				console.warn('logout request failed', error)
			} finally {
				this.clearAuth()
			}
		}
	}
})

export { AUTH_STORAGE_KEY }
