import { test, expect } from './fixtures'

// The hero splat (src/components/SplatHero.tsx). The tier depends on the machine's GPU, so
// every test forces one with ?splat=.

const frames = (page: import('@playwright/test').Page) =>
  page.locator('canvas[data-splat]').evaluate((c) => Number((c as HTMLCanvasElement).dataset.frames ?? 0))

test.describe('hero splat', () => {
  test.beforeEach(({ isMobile }) => {
    test.skip(isMobile, 'wide screens only')
  })

  test('weak GPU: shows the poster, no WebGL', async ({ page }) => {
    await page.goto('/?splat=off')
    const poster = page.locator('img[data-splat="poster"]')
    await expect(poster).toBeVisible()
    await expect.poll(() => poster.evaluate((i) => (i as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
    await expect(page.locator('canvas[data-splat]')).toHaveCount(0)
  })

  test('still tier draws one frame that is not blank', async ({ page }) => {
    await page.goto('/?splat=still')
    const canvas = page.locator('canvas[data-splat="still"]')
    await expect(canvas).toHaveAttribute('data-frames', '1')
    const lit = await canvas.evaluate((c) => {
      const src = c as HTMLCanvasElement
      const probe = document.createElement('canvas')
      probe.width = 120
      probe.height = 220
      const g = probe.getContext('2d')!
      g.drawImage(src, 0, 0, probe.width, probe.height)
      const px = g.getImageData(0, 0, probe.width, probe.height).data
      let n = 0
      for (let i = 3; i < px.length; i += 4) if (px[i] > 8) n++
      return n / (px.length / 4)
    })
    // the figure covers part of the box, not none of it and not all of it
    expect(lit).toBeGreaterThan(0.03)
    expect(lit).toBeLessThan(0.6)
    await page.waitForTimeout(500)
    expect(await frames(page)).toBe(1)
  })

  test('live tier animates, and stops when scrolled away', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await page.goto('/?splat=high')
    await expect.poll(() => frames(page), { timeout: 10_000 }).toBeGreaterThanOrEqual(30)
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2))
    await expect(page.locator('canvas[data-splat]')).toHaveAttribute('data-running', 'false')
    const paused = await frames(page)
    await page.waitForTimeout(1500)
    expect(await frames(page)).toBe(paused)
  })

  test('hidden below 1360px', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/?splat=high')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.locator('[data-splat]')).toHaveCount(0)
  })
})
