<template>
	<view class="page-shell article-list-page">
		<view class="page-card">
			<text class="eyebrow">ARTICLE LIST</text>
			<text class="page-title">{{ pageTitle }}</text>
			<text class="page-copy">{{ pageCopy }}</text>

			<view class="search-row">
				<input
					v-model="keyword"
					class="search-input"
					placeholder="输入标题关键字"
					placeholder-class="search-placeholder"
					@confirm="handleSearch"
				/>
				<view class="search-button" @click="handleSearch">
					<text class="search-button-text">搜索</text>
				</view>
			</view>

			<view v-if="articles.length" class="list-stack">
				<view v-for="item in articles" :key="item.articleId" class="list-card" @click="goDetail(item.articleId)">
					<view class="list-tags">
						<text class="tag-chip">{{ item.categoryName || '未分类' }}</text>
						<text v-if="item.isTop === '1'" class="tag-chip tag-chip-top">置顶</text>
					</view>
					<text class="list-title">{{ item.title }}</text>
					<text class="list-copy">{{ item.summary || '这篇文章还没有摘要。' }}</text>
					<view class="list-meta">
						<text class="list-meta-text">{{ item.authorName || '匿名作者' }}</text>
						<text class="list-meta-text">{{ formatDate(item.publishTime) }}</text>
						<text class="list-meta-text">{{ item.viewCount || 0 }} 浏览</text>
					</view>
				</view>
			</view>
			<view v-else class="empty-card">
				<text class="empty-title">暂无文章</text>
				<text class="empty-copy">当前筛选条件下还没有返回内容。</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import { computed, ref } from 'vue'
import { onLoad, onPullDownRefresh } from '@dcloudio/uni-app'
import { getAppArticleList, getLatestArticles } from '@/api/appArticle.js'

const articles = ref([])
const categoryId = ref('')
const keyword = ref('')
const mode = ref('')
const customTitle = ref('')

const pageTitle = computed(() => customTitle.value || (categoryId.value ? '分类文章' : '全部文章'))
const pageCopy = computed(() =>
	mode.value === 'latest'
		? '这里汇总最近发布的内容，方便快速追更。'
		: '支持分类和关键字筛选，用更轻的方式浏览全部内容。'
)

async function fetchArticles() {
	try {
		if (mode.value === 'latest') {
			articles.value = await getLatestArticles(20)
			return
		}

		const result = await getAppArticleList({
			pageNum: 1,
			pageSize: 20,
			categoryId: categoryId.value || undefined,
			keyword: keyword.value || undefined
		})

		articles.value = result?.rows || []
	} catch (error) {
		uni.showToast({
			title: error.message || '文章列表加载失败',
			icon: 'none'
		})
	} finally {
		uni.stopPullDownRefresh()
	}
}

function handleSearch() {
	fetchArticles()
}

function formatDate(value) {
	if (!value) {
		return '未发布'
	}

	return String(value).slice(0, 10).replace(/-/g, '.')
}

function goDetail(articleId) {
	uni.navigateTo({
		url: `/pages/article/detail?articleId=${articleId}`
	})
}

onLoad((options) => {
	categoryId.value = options?.categoryId || ''
	mode.value = options?.mode || ''
	customTitle.value = options?.title ? decodeURIComponent(options.title) : ''
	fetchArticles()
})

onPullDownRefresh(() => {
	fetchArticles()
})
</script>

<style scoped>
	@import "../shared-page.scss";

	.article-list-page {
		padding-bottom: 48rpx;
	}

	.search-row {
		display: flex;
		gap: 16rpx;
		margin-top: 28rpx;
	}

	.search-input {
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

	.search-placeholder {
		color: #9db0aa;
	}

	.search-button {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 144rpx;
		height: 84rpx;
		border-radius: 24rpx;
		background: linear-gradient(135deg, #63d7a8, #84d8d8);
		box-shadow: 0 14rpx 28rpx rgba(98, 205, 170, 0.2);
	}

	.search-button-text {
		font-size: 24rpx;
		color: #ffffff;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.list-stack {
		display: flex;
		flex-direction: column;
		gap: 18rpx;
		margin-top: 26rpx;
	}

	.list-card,
	.empty-card {
		padding: 28rpx 24rpx;
		border-radius: 28rpx;
		background: rgba(255, 255, 255, 0.9);
		border: 1rpx solid rgba(223, 243, 234, 0.96);
		box-shadow: 0 14rpx 30rpx rgba(91, 154, 130, 0.06);
	}

	.list-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 12rpx;
		margin-bottom: 16rpx;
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

	.tag-chip-top {
		background: rgba(141, 215, 255, 0.22);
		color: #356d8a;
	}

	.list-title,
	.empty-title {
		display: block;
		font-size: 34rpx;
		line-height: 1.45;
		color: #203330;
		font-family: "Times New Roman", Georgia, serif;
		font-weight: 600;
	}

	.list-copy,
	.empty-copy {
		display: block;
		margin-top: 12rpx;
		font-size: 24rpx;
		line-height: 1.8;
		color: #5b7770;
	}

	.list-meta {
		display: flex;
		flex-wrap: wrap;
		gap: 16rpx;
		margin-top: 20rpx;
		padding-top: 18rpx;
		border-top: 1rpx solid #e3f2ec;
	}

	.list-meta-text {
		font-size: 20rpx;
		color: #7d968f;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.empty-card {
		margin-top: 26rpx;
	}
</style>
