import assert from 'node:assert'
import { describe, it } from 'node:test'
import { decodeBase64, encodeBase64 } from '../base64'

describe('base64 encode implementation', () => {
	it('should encode a string to base64', () => {
		const str = 'Hello, World!'
		const encoded = encodeBase64(str)
		assert.strictEqual(encoded, 'SGVsbG8sIFdvcmxkIQ==')
	})

	it('should decode a base64 string', () => {
		const encoded = 'SGVsbG8sIFdvcmxkIQ=='
		const decoded = decodeBase64(encoded)
		assert.strictEqual(decoded, 'Hello, World!')
	})
})
