<template>
	<view class="page">
		<view class="hero">
			<view class="floating-orb orb-one"></view>
			<view class="floating-orb orb-two"></view>

			<view class="hero-top">
				<view class="hero-copy">
					<text class="eyebrow">ANMIN DEVNOTES</text>
					<text class="hero-title">Anmin DevNotes</text>
					<text class="hero-subtitle">
						记录技术、写作与日常观察，让博客像一册轻盈、安静、可长期沉淀的个人作品集。
					</text>
				</view>

				<view class="assistant-entry" @click="goAssistant">
					<view class="assistant-icon">
						<AppIcon name="auto_awesome" size="36rpx" />
					</view>
					<text class="assistant-label">AI 助手</text>
					<text class="assistant-desc">总结文章与延展灵感</text>
				</view>
			</view>

			<view v-if="heroSlides.length" class="hero-card">
				<swiper
					class="hero-swiper"
					autoplay
					circular
					interval="4200"
					duration="450"
					indicator-dots="false"
				>
					<swiper-item v-for="(item, index) in heroSlides" :key="item.articleId">
						<view class="hero-slide" @click="goDetail(item.articleId)">
							<image
								v-if="item.coverImage"
								class="hero-slide-cover"
								:src="item.coverImage"
								mode="aspectFill"
							/>
							<view v-else class="hero-slide-cover hero-slide-cover-fallback">
								<view class="hero-slide-orb hero-slide-orb-one"></view>
								<view class="hero-slide-orb hero-slide-orb-two"></view>
								<text class="hero-slide-mark">{{ item.categoryName || 'FEATURED' }}</text>
							</view>

							<view class="hero-slide-overlay"></view>
							<view class="hero-card-head">
								<text class="hero-card-tag">FEATURED</text>
								<text class="hero-card-index">{{ formatHotIndex(index + 1) }}</text>
							</view>
							<view class="hero-slide-content">
								<text class="hero-card-title">{{ item.title }}</text>
								<text class="hero-card-copy">{{ item.summary || '这篇文章正在等待你展开阅读。' }}</text>
								<view class="hero-meta">
									<view class="hero-meta-item">
										<AppIcon name="calendar_month" size="28rpx" />
										<text class="hero-meta-text">{{ formatDate(item.publishTime) }}</text>
									</view>
									<view class="hero-meta-item">
										<AppIcon name="visibility" size="28rpx" />
										<text class="hero-meta-text">{{ item.viewCount || 0 }} 浏览</text>
									</view>
									<view class="hero-meta-item">
										<AppIcon name="favorite" size="28rpx" />
										<text class="hero-meta-text">{{ item.likeCount || 0 }} 喜欢</text>
									</view>
									<view class="hero-meta-item">
										<AppIcon name="chat" size="28rpx" />
										<text class="hero-meta-text">{{ item.commentCount || 0 }} 评价</text>
									</view>
								</view>
							</view>
						</view>
					</swiper-item>
				</swiper>

			</view>
			<view v-else class="hero-card hero-card-empty">
				<text class="hero-card-title">内容正在慢慢填满这个首页</text>
				<text class="hero-card-copy">后端文章数据接入后，这里会优先展示一篇最新内容。</text>
			</view>
		</view>

		<view class="section">
			<view class="section-head">
				<view>
					<text class="section-eyebrow">CATEGORIES</text>
					<text class="section-title">分类漫游</text>
				</view>
				<text class="section-link" @click="goCategories">全部主题</text>
			</view>

			<view class="category-grid">
				<view v-for="item in displayCategories" :key="item.categoryId" class="category-card" @click="goCategory(item)">
					<view class="category-icon" :style="{ background: item.bg }">
						<AppIcon :name="item.icon" size="32rpx" />
					</view>
					<text class="category-title">{{ item.categoryName }}</text>
					<text class="category-copy">已发布 {{ item.articleCount || 0 }} 篇文章</text>
				</view>
			</view>
		</view>

		<view class="section">
			<view class="section-head">
				<view>
					<text class="section-eyebrow">LATEST POSTS</text>
					<text class="section-title">最新文章</text>
				</view>
				<text class="section-link" @click="goArchive">归档</text>
			</view>

			<view v-if="latestArticles.length">
				<view v-for="article in latestArticles" :key="article.articleId" class="article-card article-card-cover" @click="goDetail(article.articleId)">
					<view class="article-cover-shell">
						<image
							v-if="article.coverImage"
							class="article-cover"
							:src="article.coverImage"
							mode="aspectFill"
						/>
						<view v-else class="article-cover article-cover-fallback">
							<view class="article-cover-orb article-cover-orb-one"></view>
							<view class="article-cover-orb article-cover-orb-two"></view>
							<text class="article-cover-mark">{{ article.categoryName || 'ARTICLE' }}</text>
						</view>
						<view class="article-cover-tags">
							<text class="tag-chip">{{ article.categoryName || '未分类' }}</text>
							<text v-if="article.isTop === '1'" class="tag-chip tag-chip-top">置顶</text>
						</view>
						<view class="article-cover-meta">
							<text class="article-cover-meta-text">{{ formatDate(article.publishTime) }}</text>
							<text class="article-cover-meta-divider"></text>
							<text class="article-cover-meta-text">{{ article.viewCount || 0 }} 浏览</text>
						</view>
					</view>
					<view class="article-content">
						<text class="article-title">{{ article.title }}</text>
						<text class="article-copy">{{ article.summary || '这篇文章还没有摘要。' }}</text>
						<view class="article-meta">
							<view class="article-meta-item">
								<AppIcon name="calendar_month" size="28rpx" />
								<text class="article-meta-text">{{ formatDate(article.publishTime) }}</text>
							</view>
							<view class="article-meta-item">
								<AppIcon name="visibility" size="28rpx" />
								<text class="article-meta-text">{{ article.viewCount || 0 }} 浏览</text>
							</view>
							<view class="article-meta-item">
								<AppIcon name="favorite" size="28rpx" />
								<text class="article-meta-text">{{ article.likeCount || 0 }} 喜欢</text>
							</view>
							<view class="article-meta-item">
								<AppIcon name="chat" size="28rpx" />
								<text class="article-meta-text">{{ article.commentCount || 0 }} 评价</text>
							</view>
						</view>
					</view>
				</view>
			</view>
			<view v-else class="article-card article-card-empty">
				<text class="article-title">暂无文章</text>
				<text class="article-copy">等后端内容发布后，这里会自动出现最新文章列表。</text>
			</view>
		</view>

		<view class="section">
			<view class="section-head">
				<view>
					<text class="section-eyebrow">TAGS</text>
					<text class="section-title">标签灵感</text>
				</view>
				<text class="section-link" @click="goTags">全部标签</text>
			</view>

			<view v-if="tags.length" class="tag-cloud">
				<view v-for="item in tags" :key="item.tagId" class="tag-cloud-chip" @click="goTags">
					<text class="tag-cloud-name"># {{ item.tagName }}</text>
					<text class="tag-cloud-count">{{ item.articleCount || 0 }}</text>
				</view>
			</view>
			<view v-else class="about-card tag-empty-card">
				<text class="article-copy">标签列表会在有内容后自动填充。</text>
			</view>
		</view>

		<view class="section section-last">
			<view class="about-card">
				<view class="section-head section-head-compact">
					<view>
						<text class="section-eyebrow">HOT POSTS</text>
						<text class="section-title">热门阅读</text>
					</view>
				</view>

				<view v-if="hotArticles.length" class="hot-list">
					<view v-for="item in hotArticles" :key="item.articleId" class="hot-item" @click="goDetail(item.articleId)">
						<view class="hot-index">{{ formatHotIndex(item.index) }}</view>
						<view class="hot-copy">
							<text class="hot-title">{{ item.title }}</text>
							<text class="hot-meta">{{ item.categoryName || '未分类' }} · {{ item.viewCount || 0 }} 浏览 · {{ item.likeCount || 0 }} 喜欢 · {{ item.commentCount || 0 }} 评价</text>
						</view>
					</view>
				</view>
				<view v-else class="hot-empty">
					<text class="article-copy">热门文章列表会在有内容后自动填充。</text>
				</view>
			</view>
		</view>

		<AppTabBar current="home" />
	</view>
</template>

<script setup>
import { computed, ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import AppTabBar from '@/components/base/AppTabBar.vue'
import AppIcon from '@/components/base/AppIcon.vue'
import { getLatestArticles, getHotArticles } from '@/api/appArticle.js'
import { getAppCategoryList } from '@/api/appCategory.js'
import { getAppTagList } from '@/api/appTag.js'

const categories = ref([])
const latestArticles = ref([])
const hotArticles = ref([])
const tags = ref([])

const categoryIconMap = ['palette', 'terminal', 'auto_stories', 'travel_explore']
const categoryBgMap = ['#DDF7EF', '#E8F0FF', '#FFF0D9', '#FCE8EF']

const displayCategories = computed(() =>
	categories.value.slice(0, 4).map((item, index) => ({
		...item,
		icon: categoryIconMap[index % categoryIconMap.length],
		bg: categoryBgMap[index % categoryBgMap.length]
	}))
)

const heroSlides = computed(() => {
	const seen = new Set()
	return [...latestArticles.value, ...hotArticles.value]
		.filter((item) => {
			if (!item?.articleId || seen.has(item.articleId)) {
				return false
			}
			seen.add(item.articleId)
			return true
		})
		.slice(0, 4)
})

async function fetchHomeData() {
	try {
		const [categoryData, latestData, hotData] = await Promise.all([
			getAppCategoryList(),
			getLatestArticles(3),
			getHotArticles(4)
		])
		tags.value = (await getAppTagList())?.slice(0, 6) || []

		categories.value = categoryData || []
		latestArticles.value = latestData || []
		hotArticles.value = (hotData || []).map((item, index) => ({
			...item,
			index: index + 1
		}))
	} catch (error) {
		uni.showToast({
			title: error.message || '首页数据加载失败',
			icon: 'none'
		})
	}
}

function formatDate(value) {
	if (!value) {
		return '未发布'
	}

	return String(value).slice(0, 10).replace(/-/g, '.')
}

function formatHotIndex(index) {
	return String(index).padStart(2, '0')
}

function goAssistant() {
	uni.reLaunch({
		url: '/pages/assistant/index'
	})
}

function goCategories() {
	uni.navigateTo({
		url: '/pages/category/index'
	})
}

function goCategory(item) {
	uni.navigateTo({
		url: `/pages/article/list?categoryId=${item.categoryId}&title=${encodeURIComponent(item.categoryName || '分类文章')}`
	})
}

function goDetail(articleId) {
	uni.navigateTo({
		url: `/pages/article/detail?articleId=${articleId}`
	})
}

function goArchive() {
	uni.navigateTo({
		url: '/pages/article/list?mode=latest&title=最新文章'
	})
}

function goTags() {
	uni.navigateTo({
		url: '/pages/tag/index'
	})
}

onShow(() => {
	fetchHomeData()
})
</script>

<style scoped>
	.page {
		min-height: 100vh;
		padding: 36rpx 28rpx 188rpx;
	}

	.hero {
		position: relative;
		overflow: hidden;
		padding-top: 10rpx;
	}

	.floating-orb {
		position: absolute;
		border-radius: 50%;
		filter: blur(14rpx);
	}

	.orb-one {
		top: 12rpx;
		right: 12rpx;
		width: 220rpx;
		height: 220rpx;
		background: rgba(119, 220, 186, 0.18);
	}

	.orb-two {
		top: 140rpx;
		right: 110rpx;
		width: 112rpx;
		height: 112rpx;
		background: rgba(255, 192, 140, 0.22);
	}

	.hero-top,
	.hero-card,
	.section,
	.about-card {
		position: relative;
		z-index: 1;
	}

	.hero-top {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 24rpx;
	}

	.hero-copy {
		flex: 1;
	}

	.eyebrow,
	.section-eyebrow {
		display: block;
		margin-bottom: 14rpx;
		font-size: 22rpx;
		letter-spacing: 4rpx;
		color: #78a594;
		font-family: "Lexend", "Avenir Next", Arial, sans-serif;
		font-weight: 700;
	}

	.hero-title {
		display: block;
		margin-bottom: 18rpx;
		font-size: 66rpx;
		line-height: 1.14;
		letter-spacing: 2rpx;
		color: #1f3430;
		font-family: "Times New Roman", Georgia, serif;
		font-weight: 600;
	}

	.hero-subtitle {
		display: block;
		max-width: 470rpx;
		font-size: 28rpx;
		line-height: 1.8;
		color: #55716a;
	}

	.assistant-entry {
		width: 184rpx;
		padding: 18rpx 20rpx 22rpx;
		border-radius: 32rpx;
		background: rgba(255, 255, 255, 0.9);
		border: 1rpx solid rgba(111, 213, 168, 0.24);
		box-shadow: 0 16rpx 36rpx rgba(95, 144, 129, 0.12);
	}

	.assistant-icon {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 58rpx;
		height: 58rpx;
		margin-bottom: 12rpx;
		border-radius: 18rpx;
		background: linear-gradient(135deg, #7be0b8, #8dd7ff);
	}

	.assistant-label {
		display: block;
		margin-bottom: 6rpx;
		font-size: 24rpx;
		font-weight: 600;
		color: #2e6a5a;
		font-family: "Lexend", "PingFang SC", sans-serif;
	}

	.assistant-desc {
		display: block;
		font-size: 21rpx;
		line-height: 1.6;
		color: #7f9a92;
	}

	.hero-card {
		margin-top: 32rpx;
		border-radius: 32rpx;
		background: linear-gradient(145deg, rgba(255, 255, 255, 0.98), rgba(240, 251, 246, 0.96));
		border: 1rpx solid rgba(201, 241, 225, 0.96);
		box-shadow: 0 22rpx 44rpx rgba(85, 141, 123, 0.12);
		overflow: hidden;
	}

	.hero-swiper {
		height: 380rpx;
	}

	.hero-slide {
		position: relative;
		width: 100%;
		height: 100%;
		padding: 28rpx 26rpx;
		box-sizing: border-box;
	}

	.hero-slide-cover {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		background: linear-gradient(145deg, #effbf5, #eef4ff 55%, #fff4df);
	}

	.hero-slide-cover-fallback {
		background: linear-gradient(145deg, #effbf5, #eef4ff 55%, #fff4df);
	}

	.hero-slide-orb {
		position: absolute;
		border-radius: 50%;
		filter: blur(10rpx);
	}

	.hero-slide-orb-one {
		top: 26rpx;
		right: 24rpx;
		width: 180rpx;
		height: 180rpx;
		background: rgba(119, 220, 186, 0.24);
	}

	.hero-slide-orb-two {
		left: 28rpx;
		bottom: 44rpx;
		width: 140rpx;
		height: 140rpx;
		background: rgba(141, 215, 255, 0.22);
	}

	.hero-slide-mark {
		position: absolute;
		left: 26rpx;
		bottom: 26rpx;
		font-size: 21rpx;
		letter-spacing: 3rpx;
		color: #6b8d81;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 700;
	}

	.hero-slide-overlay {
		position: absolute;
		inset: 0;
		background: linear-gradient(180deg, rgba(18, 36, 31, 0.08), rgba(24, 43, 38, 0.62));
	}

	.hero-slide-content {
		position: absolute;
		left: 26rpx;
		right: 26rpx;
		bottom: 24rpx;
	}

	.hero-card-empty,
	.article-card-empty {
		background: linear-gradient(145deg, rgba(255, 255, 255, 0.98), rgba(246, 251, 248, 0.96));
	}

	.hero-card-head {
		position: absolute;
		top: 20rpx;
		left: 22rpx;
		right: 22rpx;
		display: flex;
		align-items: center;
		justify-content: space-between;
		z-index: 2;
	}

	.hero-card-tag,
	.hero-card-index,
	.hero-meta-text,
	.article-meta-text,
	.tag-chip,
	.section-link,
	.hot-index,
	.hot-meta {
		font-family: "Lexend", "Avenir Next", Arial, sans-serif;
	}

	.hero-card-tag {
		font-size: 18rpx;
		letter-spacing: 3rpx;
		color: #eefcf6;
		font-weight: 700;
	}

	.hero-card-index {
		font-size: 24rpx;
		color: #ffffff;
		font-weight: 700;
	}

	.hero-card-title,
	.section-title,
	.article-title,
	.hot-title {
		font-family: "Times New Roman", Georgia, serif;
	}

	.hero-card-title {
		display: block;
		margin-bottom: 12rpx;
		font-size: 34rpx;
		line-height: 1.4;
		color: #ffffff;
		font-weight: 600;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.hero-card-copy {
		display: block;
		font-size: 23rpx;
		line-height: 1.75;
		color: rgba(244, 252, 247, 0.9);
		overflow: hidden;
		text-overflow: ellipsis;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
	}

	.hero-meta,
	.article-meta {
		display: flex;
		flex-wrap: nowrap;
		gap: 12rpx;
	}

	.hero-meta {
		margin-top: 16rpx;
		padding-top: 14rpx;
		border-top: 1rpx solid rgba(255, 255, 255, 0.18);
	}

	.hero-meta-item,
	.article-meta-item {
		flex: 1;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 8rpx;
		min-width: 0;
	}

	.hero-meta-text {
		font-size: 20rpx;
		color: rgba(244, 252, 247, 0.86);
		font-weight: 600;
		min-width: 0;
		white-space: nowrap;
	}

	.article-meta-text {
		font-size: 20rpx;
		color: #78908a;
		font-weight: 600;
		min-width: 0;
		white-space: nowrap;
	}

	.section {
		margin-top: 36rpx;
	}

	.section-last {
		padding-bottom: 16rpx;
	}

	.section-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 22rpx;
	}

	.section-head-compact {
		margin-bottom: 18rpx;
	}

	.section-title {
		display: block;
		font-size: 38rpx;
		color: #203330;
		font-weight: 600;
	}

	.section-link {
		font-size: 22rpx;
		color: #54ae8c;
		font-weight: 600;
	}

	.category-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 18rpx;
	}

	.category-card,
	.article-card,
	.about-card {
		background: rgba(255, 255, 255, 0.9);
		border: 1rpx solid rgba(216, 243, 233, 0.92);
		box-shadow: 0 14rpx 30rpx rgba(103, 163, 140, 0.08);
	}

	.category-card {
		padding: 28rpx 24rpx;
		border-radius: 28rpx;
	}

	.category-icon {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 58rpx;
		height: 58rpx;
		margin-bottom: 18rpx;
		border-radius: 18rpx;
	}

	.category-title {
		display: block;
		margin-bottom: 10rpx;
		font-size: 30rpx;
		font-weight: 600;
		color: #26423b;
		font-family: "Times New Roman", Georgia, serif;
	}

	.category-copy {
		display: block;
		font-size: 22rpx;
		line-height: 1.7;
		color: #78908a;
	}

	.article-card {
		margin-bottom: 20rpx;
		border-radius: 28rpx;
		overflow: hidden;
	}

	.article-card-cover {
		padding: 0;
		background: rgba(255, 255, 255, 0.94);
	}

	.article-cover-shell {
		position: relative;
		height: 248rpx;
		overflow: hidden;
		background: linear-gradient(145deg, #effbf5, #eef4ff 55%, #fff4df);
	}

	.article-cover {
		width: 100%;
		height: 100%;
		display: block;
	}

	.article-cover-fallback {
		position: relative;
		display: flex;
		align-items: flex-end;
		padding: 30rpx 28rpx;
		box-sizing: border-box;
		background: linear-gradient(145deg, #effbf5, #eef4ff 55%, #fff4df);
	}

	.article-cover-orb {
		position: absolute;
		border-radius: 50%;
		filter: blur(10rpx);
	}

	.article-cover-orb-one {
		top: 26rpx;
		right: 34rpx;
		width: 160rpx;
		height: 160rpx;
		background: rgba(119, 220, 186, 0.24);
	}

	.article-cover-orb-two {
		left: 28rpx;
		bottom: 36rpx;
		width: 120rpx;
		height: 120rpx;
		background: rgba(141, 215, 255, 0.22);
	}

	.article-cover-mark {
		position: relative;
		z-index: 1;
		font-size: 24rpx;
		letter-spacing: 3rpx;
		color: #6b8d81;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 700;
	}

	.article-cover-tags {
		position: absolute;
		top: 20rpx;
		left: 20rpx;
		display: flex;
		flex-wrap: wrap;
		gap: 10rpx;
	}

	.article-cover-meta {
		position: absolute;
		right: 20rpx;
		bottom: 20rpx;
		display: inline-flex;
		align-items: center;
		gap: 10rpx;
		padding: 10rpx 16rpx;
		border-radius: 999rpx;
		background: rgba(255, 255, 255, 0.84);
		backdrop-filter: blur(14rpx);
	}

	.article-cover-meta-text {
		font-size: 20rpx;
		color: #52746a;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.article-cover-meta-divider {
		width: 6rpx;
		height: 6rpx;
		border-radius: 50%;
		background: #9dc6b7;
	}

	.article-content {
		padding: 26rpx 28rpx 30rpx;
	}

	.article-tags {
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
		font-weight: 600;
	}

	.tag-chip-top {
		background: rgba(141, 215, 255, 0.22);
		color: #356d8a;
	}

	.article-title {
		display: block;
		margin-bottom: 12rpx;
		font-size: 34rpx;
		line-height: 1.45;
		color: #203330;
		font-weight: 600;
		overflow: hidden;
		text-overflow: ellipsis;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
	}

	.article-copy {
		display: block;
		font-size: 26rpx;
		line-height: 1.8;
		color: #58716b;
		overflow: hidden;
		text-overflow: ellipsis;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
	}

	.article-meta {
		margin-top: 20rpx;
		padding-top: 18rpx;
		border-top: 1rpx solid #e3f2ec;
	}

	.about-card {
		padding: 30rpx 28rpx;
		border-radius: 30rpx;
		background: linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(244, 252, 247, 0.98));
	}

	.tag-cloud {
		display: flex;
		flex-wrap: wrap;
		gap: 14rpx;
	}

	.tag-cloud-chip {
		display: inline-flex;
		align-items: center;
		gap: 10rpx;
		padding: 12rpx 18rpx;
		border-radius: 999rpx;
		background: rgba(255, 255, 255, 0.9);
		border: 1rpx solid rgba(216, 243, 233, 0.92);
		box-shadow: 0 10rpx 20rpx rgba(103, 163, 140, 0.06);
	}

	.tag-cloud-name,
	.tag-cloud-count {
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.tag-cloud-name {
		font-size: 22rpx;
		color: #346d5b;
	}

	.tag-cloud-count {
		font-size: 20rpx;
		color: #8aa29a;
	}

	.tag-empty-card {
		padding: 22rpx 24rpx;
	}

	.hot-list {
		display: flex;
		flex-direction: column;
		gap: 18rpx;
	}

	.hot-item {
		display: flex;
		align-items: flex-start;
		gap: 18rpx;
		padding-bottom: 18rpx;
		border-bottom: 1rpx solid #e3f2ec;
		min-height: 88rpx;
	}

	.hot-item:last-child {
		padding-bottom: 0;
		border-bottom: none;
	}

	.hot-index {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 52rpx;
		height: 52rpx;
		border-radius: 16rpx;
		background: rgba(123, 224, 184, 0.12);
		font-size: 20rpx;
		color: #2f7b66;
		font-weight: 700;
	}

	.hot-copy {
		flex: 1;
	}

	.hot-title {
		display: block;
		font-size: 30rpx;
		line-height: 1.5;
		color: #203330;
		font-weight: 600;
		overflow: hidden;
		text-overflow: ellipsis;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
	}

	.hot-meta {
		display: block;
		margin-top: 8rpx;
		font-size: 21rpx;
		color: #78908a;
		font-weight: 600;
	}
</style>
