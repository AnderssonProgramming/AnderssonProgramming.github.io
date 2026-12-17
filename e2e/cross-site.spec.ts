import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { test, expect } from './fixtures'

// Both sites served from one origin, like GitHub Pages (scripts/serve-sites.mjs on :4175).
// Needs the athlete site built: ../my-profile-mvp/dist locally, SIBLING_DIST in CI.
const SITES = 'http://localhost:4175'
const athleteBuilt = existsSync(resolve(process.env.SIBLING_DIST ?? '../my-profile-mvp/dist', 'index.html'))

interface Reveal {
  viewTransition: boolean
  mode: string | null
  groups: string[]
  /** the app was already rendered when the page was revealed (render-blocking arrival) */
  filled: boolean
}

declare global {
  interface Window {
    __reveal?: Reveal
  }
}

// The athlete site is heavy (WebGL); run these one at a time, with room to load
test.describe.configure({ mode: 'serial', timeout: 60_000 })

test.describe('cross-site view transitions', () => {
  test.skip(!athleteBuilt, 'athlete site not built: run npm run build in ../my-profile-mvp')
  test.use({ reducedMotion: 'no-preference' })

  test.beforeEach(async ({ page, isMobile }) => {
    test.skip(isMobile, 'same code path on phones; one run is enough')
    // Record, on every page, whether it was revealed by a view transition and which
    // named groups the browser animated (a group exists only if both pages had the name)
    await page.addInitScript(() => {
      addEventListener('pagereveal', (e) => {
        const vt = (e as Event & { viewTransition?: ViewTransition | null }).viewTransition
        const filled = (document.getElementById('root')?.childElementCount ?? 0) > 0
        requestAnimationFrame(() => {
          window.__reveal = {
            viewTransition: !!vt,
            filled,
            mode: document.documentElement.dataset.vt ?? null,
            groups: document
              .getAnimations()
              .map((a) => (a.effect as KeyframeEffect | null)?.pseudoElement ?? '')
              .filter((p) => p.startsWith('::view-transition-group('))
              .map((p) => p.slice('::view-transition-group('.length, -1)),
          }
        })
      })
    })
  })

  const reveal = (page: import('@playwright/test').Page) =>
    expect.poll(() => page.evaluate(() => window.__reveal ?? null), { timeout: 20_000 }).not.toBeNull().then(() => page.evaluate(() => window.__reveal!))

  test('portfolio → athlete site: circle reveal, no loader', async ({ page }) => {
    await page.goto(`${SITES}/`)
    await page.getByRole('link', { name: /Off the clock/ }).click()
    await expect(page).toHaveURL(`${SITES}/my-profile-mvp/`, { timeout: 20_000 })
    const r = await reveal(page)
    expect(r.viewTransition).toBe(true)
    expect(r.filled).toBe(true)
    expect(r.mode).toBe('reveal')
    await expect(page.locator('.loader')).toHaveCount(0)
  })

  test('athlete site → portfolio: circle reveal and the logo morphs', async ({ page }) => {
    await page.goto(`${SITES}/my-profile-mvp/`)
    await page.evaluate(() => sessionStorage.setItem('warmed-up', '1'))
    await page.reload()
    const contact = page.locator('#contact')
    await contact.scrollIntoViewIfNeeded()
    await contact.getByRole('link', { name: /Portfolio/ }).click()
    await expect(page).toHaveURL(`${SITES}/`, { timeout: 20_000 })
    const r = await reveal(page)
    expect(r.viewTransition).toBe(true)
    expect(r.filled).toBe(true)
    expect(r.mode).toBe('reveal')
    expect(r.groups).toContain('site-logo')
  })

  test('a play card morphs into its case study', async ({ page }) => {
    await page.goto(`${SITES}/my-profile-mvp/`)
    await page.evaluate(() => sessionStorage.setItem('warmed-up', '1'))
    await page.reload()
    const play = page.locator('#projects a.play').first()
    await play.scrollIntoViewIfNeeded()
    const href = await play.getAttribute('href')
    const id = href!.match(/\/projects\/([^/]+)\/$/)![1]
    await play.click()
    await expect(page).toHaveURL(new RegExp(`/projects/${id}/$`), { timeout: 20_000 })
    const r = await reveal(page)
    expect(r.viewTransition).toBe(true)
    expect(r.filled).toBe(true)
    expect(r.mode).toBeNull() // morph links skip the circle
    expect(r.groups).toContain(`cover-${id}`)
  })
})

test('reduced motion: ordinary navigation between the sites', async ({ page, isMobile }) => {
  test.skip(!athleteBuilt || isMobile, 'needs the athlete build; desktop only')
  await page.addInitScript(() => {
    addEventListener('pagereveal', (e) => {
      window.__reveal = { viewTransition: !!(e as Event & { viewTransition?: unknown }).viewTransition, mode: null, groups: [], filled: false }
    })
  })
  await page.goto(`${SITES}/`)
  await page.getByRole('link', { name: /Off the clock/ }).click()
  await expect(page).toHaveURL(`${SITES}/my-profile-mvp/`, { timeout: 20_000 })
  await expect.poll(() => page.evaluate(() => window.__reveal?.viewTransition), { timeout: 20_000 }).toBe(false)
})
