import AxeBuilder from '@axe-core/playwright'
import { test, expect, profile, settle } from './fixtures'
import { normaliseTag } from '../src/data/projectGraph'

// The 3D project map (src/components/ProjectMap.tsx): a view of the projects section

async function openMap(page: import('@playwright/test').Page) {
  await page.goto('/')
  const section = page.locator('#projects')
  await section.scrollIntoViewIfNeeded()
  await section.getByRole('button', { name: '3D map' }).click()
  const map = page.getByRole('group', { name: 'Project map' })
  await map.scrollIntoViewIfNeeded()
  return { section, map }
}

test.describe('project map', () => {
  test.beforeEach(({ isMobile }) => {
    test.skip(isMobile, 'phones keep the grid')
  })

  test('every project is a link; shared technologies are buttons', async ({ page }) => {
    const { section, map } = await openMap(page)
    await expect(section.getByRole('button', { name: '3D map' })).toHaveAttribute('aria-pressed', 'true')
    // the category filters belong to the grid
    await expect(section.getByRole('button', { name: 'Featured' })).toHaveCount(0)
    await expect(map.locator('[data-node="project"]')).toHaveCount(profile.projects.length)
    for (const p of profile.projects) {
      const node = map.locator('[data-node="project"]', { hasText: p.title.split(' | ')[0] }).first()
      if (p.caseStudy) await expect(node).toHaveAttribute('href', `/projects/${p.id}/`)
      else await expect(node).toHaveAttribute('href', p.links[0].url)
    }
    await expect(map.getByRole('button', { name: 'TypeScript' })).toBeVisible()
  })

  test('focusing a technology lights up exactly the projects that use it', async ({ page }) => {
    const { map } = await openMap(page)
    const users = profile.projects.filter((p) => p.tags.some((t) => normaliseTag(t) === 'TypeScript')).length
    await map.getByRole('button', { name: 'TypeScript' }).focus()
    await expect(map.locator('[data-node="project"][data-state="linked"]')).toHaveCount(users)
    await expect(map.getByRole('button', { name: 'TypeScript' })).toHaveAttribute('data-state', 'active')

    // a click pins it, so it stays lit after focus moves on
    await map.getByRole('button', { name: 'TypeScript' }).click()
    await expect(map.getByRole('button', { name: 'TypeScript' })).toHaveAttribute('aria-pressed', 'true')
    await page.mouse.move(5, 5)
    await page.locator('body').focus()
    await expect(map.locator('[data-node="project"][data-state="linked"]')).toHaveCount(users)
  })

  test('a case-study node opens its case study', async ({ page }) => {
    const { map } = await openMap(page)
    await map.locator('[data-node="project"][href="/projects/compass-agentic-harness/"]').click()
    await expect(page).toHaveURL(/\/projects\/compass-agentic-harness\/$/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Compass')
  })

  test('turns on its own, unless reduced motion is preferred', async ({ page }) => {
    const transformOf = () => page.locator('[data-node="tech"]').first().evaluate((el) => (el as HTMLElement).style.transform)
    // the suite runs with reduced motion
    await openMap(page)
    const before = await transformOf()
    await page.waitForTimeout(800)
    expect(await transformOf()).toBe(before)

    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await openMap(page)
    await page.mouse.move(5, 5) // not hovering the map
    const start = await transformOf()
    await expect.poll(transformOf).not.toBe(start)
  })

  test('drag turns it', async ({ page }) => {
    const { map } = await openMap(page)
    const box = (await map.boundingBox())!
    const transformOf = () => page.locator('[data-node="tech"]').first().evaluate((el) => (el as HTMLElement).style.transform)
    const before = await transformOf()
    // grab an empty corner, not a node
    await page.mouse.move(box.x + 12, box.y + 12)
    await page.mouse.down()
    await page.mouse.move(box.x + 212, box.y + 40, { steps: 8 })
    await page.mouse.up()
    expect(await transformOf()).not.toBe(before)
  })

  for (const scheme of ['dark', 'light'] as const) {
    test(`no accessibility violations (${scheme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme })
      await openMap(page)
      await settle(page)
      const { violations } = await new AxeBuilder({ page })
        .include('#projects')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
        .analyze()
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([])
    })
  }
})

test('phones get no map toggle', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'phone layout')
  await page.goto('/')
  await expect(page.locator('#projects').getByRole('button', { name: '3D map' })).toBeHidden()
})
