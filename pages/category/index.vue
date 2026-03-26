<template>
	<view class="page-shell category-page">
		<view class="page-card">
			<text class="eyebrow">CATEGORY MAP</text>
			<text class="page-title">分类</text>
			<text class="page-copy">所有公开分类都会显示在这里，并附带对应的已发布文章数量。</text>

			<view v-if="categories.length" class="category-stack">
				<view v-for="item in categories" :key="item.categoryId" class="category-row" @click="goArticles(item)">
					<view class="category-row-copy">
						<text class="category-row-title">{{ item.categoryName }}</text>
						<text class="category-row-meta">已发布 {{ item.articleCount || 0 }} 篇</text>
					</view>
					<text class="category-row-sort">#{{ item.sortNum || 0 }}</text>
				</view>
			</view>
			<view v-else class="empty-card">
				<text class="empty-title">暂无分类</text>
				<text class="empty-copy">等后端启用分类后，这里会自动显示。</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref } from 'vue'
import { onLoad, onPullDownRefresh } from '@dcloudio/uni-app'
import { getAppCategoryList } from '@/api/appCategory.js'

const categories = ref([])

async function fetchCategories() {
	try {
		categories.value = await getAppCategoryList()
	} catch (error) {
		uni.showToast({
			title: error.message || '分类加载失败',
			icon: 'none'
		})
	} finally {
		uni.stopPullDownRefresh()
	}
}

function goArticles(item) {
	uni.navigateTo({
		url: `/pages/article/list?categoryId=${item.categoryId}&title=${encodeURIComponent(item.categoryName || '分类文章')}`
	})
}

onLoad(() => {
	fetchCategories()
})

onPullDownRefresh(() => {
	fetchCategories()
})
</script>

<style scoped>
	@import "../shared-page.scss";

	.category-page {
		padding-bottom: 48rpx;
	}

	.category-stack {
		display: flex;
		flex-direction: column;
		gap: 16rpx;
		margin-top: 28rpx;
	}

	.category-row,
	.empty-card {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 18rpx;
		padding: 24rpx;
		border-radius: 28rpx;
		background: rgba(255, 255, 255, 0.9);
		border: 1rpx solid rgba(223, 243, 234, 0.96);
		box-shadow: 0 14rpx 30rpx rgba(91, 154, 130, 0.06);
	}

	.category-row-copy {
		flex: 1;
	}

	.category-row-title,
	.empty-title {
		display: block;
		font-size: 32rpx;
		color: #203330;
		font-family: "Times New Roman", Georgia, serif;
		font-weight: 600;
	}

	.category-row-meta,
	.empty-copy {
		display: block;
		margin-top: 10rpx;
		font-size: 22rpx;
		line-height: 1.7;
		color: #69847b;
	}

	.category-row-sort {
		font-size: 22rpx;
		color: #8aa29a;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 700;
	}

	.empty-card {
		margin-top: 28rpx;
		flex-direction: column;
		align-items: flex-start;
	}
</style>
