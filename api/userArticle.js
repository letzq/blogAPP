import { request } from '@/utils/request.js'

export function getMyArticleList(params = {}) {
	return request({
		url: '/app/user/article/list',
		method: 'GET',
		data: params
	})
}

export function getMyArticleDetail(articleId) {
	return request({
		url: `/app/user/article/${articleId}`,
		method: 'GET'
	})
}

export function createMyArticle(data) {
	return request({
		url: '/app/user/article',
		method: 'POST',
		data
	})
}

export function updateMyArticle(data) {
	return request({
		url: '/app/user/article',
		method: 'PUT',
		data
	})
}

export function publishMyArticle(data) {
	return request({
		url: '/app/user/article/publish',
		method: 'PUT',
		data
	})
}

export function deleteMyArticles(articleIds) {
	const normalizedIds = Array.isArray(articleIds) ? articleIds.join(',') : articleIds
	return request({
		url: `/app/user/article/${normalizedIds}`,
		method: 'DELETE'
	})
}
