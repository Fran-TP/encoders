import assert from 'node:assert'
import { describe, it } from 'node:test'

describe('base64 encode implementation', () => {
	it('should encode a string to base64', () => {
		const str = 'Hello, World!'
		const encoded = Buffer.from(str).toString('base64')
		assert.strictEqual(encoded, 'SGVsbG8sIFdvcmxkIQ==')
	})

	it('should decode a base64 string', () => {
		const encoded = 'SGVsbG8sIFdvcmxkIQ=='
		const decoded = Buffer.from(encoded, 'base64').toString('utf-8')
		assert.strictEqual(decoded, 'Hello, World!')
	})
})
