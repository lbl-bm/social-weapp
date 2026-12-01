const { test } = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync, readdirSync } = require('node:fs')
const path = require('node:path')
const root = path.resolve(__dirname, '..')
const read = (file) => readFileSync(path.join(root, file), 'utf8')

test('wall surfaces use shared color tokens', () => {
  for (const file of readdirSync(path.join(root, 'src/modules/heartwall'))) {
    const source = read('src/modules/heartwall/' + file)
    assert.doesNotMatch(source, /#[0-9a-f]{3,8}\b|\b(?:hsl[a]?|rgb[a]?)\(\s*\d/i, file)
  }
  const tokens = [...read('src/styles/design-tokens.scss').matchAll(/#([0-9a-f]{6})\b/gi)]
  assert.ok(tokens.length > 0)
  for (const [, hex] of tokens) {
    assert.equal(hex.slice(0, 2), hex.slice(2, 4), hex)
    assert.equal(hex.slice(2, 4), hex.slice(4, 6), hex)
  }
})

test('wall artwork and controls inherit neutral ink', () => {
  for (const file of readdirSync(path.join(root, 'src/assets/wall'))) {
    assert.equal(path.extname(file), '.svg')
    const svg = read('src/assets/wall/' + file)
    for (const [, paint] of svg.matchAll(/(?:stroke|fill)="([^"]+)"/g)) {
      assert.ok(['currentColor', 'none'].includes(paint), file + ': ' + paint)
    }
  }
})
