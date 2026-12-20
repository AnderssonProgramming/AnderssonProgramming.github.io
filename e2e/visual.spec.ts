import { test, expect, revealAll, settle } from './fixtures'

// Visual regression. Baselines live next to this file, one set per OS:
//   npm run test:visual -- --update-snapshots   (after an intended visual change)
// Linux (CI) baselines come from the "Update visual baselines" workflow.

test.describe('@visual', () => {
  for (const scheme of ['dark', 'light'] as const) {
    test(`hero (${scheme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme })
      // the splat's poster, not live WebGL: GPU output differs between machines
      await page.goto('/?splat=off&scene=off')
      await settle(page)
      await expect(page).toHaveScreenshot(`hero-${scheme}.png`)
    })
  }

  test('experience timeline (dark)', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    await page.goto('/')
    await revealAll(page)
    await settle(page)
    // first two entries cover both desktop sides; mobile shows the stacked layout
    const items = page.locator('#experience ol > li')
    await items.nth(1).scrollIntoViewIfNeeded()
    await expect(items.nth(0)).toHaveScreenshot('timeline-entry-1.png')
    await expect(items.nth(1)).toHaveScreenshot('timeline-entry-2.png')
  })

  test('case study header (dark)', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    await page.goto('/projects/compass-agentic-harness/')
    await settle(page)
    await expect(page).toHaveScreenshot('case-study-compass.png')
  })
})
