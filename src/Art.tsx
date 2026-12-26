import { memo, useEffect, useId, useRef } from 'react'
import { zodiac } from './library'

export function Stars() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext('2d')!
    function draw() {
      const { innerWidth: w, innerHeight: h } = window,
        scale = Math.min(2, devicePixelRatio)
      canvas.width = w * scale
      canvas.height = h * scale
      ctx.scale(scale, scale)
      let seed = 37
      const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
      for (let i = 0; i < (w * h) / 610; i++) {
        const x = rand() * w,
          y = rand() * h,
          s = rand() ** 6 * 1.5 + 0.48
        ctx.fillStyle = i % 3 ? '#ece7d9' : '#ffcd83'
        ctx.globalAlpha = 0.08 + rand() * 0.65
        ctx.beginPath()
        ctx.arc(x, y, s / 2, 0, Math.PI * 2)
        ctx.fill()
        if (i % 113 === 0) {
          ctx.fillRect(x - 0.3, y - 4, 0.6, 8)
          ctx.fillRect(x - 3, y - 0.3, 6, 0.6)
        }
      }
    }
    draw()
    window.addEventListener('resize', draw)
    return () => window.removeEventListener('resize', draw)
  }, [])
  return <canvas ref={ref} className="space" aria-hidden />
}

export function Planet() {
  const target = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) return
    function move(e: PointerEvent) {
      if (target.current)
        target.current.style.transform =
          'translate(' +
          (e.clientX / innerWidth - 0.5) * 21 +
          'px,' +
          (e.clientY / innerHeight - 0.5) * 14 +
          'px)'
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return (
    <div ref={target} className="planet" aria-hidden="true">
      <div className="float">
        <img alt="" src="./saturn.webp" fetchPriority="high" />
        <svg viewBox="-380 -240 760 480" className="revolve">
          {[156, 191, 222].map((r, i) => (
            <g key={r} className={'moon m' + i}>
              <circle
                r={r}
                fill="none"
                stroke="#ffc375"
                strokeWidth="1.5"
                opacity=".6"
                strokeDasharray={'1 ' + (Math.PI * 2 * r - 1)}
              />
              <circle cx={r} r={i === 0 ? 3 : 2} fill="#fff4c8" />
            </g>
          ))}
        </svg>
        <span className="flare" />
        <span className="flare small" />
      </div>
    </div>
  )
}

const round = (n: number) => n.toFixed(2)
const { cos, sin, PI } = Math
// Three families of ruled curves, drawn in fine metallic ink.
export const Form = memo(function Form({ index }: { index: number }) {
  const id = useId()
  const type = index % 3
  const paths = Array.from({ length: [42, 58, 82][type] }, (_, i) => {
    const u = (i / [42, 58, 82][type]) * 2 * PI
    let d = ''
    for (let j = 0; j <= 124; j++) {
      const t = (2 * PI * j) / 124
      let x = 0,
        y = 0
      if (type === 0) {
        const r = 57 + 24 * cos(t)
        x = r * cos(u)
        y = r * sin(u) * 0.55 + 24 * sin(t)
      } else if (type === 1) {
        const a = u / 2 + 0.3,
          k = 30 * cos(t),
          r = 52 + cos(a) * k + sin(a) * 18 * sin(t)
        x = r * cos(u)
        y = 0.75 * r * sin(u) + sin(a) * k - cos(a) * 18 * sin(t) + sin(2 * u) * 10
      } else {
        const r = 52 + 16 * cos(3 * t + u) + 10 * cos(u)
        x = r * cos(2 * t) + 12 * sin(t + u)
        y = r * sin(2 * t) + 12 * cos(t + u)
      }
      d += (j ? 'L' : 'M') + round(x) + ' ' + round(y)
    }
    return (
      <path key={i} d={d + 'Z'} opacity={type === 2 ? 0.43 + 0.28 * sin(u) : 0.68 + 0.27 * sin(u + 0.3)} />
    )
  })
  return (
    <svg className={'form f' + type} viewBox="-100 -100 200 200" aria-hidden>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="-68" x2="65" y1="-54" y2="45">
          {['#9c6c38', '#ffe4ae', '#cd995b', '#ffe3af', '#b5783a'].map((c, i) => (
            <stop key={i} offset={i / 4} stopColor={c} />
          ))}
        </linearGradient>
      </defs>
      <g
        fill="none"
        stroke={'url(#' + id + ')'}
        strokeWidth={type === 2 ? 0.56 : 0.94}
        transform={'rotate(' + [-32, 26, 21][type] + ')'}
      >
        {paths}
      </g>
    </svg>
  )
})

export function Wheel({ selected = -1, choose }: { selected?: number; choose?: (i: number) => void }) {
  return (
    <div className="wheel">
      <svg viewBox="-200 -200 400 400" aria-hidden>
        {[190, 180, 171, 122, 112, 72, 65].map((r) => (
          <circle key={r} r={r} stroke="currentColor" fill="none" strokeWidth=".7" />
        ))}
        {Array.from({ length: 120 }, (_, i) => (
          <path
            key={i}
            d={'M0 -180V' + (i % 10 ? (i % 5 ? -175 : -171) : -122)}
            stroke="currentColor"
            strokeWidth={i % 5 ? 0.6 : 1.3}
            transform={'rotate(' + (i * 3 - 15) + ')'}
          />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i} transform={'rotate(' + 30 * i + ')'}>
            <path
              d="M0-108L12-14L0-22L-12-14Z"
              stroke="currentColor"
              strokeWidth=".7"
              fill={i % 3 ? 'none' : '#b1864d'}
            />
            <circle cy="-190" r="2" fill="currentColor" />
          </g>
        ))}
        <circle r="10" fill="currentColor" />
        {selected >= 0 && (
          <g
            style={{
              transform: 'rotate(' + selected * 30 + 'deg)',
              transition: 'transform .85s cubic-bezier(.22,1,.36,1)',
            }}
          >
            <path
              d="M-43-165 A171 171 0 0 1 43 -165L31-118 A122 122 0 0 0 -31-118Z"
              fill="#f3ce91"
              opacity=".26"
            />
            <circle cy="-190" r="5" fill="#ffe1a8" />
          </g>
        )}
      </svg>
      {zodiac.map(({ index: i, name }) => {
        const style = { left: 50 + 36.5 * sin((PI * i) / 6) + '%', top: 50 - 36.5 * cos((PI * i) / 6) + '%' }
        const glyph = String.fromCodePoint(9800 + i, 0xfe0e)
        return choose ? (
          <button
            type="button"
            key={name}
            aria-label={name}
            title={name}
            aria-pressed={i === selected}
            style={style}
            onClick={() => choose(i)}
          >
            {glyph}
          </button>
        ) : (
          <span key={name} style={style}>
            {glyph}
          </span>
        )
      })}
    </div>
  )
}

// Four curve families, four symmetries each. The same type has the same mark in its report.
export const Seal = memo(function Seal({ index }: { index: number }) {
  const uid = useId()
  const family = Math.floor(index / 4),
    n = 3 + (index % 4)
  const curves = Array.from({ length: 36 }, (_, j) => {
    const v = j / 35,
      t = 2 * PI * v
    let d = ''
    for (let k = 0; k <= 192; k++) {
      const u = (2 * PI * k) / 192,
        p = n * u
      let x, y
      if (family === 0) {
        x = (53 + 18 * v) * cos(u) + 18 * cos((n + 1) * u + t)
        y = (53 + 18 * v) * sin(u) + 18 * sin((n + 1) * u + t)
      } else if (family === 1) {
        const r = 44 + 24 * cos(p + t * 0.42) + 18 * v
        x = r * cos(u) + 7 * cos(u - t)
        y = r * sin(u) + 7 * sin(u - t)
      } else if (family === 2) {
        const r = 69 / (1 + 0.15 * cos(p + t) + 0.17 * cos(p * 2 + t))
        x = r * cos(u) * (0.85 - 0.46 * v)
        y = r * sin(u) * (0.85 - 0.46 * v)
      } else {
        x = 55 * cos(u) + 28 * cos((n - 1) * u + t * 0.65)
        y = 55 * sin(u) - 28 * sin((n - 1) * u + t * 0.65)
      }
      d += (k ? 'L' : 'M') + round(x) + ' ' + round(y)
    }
    return <path key={j} d={d + 'Z'} opacity={0.45 + 0.5 * Math.sin(v * PI)} />
  })
  return (
    <svg className="form" viewBox="-100 -100 200 200" aria-hidden>
      <defs>
        <linearGradient id={uid} x1="0" x2=".9" y1="0" y2="1">
          <stop stopColor="#fff1c4" />
          <stop offset=".47" stopColor="#cf9961" />
          <stop offset="1" stopColor="#f9d499" />
        </linearGradient>
      </defs>
      <g
        fill="none"
        stroke={'url(#' + uid + ')'}
        strokeWidth="1.08"
        transform={'rotate(' + (-90 + (index % 4) * 17) + ')'}
      >
        {curves}
      </g>
    </svg>
  )
})
