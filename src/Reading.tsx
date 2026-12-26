import { useId, useState } from 'react'
import { ArrowDown, ArrowUpRight, BookOpen, ChevronDown, Layers, NotebookTabs } from 'lucide-react'
import { axes, type score } from './questions'
import { types } from './library'
import { portrait, profiles } from './profiles'
import { countsNote, type Preference } from './preferences'
import './reading.css'

export function ReportGuide({
  combined = false,
  finalTier = false,
}: {
  combined?: boolean
  finalTier?: boolean
}) {
  const links = combined
    ? [
        ['zodiac-reading', '星座解读'],
        ['portrait', '人格详解'],
        ['preferences', '四维作答'],
        ['report-actions', '保存报告'],
      ]
    : [
        ['portrait', '人格详解'],
        ['preferences', '四维作答'],
        ['report-actions', finalTier ? '保存报告' : '保存与补答'],
      ]
  return (
    <div className="report-guide" role="group" aria-label="报告目录">
      {links.map(([id, label]) => (
        <button
          key={id}
          onClick={() => {
            const target = document.getElementById(id)
            target?.focus({ preventScroll: true })
            target?.scrollIntoView({
              behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
            })
          }}
        >
          {label}
          <ArrowDown aria-hidden />
        </button>
      ))}
    </div>
  )
}

export function Portrait({
  code,
  inDialog = false,
  full = false,
}: {
  code: string
  inDialog?: boolean
  full?: boolean
}) {
  const { title, drive, summary, topics, name } = portrait(code)!
  const [open, setOpen] = useState(() => new Set(full ? topics.map((_, i) => i) : [0, 2]))
  const all = open.size === topics.length
  const id = useId()
  return (
    <article className="portrait">
      <div className="reader-tools">
        {inDialog ? (
          <a className="reading-label" href={'#types/' + code}>
            整页阅读
            <ArrowUpRight />
          </a>
        ) : (
          <div className="reading-label">
            <BookOpen />
            人格详解 · {name}
          </div>
        )}
        <button className="plain" onClick={() => setOpen(new Set(all ? [] : topics.map((_, i) => i)))}>
          {all ? '全部收起' : '展开全文'}
        </button>
      </div>
      <h2>{title}</h2>
      <p className="portrait-summary">{summary}</p>
      <p>{drive}</p>
      <div className="reading-note">
        以下是 {code} 的常见情境。用亲身经历核对，看看哪些符合你，哪些只在特定时候出现。
      </div>
      {topics.map(({ label, topic: [heading, body], lead }, i) => {
        const active = open.has(i)
        const block = id + '-' + i
        return (
          <section className="topic" key={i}>
            <h3>
              <button
                aria-expanded={active}
                aria-controls={block}
                onClick={() =>
                  setOpen((prev) => {
                    const next = new Set(prev)
                    if (active) next.delete(i)
                    else next.add(i)
                    return next
                  })
                }
              >
                <span className="topic-num" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>
                  <small>{label}</small>
                  {heading}
                </span>
                <ChevronDown aria-hidden />
              </button>
            </h3>
            <div className="topic-text" id={block} aria-hidden={!active}>
              <div>
                {lead && <p className="topic-lead">{lead}</p>}
                <p>{body}</p>
                {i === 5 && active && (
                  <a className="reading-label compare-link" href={'#types/' + profiles[code].neighbor[0]}>
                    阅读 {profiles[code].neighbor[0]} 详解
                    <ArrowUpRight />
                  </a>
                )}
              </div>
            </div>
          </section>
        )
      })}
    </article>
  )
}

export function TypeReading({ mask }: { mask: string }) {
  const [compare, pick] = useState('')
  const matches = Object.keys(types).filter((t) => [...mask].every((v, i) => v === 'X' || v === t[i]))
  return (
    <section id="portrait" tabIndex={-1} className="panel bio">
      {types[mask] ? (
        <Portrait code={mask} />
      ) : (
        <>
          <h2>和你的选择相符的类型</h2>
          <p>X 表示两端得分相同。以下类型供你对照阅读，点选不会修改测试结果。</p>
          <div className="filters">
            {matches.map((t) => (
              <button key={t} aria-pressed={compare === t} onClick={() => pick(t)}>
                {t} {types[t][0]}
              </button>
            ))}
          </div>
          {compare && <Portrait key={compare} code={compare} />}
        </>
      )}
    </section>
  )
}

export function Preferences({
  stats,
  preferences,
}: {
  stats: ReturnType<typeof score>['stats']
  preferences: Preference[]
}) {
  return (
    <section id="preferences" tabIndex={-1}>
      <h2 className="section-title">四维作答详解</h2>
      <div className="panel metrics">
        {preferences.map(({ axis: i, title, countText, pattern, body, evidence }) => {
          const a = axes[i]
          const { percent, index, tie } = stats[i]
          return (
            <div key={a.pair} className="preference">
              <div className="row">
                <b className={index === 0 && !tie ? 'gold' : ''}>
                  {a.pair[0]} {a.labels[0]}　{100 - percent}%
                </b>
                <small>{a.name}</small>
                <b className={index === 1 && !tie ? 'gold' : ''}>
                  {percent}%　{a.labels[1]} {a.pair[1]}
                </b>
              </div>
              <div className="meter">
                <i style={{ left: percent + '%' }} />
              </div>
              <div className="count-line">{countText}</div>
              <p className="pattern">{pattern}</p>
              <h3>{title}</h3>
              <p>{body}</p>
              <details>
                <summary>
                  <NotebookTabs />
                  核对第 {evidence[0].number}、{evidence[1].number} 题<ChevronDown />
                </summary>
                {evidence.map((e) => (
                  <p key={e.id}>
                    <span>第 {e.number} 题</span>
                    {e.text}
                  </p>
                ))}
              </details>
            </div>
          )
        })}
        <aside className="fine">
          <Layers />
          {countsNote} 百分比不能衡量能力。
        </aside>
      </div>
    </section>
  )
}
