import { test as base, expect, type Page } from '@playwright/test'
import profile from '../src/content/profile.json' with { type: 'json' }

/**
 * Every test fails if the page logs a console error or throws, so regressions that only
 * show up in DevTools are caught too.
 */
export const test = base.extend<{ pageErrors: string[] }>({
  pageErrors: [
    async ({ page }, use) => {
      // Live GitHub stats: answer locally so tests are deterministic and never hit the
      // unauthenticated rate limit (60 requests/hour)
      await page.route('https://api.github.com/users/**', (route) =>
        route.fulfill({ json: { public_repos: 84, followers: 294 } }),
      )
      const errors: string[] = []
      page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))
      page.on('console', (m) => {
        if (m.type() === 'error') errors.push(`console.error: ${m.text()}`)
      })
      await use(errors)
      expect(errors, 'console errors / uncaught exceptions').toEqual([])
    },
    { auto: true },
  ],
})

/** Scrolls through the page so every reveal-on-scroll section renders (they play once). */
export async function revealAll(page: Page) {
  await page.evaluate(async () => {
    const step = Math.max(200, Math.floor(window.innerHeight * 0.6))
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 60))
    }
    window.scrollTo(0, 0)
  })
  // let entrance animations settle
  await page.waitForTimeout(800)
}

/**
 * Waits until the page is visually settled: fonts loaded, images decoded, and entrance
 * animations finished (endless loops like the marquee are ignored).
 */
export async function settle(page: Page) {
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all([...document.images].filter((i) => i.loading !== 'lazy').map((i) => i.decode().catch(() => undefined)))
  })
  await page.waitForFunction(() =>
    document.getAnimations().every((a) => a.playState !== 'running' || a.effect?.getTiming().iterations === Infinity),
  )
}

export const isMobile = (page: Page) => (page.viewportSize()?.width ?? 1440) < 768

export { expect, profile }
