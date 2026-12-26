// Copperplate-inspired stippling. Regenerate with npm run art.
import { createCanvas } from '@napi-rs/canvas'
import { writeFileSync } from 'node:fs'
const { sin, cos, PI, sqrt, abs, pow, max, min, exp } = Math,
  TAU = PI * 2
let seed = 745
function random() {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}
const canvas = createCanvas(1520, 960),
  c = canvas.getContext('2d')
c.scale(2, 2)
c.translate(380, 240)
const gold = '#ffd491',
  pale = '#fff0cb'
function dot(x, y, r, a, color = gold) {
  c.fillStyle = color
  c.globalAlpha = Math.min(1, a)
  c.fillRect(x - r / 2, y - r / 2, r, r)
}
function arc(x, y, r, width, alpha, color = gold, from = 0, to = TAU) {
  c.beginPath()
  c.arc(x, y, r, from, to)
  c.strokeStyle = color
  c.lineWidth = width
  c.globalAlpha = alpha
  c.stroke()
}
function glow(x, y, r, a, color = gold) {
  const g = c.createRadialGradient(x, y, 0, x, y, r)
  g.addColorStop(0, color)
  g.addColorStop(0.25, color + '68')
  g.addColorStop(1, color + '00')
  c.globalAlpha = a
  c.fillStyle = g
  c.fillRect(x - r, y - r, r * 2, r * 2)
}
function star(x, y, r) {
  glow(x, y, 4 * r, 0.35)
  c.beginPath()
  c.moveTo(x, y - r * 1.6)
  c.quadraticCurveTo(x + 0.6, y - 0.5, x + r, y)
  c.quadraticCurveTo(x + 0.6, y + 0.5, x, y + r * 1.6)
  c.quadraticCurveTo(x - 0.6, y + 0.5, x - r, y)
  c.quadraticCurveTo(x - 0.6, y - 0.5, x, y - r * 1.6)
  c.fillStyle = pale
  c.globalAlpha = 1
  c.fill()
}
const R = 135
glow(-44, -45, 210, 0.18, '#ffb953')
for (let i = 0; i < 18000; i++) {
  const t = random() * TAU,
    r = R + pow(random(), 3) * 230,
    x = r * cos(t),
    y = r * sin(t)
  dot(x, y, random() * 0.92 + 0.12, random() * 0.76 * max(0, 1 - abs(y) / 246))
}
// Raised registration marks and the outer graduations of the dial.
for (const [r, w, a] of [
  [156, 0.55, 0.44],
  [191, 0.5, 0.43],
  [222, 0.48, 0.25],
])
  arc(0, 0, r, w, a)
c.setLineDash([1, 4])
arc(0, 0, 179, 0.9, 0.55)
c.setLineDash([])
for (let i = 0; i < 180; i++) {
  const a = (i * TAU) / 180
  c.save()
  c.rotate(a)
  c.fillStyle = gold
  c.globalAlpha = i % 5 ? 0.36 : 0.8
  c.fillRect(191, 0, i % 15 ? (i % 5 ? 3 : 6) : 10, 0.6)
  c.restore()
}
for (const a of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) {
  c.save()
  c.rotate(a)
  c.globalAlpha = 0.6
  c.fillRect(208, 0, 29, 0.5)
  c.fillRect(222, -5, 0.6, 10)
  c.restore()
}
c.save()
c.rotate(-0.39)
function rings(front) {
  for (const [r, w, a] of [
    [168, 0.5, 0.63],
    [186, 0.32, 0.53],
    [200, 0.45, 0.7],
    [217, 1, 0.77],
    [228, 0.46, 0.84],
    [254, 0.68, 0.92],
    [263, 0.36, 0.6],
    [297, 0.6, 0.8],
    [341, 0.5, 0.48],
  ]) {
    c.beginPath()
    c.ellipse(0, 0, r, r * 0.215, 0, front ? 0 : PI, front ? PI : TAU)
    c.globalAlpha = a
    c.strokeStyle = gold
    c.lineWidth = w
    c.stroke()
  }
  for (let i = 0; i < 56000; i++) {
    const t = (front ? 0 : PI) + random() * PI,
      k = random()
    const r =
      k < 0.15
        ? 166 + random() * 30
        : k < 0.62
          ? 213 + random() * 16
          : k < 0.78
            ? 244 + random() * 11
            : k < 0.92
              ? 270 + random() * 25
              : 155 + random() * 196
    const h = (random() - 0.5) * (k > 0.92 ? 36 : 4)
    dot(
      cos(t) * r,
      sin(t) * r * 0.215 + h,
      0.25 + random() ** 3 * 0.94,
      random() * (k < 0.62 ? 0.87 : 0.62),
      i % 3 ? gold : pale,
    )
  }
}
rings(false)
c.globalAlpha = 1
c.fillStyle = '#0b0b0c'
c.beginPath()
c.arc(0, 0, R, 0, TAU)
c.fill()
c.save()
c.clip()
glow(-73, -112, 200, 0.36, '#f3a548')
const light = (x, y, z) => max(-0.2, -0.44 * x - 0.96 * y + 0.15 * z)
function warp(x, y, z) {
  return (
    y +
    0.034 * sin(x * 7 + 3 * y + z * 3) +
    0.021 * sin(12 * x - 4 * y) +
    0.012 * cos(5 * x + 22 * y - 5 * z) +
    0.024 * sin(5 * x - 11 * y + 2 * z)
  )
}
// Surface is carved in curved bands with highlights along selected edges.
for (let i = 0; i < 197000; i++) {
  const a = random() * TAU,
    r = sqrt(random()),
    x = cos(a) * r,
    y = sin(a) * r,
    z = sqrt(1 - r * r)
  const u = warp(x, y, z)
  const f = 0.51 + 0.24 * cos(u * 33) + 0.14 * cos(u * 103) + 0.11 * sin(u * 223)
  const l = light(x, y, z),
    rim = pow(r, 19) * (0.5 + 0.5 * l)
  const value = min(1.35, (0.13 + max(0, l) * 1.58) * f + rim)
  if (random() > value) continue
  dot(x * R, y * R, 0.35 + random() * 0.78, 0.2 + random() * 0.75, l + random() > 0.98 ? pale : gold)
}
for (let i = -95; i <= 95; i++) {
  c.beginPath()
  let x0, y0
  for (let j = -240; j <= 240; j++) {
    const x = j / 240
    let y = i / 82
    for (let k = 0; k < 4; k++) y += 0.72 * (i / 82 - warp(x, y, sqrt(max(0, 1 - x * x - y * y))))
    const z = sqrt(max(0, 1 - x * x - y * y))
    const l = light(x, y, z)
    if (j % 8 === 0) {
      c.globalAlpha = min(0.92, 0.09 + max(0, l) * (0.45 + 0.38 * sin(i * 22) ** 2) + 0.08 * (1 - z))
      c.strokeStyle = i % 4 ? gold : pale
      c.lineWidth = i % 5 ? 0.39 : 0.72
      c.stroke()
      c.beginPath()
      if (x0 !== undefined) c.moveTo(x0, y0)
    }
    x0 = x * R
    y0 = y * R
    c.lineTo(x0, y0)
  }
  c.stroke()
}
c.restore()
arc(0, 0, R, 0.98, 0.88, pale, 2.9, 5.71)
arc(0, 0, R, 0.56, 0.58)
rings(true)
c.restore()
for (const [x, y, r] of [
  [-213, 128, 5],
  [248, -67, 9],
  [141, -175, 6],
  [-160, -135, 8],
  [-300, -68, 3],
  [110, 176, 3],
  [305, -78, 4],
])
  star(x, y, r)
for (const [r, t, s] of [
  [191, -1.92, 8],
  [222, 0.67, 11],
  [179, 2.2, 4],
  [156, -0.84, 3],
  [222, -0.38, 5],
  [191, 3.2, 2],
]) {
  const x = cos(t) * r,
    y = sin(t) * r
  const g = c.createRadialGradient(x - s * 0.48, y - s * 0.58, 0, x, y, s)
  g.addColorStop(0, pale)
  g.addColorStop(0.4, '#e3b673')
  g.addColorStop(0.95, '#382817')
  c.globalAlpha = 1
  c.fillStyle = g
  c.beginPath()
  c.arc(x, y, s, 0, TAU)
  c.fill()
  arc(x, y, s, 0.5, 0.9)
}
star(-99, -94, 12)
// Flatten the fine stippling over the page color, preserving a feathered boundary.
// A smooth alpha channel is considerably smaller than hundreds of thousands of dots.
c.globalCompositeOperation = 'destination-over'
c.globalAlpha = 1
c.scale(1.55, 1)
const paper = c.createRadialGradient(0, 0, 170, 0, 0, 239)
paper.addColorStop(0, '#0b0c0e')
paper.addColorStop(1, '#0b0c0e00')
c.fillStyle = paper
c.fillRect(-250, -240, 500, 480)
writeFileSync('public/saturn.webp', canvas.toBuffer('image/webp', 84))
