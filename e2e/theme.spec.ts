import { test, expect } from './fixtures'

const INK = 'rgb(7, 7, 10)' // --brand-ink
const PAPER_50 = 'rgb(250, 248, 245)' // --brand-neutral-50

test('follows the OS setting when there is no saved choice', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  await expect(page.locator('html')).toHaveClass(/\blight\b/)

  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/')
  await expect(page.locator('html')).toHaveClass(/\bdark\b/)
})

test('theme is painted before any app JavaScript runs (no flash)', async ({ page, pageErrors }) => {
  // Block the React bundle: only the inline script in index.html can set the theme
  await page.route('**/assets/*.js', (route) => route.abort())
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  await expect(page.locator('html')).toHaveClass(/\blight\b/)
  await expect(page.locator('body')).toHaveCSS('background-color', PAPER_50)
  pageErrors.length = 0 // the blocked bundle logs a load error on purpose
})

test('a toggled choice is saved and wins over the OS', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  await page.getByRole('button', { name: 'Switch to dark mode' }).click()
  await expect(page.locator('html')).toHaveClass(/\bdark\b/)
  expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('dark')

  await page.reload()
  await expect(page.locator('html')).toHaveClass(/\bdark\b/)
  await expect(page.locator('body')).toHaveCSS('background-color', INK)
})
