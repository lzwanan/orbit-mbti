import { createRoot } from 'react-dom/client'
import { useEffect, useState, useRef, useLayoutEffect, type ReactNode } from 'react'
import {
  Orbit,
  Compass,
  History,
  Clock3,
  ScrollText,
  Info,
  ImageDown,
  X,
  Check,
  Pause,
  Trash2,
  Download,
  RotateCcw,
  LockKeyhole,
  Menu,
  Layers,
  NotebookTabs,
  Undo2,
} from 'lucide-react'
import { Stars, Planet, Form, Wheel, Seal } from './Art'
import { axes, levels, score } from './questions'
import { types, zodiac, elements } from './library'
import { savePoster } from './poster'
import './style.css'
import { Birthday, Combined, Pairing, PickSign, saveText } from './Combined'

const sourceURL = import.meta.env.VITE_REPO_URL || './orbit-source.zip'
const pages = [
  ['home', '人格测试'],
  ['types', '人格图鉴'],
  ['zodiac', '星座解析'],
]
const key = 'orbit-test-v1'
type Session = { level: number; answers: number[]; index: number; time: number; sign?: number }
type Data = { drafts: Record<number, Session>; history: Session[] }
function valid(s: Session) {
  const n = levels[s?.level]?.items.length
  return (
    !!n &&
    Number.isInteger(s.level) &&
    Number.isSafeInteger(s.time) &&
    Number.isInteger(s.index) &&
    s.index >= 0 &&
    s.index < n &&
    Array.isArray(s.answers) &&
    s.index <= s.answers.length &&
    s.answers.length <= n &&
    s.answers.every((x) => Number.isInteger(x) && x >= 1 && x <= 5)
  )
}
function read(): Data {
  try {
    const d = JSON.parse(localStorage.getItem(key) || '{}') as Data
    return {
      drafts: Object.fromEntries(
        Object.entries(d.drafts || {}).filter(([k, v]) => valid(v) && String(v.level) === k),
      ),
      history: (d.history || [])
        .filter((s) => valid(s) && s.answers.length === levels[s.level].items.length)
        .map((s) =>
          s.sign === undefined || (Number.isInteger(s.sign) && !!zodiac[s.sign])
            ? s
            : { ...s, sign: undefined },
        ),
    }
  } catch {
    return { drafts: {}, history: [] }
  }
}
function go(s: string) {
  location.hash = s
}
function current() {
  return location.hash.slice(1) || 'home'
}
function Brand() {
  return (
    <a href="#home" className="brand">
      <img src="./orbit.svg" alt="" />
      星序<span>ORBIT</span>
    </a>
  )
}
function Star() {
  return (
    <svg viewBox="0 0 24 24" className="star" aria-hidden>
      <path fill="currentColor" d="M12 0Q13 11 24 12Q13 13 12 24Q11 13 0 12Q11 11 12 0" />
    </svg>
  )
}
function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="eyebrow">
      <Star />
      {children}
      <i />
    </div>
  )
}
function Header({ page }: { page: string }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    function dismiss(e: Event) {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !(e.target as Element).closest('header'))
        setOpen(false)
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('keydown', dismiss)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('keydown', dismiss)
    }
  }, [open])
  return (
    <header>
      <div
        className="wrap bar"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest('a')) setOpen(false)
        }}
      >
        <Brand />
        <nav className={open ? 'open' : ''}>
          {pages.map(([s, label]) => (
            <a href={'#' + s} aria-current={page === s ? 'page' : undefined} key={s}>
              {label}
            </a>
          ))}
        </nav>
        <div className="head-actions">
          <a className="history" href="#history" aria-label="测试记录">
            <History size={18} />
            <span>测试记录</span>
          </a>
          <button aria-label="导航菜单" className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
function Modal({ title, children, close }: { title: string; children: ReactNode; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = ref.current!
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="dialog-body">
        <div className="row">
          <h2>{title}</h2>
          <button className="icon" aria-label="关闭" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
function About() {
  return (
    <div className="prose">
      <h3>怎么选？</h3>
      <p>
        按平时自然的状态作答，选择你在两种描述之间的位置。没有标准答案。每档包含前一档全部问题，完成后可以接着补答。
      </p>
      {levels.map((l) => (
        <p key={l.name}>
          <b>
            {l.name} · {l.items.length} 题　
          </b>
          {l.description}
        </p>
      ))}
      <h3>题目从哪里来？</h3>
      <p>
        初级为 Eric Jorgenson 的{' '}
        <a
          href="https://openpsychometrics.org/tests/OJTS/development/OEJTS1.2.pdf"
          target="_blank"
          rel="noreferrer"
        >
          OEJTS 1.2
        </a>{' '}
        中文翻译。中级选用
        <a href="https://openpsychometrics.org/tests/OJTS/development/" target="_blank" rel="noreferrer">
          开发题池附录 A
        </a>{' '}
        扩展，高级加入本站原创情境。改编题库遵循{' '}
        <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noreferrer">
          CC BY-NC-SA 4.0
        </a>
        。
      </p>
      <p>本站独立制作，未经官方 MBTI® 授权或认证。中文改编及扩展版未经独立信效度验证，仅供自我探索。</p>
      <h3>四个维度如何计分？</h3>
      {axes.map((a) => (
        <p key={a.pair}>
          <b>
            {a.pair}　{a.name}
          </b>
          　{a.labels.join(' / ')}
        </p>
      ))}
      <p>
        每题按方向计 1–5 分，反向题用 6 减去选择值。各维分别计算均值，换算为 0–100 的位置。50 为中点，记作
        X。百分比仅表示本次回答的相对倾向，不代表能力或准确率。
      </p>
      <p>
        最近 20
        份答卷与进度仅保存在此浏览器，可在测试记录里删除。生成综合报告时仅在该条记录中保存星座，生日不会保存。星座仅作娱乐参考，不参与计分。
      </p>
    </div>
  )
}
function Home({ data, begin, about }: { data: Data; begin: (l: number) => void; about: () => void }) {
  const latest = Object.values(data.drafts)
    .filter((d) => d.answers.length)
    .sort((a, b) => b.time - a.time)[0]
  const [select, showSelect] = useState(false)
  return (
    <>
      {select && (
        <Modal title="选择测试版本" close={() => showSelect(false)}>
          <p>凭第一反应选出更像自己的描述。答题进度会自动保存，完成后可以直接补答下一档。</p>
          {levels.map((l, i) => (
            <button
              key={l.name}
              className="mode-item"
              onClick={() => {
                showSelect(false)
                begin(i)
              }}
            >
              <b>
                {l.name} · {l.title}
              </b>
              <span>
                {l.items.length} 题　约 {l.minutes} 分钟
              </span>
              <p>{l.description}</p>
            </button>
          ))}
          <p className="fine">基于 OEJTS 公开量表改编，非官方 MBTI® 测评。</p>
        </Modal>
      )}
      <section className="hero wrap">
        <Planet />
        <div className="intro">
          <Eyebrow>PERSONALITY EXPLORER</Eyebrow>
          <h1>
            <strong>MBTI</strong> 人格测试
          </h1>
          <p>从四个维度出发，探索 16 种人格中的你。</p>
          <div className="buttons">
            <button
              className="btn primary"
              onClick={() => (latest ? go('quiz/' + latest.level) : showSelect(true))}
            >
              <Compass />
              {latest ? '继续测试' : '开始测试'}
            </button>
            <a className="btn" href="#zodiac">
              <Orbit />
              星座解析
            </a>
          </div>
        </div>
      </section>
      <section className="wrap modes" id="modes">
        <div className="section-title">
          <h2>选择测试版本</h2>
          <div className="rule" />
          <button className="plain" onClick={about}>
            <Info />
            测试说明
          </button>
        </div>
        <div className="cards">
          {levels.map((l, i) => {
            const draft = data.drafts[i]?.answers.length ? data.drafts[i] : null
            return (
              <button key={l.name} className={'level level' + i} onClick={() => begin(i)}>
                <Form index={i} />
                <span className="rank">
                  <span className="bars">
                    {[0, 1, 2].map((b) => (
                      <i key={b} className={i >= b ? 'on' : ''} />
                    ))}
                  </span>
                  {l.name}
                  {i === 1 && <small>推荐</small>}
                </span>
                <strong>{l.title}</strong>
                <span className="meta">
                  <ScrollText />
                  {l.items.length} 题<i />
                  <Clock3 />约 {l.minutes} 分钟
                </span>
                {draft && <span className="saved">继续 · 已答 {draft.answers.length} 题</span>}
              </button>
            )
          })}
        </div>
      </section>
      <section className="wrap birthday-strip">
        <div className="z-banner">
          <div className="banner-art" aria-hidden>
            <Wheel />
          </div>
          <div>
            <h2>你的太阳星座</h2>
            <p>输入生日，了解星座与四元素。</p>
          </div>
          <Birthday submit={(i) => go('zodiac/' + i)} />
        </div>
      </section>
    </>
  )
}
function Zodiac({
  id,
  latest,
  combine,
}: {
  id: string
  latest?: Session
  combine: (s: Session, i: number) => void
}) {
  const selected = zodiac[Number(id)]?.index ?? -1
  const sign = zodiac[selected],
    elem = sign && elements[sign.element]
  const result = useRef<HTMLElement>(null)
  const choose = (i: number) => {
    go('zodiac/' + i)
    if (i === selected) result.current?.scrollIntoView({ block: 'start' })
  }
  useEffect(() => {
    if (sign)
      result.current?.scrollIntoView({
        block: innerWidth <= 760 ? 'start' : 'nearest',
        behavior: reduced() ? 'instant' : 'smooth',
      })
  }, [sign])
  return (
    <div className="wrap inner">
      <div className="astro">
        <div>
          <Eyebrow>THE ZODIAC</Eyebrow>
          <h1>星座解析</h1>
          <p>选择公历生日，或点选星盘上的符号。</p>
          <Birthday submit={choose} />
          <p className="fine">
            <LockKeyhole />
            生日仅用于本次计算，不会保存。
          </p>
        </div>
        <Wheel selected={selected} choose={choose} />
      </div>
      {sign && (
        <section ref={result} key={selected} className="z-result panel rise">
          <div className="row">
            <div>
              <Eyebrow>
                {sign.en.toUpperCase()}　{sign.dates}
              </Eyebrow>
              <h2>
                {sign.name} · {sign.tag}
              </h2>
            </div>
            <span className="glyph">{String.fromCodePoint(9800 + selected, 0xfe0e)}</span>
          </div>
          <div className="badges">
            <span>{elem[0]}星座</span>
            <span>{sign.mode}星座</span>
            <span>守护星　{sign.planet}</span>
          </div>
          <div className="two prose">
            <article>
              <h3>性格与相处</h3>
              <p>{sign.summary}</p>
              <p>{sign.love}</p>
            </article>
            <article>
              <h3>
                {elem[0]} · {elem[1]}
              </h3>
              <p>{elem[2]}</p>
              <p>{elem[3]}</p>
            </article>
          </div>
          {latest && (
            <div className="z-combine">
              <p>
                最近一次测试 · {score(latest.level, latest.answers).mask}　{latest.answers.length} 题
              </p>
              <button className="btn soft" onClick={() => combine(latest, selected)}>
                结合{sign.name}生成综合报告
              </button>
              <p className="fine">将更新这份本机记录的星座，不保存生日。</p>
            </div>
          )}
        </section>
      )}
      <div className="section-title">
        <h2>十二星座与四元素</h2>
        <div className="rule" />
      </div>
      <div className="elements">
        {elements.map(([name, idea], i) => (
          <section key={name} className="panel">
            <h3>
              {name}
              <small>{idea}</small>
            </h3>
            {zodiac
              .filter((z) => z.element === i)
              .map((z) => (
                <button key={z.name} aria-pressed={selected === z.index} onClick={() => choose(z.index)}>
                  {z.name}
                  <span>{z.dates}</span>
                </button>
              ))}
          </section>
        ))}
      </div>
      <p className="fine">
        按西方热带黄道常用日期近似划分。交界日可能因年份、时刻和时区而变化。占星解读仅供娱乐，不影响人格得分。
      </p>
    </div>
  )
}
function Portrait({ code }: { code: string }) {
  const [name, summary, work, rel, grow] = types[code]
  return (
    <div className="prose">
      <p>{summary}</p>
      <h3>{name}的工作方式</h3>
      <p>{work}</p>
      <h3>与人相处</h3>
      <p>{rel}</p>
      <h3>可以试试</h3>
      <p>{grow}</p>
    </div>
  )
}
function Library() {
  const [filter, set] = useState('全部'),
    [active, open] = useState('')
  const groups = ['全部', 'NT 分析家', 'NF 外交家', 'SJ 守护者', 'SP 探险家']
  return (
    <div className="wrap inner">
      <Eyebrow>PERSONALITY ATLAS</Eyebrow>
      <h1>16 型人格图鉴</h1>
      <div className="filters">
        {groups.map((label) => (
          <button key={label} aria-pressed={label === filter} onClick={() => set(label)}>
            {label}
          </button>
        ))}
      </div>
      <div className="types">
        {Object.entries(types).map(([code, [name]], i) =>
          filter === '全部' || filter === groups[1 + Math.floor(i / 4)] ? (
            <button key={code} onClick={() => open(code)} className="panel">
              <Seal index={i} />
              <strong>{code}</strong>
              <span>{name}</span>
            </button>
          ) : null,
        )}
      </div>
      {active && (
        <Modal title={active + ' · ' + types[active][0]} close={() => open('')}>
          <Portrait code={active} />
        </Modal>
      )}
    </div>
  )
}

const choices = ['完全偏左', '偏向左边', '两者相当', '偏向右边', '完全偏右']
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
function Quiz({
  session,
  save,
  finish,
  persistent,
}: {
  session: Session
  save: (v: Session) => void
  finish: (v: Session) => void
  persistent: boolean
}) {
  const { index, level, answers } = session,
    l = levels[level],
    total = l.items.length
  const [, , left, right] = l.items[index]
  const [picked, pick] = useState(0),
    [reverse, backwards] = useState(false),
    [sheet, sheetOpen] = useState(false)
  const timer = useRef<number>(0)
  const last = index === total - 1
  function select(v: number) {
    if (timer.current || sheet) return
    const next = answers.slice()
    next[index] = v
    pick(v)
    save({ ...session, answers: next, time: Date.now() })
    timer.current = window.setTimeout(
      () => {
        timer.current = 0
        backwards(false)
        pick(0)
        if (!last) save({ ...session, answers: next, index: index + 1, time: Date.now() })
      },
      reduced() ? 60 : 205,
    )
  }
  function jump(i: number) {
    if (i < 0 || i >= total || i > answers.length || timer.current) return
    backwards(i < index)
    sheetOpen(false)
    save({ ...session, index: i, time: Date.now() })
  }
  useEffect(() => () => window.clearTimeout(timer.current), [])
  useEffect(() => {
    function keypress(e: KeyboardEvent) {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || sheet) return
      if (/^[1-5]$/.test(e.key)) select(Number(e.key))
      if (e.key === 'ArrowLeft') jump(index - 1)
      if (e.key === 'ArrowRight') jump(index + 1)
    }
    window.addEventListener('keydown', keypress)
    return () => window.removeEventListener('keydown', keypress)
  })
  return (
    <div className="quiz">
      <div className="row">
        <span className="tag">
          <Compass />
          {l.name} · {l.title}
        </span>
        <button className="plain" onClick={() => go('home')}>
          <Pause />
          暂停退出
        </button>
      </div>
      <div className="progress">
        <div style={{ width: (answers.length / total) * 100 + '%' }} />
      </div>
      <div className="row">
        <button className="plain" onClick={() => sheetOpen(true)}>
          <NotebookTabs />
          答题卡
        </button>
        <span className="num">
          已答 {answers.length} / {total}
        </span>
      </div>
      <div className="test-body">
        <h2>哪一边更像平常的你？</h2>
        <p className="instruction">点选描述，或用下方五档表示倾向程度。</p>
        <div className="question" aria-live="polite">
          <div className="endpoints">
            <button type="button" onClick={() => select(1)} aria-pressed={(picked || answers[index]) === 1}>
              <small>左侧 · 1</small>
              <span key={index} className={reverse ? 'reverse' : ''}>
                {left}
              </span>
            </button>
            <Star />
            <button type="button" onClick={() => select(5)} aria-pressed={(picked || answers[index]) === 5}>
              <small>右侧 · 5</small>
              <span key={index} className={reverse ? 'reverse' : ''}>
                {right}
              </span>
            </button>
          </div>
        </div>
        <div className="choices">
          {choices.map((label, i) => (
            <button
              key={i}
              className={'choice ' + (picked === i + 1 ? 'picked' : '')}
              aria-label={label}
              aria-pressed={(picked || answers[index]) === i + 1}
              onClick={() => select(i + 1)}
            >
              <span>{(picked || answers[index]) === i + 1 ? <Check /> : i + 1}</span>
              <small>{label}</small>
            </button>
          ))}
        </div>
      </div>
      <div className="row step">
        <button className="plain" disabled={!index || !!picked} onClick={() => jump(index - 1)}>
          <Undo2 />
          上一题
        </button>
        <span className="fine">第 {index + 1} 题</span>
        {last ? (
          <button
            className="btn primary"
            disabled={!!picked || answers.length !== total}
            onClick={() => finish(session)}
          >
            生成报告
          </button>
        ) : (
          <button className="plain" disabled={!!picked || !answers[index]} onClick={() => jump(index + 1)}>
            下一题
          </button>
        )}
      </div>
      <p className="fine keyboard">
        {persistent ? '进度自动保存在本机' : '浏览器存储不可用，请勿刷新'}
        <span>　·　键盘 1–5 选择，左右方向键翻题</span>
      </p>
      {sheet && (
        <Modal close={() => sheetOpen(false)} title={'答题卡 · ' + l.name}>
          <div className="sheet">
            {l.items.map(([id], i) => (
              <button
                key={id}
                disabled={i > answers.length}
                aria-current={index === i}
                onClick={() => jump(i)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </Modal>
      )}
    </div>
  )
}

function download(session: Session) {
  const { mask, stats } = score(session.level, session.answers)
  const content = [
    '星序 ORBIT　' + levels[session.level].title + '　' + mask,
    new Date(session.time).toLocaleDateString('zh-CN'),
    ...stats.map(
      ({ percent }, i) =>
        axes[i].name +
        '　' +
        axes[i].labels[0] +
        ' ' +
        (100 - percent) +
        '%　' +
        axes[i].labels[1] +
        ' ' +
        percent +
        '%',
    ),
    ...(types[mask] || ['X 表示该维度两侧持平。']),
    '独立自测，仅供参考。',
  ]
  saveText(content.join('\n\n'), 'ORBIT-' + mask)
}
function Report({ s, extend, pickSign }: { s: Session; extend: () => void; pickSign: () => void }) {
  const { stats, mask } = score(s.level, s.answers)
  const [compare, pick] = useState('')
  const [error, setError] = useState(false)
  const matches = Object.keys(types).filter((t) => [...mask].every((v, i) => v === 'X' || v === t[i]))
  return (
    <div className="wrap narrow inner">
      <section className="panel resultHero">
        {types[mask] ? <Seal index={Object.keys(types).indexOf(mask)} /> : <Form index={s.level} />}
        <Eyebrow>
          {levels[s.level].title} · {s.answers.length} 题
        </Eyebrow>
        <h1>{mask}</h1>
        <h2>{types[mask]?.[0] || '有些偏好还不明显'}</h2>
      </section>
      <Pairing time={s.time} sign={s.sign} pick={pickSign} />
      <h2 className="section-title">四维偏好</h2>
      <div className="panel metrics">
        {stats.map(({ percent, tie, index }, i) => {
          const a = axes[i]
          return (
            <div key={a.pair}>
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
              <p>
                {tie ? '本次两端得分相同，暂用 X 表示。可以回想自己在放松时更习惯哪一端。' : a.notes[index]}
              </p>
            </div>
          )
        })}
        <div className="fine">百分比描述本次作答的位置，不能用来衡量能力。越靠近中间，两边的偏好越接近。</div>
      </div>
      {s.level === 2 && (
        <section className="panel scenarios">
          <h2>换个场景，会有变化吗？</h2>
          <p>比较前 92 题与最后 52 道生活情境题。数值越高，偏好越靠向右侧字母。</p>
          <div className="row">
            <span>维度</span>
            <span>前 92 题</span>
            <span>情境题</span>
          </div>
          {score(1, s.answers.slice(0, 92)).stats.map((v, i) => {
            const percent = Math.round(((stats[i].sum - v.sum - 13) / 52) * 100)
            return (
              <div className="row" key={i}>
                <span>{axes[i].pair}</span>
                <span>{v.percent}%</span>
                <span className="gold">{percent}%</span>
              </div>
            )
          })}
        </section>
      )}
      <section className="panel bio">
        {types[mask] ? (
          <>
            <h2>关于{types[mask][0]}</h2>
            <Portrait code={mask} />
          </>
        ) : (
          <>
            <h2>和你的选择相符的类型</h2>
            <p>X 表示两侧得分相同。点开下方类型，对照自己的真实经历。</p>
            <div className="filters">
              {matches.map((t) => (
                <button key={t} aria-pressed={compare === t} onClick={() => pick(t)}>
                  {t} {types[t][0]}
                </button>
              ))}
            </div>
            {compare && <Portrait code={compare} />}
          </>
        )}
      </section>
      <div className="buttons">
        {s.level < 2 && (
          <button onClick={extend} className="btn primary">
            <Layers />
            补答 {levels[s.level + 1].items.length - s.answers.length} 题，进入{levels[s.level + 1].name}
          </button>
        )}
        <button className="btn" onClick={() => savePoster(s.level, s.answers).catch(() => setError(true))}>
          <ImageDown />
          保存海报
        </button>
        <button className="btn" onClick={() => download(s)}>
          <Download />
          保存文本
        </button>
        <a href="#home" className="btn">
          <RotateCcw />
          重新测试
        </a>
        <a href="#zodiac" className="btn">
          <Orbit />
          查星座
        </a>
      </div>
      {error && <p role="alert">海报生成失败，请重试或保存文本。</p>}
      <p className="fine">结果仅供自我探索。本站为独立开发的荣格四维自测，非官方 MBTI® 评估。</p>
    </div>
  )
}
function App() {
  const [route, setRoute] = useState(current)
  const [data, setData] = useState<Data>(read)
  const [persist, setPersist] = useState(true)
  const [modal, show] = useState<ReactNode>(null)
  const [path, id] = route.split('/')
  const close = () => show(null)
  const draft = data.drafts[Number(id)]
  const report = data.history.find((s) => s.time === Number(id))
  const page =
    (path === 'quiz' && !draft) || (['report', 'insight'].includes(path) && !report)
      ? 'home'
      : path === 'insight' && report?.sign === undefined
        ? 'report'
        : path
  useEffect(() => {
    function change() {
      close()
      setRoute(current())
    }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.querySelector('main')?.focus({ preventScroll: true })
  }, [route])
  function write(next: Data) {
    setData(next)
    try {
      localStorage.setItem(key, JSON.stringify(next))
      setPersist(true)
    } catch {
      setPersist(false)
    }
  }
  function combine(s: Session, sign?: number) {
    const entry = { ...s }
    if (sign === undefined) delete entry.sign
    else entry.sign = sign
    write({ ...data, history: data.history.map((item) => (item.time === s.time ? entry : item)) })
    close()
    go((sign === undefined ? 'report/' : 'insight/') + s.time)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }
  function pickSign() {
    if (!report) return
    show(
      <Modal title="选择你的太阳星座" close={close}>
        <PickSign initial={report.sign} submit={(i) => combine(report, i)} />
      </Modal>,
    )
  }
  function save(s: Session) {
    write({ ...data, drafts: { ...data.drafts, [s.level]: s } })
  }
  function begin(level: number, source?: Session) {
    const previous = data.drafts[level]
    function start() {
      const answers = source?.answers.slice() ?? []
      save({ answers, index: answers.length, time: Date.now(), level })
      close()
      go('quiz/' + level)
    }
    if (previous?.answers.length) {
      show(
        <Modal title="发现未完成的测试" close={close}>
          <p>
            {levels[level].name}已答 {previous.answers.length} 题。
            {source ? '接续当前报告将覆盖这份旧进度。' : '重新开始将替换这份进度。'}
          </p>
          <div className="buttons">
            <button
              className="btn primary"
              onClick={() => {
                close()
                go('quiz/' + level)
              }}
            >
              继续上次测试
            </button>
            <button className="btn" onClick={start}>
              {source ? '接续当前报告' : '重新开始'}
            </button>
          </div>
        </Modal>,
      )
    } else start()
  }
  function finish(s: Session) {
    const drafts = { ...data.drafts }
    delete drafts[s.level]
    const record = { ...s, time: Date.now() }
    write({ drafts, history: [record, ...data.history].slice(0, 20) })
    location.replace('#report/' + record.time)
  }
  function about() {
    show(
      <Modal title="测试说明" close={close}>
        <About />
      </Modal>,
    )
  }
  function remove(s: Session, inProgress: boolean) {
    show(
      <Modal title={inProgress ? '删除这份进度？' : '删除这份报告？'} close={close}>
        <p>将同时删除对应的本机答卷，删除后无法恢复。</p>
        <div className="buttons">
          <button className="btn" onClick={close}>
            取消
          </button>
          <button
            className="btn primary"
            onClick={() => {
              const drafts = { ...data.drafts }
              if (inProgress) delete drafts[s.level]
              write({
                drafts,
                history: inProgress ? data.history : data.history.filter((a) => a.time !== s.time),
              })
              close()
            }}
          >
            确认删除
          </button>
        </div>
      </Modal>,
    )
  }
  const records = [...Object.values(data.drafts).filter((d) => d.answers.length), ...data.history]
  return (
    <>
      <Stars />
      <Header page={page} />
      <main tabIndex={-1} key={page === 'zodiac' ? page : route}>
        {page === 'quiz' ? (
          <Quiz session={draft} save={save} finish={finish} persistent={persist} />
        ) : page === 'report' ? (
          <Report s={report!} extend={() => begin(report!.level + 1, report)} pickSign={pickSign} />
        ) : page === 'insight' ? (
          <Combined
            key={report!.sign}
            s={report!}
            sign={report!.sign!}
            pick={pickSign}
            clear={() => combine(report!)}
          />
        ) : page === 'zodiac' ? (
          <Zodiac id={id} latest={data.history[0]} combine={combine} />
        ) : page === 'types' ? (
          <Library />
        ) : page === 'history' ? (
          <div className="wrap narrow inner">
            <Eyebrow>MY RECORDS</Eyebrow>
            <h1>测试记录</h1>
            <p>仅保存在当前浏览器，最多保留 20 份报告。打开任一已完成的测试即可结合星座分析。</p>
            {!records.length ? (
              <div className="empty panel">
                <History size={40} />
                <p>还没有测试记录</p>
                <a href="#home" className="btn primary">
                  选择测试
                </a>
              </div>
            ) : (
              records.map((s) => {
                const active = data.drafts[s.level] === s
                return (
                  <div className="row record panel" key={s.time}>
                    <a
                      href={
                        active
                          ? '#quiz/' + s.level
                          : (s.sign === undefined ? '#report/' : '#insight/') + s.time
                      }
                    >
                      <b>
                        {active
                          ? '继续答题 · ' + s.answers.length + '/' + levels[s.level].items.length
                          : score(s.level, s.answers).mask +
                            (s.sign === undefined
                              ? ' · 查看报告'
                              : ' × ' + zodiac[s.sign].name + ' · 综合报告')}
                      </b>
                      <small>
                        {levels[s.level].name}　{new Date(s.time).toLocaleString('zh-CN')}
                      </small>
                    </a>
                    <button aria-label="删除" className="icon" onClick={() => remove(s, active)}>
                      <Trash2 />
                    </button>
                  </div>
                )
              })
            )}
          </div>
        ) : (
          <Home data={data} begin={begin} about={about} />
        )}
      </main>
      {!persist && (
        <p role="alert" className="wrap">
          本机存储不可用，当前进度仅保留到刷新前。
        </p>
      )}
      {page !== 'quiz' && (
        <footer className="wrap">
          <span>© 2026 星序 ORBIT</span>
          <div>
            <button onClick={about}>题库与计分</button>
            <a href={sourceURL}>{sourceURL.includes('github.com') ? 'GitHub' : '下载源码'}</a>
          </div>
        </footer>
      )}
      {modal}
    </>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
