import test from 'node:test'
import assert from 'node:assert/strict'
import { analyse, caveat, insightText } from '../src/insight.ts'
import { levels, axes, score } from '../src/questions.ts'
import { types, zodiac } from '../src/library.ts'
import { lenses } from '../src/lenses.ts'

const answerFor = (level, type) => levels[level].items.map(([, right]) => (type.includes(right) ? 5 : 1))
const indexOf = (level, id) => levels[level].items.findIndex((item) => item[0] === id)

test('全部 3 档、16 型和 12 星座沿用原分数，逐条引文对应实际答卷', () => {
  const seen = new Set()
  const examples = new Set()
  const questions = new Set()
  for (const [level, { items }] of levels.entries()) {
    for (const type of Object.keys(types)) {
      const answers = Object.freeze(answerFor(level, type))
      const original = score(level, answers)
      for (const sign of zodiac) {
        const r = analyse(level, answers, sign.index)
        assert.deepEqual(r.stats, original.stats)
        assert.equal(r.mask, type)
        assert.equal(r.sign, sign)
        assert.equal(r.chapters.length, 3)
        assert.ok(r.chapters[0].title && r.experiment && r.check)
        assert.match(r.decision.title, new RegExp(type.slice(1, 3)))
        examples.add(r.decision.text)
        questions.add(r.reflection.question)
        const text = insightText(r)
        assert.ok(
          text.includes(caveat) &&
            text.includes(r.reflection.question) &&
            text.includes(r.decision.text) &&
            text.includes(r.premise),
        )
        assert.doesNotMatch(text, /undefined|NaN|““|””/)
        for (const [i, chapter] of r.chapters.entries()) {
          assert.equal(chapter.evidence.length, 2)
          if (i) assert.ok(chapter.script && chapter.note.includes(r.element))
          for (const e of chapter.evidence) {
            const [id, right, leftText, rightText] = items[e.number - 1]
            assert.equal(id, e.id)
            assert.equal(e.letter, type[e.axis])
            assert.equal(e.text, '完全偏向“' + (answers[e.number - 1] === 1 ? leftText : rightText) + '”')
            assert.equal(right === e.letter, answers[e.number - 1] === 5)
            assert.ok(text.includes('第 ' + e.number + ' 题　' + e.text))
            assert.equal(id[0], i ? 'QAC'[level] : 'Q')
          }
        }
        seen.add([level, type, sign.en].join('/'))
      }
    }
  }
  assert.equal(seen.size, 576)
  assert.equal(examples.size, 16)
  assert.equal(questions.size, 48)
})

test('所有星座各自的两道题均能触发四种解读，中立时保留不确定性', () => {
  for (const sign of zodiac) {
    const lens = lenses[sign.en]
    assert.equal(new Set(lens.readings).size, 4)
    for (let i = 0; i < 4; i++) {
      const answers = answerFor(0, 'ESFP')
      for (const [n, [id, first]] of lens.probes.entries()) {
        const k = indexOf(0, id),
          right = levels[0].items[k][1]
        assert.ok(axes.some((a) => a.pair.includes(first) && a.pair.includes(right)))
        const flip = !!(i & (2 >> n))
        answers[k] = (right === first) !== flip ? 4 : 2
      }
      const focus = analyse(0, answers, sign.index).chapters[0]
      assert.equal(focus.body, lens.readings[i])
      for (const e of focus.evidence) assert.match(e.text, /^较偏向/)
      answers[indexOf(0, lens.probes[0][0])] = 3
      const partial = analyse(0, answers, sign.index).chapters[0]
      assert.match(partial.body, /两者相当/)
      assert.equal(partial.evidence[0].letter, 'X')
    }
  }
})
test('同样是 INTJ 和双鱼座，甚至四维分数相同，答题差异仍能改变解读', () => {
  const a = answerFor(0, 'INTJ'),
    b = [...a]
  a[indexOf(0, 'Q30')] = 5
  b[indexOf(0, 'Q10')] = 1
  const r1 = analyse(0, a, 11),
    r2 = analyse(0, b, 11)
  assert.equal(r1.mask, 'INTJ')
  assert.deepEqual(r1.stats, r2.stats)
  assert.notEqual(r1.chapters[0].body, r2.chapters[0].body)
  assert.match(r1.chapters[0].note, /第 30 题却更靠近情感/)
  assert.equal(r1.chapters.length, 3)
  const exception = r2.chapters[3]
  assert.equal(exception.evidence[0].id, 'Q10')
  assert.match(exception.body, /7 次偏向思考，1 次偏向情感/)
})
test('平分与单一作答不会被星座强行定型', () => {
  for (const [level, { items }] of levels.entries()) {
    for (const { index } of zodiac) {
      const r = analyse(
        level,
        items.map(() => 3),
        index,
      )
      assert.equal(r.mask, 'XXXX')
      assert.ok(r.caution)
      assert.equal(r.decision, undefined)
      assert.equal(r.reflection, undefined)
      for (const c of r.chapters) {
        assert.equal(c.script, undefined)
        assert.equal(c.note, undefined)
        for (const e of c.evidence) assert.match(e.text, /两者相当/)
      }
    }
    assert.ok(
      analyse(
        level,
        items.map(() => 1),
        0,
      ).caution,
    )
    const ans = answerFor(level, 'ENFJ').map((a, i) => (axes[2].pair.includes(items[i][1]) ? 3 : a))
    const balanced = analyse(level, ans, 0)
    assert.equal(balanced.mask, 'ENXJ')
    assert.equal(balanced.decision, undefined)
  }
})
test('优先选有明确回答的场景，反向题展示真正选中的一侧', () => {
  const answers = answerFor(2, 'ENFP')
  answers[indexOf(2, 'C02')] = 3
  const job = analyse(2, answers, 0).chapters[1]
  assert.deepEqual(
    job.evidence.map((e) => e.id),
    ['A21', 'A99'],
  )
  assert.match(job.body, /调整/)
  assert.match(job.evidence[0].text, /可能性/)
  assert.match(job.evidence[1].text, /边做边调整/)
  assert.throws(() => analyse(2, answers, -1), /星座/)
  assert.throws(() => analyse(2, answers.slice(1), 0), /答卷/)
})
