import { request } from '@/utils/request.js'

export function getCaptcha() {
	return request({
		url: '/auth/captcha',
		method: 'GET',
		withAuth: false
	})
}

export function loginByPassword(payload) {
	return request({
		url: '/auth/login',
		method: 'POST',
		data: payload,
		withAuth: false
	})
}

export function loginByEmail(payload) {
	return request({
		url: '/auth/login/email',
		method: 'POST',
		data: payload,
		withAuth: false
	})
}

export function getCurrentUserInfo() {
	return request({
		url: '/auth/me',
		method: 'GET'
	})
}

export function logout() {
	return request({
		url: '/auth/logout',
		method: 'POST'
	})
}

export function sendEmailCode(payload) {
	return request({
		url: '/auth/email/code',
		method: 'POST',
		data: payload,
		withAuth: false
	})
}

export function register(payload) {
	return request({
		url: '/auth/register',
		method: 'POST',
		data: payload,
		withAuth: false
	})
}

export function sendResetPasswordCode(payload) {
	return request({
		url: '/auth/password/code',
		method: 'POST',
		data: payload,
		withAuth: false
	})
}

export function resetPassword(payload) {
	return request({
		url: '/auth/password/reset',
		method: 'POST',
		data: payload,
		withAuth: false
	})
}
