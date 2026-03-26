<template>
	<view class="page-shell creator-editor-page">
		<view class="page-card">
			<text class="eyebrow">{{ articleId ? 'EDIT ARTICLE' : 'NEW ARTICLE' }}</text>
			<text class="page-title">{{ articleId ? '编辑文章' : '写文章' }}</text>
			<text class="page-copy">先用轻量表单接通创作链路，后续再升级更完整的 Markdown 编辑体验。</text>

			<view class="field-block">
				<text class="field-label">标题</text>
				<input v-model="form.title" class="field-input" placeholder="请输入文章标题" placeholder-class="field-placeholder" />
			</view>

			<view class="field-block">
				<text class="field-label">摘要</text>
				<textarea
					v-model="form.summary"
					class="field-textarea field-textarea-short"
					placeholder="请输入文章摘要"
					placeholder-class="field-placeholder"
				/>
			</view>

			<view class="picker-row">
				<view class="picker-block">
					<text class="field-label">分类</text>
					<picker :range="categoryOptions" range-key="label" :value="selectedCategoryIndex" @change="handleCategoryChange">
						<view class="picker-display">
							<text class="picker-display-text">{{ currentCategoryLabel }}</text>
						</view>
					</picker>
				</view>

				<view class="picker-block">
					<text class="field-label">状态</text>
					<view class="status-row">
						<view
							v-for="item in editorStatusOptions"
							:key="item.value"
							class="status-chip"
							:class="{ active: form.status === item.value }"
							@click="form.status = item.value"
						>
							<text class="status-chip-text">{{ item.label }}</text>
						</view>
					</view>
				</view>
			</view>

			<view class="field-block">
				<text class="field-label">封面图</text>
				<input v-model="form.coverImage" class="field-input" placeholder="输入封面图片地址，或后续接入上传" placeholder-class="field-placeholder" />
			</view>

			<view class="toggle-grid">
				<view class="toggle-card">
					<text class="toggle-title">允许评论</text>
					<switch :checked="form.allowComment === '1'" color="#63d7a8" @change="form.allowComment = $event.detail.value ? '1' : '0'" />
				</view>
				<view class="toggle-card">
					<text class="toggle-title">原创文章</text>
					<switch :checked="form.isOriginal === '1'" color="#63d7a8" @change="handleOriginalChange" />
				</view>
				<view class="toggle-card">
					<text class="toggle-title">置顶展示</text>
					<switch :checked="form.isTop === '1'" color="#63d7a8" @change="form.isTop = $event.detail.value ? '1' : '0'" />
				</view>
			</view>

			<view v-if="form.isOriginal === '0'" class="field-block">
				<text class="field-label">原文地址</text>
				<input v-model="form.originalUrl" class="field-input" placeholder="转载文章请填写原文地址" placeholder-class="field-placeholder" />
			</view>

			<view class="field-block">
				<text class="field-label">标签</text>
				<view class="tag-grid">
					<view
						v-for="item in tagOptions"
						:key="item.tagId"
						class="tag-select-chip"
						:class="{ active: selectedTagIds.includes(item.tagId) }"
						@click="toggleTag(item.tagId)"
					>
						<text class="tag-select-text">{{ item.tagName }}</text>
					</view>
				</view>
			</view>

			<view class="field-block">
				<text class="field-label">Markdown 正文</text>
				<textarea
					v-model="form.contentMd"
					class="field-textarea field-textarea-content"
					placeholder="请输入 Markdown 正文内容"
					placeholder-class="field-placeholder"
				/>
			</view>

			<view class="action-row">
				<view class="action-button secondary" @click="handleSave('0')">
					<text class="action-button-text secondary-text">保存草稿</text>
				</view>
				<view class="action-button primary" :class="{ disabled: submitting }" @click="handleSave(form.status === '2' ? '1' : form.status)">
					<text class="action-button-text">{{ submitting ? '提交中...' : '保存文章' }}</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { getAppCategoryList } from '@/api/appCategory.js'
import { getAppTagList } from '@/api/appTag.js'
import { createMyArticle, getMyArticleDetail, updateMyArticle } from '@/api/userArticle.js'
import { useAuthStore } from '@/store/modules/auth'

const authStore = useAuthStore()

const articleId = ref('')
const submitting = ref(false)
const categories = ref([])
const tagOptions = ref([])
const selectedTagIds = ref([])

const editorStatusOptions = [
	{ label: '草稿', value: '0' },
	{ label: '已发布', value: '1' },
	{ label: '下线', value: '2' }
]

const form = reactive({
	title: '',
	summary: '',
	coverImage: '',
	categoryId: '',
	contentMd: '',
	allowComment: '1',
	isOriginal: '1',
	originalUrl: '',
	status: '0',
	isTop: '0'
})

const categoryOptions = computed(() =>
	categories.value.map((item) => ({
		label: item.categoryName,
		value: String(item.categoryId)
	}))
)

const selectedCategoryIndex = computed(() =>
	Math.max(
		categoryOptions.value.findIndex((item) => item.value === String(form.categoryId || '')),
		0
	)
)

const currentCategoryLabel = computed(() => categoryOptions.value[selectedCategoryIndex.value]?.label || '请选择分类')

async function loadBaseData() {
	try {
		const [categoryData, tagData] = await Promise.all([getAppCategoryList(), getAppTagList()])
		categories.value = categoryData || []
		tagOptions.value = tagData || []
	} catch (error) {
		uni.showToast({
			title: error.message || '编辑器基础数据加载失败',
			icon: 'none'
		})
	}
}

async function loadDetail() {
	if (!articleId.value) {
		return
	}

	try {
		const data = await getMyArticleDetail(articleId.value)
		form.title = data.title || ''
		form.summary = data.summary || ''
		form.coverImage = data.coverImage || ''
		form.categoryId = data.categoryId ? String(data.categoryId) : ''
		form.contentMd = data.contentMd || ''
		form.allowComment = data.allowComment || '1'
		form.isOriginal = data.isOriginal || '1'
		form.originalUrl = data.originalUrl || ''
		form.status = data.status || '0'
		form.isTop = data.isTop || '0'
		selectedTagIds.value = data.tagIds || []
	} catch (error) {
		uni.showToast({
			title: error.message || '文章详情加载失败',
			icon: 'none'
		})
	}
}

function handleCategoryChange(event) {
	const index = Number(event.detail.value || 0)
	form.categoryId = categoryOptions.value[index]?.value || ''
}

function handleOriginalChange(event) {
	form.isOriginal = event.detail.value ? '1' : '0'
	if (form.isOriginal === '1') {
		form.originalUrl = ''
	}
}

function toggleTag(tagId) {
	if (selectedTagIds.value.includes(tagId)) {
		selectedTagIds.value = selectedTagIds.value.filter((item) => item !== tagId)
		return
	}

	selectedTagIds.value = [...selectedTagIds.value, tagId]
}

function buildPayload(status) {
	return {
		...(articleId.value ? { articleId: Number(articleId.value) } : {}),
		title: form.title,
		summary: form.summary,
		coverImage: form.coverImage,
		categoryId: Number(form.categoryId),
		contentMd: form.contentMd,
		allowComment: form.allowComment,
		isOriginal: form.isOriginal,
		originalUrl: form.isOriginal === '1' ? '' : form.originalUrl,
		status,
		isTop: form.isTop,
		tagIds: selectedTagIds.value
	}
}

async function handleSave(status) {
	if (submitting.value) {
		return
	}

	if (!form.title || !form.categoryId || !form.contentMd) {
		uni.showToast({
			title: '标题、分类和正文不能为空',
			icon: 'none'
		})
		return
	}

	if (form.isOriginal === '0' && !form.originalUrl) {
		uni.showToast({
			title: '转载文章请填写原文地址',
			icon: 'none'
		})
		return
	}

	submitting.value = true

	try {
		const payload = buildPayload(status)
		if (articleId.value) {
			await updateMyArticle(payload)
		} else {
			const newId = await createMyArticle(payload)
			if (newId) {
				articleId.value = String(newId)
			}
		}

		uni.showToast({
			title: '保存成功',
			icon: 'success'
		})

		setTimeout(() => {
			uni.navigateBack({
				fail() {
					uni.redirectTo({
						url: '/pages/creator/index'
					})
				}
			})
		}, 300)
	} catch (error) {
		uni.showToast({
			title: error.message || '保存失败',
			icon: 'none'
		})
	} finally {
		submitting.value = false
	}
}

function ensureLogin() {
	return authStore.requireLogin({
		redirect: articleId.value ? `/pages/creator/editor?articleId=${articleId.value}` : '/pages/creator/editor'
	})
}

onLoad(async (options) => {
	articleId.value = options?.articleId || ''
	if (!ensureLogin()) {
		return
	}

	await loadBaseData()
	await loadDetail()
})
</script>

<style scoped>
	@import "../shared-page.scss";

	.creator-editor-page {
		padding-bottom: 48rpx;
	}

	.field-block {
		margin-top: 24rpx;
	}

	.field-label {
		display: block;
		margin-bottom: 12rpx;
		font-size: 24rpx;
		color: #55716a;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.field-input,
	.picker-display,
	.field-textarea {
		width: 100%;
		border-radius: 24rpx;
		background: rgba(255, 255, 255, 0.92);
		border: 1rpx solid rgba(215, 238, 229, 0.96);
		box-sizing: border-box;
		font-size: 26rpx;
		color: #203330;
	}

	.field-input,
	.picker-display {
		height: 88rpx;
		padding: 0 24rpx;
		display: flex;
		align-items: center;
	}

	.field-textarea {
		padding: 22rpx 24rpx;
	}

	.field-textarea-short {
		height: 180rpx;
	}

	.field-textarea-content {
		min-height: 420rpx;
	}

	.field-placeholder {
		color: #9db0aa;
	}

	.picker-row {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 16rpx;
		margin-top: 24rpx;
	}

	.status-row {
		display: flex;
		flex-wrap: wrap;
		gap: 10rpx;
	}

	.status-chip {
		padding: 12rpx 16rpx;
		border-radius: 999rpx;
		background: rgba(255, 255, 255, 0.84);
		border: 1rpx solid rgba(217, 238, 229, 0.96);
	}

	.status-chip.active {
		background: rgba(123, 224, 184, 0.18);
		border-color: rgba(110, 206, 173, 0.42);
	}

	.status-chip-text,
	.picker-display-text {
		font-size: 22rpx;
		color: #46665d;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.toggle-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 14rpx;
		margin-top: 24rpx;
	}

	.toggle-card {
		padding: 18rpx 16rpx;
		border-radius: 22rpx;
		background: rgba(255, 255, 255, 0.86);
		border: 1rpx solid rgba(223, 243, 234, 0.96);
	}

	.toggle-title {
		display: block;
		margin-bottom: 14rpx;
		font-size: 22rpx;
		line-height: 1.5;
		color: #49675f;
	}

	.tag-grid {
		display: flex;
		flex-wrap: wrap;
		gap: 12rpx;
	}

	.tag-select-chip {
		padding: 10rpx 18rpx;
		border-radius: 999rpx;
		background: rgba(255, 255, 255, 0.84);
		border: 1rpx solid rgba(217, 238, 229, 0.96);
	}

	.tag-select-chip.active {
		background: rgba(123, 224, 184, 0.18);
		border-color: rgba(110, 206, 173, 0.42);
	}

	.tag-select-text {
		font-size: 22rpx;
		color: #4a675f;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.action-row {
		display: flex;
		gap: 16rpx;
		margin-top: 28rpx;
	}

	.action-button {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: center;
		height: 84rpx;
		border-radius: 999rpx;
	}

	.action-button.secondary {
		background: rgba(255, 255, 255, 0.92);
		border: 1rpx solid rgba(120, 209, 174, 0.36);
	}

	.action-button.primary {
		background: linear-gradient(135deg, #63d7a8, #84d8d8);
		box-shadow: 0 14rpx 28rpx rgba(98, 205, 170, 0.2);
	}

	.action-button.disabled {
		opacity: 0.6;
	}

	.action-button-text {
		font-size: 24rpx;
		color: #ffffff;
		font-family: "Lexend", "PingFang SC", sans-serif;
		font-weight: 600;
	}

	.secondary-text {
		color: #41997d;
	}
</style>
