export function resolveCaptchaImage(base64) {
	if (!base64) {
		return Promise.resolve('')
	}

	// #ifndef APP-PLUS
	return Promise.resolve(base64)
	// #endif

	// #ifdef APP-PLUS
	return new Promise((resolve, reject) => {
		try {
			const bitmap = new plus.nativeObj.Bitmap(`captcha_${Date.now()}`)
			bitmap.loadBase64Data(
				base64,
				() => {
					const filePath = `_doc/captcha_${Date.now()}.png`
					bitmap.save(
						filePath,
						{},
						() => {
							bitmap.clear()
							resolve(filePath)
						},
						(error) => {
							bitmap.clear()
							reject(error)
						}
					)
				},
				(error) => {
					bitmap.clear()
					reject(error)
				}
			)
		} catch (error) {
			reject(error)
		}
	})
	// #endif
}
