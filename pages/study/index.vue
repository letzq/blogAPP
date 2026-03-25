<template>
	<view class="page-shell">
		<view class="page-card">
			<text class="eyebrow">STUDY NOTES</text>
			<text class="page-title">学习</text>
			<text class="page-copy">
				这里将承接技术笔记、阅读清单、课程记录与专题沉淀。当前先完成基础骨架，后续再接文章列表、分类筛选和进度视图。
			</text>

			<view class="feature-grid">
				<view v-for="item in cards" :key="item.title" class="feature-card">
					<AppIcon :name="item.icon" size="38rpx" />
					<text class="feature-title">{{ item.title }}</text>
					<text class="feature-copy">{{ item.copy }}</text>
				</view>
			</view>
		</view>

		<AppTabBar current="study" />
	</view>
</template>

<script setup>
import AppIcon from '@/components/base/AppIcon.vue'
import AppTabBar from '@/components/base/AppTabBar.vue'

const cards = [
	{ icon: 'menu_book', title: '学习专题', copy: '按主题组织长期学习内容，便于持续积累。' },
	{ icon: 'history_edu', title: '读书摘记', copy: '沉淀高频引用片段与延伸思考。' },
	{ icon: 'timeline', title: '进度轨迹', copy: '后续可接入阶段目标与打卡记录。' }
]
</script>

<style scoped>
	@import "../shared-page.scss";
</style>
