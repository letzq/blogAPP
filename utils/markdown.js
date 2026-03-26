import MarkdownIt from 'markdown-it'

const md = new MarkdownIt({
	html: false,
	linkify: true,
	breaks: true
})

function addStyle(renderer, tag, style) {
	const defaultRender = renderer.rules[tag] || function renderToken(tokens, idx, options, env, self) {
		return self.renderToken(tokens, idx, options)
	}

	renderer.rules[tag] = (tokens, idx, options, env, self) => {
		const token = tokens[idx]
		const styleIndex = token.attrIndex('style')
		if (styleIndex < 0) {
			token.attrPush(['style', style])
		} else {
			token.attrs[styleIndex][1] = `${token.attrs[styleIndex][1]};${style}`
		}
		return defaultRender(tokens, idx, options, env, self)
	}
}

addStyle(md.renderer, 'heading_open', 'margin:28rpx 0 16rpx;color:#203330;font-family:Times New Roman, Georgia, serif;font-weight:600;line-height:1.4;')
addStyle(md.renderer, 'paragraph_open', 'margin:0 0 20rpx;color:#4f6c65;font-size:28rpx;line-height:1.95;')
addStyle(md.renderer, 'blockquote_open', 'margin:20rpx 0;padding:18rpx 22rpx;border-left:6rpx solid #9fdcc4;background:#f6fbf8;border-radius:0 18rpx 18rpx 0;')
addStyle(md.renderer, 'bullet_list_open', 'margin:0 0 20rpx;padding-left:28rpx;color:#4f6c65;')
addStyle(md.renderer, 'ordered_list_open', 'margin:0 0 20rpx;padding-left:32rpx;color:#4f6c65;')
addStyle(md.renderer, 'list_item_open', 'margin:0 0 10rpx;line-height:1.9;')
addStyle(md.renderer, 'hr', 'margin:28rpx 0;border:none;border-top:1rpx solid #dfeee7;')
addStyle(md.renderer, 'table_open', 'width:100%;margin:20rpx 0;border-collapse:collapse;background:#ffffff;')
addStyle(md.renderer, 'th_open', 'padding:14rpx 16rpx;border:1rpx solid #dfeee7;background:#f4fbf7;color:#28423c;font-size:24rpx;')
addStyle(md.renderer, 'td_open', 'padding:14rpx 16rpx;border:1rpx solid #dfeee7;color:#4f6c65;font-size:24rpx;line-height:1.7;')

md.renderer.rules.code_inline = (tokens, idx) =>
	`<code style="padding:4rpx 10rpx;border-radius:10rpx;background:#f1f7f4;color:#2c6c5a;font-size:24rpx;">${md.utils.escapeHtml(tokens[idx].content)}</code>`

md.renderer.rules.code_block = (tokens, idx) =>
	`<pre style="margin:20rpx 0;padding:22rpx 24rpx;border-radius:22rpx;background:#1f2e2b;color:#e9f7f1;overflow:auto;"><code>${md.utils.escapeHtml(tokens[idx].content)}</code></pre>`

md.renderer.rules.fence = (tokens, idx) => {
	const token = tokens[idx]
	const info = token.info ? `<div style="margin-bottom:12rpx;color:#9ec8bb;font-size:22rpx;">${md.utils.escapeHtml(token.info)}</div>` : ''
	return `<pre style="margin:20rpx 0;padding:22rpx 24rpx;border-radius:22rpx;background:#1f2e2b;color:#e9f7f1;overflow:auto;">${info}<code>${md.utils.escapeHtml(token.content)}</code></pre>`
}

md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
	const token = tokens[idx]
	token.attrSet('style', 'color:#4b9b82;text-decoration:none;word-break:break-all;')
	token.attrSet('href', token.attrGet('href') || '')
	return self.renderToken(tokens, idx, options)
}

md.renderer.rules.image = (tokens, idx) => {
	const token = tokens[idx]
	const src = token.attrGet('src') || ''
	const alt = md.utils.escapeHtml(token.content || token.attrGet('alt') || 'image')
	return `<img src="${src}" alt="${alt}" style="display:block;width:100%;margin:20rpx 0;border-radius:24rpx;" />`
}

export function renderMarkdown(content = '') {
	if (!content) {
		return '<p style="margin:0;color:#6f8780;font-size:28rpx;line-height:1.9;">暂无正文内容。</p>'
	}

	return md.render(content)
}
