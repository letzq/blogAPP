import { request } from '@/utils/request.js'

export function getAppCategoryList() {
	return request({
		url: '/app/category/list',
		method: 'GET',
		withAuth: false
	})
}
