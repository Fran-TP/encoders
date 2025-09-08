export const encodeBase64 = (input: string) => {
	const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
	const paddingChar = '='
	const alphabetMapped = new Map([...chars].map((c, i) => [i, c]))

	const countPadding = (3 - (input.length % 3)) % 3
	const buffer = [...input].map(c => c.charCodeAt(0).toString(2).padStart(8, '0'))

	const result = buffer
		.join('')
		.concat('0'.repeat(countPadding * 2))
		.match(/.{1,6}/g)!
		.map(b => Number.parseInt(b, 2))
		.map(i => alphabetMapped.get(i)!)
		.join('')

	return result + paddingChar.repeat(countPadding)
}

export const decodeBase64 = (input: string) => {
	const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
	const alphabetMapped = new Map([...chars].map((c, i) => [c, i]))

	const buffer = [...input]
		.filter(c => c !== '=')
		.map(c => alphabetMapped.get(c)!)
		.map(i => i.toString(2).padStart(6, '0'))

	return buffer
		.join('')
		.match(/.{1,8}/g)!
		.filter(b => b.length === 8)
		.map(b => Number.parseInt(b, 2))
		.map(n => String.fromCharCode(n))
		.join('')
}

const input = 'Fran'
const encode = encodeBase64(input)
const decode = decodeBase64(encode)

console.log({ encode, decode })
