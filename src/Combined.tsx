import { useState } from 'react'
import { ChevronDown, Download, Orbit, RefreshCw, Undo2, Check, BookOpen } from 'lucide-react'
import { days, zodiac, signIndex } from './library'
import { axes } from './questions'
import { analyse, caveat, insightText } from './insight'
import { Wheel } from './Art'
import { Preferences, ReportGuide, TypeReading } from './Reading'
import './combined.css'

export function Birthday({ submit, combined = false }: { submit: (i: number) => void; combined?: boolean }) {
  const [month, m] = useState(0),
    [day, d] = useState(0)
  const select = (value: number, n: number, label: string, update: (v: number) => void) => (
    <div className="select">
      <select
        aria-label={'出生' + label}
        value={value || ''}
        required
        onChange={(e) => update(+e.target.value)}
      >
        <option disabled value="">
          {label === '月' ? '月份' : '日期'}
        </option>
        {Array.from({ length: n }, (_, i) => (
          <option key={i} value={i + 1}>
            {i + 1} {label}
          </option>
        ))}
      </select>
      <ChevronDown />
    </div>
  )
  return (
    <form
      className={'birthday' + (combined ? ' lookup' : '')}
      onSubmit={(e) => {
        e.preventDefault()
        submit(signIndex(month, day))
      }}
    >
      {select(month, 12, '月', (v) => {
        m(v)
        if (day > days[v - 1]) d(0)
      })}
      {select(day, days[month - 1] || 31, '日', d)}
      {combined && (
        <p aria-live="polite">
          {month && day
            ? '太阳星座 · ' + zodiac[signIndex(month, day)].name
            : '按公历生日查询，交界日可直接选星座。'}
        </p>
      )}
      <button className={combined ? 'btn primary' : 'btn soft'} disabled={combined && !(month && day)}>
        {combined ? '生成综合报告' : '查看星座'}
      </button>
    </form>
  )
}

export function PickSign({ initial, submit }: { initial?: number; submit: (i: number) => void }) {
  const [manual, toggle] = useState(initial !== undefined)
  const [sign, setSign] = useState(initial)
  return (
    <div className="pick-sign">
      <p>用本次答卷和太阳星座，分析工作决策、关系中的分歧和容易被忽略的选择。</p>
      <div className="method">
        {['按生日查询', '直接选星座'].map((v, i) => (
          <button key={v} aria-pressed={manual === !!i} onClick={() => toggle(!!i)}>
            {v}
          </button>
        ))}
      </div>
      {manual ? (
        <>
          <div className="sign-grid">
            {zodiac.map((z) => (
              <button
                key={z.en}
                aria-pressed={sign === z.index}
                aria-label={z.name}
                onClick={() => setSign(z.index)}
              >
                <span aria-hidden>{String.fromCodePoint(9800 + z.index, 0xfe0e)}</span>
                {z.name}
              </button>
            ))}
          </div>
          <button
            className="btn primary"
            disabled={sign === undefined}
            onClick={() => sign !== undefined && submit(sign)}
          >
            生成综合报告
          </button>
        </>
      ) : (
        <Birthday combined submit={submit} />
      )}
      <p className="fine">只在这份本机记录中保存星座，不保存生日。更换星座不会改变原始得分。</p>
    </div>
  )
}

export function Pairing({ time, sign, pick }: { time: number; sign?: number; pick: () => void }) {
  return (
    <section className="pairing panel">
      <div>
        <h2>
          <Orbit />
          {sign === undefined ? '结合星座看性格' : zodiac[sign].name + ' · 综合人格报告'}
        </h2>
        <p>
          {sign === undefined
            ? '看看哪些回答印证了你的印象，哪些恰好相反。'
            : '从具体回答看你的决策习惯和相处方式。'}
        </p>
      </div>
      {sign === undefined ? (
        <button className="btn primary" onClick={pick}>
          结合星座分析
        </button>
      ) : (
        <a className="btn primary" href={'#insight/' + time}>
          查看综合报告
        </a>
      )}
    </section>
  )
}

export function saveText(content: string, filename: string) {
  const url = URL.createObjectURL(new Blob(['\ufeff' + content], { type: 'text/plain;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = filename + '.txt'
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 5000)
}

export function Combined({
  s,
  sign,
  pick,
  clear,
}: {
  s: { level: number; answers: number[]; time: number }
  sign: number
  pick: () => void
  clear: () => void
}) {
  const report = analyse(s.level, s.answers, sign)
  const { mask, stats, element, decision, reflection, caution, premise, chapters, experiment, check } = report
  const name = report.sign.name
  return (
    <div className="wrap narrow inner synthesis">
      <div className="row synthesis-tools">
        <a className="plain" href={'#report/' + s.time}>
          <Undo2 />
          原始报告
        </a>
        <button className="plain" onClick={pick}>
          <RefreshCw />
          更换星座
        </button>
      </div>
      <section className="panel synthesis-cover">
        <div className="dial" aria-hidden>
          <Wheel selected={sign} />
        </div>
        <div className="cover-label">
          <Orbit /> 综合人格报告
        </div>
        <h1>
          {mask} <span>×</span> {name}
        </h1>
        <p>
          {element} · {report.sign.mode}星座　 /　{s.answers.length} 题
        </p>
        <div className="summary-stats">
          {stats.map(({ index, tie, percent }, i) => (
            <div key={i}>
              <b>{tie ? '50%' : axes[i].pair[index] + ' ' + Math.max(percent, 100 - percent) + '%'}</b>
              <small>{tie ? axes[i].pair.split('').join('/') + ' 持平' : axes[i].labels[index]}</small>
            </div>
          ))}
        </div>
      </section>
      <ReportGuide combined />
      <p className="fine">{caveat}</p>
      {caution && <p className="warning">{caution}</p>}
      <div id="zodiac-reading" tabIndex={-1}>
        {chapters.map(({ heading, title, body, note, script, evidence }, i) => (
          <section key={heading} className="analysis-section">
            <div className="section-kicker">{heading}</div>
            <h2>{title}</h2>
            {i === 0 && <p className="premise">{premise}</p>}
            <p>{body}</p>
            {note && <p className="analysis-note">{note}</p>}
            {script && (
              <blockquote>
                <span>可以这样说</span>
                {script}
              </blockquote>
            )}
            <details open={i === 0 || evidence.length === 1}>
              <summary>
                <BookOpen />
                对照你的回答<span>{evidence.map((e) => '第 ' + e.number + ' 题').join(' · ')}</span>
                <ChevronDown />
              </summary>
              {evidence.map((e) => (
                <div className="fact" key={e.id}>
                  <span>第 {e.number} 题</span>
                  <p>{e.text}</p>
                </div>
              ))}
            </details>
            {i === 0 && decision && (
              <aside className="decision">
                <h3>
                  {decision.title} <span>{decision.context}</span>
                </h3>
                <p>
                  {decision.text}
                  {decision.close}
                </p>
              </aside>
            )}
          </section>
        ))}
      </div>
      <TypeReading mask={mask} />
      <Preferences stats={stats} preferences={report.preferences} />
      <section className="panel experiment">
        <div className="section-kicker">
          <Check />
          这周做一次小实验
        </div>
        <p>{experiment}</p>
        <p>{check}</p>
        {reflection && (
          <div className="reflection">
            <span>再想一步 · {reflection.context}</span>
            {reflection.question}
          </div>
        )}
      </section>
      <div className="buttons" id="report-actions" tabIndex={-1}>
        <button
          className="btn primary"
          onClick={() => saveText(insightText(report), 'ORBIT-' + mask + '-' + name + '-综合报告')}
        >
          <Download />
          保存综合报告
        </button>
        <a href={'#report/' + s.time} className="btn">
          查看原始报告
        </a>
        <button className="plain" onClick={clear}>
          移除星座关联
        </button>
      </div>
      <p className="fine">仅此浏览器保留这份关联。移除星座后，仍可查看原始答卷和人格结果。</p>
    </div>
  )
}
