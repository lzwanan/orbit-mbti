import { test } from 'node:test'
import assert from 'node:assert/strict'
import { levels, axes, score } from '../src/questions.ts'
import { signIndex, days, zodiac, types } from '../src/library.ts'

test('32/92/144 unique items with equal dimension coverage and stable extension order', () => {
  levels.forEach(({ items }, level) => {
    assert.equal(items.length, [32, 92, 144][level])
    if (level) assert.deepEqual(items.slice(0, levels[level - 1].items.length), levels[level - 1].items)
    assert.equal(new Set(items.map((q) => q[0])).size, items.length)
    assert.equal(new Set(items.map((q) => q.slice(2).sort().join('|'))).size, items.length)
    for (const axis of axes) {
      const counts = axis.pair.split('').map((ch) => items.filter((q) => q[1] === ch).length)
      assert.equal(counts[0] + counts[1], items.length / 4)
      if (level) assert.ok(Math.abs(counts[0] - counts[1]) <= 1)
    }
  })
})
test('core matches published OEJTS 1.2 score equations on every single-item change', () => {
  for (let i = 1; i <= 32; i++)
    for (let v = 1; v <= 5; v++) {
      const q = Array.from({ length: 33 }, (_, j) => (i === j ? v : ((j * 3 + i) % 5) + 1))
      const { stats } = score(0, q.slice(1))
      assert.deepEqual(
        stats.map((s) => s.sum),
        [
          30 - q[3] - q[7] - q[11] + q[15] - q[19] + q[23] + q[27] - q[31],
          12 + q[4] + q[8] + q[12] + q[16] + q[20] - q[24] - q[28] + q[32],
          30 - q[2] + q[6] + q[10] - q[14] - q[18] + q[22] - q[26] - q[30],
          18 + q[1] + q[5] - q[9] + q[13] - q[17] + q[21] - q[25] + q[29],
        ],
      )
    }
})
test('all 16 profiles, endpoints, ties and invalid answers', () => {
  assert.equal(Object.keys(types).length, 16)
  levels.forEach(({ items }, i) => {
    for (const type of Object.keys(types)) {
      const r = score(
        i,
        items.map((q) => (type.includes(q[1]) ? 5 : 1)),
      )
      assert.equal(r.mask, type)
      assert.ok(r.stats.every((s) => [0, 100].includes(s.percent)))
    }
    const neutral = items.map(() => 3)
    assert.equal(score(i, neutral).mask, 'XXXX')
    for (const v of [0, 6, NaN, null, 1.1, '3']) assert.throws(() => score(i, [v, ...neutral.slice(1)]))
    assert.throws(() => score(i, neutral.slice(1)))
  })
})
test('366 valid birthdays, conventional transition dates and invalid inputs', () => {
  const starts = [321, 420, 521, 621, 723, 823, 923, 1023, 1122, 1222, 120, 219]
  const lookup = new Map(starts.map((date, i) => [date, i]))
  let cursor = 9
  days.forEach((n, i) => {
    const m = i + 1
    for (let d = 1; d <= n; d++) {
      cursor = lookup.get(m * 100 + d) ?? cursor
      assert.equal(signIndex(m, d), cursor)
      assert.equal(zodiac[cursor].element, cursor % 4)
    }
    assert.throws(() => signIndex(m, n + 1))
  })
  for (const md of [
    [0, 1],
    [13, 1],
    [1, 0],
    [1, 1.5],
  ])
    assert.throws(() => signIndex(...md))
  assert.equal(zodiac[signIndex(2, 29)].name, '双鱼座')
})
