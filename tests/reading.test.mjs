import test from 'node:test'
import assert from 'node:assert/strict'
import { types } from '../src/library.ts'
import { axes, levels, score } from '../src/questions.ts'
import { readAnswers, preferencesText } from '../src/preferences.ts'
import { profiles, portrait, portraitText } from '../src/profiles.ts'
import { analyse, insightText } from '../src/insight.ts'

test('图鉴 16 型各有独立的长文、七节内容和只相差一位的比较类型', () => {
  assert.deepEqual(Object.keys(profiles), Object.keys(types))
  const bodies = new Set()
  for (const [code, profile] of Object.entries(profiles)) {
    const p = portrait(code)
    const text = portraitText(code)
    assert.equal(p.name, types[code][0])
    assert.equal(p.topics.length, 7)
    assert.ok(text.length > 900)
    const other = profile.neighbor[0]
    assert.ok(other in types)
    assert.equal([...code].filter((v, i) => v !== other[i]).length, 1)
    for (const {
      label,
      topic: [title, body],
    } of p.topics) {
      assert.ok(text.includes(label) && text.includes(title) && text.includes(body))
      assert.ok(body.length > 42)
      bodies.add(body)
    }
    const r = analyse(
      0,
      levels[0].items.map(([, right]) => (code.includes(right) ? 5 : 1)),
      9,
    )
    assert.ok(insightText(r).includes(text))
    assert.ok(insightText(r).includes(preferencesText(r.preferences)))
  }
  assert.equal(bodies.size, 16 * 7)
})
test('初中高级 12 组情境 48 种解读引用正确题目，含反向题', () => {
  const variants = new Set()
  const ids = [
    [
      ['Q11', 'Q15'],
      ['Q20', 'Q32'],
      ['Q22', 'Q26'],
      ['Q1', 'Q25'],
    ],
    [
      ['A7', 'A18'],
      ['A160', 'A253'],
      ['A109', 'A141'],
      ['A36', 'A71'],
    ],
    [
      ['C13', 'C41'],
      ['C10', 'C50'],
      ['C19', 'C51'],
      ['C16', 'C08'],
    ],
  ]
  for (const [level, { items }] of levels.entries()) {
    for (const [i, a] of axes.entries()) {
      const pair = ids[level][i]
      for (const l of a.pair)
        for (const r of a.pair) {
          const answers = items.map(([id, right]) => {
            const index = pair.indexOf(id)
            return index < 0 ? 3 : [l, r][index] === right ? 5 : 1
          })
          const summary = readAnswers(level, answers)
          assert.deepEqual(summary.stats, score(level, answers).stats)
          const p = summary.preferences[i]
          assert.deepEqual(
            p.evidence.map((e) => e.id),
            pair,
          )
          assert.equal(p.evidence.map((e) => e.letter).join(''), l + r)
          assert.equal(p.left + p.right, 2)
          assert.equal(p.middle + 2, items.length / 4)
          for (const e of p.evidence) {
            const pos = e.number - 1
            assert.equal(e.text, '完全偏向“' + items[pos][answers[pos] === 5 ? 3 : 2] + '”')
          }
          variants.add(p.body)
        }
    }
  }
  assert.equal(variants.size, 48)
})
test('50% 区分全选中间与两端抵消，保留 X，按实际情境解读', () => {
  const middle = readAnswers(0, Array(32).fill(3))
  const answers = Array(32).fill(3)
  answers[10] = 1
  answers[14] = 1
  const mixed = readAnswers(0, answers)
  assert.equal(middle.mask, 'XXXX')
  assert.equal(mixed.mask, middle.mask)
  assert.deepEqual(mixed.stats, middle.stats)
  assert.match(middle.preferences[0].pattern, /全部选在中间/)
  assert.match(mixed.preferences[0].pattern, /抵消/)
  assert.match(mixed.preferences[0].body, /团队里更能发挥，聚会后却容易累/)
  assert.equal(portrait('XXXX'), undefined)
  assert.doesNotMatch(insightText(analyse(0, answers, 1)), /人格详解 · [A-Z]{4}/)
})
test('一次选择仍能改变同分报告的解释，标出与大方向相反的题目', () => {
  const a = levels[0].items.map(([, right]) => ('INTJ'.includes(right) ? 5 : 1))
  a[10] = 1
  a[14] = 5
  const b = [...a]
  b[10] = 5
  b[18] = 1
  const first = readAnswers(0, a),
    second = readAnswers(0, b)
  assert.deepEqual(first.stats, second.stats)
  assert.equal(first.mask, 'INTJ')
  assert.equal(first.preferences[0].right, 2)
  assert.match(first.preferences[0].pattern, /两题却都落在外向/)
  assert.match(second.preferences[0].pattern, /第 15 题/)
  assert.notEqual(first.preferences[0].body, second.preferences[0].body)
})
test('部分中立时不强行补出答案，原始引文保留作答强度', () => {
  const a = levels[0].items.map(([, right]) => ('ESFP'.includes(right) ? 4 : 2))
  a[14] = 3
  const { preferences } = readAnswers(0, a)
  assert.match(preferences[0].title, /想一想/)
  assert.match(preferences[0].evidence[1].text, /两者相当/)
  assert.match(preferences[0].evidence[0].text, /较偏向/)
  assert.doesNotMatch(preferencesText(preferences), /undefined|NaN/)
})
