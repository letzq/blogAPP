<template>
	<view class="page-shell tag-page">
		<view class="page-card">
			<text class="eyebrow">TAG CLOUD</text>
			<text class="page-title">标签</text>
			<text class="page-copy">这里展示前台所有启用标签，并附带对应的已发布文章数量。后续如果后端补充按标签筛选接口，这里会直接接成标签页入口。</text>

			<view v-if="tags.length" class="tag-grid">
				<view v-for="item in tags" :key="item.tagId" class="tag-card">
					<text class="tag-name">{{ item.tagName }}</text>
					<text class="tag-meta">已发布 {{ item.articleCount || 0 }} 篇</text>
				</view>
			</view>
			<view v-else class="empty-card">
				<text class="empty-title">暂无标签</text>
				<text class="empty-copy">等后端启用标签后，这里会自动显示。</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref } from 'vue'
import { onLoad, onPullDownRefresh } from '@dcloudio/uni-app'
import { getAppTagList } from '@/api/appTag.js'

const tags = ref([])

async function fetchTags() {
	try {
		tags.value = await getAppTagList()
	} catch (error) {
		uni.showToast({
			title: error.message || '标签加载失败',
			icon: 'none'
		})
	} finally {
		uni.stopPullDownRefresh()
	}
}

onLoad(() => {
	fetchTags()
})

onPullDownRefresh(() => {
	fetchTags()
})
</script>

<style scoped>
	@import "../shared-page.scss";

	.tag-page {
		padding-bottom: 48rpx;
	}

	.tag-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 16rpx;
		margin-top: 28rpx;
	}

	.tag-card,
	.empty-card {
		padding: 24rpx;
		border-radius: 28rpx;
		background: rgba(255, 255, 255, 0.9);
		border: 1rpx solid rgba(223, 243, 234, 0.96);
		box-shadow: 0 14rpx 30rpx rgba(91, 154, 130, 0.06);
	}

	.tag-name,
	.empty-title {
		display: block;
		font-size: 32rpx;
		color: #203330;
		font-family: "Times New Roman", Georgia, serif;
		font-weight: 600;
	}

	.tag-meta,
	.empty-copy {
		display: block;
		margin-top: 10rpx;
		font-size: 22rpx;
		line-height: 1.7;
		color: #69847b;
	}

	.empty-card {
		margin-top: 28rpx;
	}
</style>
