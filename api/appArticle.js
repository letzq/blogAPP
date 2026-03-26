import { request } from '@/utils/request.js'

export function getAppArticleList(params = {}) {
	return request({
		url: '/app/article/list',
		method: 'GET',
		data: params,
		withAuth: false
	})
}

export function getAppArticleDetail(articleId) {
	return request({
		url: `/app/article/${articleId}`,
		method: 'GET',
		withAuth: false
	})
}

export function getLatestArticles(limit) {
	return request({
		url: '/app/article/latest/list',
		method: 'GET',
		data: { limit },
		withAuth: false
	})
}

export function getHotArticles(limit) {
	return request({
		url: '/app/article/hot/list',
		method: 'GET',
		data: { limit },
		withAuth: false
	})
}

export function getArticleArchives() {
	return request({
		url: '/app/article/archive/list',
		method: 'GET',
		withAuth: false
	})
}
