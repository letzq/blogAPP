<template>
	<view class="page">
		<view class="hero">
			<view class="floating-orb orb-one"></view>
			<view class="floating-orb orb-two"></view>

			<view class="hero-top">
				<view class="hero-copy">
					<text class="eyebrow">MIST AND CODE</text>
					<text class="hero-title">山岚与代码</text>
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

			<view class="hero-card">
				<view class="hero-card-head">
					<text class="hero-card-tag">FEATURED</text>
					<text class="hero-card-index">01</text>
				</view>
				<text class="hero-card-title">如何把内容型首页做得清爽、稳定，而且适合长期迭代</text>
				<text class="hero-card-copy">
					从留白、层级、卡片密度到入口设计，先建立品牌气质，再决定哪些能力值得放进第一屏。
				</text>
				<view class="hero-meta">
					<view class="hero-meta-item">
						<AppIcon name="calendar_month" size="28rpx" />
						<text class="hero-meta-text">2026.03.25</text>
					</view>
					<view class="hero-meta-item">
						<AppIcon name="schedule" size="28rpx" />
						<text class="hero-meta-text">8 min</text>
					</view>
				</view>
			</view>
		</view>

		<view class="section">
			<view class="section-head">
				<view>
					<text class="section-eyebrow">CATEGORIES</text>
					<text class="section-title">分类漫游</text>
				</view>
				<text class="section-link">全部主题</text>
			</view>

			<view class="category-grid">
				<view v-for="item in categories" :key="item.title" class="category-card">
					<view class="category-icon" :style="{ background: item.bg }">
						<AppIcon :name="item.icon" size="32rpx" />
					</view>
					<text class="category-title">{{ item.title }}</text>
					<text class="category-copy">{{ item.copy }}</text>
				</view>
			</view>
		</view>

		<view class="section">
			<view class="section-head">
				<view>
					<text class="section-eyebrow">LATEST POSTS</text>
					<text class="section-title">最新文章</text>
				</view>
				<text class="section-link">归档</text>
			</view>

			<view v-for="article in articles" :key="article.title" class="article-card">
				<view class="article-tags">
					<text v-for="tag in article.tags" :key="tag" class="tag-chip">{{ tag }}</text>
				</view>
				<text class="article-title">{{ article.title }}</text>
				<text class="article-copy">{{ article.copy }}</text>
				<view class="article-meta">
					<view class="article-meta-item">
						<AppIcon name="calendar_month" size="28rpx" />
						<text class="article-meta-text">{{ article.date }}</text>
					</view>
					<view class="article-meta-item">
						<AppIcon name="schedule" size="28rpx" />
						<text class="article-meta-text">{{ article.readTime }}</text>
					</view>
				</view>
			</view>
		</view>

		<view class="section section-last">
			<view class="about-card">
				<text class="section-eyebrow">ABOUT THIS BLOG</text>
				<text class="section-title">关于这个博客</text>
				<text class="about-copy">
					这里会沉淀界面设计、前端实践、阅读摘记和一些细小的生活观察。AI 助手会被设计成自然嵌入的内容入口，而不是突兀的工具按钮。
				</text>

				<view class="about-stats">
					<view v-for="item in stats" :key="item.label" class="about-stat">
						<text class="about-stat-value">{{ item.value }}</text>
						<text class="about-stat-label">{{ item.label }}</text>
					</view>
				</view>
			</view>
		</view>

		<AppTabBar current="home" />
	</view>
</template>

<script setup>
import AppTabBar from '@/components/base/AppTabBar.vue'
import AppIcon from '@/components/base/AppIcon.vue'

const categories = [
	{ icon: 'palette', title: '界面设计', copy: '关注排版、配色与内容产品的界面节奏。', bg: '#DDF7EF' },
	{ icon: 'terminal', title: '技术随笔', copy: '沉淀 uni-app、Vue3 与前端工程实践。', bg: '#E8F0FF' },
	{ icon: 'auto_stories', title: '阅读摘记', copy: '整理书籍、文章与延伸思考的笔记。', bg: '#FFF0D9' },
	{ icon: 'travel_explore', title: '日常观察', copy: '记录城市、生活与微小但值得记住的瞬间。', bg: '#FCE8EF' }
]

const articles = [
	{
		title: '如何让博客首页既有气质，也能承接未来功能扩展',
		copy: '先把主视觉、信息分区和底部导航节奏稳定下来，再逐步接入搜索、归档和 AI 助手能力。',
		date: '2026.03.25',
		readTime: '8 min',
		tags: ['界面', '架构']
	},
	{
		title: '在 uni-app 里做内容型产品时，哪些组件应该优先自己封装',
		copy: '导航、文章卡片、分区标题、标签和 AI 入口最适合先建立自己的视觉语言。',
		date: '2026.03.22',
		readTime: '10 min',
		tags: ['uni-app', 'Vue3']
	},
	{
		title: '为什么 AI 入口不该长得像一个喧宾夺主的悬浮按钮',
		copy: '内容产品里的智能能力应该服务阅读体验，而不是破坏页面的静气与秩序。',
		date: '2026.03.19',
		readTime: '6 min',
		tags: ['AI', '产品']
	}
]

const stats = [
	{ value: '28', label: '文章' },
	{ value: '12', label: '主题' },
	{ value: 'AI', label: '助手入口' }
]

function goAssistant() {
	uni.reLaunch({
		url: '/pages/assistant/index'
	})
}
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
		padding: 34rpx 30rpx;
		border-radius: 32rpx;
		background: linear-gradient(145deg, rgba(255, 255, 255, 0.98), rgba(240, 251, 246, 0.96));
		border: 1rpx solid rgba(201, 241, 225, 0.96);
		box-shadow: 0 22rpx 44rpx rgba(85, 141, 123, 0.12);
	}

	.hero-card-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 18rpx;
	}

	.hero-card-tag,
	.hero-card-index,
	.hero-meta-text,
	.article-meta-text,
	.about-stat-value,
	.about-stat-label,
	.tag-chip,
	.section-link {
		font-family: "Lexend", "Avenir Next", Arial, sans-serif;
	}

	.hero-card-tag {
		font-size: 20rpx;
		letter-spacing: 3rpx;
		color: #67a58f;
		font-weight: 700;
	}

	.hero-card-index {
		font-size: 28rpx;
		color: #2f4b44;
		font-weight: 700;
	}

	.hero-card-title,
	.section-title,
	.article-title {
		font-family: "Times New Roman", Georgia, serif;
	}

	.hero-card-title {
		display: block;
		margin-bottom: 16rpx;
		font-size: 42rpx;
		line-height: 1.35;
		color: #203330;
		font-weight: 600;
	}

	.hero-card-copy {
		display: block;
		font-size: 27rpx;
		line-height: 1.8;
		color: #53706a;
	}

	.hero-meta,
	.article-meta,
	.about-stats {
		display: flex;
		flex-wrap: wrap;
		gap: 16rpx;
	}

	.hero-meta {
		margin-top: 24rpx;
		padding-top: 20rpx;
		border-top: 1rpx solid #dff2ea;
	}

	.hero-meta-item,
	.article-meta-item {
		display: inline-flex;
		align-items: center;
		gap: 8rpx;
	}

	.hero-meta-icon,
	.article-meta-icon {
		font-size: 28rpx;
		color: #54ae8c;
	}

	.hero-meta-text,
	.article-meta-text {
		font-size: 22rpx;
		color: #7f9a92;
		font-weight: 600;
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

	.category-icon-text {
		font-size: 32rpx;
		color: #34524a;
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
		padding: 30rpx 28rpx;
		border-radius: 28rpx;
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

	.article-title {
		display: block;
		margin-bottom: 12rpx;
		font-size: 34rpx;
		line-height: 1.45;
		color: #203330;
		font-weight: 600;
	}

	.article-copy,
	.about-copy {
		display: block;
		font-size: 26rpx;
		line-height: 1.8;
		color: #58716b;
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

	.about-stats {
		margin-top: 24rpx;
	}

	.about-stat {
		flex: 1;
		min-width: 180rpx;
		padding: 20rpx 16rpx;
		border-radius: 24rpx;
		background: #f3fcf8;
	}

	.about-stat-value {
		display: block;
		margin-bottom: 8rpx;
		font-size: 30rpx;
		color: #2b7a65;
		font-weight: 700;
	}

	.about-stat-label {
		display: block;
		font-size: 20rpx;
		color: #7b948d;
		font-weight: 600;
	}
</style>
