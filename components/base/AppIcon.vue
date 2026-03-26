<template>
	<image
		class="app-icon"
		:src="iconSrc"
		:style="iconStyle"
		mode="aspectFit"
	/>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
	name: {
		type: String,
		required: true
	},
	size: {
		type: [Number, String],
		default: 40
	}
})

const iconMap = {
	home: '/static/icons/home.svg',
	school: '/static/icons/school.svg',
	auto_awesome: '/static/icons/auto-awesome.svg',
	notifications: '/static/icons/notifications.svg',
	person: '/static/icons/person.svg',
	mail: '/static/icons/mail.svg',
	lock_reset: '/static/icons/lock-reset.svg',
	calendar_month: '/static/icons/calendar-month.svg',
	schedule: '/static/icons/schedule.svg',
	palette: '/static/icons/palette.svg',
	terminal: '/static/icons/terminal.svg',
	auto_stories: '/static/icons/auto-stories.svg',
	travel_explore: '/static/icons/travel-explore.svg',
	menu_book: '/static/icons/menu-book.svg',
	history_edu: '/static/icons/history-edu.svg',
	timeline: '/static/icons/timeline.svg',
	chat: '/static/icons/chat.svg',
	summarize: '/static/icons/summarize.svg',
	lightbulb: '/static/icons/lightbulb.svg',
	bookmark: '/static/icons/bookmark.svg',
	settings: '/static/icons/settings.svg',
	visibility: '/static/icons/visibility.svg',
	favorite: '/static/icons/favorite.svg'
}

const iconSrc = computed(() => iconMap[props.name] || iconMap.home)

const iconStyle = computed(() => {
	const size = typeof props.size === 'number' ? `${props.size}rpx` : props.size
	return {
		width: size,
		height: size
	}
})
</script>

<style scoped>
	.app-icon {
		display: block;
	}
</style>
