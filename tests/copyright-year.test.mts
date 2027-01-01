import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { buildYear, copyrightYear } from '../lib/copyright-year.mts'

const read = (p: string) => readFileSync(fileURLToPath(new URL(`../${p}`, import.meta.url)), 'utf8')

test('the year turns at midnight in Jamaica', () => {
  assert.equal(copyrightYear(Date.parse('2027-01-01T04:59:59Z')), 2026)
  assert.equal(copyrightYear(Date.parse('2027-01-01T05:00:00Z')), 2027)
  assert.equal(copyrightYear(Date.parse('2027-12-31T23:00:00Z')), 2027)
})

test('the footer starts from the build year, and an unusable one falls back to today', () => {
  const saved = process.env.MAPL_BUILD_YEAR
  try {
    process.env.MAPL_BUILD_YEAR = '2026'
    assert.equal(buildYear(), 2026)
    for (const bad of ['', 'soon', '26']) {
      process.env.MAPL_BUILD_YEAR = bad
      assert.equal(buildYear(), copyrightYear())
    }
  } finally {
    if (saved === undefined) delete process.env.MAPL_BUILD_YEAR
    else process.env.MAPL_BUILD_YEAR = saved
  }
})

test('the footer prints the year from the rule, never a typed one', () => {
  assert.match(read('next.config.ts'), /MAPL_BUILD_YEAR: String\(/)
  const footer = read('components/Footer.tsx')
  assert.match(footer, /useState\(buildYear\)/)
  assert.match(footer, /setYear\(copyrightYear\(\)\)/)
  assert.match(footer, /© \{year\} MAPL Tours Jamaica\./)
  for (const p of ['components/Footer.tsx', 'app/layout.tsx', 'app/page.tsx', 'netlify/lib/emails.mts', 'netlify/lib/tip-emails.mts']) {
    assert.doesNotMatch(read(p), /(©|&copy;|&#169;)\s*(19|20)\d\d/, `${p} types a year beside ©`)
  }
})
