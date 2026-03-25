import { BASE_URL, SUCCESS_CODE, request } from '@/utils/request.js'
import { readStoredAuth } from '@/utils/authStorage.js'

export function getProfile() {
	return request({
		url: '/system/user/profile',
		method: 'GET'
	})
}

export function updateProfile(payload) {
	return request({
		url: '/system/user/profile',
		method: 'PUT',
		data: payload
	})
}

export function updateProfilePassword(payload) {
	return request({
		url: '/system/user/profile/updatePwd',
		method: 'PUT',
		data: payload
	})
}

export function updateProfileAvatar(payload) {
	return request({
		url: '/system/user/profile/avatar',
		method: 'PUT',
		data: payload
	})
}

export function uploadAvatar(filePath) {
	const auth = readStoredAuth()
	const header = {}

	if (auth.token) {
		header.Authorization = `Bearer ${auth.token}`
	}

	return new Promise((resolve, reject) => {
		uni.uploadFile({
			url: `${BASE_URL}/common/oss/upload/avatar`,
			filePath,
			name: 'file',
			header,
			success: (response) => {
				try {
					const responseData = JSON.parse(response.data || '{}')
					if (response.statusCode !== 200 || responseData.code !== SUCCESS_CODE) {
						reject(new Error(responseData.msg || '头像上传失败'))
						return
					}

					resolve(responseData.data)
				} catch (error) {
					reject(error)
				}
			},
			fail: (error) => {
				reject(error)
			}
		})
	})
}
