import { test, expect, revealAll } from './fixtures'

// Nothing may stick out sideways at any common width, in either language (Spanish runs longer).

const WIDTHS = [320, 375, 414, 768, 1024, 1280, 1440, 1920]

for (const lang of ['en', 'es']) {
  test(`no horizontal overflow from 320px to 1920px (${lang})`, async ({ page, isMobile }) => {
    test.skip(isMobile, 'widths are set explicitly; run once')
    test.setTimeout(90_000)
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 })
      for (const path of ['/', '/projects/eci-centauri/']) {
        await page.goto(`${path}?lang=${lang}`)
        await revealAll(page)
        const overflow = await page.evaluate(() => {
          const doc = document.documentElement
          const wide = [...document.querySelectorAll<HTMLElement>('body *')]
            .filter((el) => {
              const r = el.getBoundingClientRect()
              // ignore clipped decoration (marquee track, canvases) and visually hidden text
              return r.width > 0 && r.right > doc.clientWidth + 1 && !el.closest('[aria-hidden="true"], .sr-only, canvas')
            })
            .slice(0, 3)
            .map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].slice(0, 3).join('.')}`)
          return { scroll: doc.scrollWidth - doc.clientWidth, wide }
        })
        expect(overflow.scroll, `${path} at ${width}px`).toBeLessThanOrEqual(0)
        expect(overflow.wide, `${path} at ${width}px`).toEqual([])
      }
    }
  })
}
