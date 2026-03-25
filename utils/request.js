import { clearPersistedAuth, readStoredAuth } from '@/utils/authStorage.js'

const BASE_URL = 'http://localhost:8080'
const SUCCESS_CODE = 200

export function request(options = {}) {
	const {
		url,
		method = 'GET',
		data,
		header = {},
		withAuth = true
	} = options

	const auth = readStoredAuth()
	const requestHeader = {
		'Content-Type': 'application/json',
		...header
	}

	if (withAuth && auth.token) {
		requestHeader.Authorization = `Bearer ${auth.token}`
	}

	return new Promise((resolve, reject) => {
		uni.request({
			url: `${BASE_URL}${url}`,
			method,
			data,
			header: requestHeader,
			success: (response) => {
				const { statusCode, data: responseData } = response

				if (statusCode === 401) {
					clearPersistedAuth()
					reject(new Error('登录已失效'))
					return
				}

				if (!responseData || responseData.code !== SUCCESS_CODE) {
					reject(new Error(responseData?.msg || '请求失败'))
					return
				}

				resolve(responseData.data)
			},
			fail: (error) => {
				reject(error)
			}
		})
	})
}

export { BASE_URL, SUCCESS_CODE }
