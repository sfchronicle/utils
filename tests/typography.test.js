const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const test = require('node:test')

for (const [market, font] of [['default', 'Rubik'], ['sfc', 'National']]) {
  test(`${market} typography keeps legacy font rules separate from Castle colors`, () => {
    const css = fs.readFileSync(path.join(__dirname, '../styles/typography', `${market}.css`), 'utf8')
    assert.match(css, new RegExp(`--secondary:\\s*"?${font}`))
    assert.match(css, new RegExp(`--devhub-font-secondary:\\s*"?${font}`))
    assert.doesNotMatch(css, /font-family:\s*var\(--secondary\)/)
    for (const selector of ['.sans-copy', '.secondary-copy', '.byline', '.caption']) {
      assert(css.includes(selector), `Missing ${selector}`)
    }
    assert.match(css, /font-family:\s*var\(--devhub-font-secondary\)/)
  })
}
