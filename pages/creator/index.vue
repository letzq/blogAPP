<template>
	<view class="page-shell creator-page">
		<view class="page-card">
			<text class="eyebrow">CREATOR CENTER</text>
			<text class="page-title">我的创作</text>
			<text class="page-copy">这里汇总当前账号的文章列表，可以按状态筛选，并直接进行发布、下线与删除操作。</text>

			<view class="creator-toolbar">
				<input
					v-model="filters.title"
					class="creator-input"
					placeholder="搜索文章标题"
					placeholder-class="creator-placeholder"
					@confirm="fetchArticles"
				/>
				<view class="creator-button" @click="fetchArticles">
					<text class="creator-button-text">查询</text>
				</view>
			</view>

			<view class="chip-row">
				<view
					v-for="item in statusOptions"
					:key="item.value"
					class="status-chip"
					:class="{ active: filters.status === item.value }"
					@click="selectStatus(item.value)"
				>
					<text class="status-chip-text">{{ item.label }}</text>
				</view>
			</view>

			<view class="category-filter">
				<picker :range="categoryOptions" range-key="label" :value="selectedCategoryIndex" @change="handleCategoryChange">
					<view class="category-picker">
						<text class="category-picker-text">{{ currentCategoryLabel }}</text>
					</view>
				</picker>
				<view class="create-button" @click="handleCreate">
					<text class="create-button-text">写文章</text>
				</view>
			</view>

			<view class="summary-strip">
				<view class="summary-item">
					<text class="summary-value">{{ articleTotal }}</text>
					<text class="summary-label">文章总数</text>
				</view>
				<view class="summary-item">
					<text class="summary-value">{{ publishCount }}</text>
					<text class="summary-label">已发布</text>
				</view>
				<view class="summary-item">
					<text class="summary-value">{{ draftCount }}</text>
					<text class="summary-label">草稿</text>
				</view>
			</view>

			<view v-if="articles.length" class="creator-list">
				<view v-for="item in articles" :key="item.articleId" class="creator-card">
					<view class="creator-card-head">
						<view class="creator-card-tags">
							<text class="tag-chip">{{ item.categoryName || '未分类' }}</text>
							<text class="tag-chip" :class="statusTagClass(item.status)">{{ statusText(item.status) }}</text>
						</view>
						<text class="creator-card-date">{{ formatDate(item.updateTime || item.publishTime) }}</text>
					</view>

					<text class="creator-card-title">{{ item.title }}</text>
					<text class="creator-card-copy">{{ item.summary || '这篇文章还没有摘要。' }}</text>

					<view class="creator-card-meta">
						<view class="creator-meta-inline">
							<AppIcon name="visibility" size="24rpx" />
							<text class="creator-meta-text">{{ item.viewCount || 0 }} 浏览</text>
						</view>
						<text class="creator-meta-text">{{ item.isTop === '1' ? '已置顶' : '普通展示' }}</text>
					</view>

					<view class="creator-actions">
						<view class="mini-button" @click="goDetail(item.articleId)">
							<text class="mini-button-text">查看</text>
						</view>
						<view class="mini-button" @click="handleEdit(item)">
							<text class="mini-button-text">编辑</text>
						</view>
						<view
							v-if="item.status === '0' || item.status === '2'"
							class="mini-button primary"
							@click="handlePublish(item, '1')"
						>
							<text class="mini-button-text primary-text">发布</text>
						</view>
						<view
							v-else
							class="mini-button soft"
							@click="handlePublish(item, '2')"
						>
							<text class="mini-button-text soft-text">下线</text>
						</view>
						<view class="mini-button danger" @click="handleDelete(item)">
							<text class="mini-button-text danger-text">删除</text>
						</view>
					</view>
				</view>
			</view>
			<view v-else class="empty-card">
				<text class="empty-title">还没有创作内容</text>
				<text class="empty-copy">可以先点击右上角“写文章”，后续再补文章编辑器页面。</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { onLoad, onPullDownRefresh, onShow } from '@dcloudio/uni-app'
import AppIcon from '@/components/base/AppIcon.vue'
import { deleteMyArticles, getMyArticleList, publishMyArticle } from '@/api/userArticle.js'
import { getAppCategoryList } from '@/api/appCategory.js'
import { useAuthStore } from '@/store/modules/auth'

const authStore = useAuthStore()

const articles = ref([])
const articleTotal = ref(0)
const categories = ref([])

const filters = reactive({
	title: '',
	status: '',
	categoryId: ''
})

const statusOptions = [
	{ label: '全部', value: '' },
	{ label: '草稿', value: '0' },
	{ label: '已发布', value: '1' },
	{ label: '下线', value: '2' }
]

const categoryOptions = computed(() => [
	{ label: '全部分类', value: '' },
	...categories.value.map((item) => ({
		label: item.categoryName,
		value: String(item.categoryId)
	}))
])

const selectedCategoryIndex = computed(() =>
	Math.max(
		categoryOptions.value.findIndex((item) => item.value === String(filters.categoryId || '')),
		0
	)
)

const currentCategoryLabel = computed(() => categoryOptions.value[selectedCategoryIndex.value]?.label || '全部分类')
const publishCount = computed(() => articles.value.filter((item) => item.status === '1').length)
const draftCount = computed(() => articles.value.filter((item) => item.status === '0').length)

async function fetchCategories() {
	try {
		categories.value = await getAppCategoryList()
	} catch (error) {
		console.warn('creator categories load failed', error)
	}
}

async function fetchArticles() {
	try {
		const result = await getMyArticleList({
			pageNum: 1,
			pageSize: 20,
			title: filters.title || undefined,
			status: filters.status || undefined,
			categoryId: filters.categoryId || undefined
		})

		articles.value = result?.rows || []
		articleTotal.value = result?.total || 0
	} catch (error) {
		uni.showToast({
			title: error.message || '我的文章加载失败',
			icon: 'none'
		})
	} finally {
		uni.stopPullDownRefresh()
	}
}

function selectStatus(status) {
	filters.status = status
	fetchArticles()
}

function handleCategoryChange(event) {
	const index = Number(event.detail.value || 0)
	filters.categoryId = categoryOptions.value[index]?.value || ''
	fetchArticles()
}

function statusText(status) {
	if (status === '1') {
		return '已发布'
	}
	if (status === '2') {
		return '下线'
	}
	return '草稿'
}

function statusTagClass(status) {
	if (status === '1') {
		return 'tag-published'
	}
	if (status === '2') {
		return 'tag-offline'
	}
	return 'tag-draft'
}

function formatDate(value) {
	if (!value) {
		return '未更新'
	}

	return String(value).slice(0, 10).replace(/-/g, '.')
}

function goDetail(articleId) {
	uni.navigateTo({
		url: `/pages/article/detail?articleId=${articleId}`
	})
}

function handleEdit(item) {
	uni.navigateTo({
		url: `/pages/creator/editor?articleId=${item.articleId}`
	})
}

function handleCreate() {
	uni.navigateTo({
		url: '/pages/creator/editor'
	})
}

function handlePublish(item, status) {
	const nextLabel = status === '1' ? '发布' : '下线'
	uni.showModal({
		title: `${nextLabel}文章`,
		content: `确认要${nextLabel}《${item.title}》吗？`,
		success: async (res) => {
			if (!res.confirm) {
				return
			}

			try {
				await publishMyArticle({
					articleId: item.articleId,
					status
				})
				uni.showToast({
					title: `${nextLabel}成功`,
					icon: 'success'
				})
				fetchArticles()
			} catch (error) {
				uni.showToast({
					title: error.message || `${nextLabel}失败`,
					icon: 'none'
				})
			}
		}
	})
}

function handleDelete(item) {
	uni.showModal({
		title: '删除文章',
		content: `确认删除《${item.title}》吗？删除后不可恢复。`,
		success: async (res) => {
			if (!res.confirm) {
				return
			}

			try {
				await deleteMyArticles(item.articleId)
				uni.showToast({
					title: '删除成功',
					icon: 'success'
				})
				fetchArticles()
			} catch (error) {
				uni.showToast({
					title: error.message || '删除失败',
					icon: 'none'
				})
			}
		}
	})
}

function ensureLoginAndLoad() {
	const allowed = authStore.requireLogin({
		redirect: '/pages/creator/index'
	})

	if (!allowed) {
		return
	}

	fetchCategories()
	fetchArticles()
}

onLoad(() => {
	ensureLoginAndLoad()
})

onShow(() => {
	ensureLoginAndLoad()
})

onPullDownRefresh(() => {
	fetchArticles()
})
</script>

<style scoped>
	@import "../shared-page.scss";

	.creator-page {
		padding-bottom: 48rpx;
	}

	.creator-toolbar {
		display: flex;
		gap: 14rpx;
		margin-top: 26rpx;
	}

	.creator-input {
		flex: 1;
		height: 84rpx;
		padding: 0 24rpx;
		border-radius: 24rpx;
		background: rgba(255, 255, 255, 0.92);
		border: 1rpx solid rgba(215, 238, 229, 0.96);
		box-sizing: border-box;
		font-size: 26rpx;
		color: #203330;
	}

	.creator-placeholder {
		color: #9db0aa;
	}

	.creator-button,
	.create-button {
		display: flex;
		align-items: center;
		justify-content: center;
		height: 84rpx;
		border-radius: 24rpx;
	}

	.creator-button {
		width: 136rpx;
		background: linear-gradient(135deg, #63d7a8, #84d8d8);
	}

	.creator-button-text,
	.create-button-text {
		font-size: 24rpx;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.creator-button-text {
		color: #ffffff;
	}

	.chip-row {
		display: flex;
		flex-wrap: wrap;
		gap: 12rpx;
		margin-top: 18rpx;
	}

	.status-chip {
		padding: 12rpx 20rpx;
		border-radius: 999rpx;
		background: rgba(255, 255, 255, 0.84);
		border: 1rpx solid rgba(217, 238, 229, 0.96);
	}

	.status-chip.active {
		background: rgba(123, 224, 184, 0.18);
		border-color: rgba(110, 206, 173, 0.42);
	}

	.status-chip-text {
		font-size: 22rpx;
		color: #43635b;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.category-filter {
		display: flex;
		gap: 14rpx;
		margin-top: 18rpx;
	}

	.category-picker {
		flex: 1;
		display: flex;
		align-items: center;
		height: 84rpx;
		padding: 0 24rpx;
		border-radius: 24rpx;
		background: rgba(255, 255, 255, 0.92);
		border: 1rpx solid rgba(215, 238, 229, 0.96);
	}

	.category-picker-text {
		font-size: 24rpx;
		color: #46665d;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.create-button {
		width: 148rpx;
		background: rgba(255, 255, 255, 0.92);
		border: 1rpx solid rgba(120, 209, 174, 0.36);
	}

	.create-button-text {
		color: #41997d;
	}

	.summary-strip {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 14rpx;
		margin-top: 22rpx;
	}

	.summary-item {
		padding: 18rpx 16rpx;
		border-radius: 22rpx;
		background: rgba(255, 255, 255, 0.86);
		border: 1rpx solid rgba(223, 243, 234, 0.96);
	}

	.summary-value {
		display: block;
		font-size: 30rpx;
		color: #27423c;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 700;
	}

	.summary-label {
		display: block;
		margin-top: 8rpx;
		font-size: 20rpx;
		color: #78908a;
	}

	.creator-list {
		display: flex;
		flex-direction: column;
		gap: 18rpx;
		margin-top: 24rpx;
	}

	.creator-card,
	.empty-card {
		padding: 28rpx 24rpx;
		border-radius: 28rpx;
		background: rgba(255, 255, 255, 0.9);
		border: 1rpx solid rgba(223, 243, 234, 0.96);
		box-shadow: 0 14rpx 30rpx rgba(91, 154, 130, 0.06);
	}

	.creator-card-head,
	.creator-card-meta,
	.creator-actions {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12rpx;
	}

	.creator-card-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 10rpx;
	}

	.tag-chip {
		padding: 8rpx 16rpx;
		border-radius: 999rpx;
		font-size: 20rpx;
		color: #2f7b66;
		background: rgba(123, 224, 184, 0.14);
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.tag-draft {
		background: rgba(248, 226, 179, 0.28);
		color: #9b7340;
	}

	.tag-published {
		background: rgba(123, 224, 184, 0.18);
		color: #2f7b66;
	}

	.tag-offline {
		background: rgba(232, 232, 236, 0.9);
		color: #6f7582;
	}

	.creator-card-date,
	.creator-meta-text {
		font-size: 20rpx;
		color: #7d968f;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.creator-card-title,
	.empty-title {
		display: block;
		margin-top: 18rpx;
		font-size: 34rpx;
		line-height: 1.45;
		color: #203330;
		font-family: "Times New Roman", Georgia, serif;
		font-weight: 600;
	}

	.creator-card-copy,
	.empty-copy {
		display: block;
		margin-top: 12rpx;
		font-size: 24rpx;
		line-height: 1.8;
		color: #5b7770;
	}

	.creator-card-meta {
		margin-top: 18rpx;
		padding-top: 16rpx;
		border-top: 1rpx solid #e3f2ec;
		justify-content: flex-start;
		flex-wrap: wrap;
	}

	.creator-meta-inline {
		display: inline-flex;
		align-items: center;
		gap: 8rpx;
	}

	.creator-actions {
		margin-top: 18rpx;
		flex-wrap: wrap;
		justify-content: flex-start;
	}

	.mini-button {
		display: flex;
		align-items: center;
		justify-content: center;
		min-width: 120rpx;
		height: 68rpx;
		padding: 0 22rpx;
		border-radius: 999rpx;
		background: rgba(255, 255, 255, 0.92);
		border: 1rpx solid rgba(214, 232, 226, 0.96);
	}

	.mini-button.primary {
		background: linear-gradient(135deg, #63d7a8, #84d8d8);
		border-color: transparent;
	}

	.mini-button.soft {
		background: rgba(236, 246, 241, 0.98);
	}

	.mini-button.danger {
		background: rgba(255, 245, 245, 0.96);
		border-color: rgba(240, 220, 220, 0.98);
	}

	.mini-button-text {
		font-size: 22rpx;
		color: #49695f;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.primary-text {
		color: #ffffff;
	}

	.soft-text {
		color: #668074;
	}

	.danger-text {
		color: #be6d6d;
	}

	.empty-card {
		margin-top: 24rpx;
	}
</style>
