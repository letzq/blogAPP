import { request } from '@/utils/request.js'

export function getAppTagList() {
	return request({
		url: '/app/tag/list',
		method: 'GET',
		withAuth: false
	})
}
