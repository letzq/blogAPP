export const AUTH_STORAGE_KEY = 'blog-app-auth'

export function defaultAuthState() {
	return {
		token: '',
		header: 'Authorization',
		prefix: 'Bearer',
		expireTime: 0,
		userName: '',
		userInfo: null,
		isLoggedIn: false
	}
}

export function readStoredAuth() {
	try {
		const stored = uni.getStorageSync(AUTH_STORAGE_KEY)
		if (!stored) {
			return defaultAuthState()
		}

		const parsed = typeof stored === 'string' ? JSON.parse(stored) : stored
		return {
			...defaultAuthState(),
			...parsed,
			isLoggedIn: Boolean(parsed?.token)
		}
	} catch (error) {
		console.warn('read auth storage failed', error)
		return defaultAuthState()
	}
}

export function persistAuth(state) {
	try {
		uni.setStorageSync(AUTH_STORAGE_KEY, JSON.stringify({
			token: state.token || '',
			header: state.header || 'Authorization',
			prefix: state.prefix || 'Bearer',
			expireTime: state.expireTime || 0,
			userName: state.userName || '',
			userInfo: state.userInfo || null
		}))
	} catch (error) {
		console.warn('persist auth storage failed', error)
	}
}

export function clearPersistedAuth() {
	try {
		uni.removeStorageSync(AUTH_STORAGE_KEY)
	} catch (error) {
		console.warn('clear auth storage failed', error)
	}
}
