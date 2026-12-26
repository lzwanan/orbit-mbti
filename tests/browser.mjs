import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { levels } from '../src/questions.ts'
import { mkdirSync } from 'node:fs'
mkdirSync('.qa', { recursive: true })
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' })
const base = process.env.ORBIT_URL || 'http://127.0.0.1:5173/'
const errors = []
try {
  const page = await browser.newPage({ reducedMotion: 'reduce', viewport: { width: 390, height: 844 } })
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('requestfailed', (r) => {
    if (!r.failure()?.errorText.includes('ABORTED')) errors.push(r.url())
  })
  page.setDefaultTimeout(5000)
  const text = (t) => page.getByText(t, { exact: true })
  const snap = async (name) => page.screenshot({ path: '.qa/' + name + '.png', fullPage: true })
  await page.goto(base)
  await text('开始测试').click()
  await page.locator('.mode-item').first().click()
  await text('第 1 题').waitFor()
  await page.getByRole('button', { name: '完全偏左' }).click()
  await text('第 2 题').waitFor()
  await text('上一题').click()
  await page.locator('.choice[aria-pressed=true]').waitFor()
  await page.keyboard.press('3')
  await text('第 2 题').waitFor()
  await text('暂停退出').click()
  await text('继续测试').waitFor()
  await page.reload()
  await text('继续测试').click()
  await text('第 2 题').waitFor()
  await text('答题卡').click()
  await page.locator('.sheet button').first().click()
  for (let level = 0; level < 3; level++) {
    const start = levels[level - 1]?.items.length || 0
    const items = levels[level].items
    for (let i = start; i < items.length; i++) {
      await text('第 ' + (i + 1) + ' 题').waitFor()
      await page.keyboard.press('INTJ'.includes(items[i][1]) ? '5' : '1')
    }
    await text('生成报告').click()
    await text('INTJ').waitFor()
    console.log('OK report', level, items.length)
    if (!level) await snap('mobile-report')
    if (level < 2) await page.getByText(/补答 \d+ 题/).click()
  }
  await text('换个场景，会有变化吗？').waitFor()
  const poster = page.waitForEvent('download')
  await text('保存海报').click()
  await (await poster).saveAs('.qa/poster.png')
  await page.setViewportSize({ width: 1280, height: 800 })
  await snap('full-report')
  await page.getByLabel('测试记录').click()
  await page.locator('.record').first().waitFor()
  assert.equal(await page.locator('.record').count(), 3)
  await page.getByLabel('删除').first().click()
  await text('确认删除').click()
  assert.equal(await page.locator('.record').count(), 2)
  await text('人格图鉴').click()
  await text('NT 分析家').click()
  assert.equal(await page.locator('.types button').count(), 4)
  await text('INTJ').click()
  await text('建筑师的工作方式').waitFor()
  await page.keyboard.press('Escape')
  await text('星座解析').click()
  await page.getByLabel('出生月').selectOption('1')
  await page.getByLabel('出生日').selectOption('31')
  await page.getByLabel('出生月').selectOption('2')
  assert.equal(await page.getByLabel('出生日').inputValue(), '')
  await page.getByLabel('出生日').selectOption('29')
  await text('查看星座').click()
  await text('水象星座').waitFor()
  await page.locator('.wheel button').first().click()
  await text('火象星座').waitFor()
  await text('人格测试').click()
  await text('测试说明').click()
  await text('怎么选？').waitFor()
  await page.keyboard.press('Escape')
  assert.deepEqual(errors, [])
  console.log('OK history, portrait, zodiac, about, export')
} finally {
  await browser.close()
}
