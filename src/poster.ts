import { axes, score } from './questions'
import { types } from './library'

export async function savePoster(level: number, answers: number[]) {
  const c = document.createElement('canvas')
  c.width = 1080
  c.height = 1440
  const ctx = c.getContext('2d')!
  const { mask, stats } = score(level, answers)
  const gold = '#f6d395',
    white = '#f9f5eb'
  const draw = (word: string, x: number, y: number, sz: number, color = white) => {
    ctx.fillStyle = color
    ctx.font = '500 ' + sz + 'px "Helvetica Neue", "PingFang SC", "Microsoft YaHei", sans-serif'
    ctx.fillText(word, x, y)
  }
  ctx.fillStyle = '#0b0c0e'
  ctx.fillRect(0, 0, 1080, 1440)
  const planet = new Image()
  planet.src = './saturn.webp'
  await planet.decode()
  ctx.drawImage(planet, 335, 20, 855, 540)
  draw('星序   O R B I T', 72, 106, 34, gold)
  draw('我的人格偏好', 72, 252, 38)
  draw(mask, 65, 385, 120, gold)
  draw(types[mask]?.[0] ?? '偏好尚不明确', 72, 465, 43)
  const summary = types[mask]?.[1] ?? 'X 表示这一维度的两种偏好在本次答题中得分相同。'
  let line = '',
    y = 590
  for (const ch of summary) {
    if (line.length >= 26 && !/[，。、？]/.test(ch)) {
      draw(line, 72, y, 34)
      line = ''
      y += 55
    }
    line += ch
  }
  draw(line, 72, y, 34)
  stats.forEach(({ percent }, i) => {
    const a = axes[i],
      top = 842 + 124 * i
    draw(a.pair[0] + ' ' + a.labels[0] + '   ' + (100 - percent) + '%', 72, top, 32, gold)
    ctx.textAlign = 'center'
    draw(a.name, 540, top, 29, '#b7b6b1')
    ctx.textAlign = 'right'
    draw(percent + '%   ' + a.labels[1] + ' ' + a.pair[1], 1008, top, 32, gold)
    ctx.textAlign = 'left'
    ctx.fillStyle = '#795c38'
    ctx.fillRect(77, top + 32, 926, 5)
    ctx.fillStyle = gold
    ctx.beginPath()
    ctx.arc(77 + 9.26 * percent, top + 34, 13, 0, Math.PI * 2)
    ctx.fill()
  })
  draw(answers.length + ' 题   /   荣格四维自测   ·   仅供自我探索', 72, 1372, 27, '#aeaba4')
  const link = document.createElement('a')
  link.download = 'Orbit-' + mask + '.png'
  link.href = c.toDataURL('image/png')
  link.click()
}
