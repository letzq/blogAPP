const codepoints = {
	home: 0xe88a,
	school: 0xe80c,
	auto_awesome: 0xe65f,
	notifications: 0xe7f4,
	person: 0xe7fd,
	calendar_month: 0xebcc,
	schedule: 0xe8b5,
	palette: 0xe40a,
	terminal: 0xeb8e,
	auto_stories: 0xe666,
	travel_explore: 0xe2db,
	menu_book: 0xea19,
	history_edu: 0xea3e,
	timeline: 0xe922,
	chat: 0xe0b7,
	summarize: 0xf071,
	lightbulb: 0xe90f,
	bookmark: 0xe866,
	settings: 0xe8b8
}

export function symbol(name) {
	const codepoint = codepoints[name]
	return codepoint ? String.fromCodePoint(codepoint) : ''
}

export { codepoints }
