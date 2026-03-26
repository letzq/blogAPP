<template>
	<view class="page-shell article-detail-page">
		<view class="page-card">
			<view v-if="article.articleId">
				<view class="detail-tags">
					<text class="tag-chip">{{ article.categoryName || '未分类' }}</text>
					<text v-for="tag in article.tags" :key="tag.tagId" class="tag-chip tag-chip-soft">{{ tag.tagName }}</text>
				</view>
				<text class="page-title">{{ article.title }}</text>
				<text class="page-copy">{{ article.summary || '这篇文章没有提供摘要。' }}</text>

				<view class="detail-meta">
					<text class="detail-meta-text">作者 {{ article.authorName || '匿名作者' }}</text>
					<text class="detail-meta-text">{{ formatDate(article.publishTime) }}</text>
					<view class="detail-meta-inline">
						<AppIcon name="visibility" size="26rpx" />
						<text class="detail-meta-text">{{ article.viewCount || 0 }} 浏览</text>
					</view>
					<view class="detail-meta-inline">
						<AppIcon name="favorite" size="26rpx" />
						<text class="detail-meta-text">{{ article.likeCount || 0 }} 点赞</text>
					</view>
				</view>

				<view class="detail-section">
					<text class="detail-section-title">正文</text>
					<view class="markdown-shell">
						<rich-text :nodes="contentHtml"></rich-text>
					</view>
				</view>

				<view class="detail-section">
					<text class="detail-section-title">文章信息</text>
					<view class="info-row">
						<text class="info-key">原创</text>
						<text class="info-value">{{ article.isOriginal === '1' ? '是' : '否' }}</text>
					</view>
					<view class="info-row">
						<text class="info-key">允许评论</text>
						<text class="info-value">{{ article.allowComment === '1' ? '可评论' : '已关闭' }}</text>
					</view>
					<view v-if="article.originalUrl" class="info-row">
						<text class="info-key">原文地址</text>
						<text class="info-value info-link">{{ article.originalUrl }}</text>
					</view>
				</view>

				<view v-if="relatedArticles.length" class="detail-section">
					<text class="detail-section-title">继续阅读</text>
					<view class="related-list">
						<view
							v-for="item in relatedArticles"
							:key="item.articleId"
							class="related-card"
							@click="goDetail(item.articleId)"
						>
							<view class="related-card-head">
								<text class="tag-chip">{{ item.categoryName || '未分类' }}</text>
								<text class="related-date">{{ formatDate(item.publishTime) }}</text>
							</view>
							<text class="related-title">{{ item.title }}</text>
							<text class="related-copy">{{ item.summary || '这篇文章还没有摘要。' }}</text>
						</view>
					</view>
				</view>
			</view>
			<view v-else class="empty-card">
				<text class="empty-title">文章不存在</text>
				<text class="empty-copy">请确认文章链接是否正确，或稍后再试。</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import AppIcon from '@/components/base/AppIcon.vue'
import { getAppArticleDetail, getAppArticleList } from '@/api/appArticle.js'
import { renderMarkdown } from '@/utils/markdown.js'

const article = reactive({
	articleId: '',
	title: '',
	summary: '',
	contentMd: '',
	categoryName: '',
	authorName: '',
	publishTime: '',
	viewCount: 0,
	isOriginal: '0',
	likeCount: 0,
	allowComment: '1',
	originalUrl: '',
	tags: []
})
const relatedArticles = ref([])

const contentHtml = computed(() => renderMarkdown(article.contentMd || ''))

async function fetchDetail(articleId) {
	try {
		const data = await getAppArticleDetail(articleId)
		Object.assign(article, data || {})
		await fetchRelatedArticles()
	} catch (error) {
		uni.showToast({
			title: error.message || '文章详情加载失败',
			icon: 'none'
		})
	}
}

async function fetchRelatedArticles() {
	if (!article.categoryId) {
		relatedArticles.value = []
		return
	}

	try {
		const result = await getAppArticleList({
			pageNum: 1,
			pageSize: 4,
			categoryId: article.categoryId
		})
		relatedArticles.value = (result?.rows || []).filter((item) => item.articleId !== article.articleId).slice(0, 3)
	} catch (error) {
		console.warn('related articles load failed', error)
		relatedArticles.value = []
	}
}

function formatDate(value) {
	if (!value) {
		return '未发布'
	}

	return String(value).slice(0, 10).replace(/-/g, '.')
}

function goDetail(articleId) {
	uni.redirectTo({
		url: `/pages/article/detail?articleId=${articleId}`
	})
}

onLoad((options) => {
	if (!options?.articleId) {
		return
	}

	fetchDetail(options.articleId)
})
</script>

<style scoped>
	@import "../shared-page.scss";

	.article-detail-page {
		padding-bottom: 48rpx;
	}

	.detail-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 12rpx;
		margin-bottom: 18rpx;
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

	.tag-chip-soft {
		background: rgba(141, 215, 255, 0.16);
		color: #356d8a;
	}

	.detail-meta {
		display: flex;
		flex-wrap: wrap;
		gap: 16rpx;
		margin-top: 22rpx;
		padding-top: 18rpx;
		border-top: 1rpx solid #e3f2ec;
	}

	.detail-meta-text {
		font-size: 20rpx;
		color: #7d968f;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.detail-meta-inline {
		display: inline-flex;
		align-items: center;
		gap: 8rpx;
	}

	.detail-section {
		margin-top: 30rpx;
	}

	.detail-section-title,
	.empty-title {
		display: block;
		margin-bottom: 16rpx;
		font-size: 32rpx;
		color: #203330;
		font-family: "Times New Roman", Georgia, serif;
		font-weight: 600;
	}

	.empty-copy {
		display: block;
		font-size: 24rpx;
		line-height: 1.95;
		color: #5b7770;
	}

	.markdown-shell {
		margin-top: 4rpx;
		word-break: break-word;
	}

	.related-list {
		display: flex;
		flex-direction: column;
		gap: 16rpx;
	}

	.related-card {
		padding: 24rpx;
		border-radius: 26rpx;
		background: rgba(255, 255, 255, 0.88);
		border: 1rpx solid rgba(223, 243, 234, 0.96);
		box-shadow: 0 12rpx 24rpx rgba(91, 154, 130, 0.05);
	}

	.related-card-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12rpx;
		margin-bottom: 14rpx;
	}

	.related-date {
		font-size: 20rpx;
		color: #7d968f;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.related-title {
		display: block;
		font-size: 30rpx;
		line-height: 1.5;
		color: #203330;
		font-family: "Times New Roman", Georgia, serif;
		font-weight: 600;
	}

	.related-copy {
		display: block;
		margin-top: 10rpx;
		font-size: 22rpx;
		line-height: 1.75;
		color: #5b7770;
	}

	.info-row {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 20rpx;
		padding: 16rpx 0;
		border-bottom: 1rpx solid rgba(224, 240, 232, 0.88);
	}

	.info-row:last-child {
		border-bottom: none;
	}

	.info-key {
		font-size: 22rpx;
		color: #6a857d;
	}

	.info-value {
		flex: 1;
		text-align: right;
		font-size: 22rpx;
		line-height: 1.6;
		color: #243a36;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.info-link {
		word-break: break-all;
	}

	.empty-card {
		padding: 10rpx 0;
	}
</style>
