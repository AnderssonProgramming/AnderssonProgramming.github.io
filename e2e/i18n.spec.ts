import { test, expect, profile } from './fixtures'

// English and Spanish, one shared choice ('lang' in localStorage) for both sites.

test('defaults to English and switches to Spanish, remembering the choice', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { name: /About Me/ })).toBeAttached()

  const sw = page.getByRole('group', { name: 'Language' }).first()
  if (!(await sw.isVisible())) await page.getByRole('button', { name: 'Open menu' }).click()
  await page.getByRole('button', { name: 'Español' }).first().click()

  await expect(page.locator('html')).toHaveAttribute('lang', 'es')
  await expect(page.getByRole('button', { name: 'Español' }).first()).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('#experience')).toContainText('Actual')
  expect(await page.evaluate(() => localStorage.getItem('lang'))).toBe('es')

  // painted before any app JavaScript on the next visit
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang', 'es')
  await expect(page).toHaveTitle(/Andersson Sánchez/)
})

test('?lang=es wins, and Spanish dates use Spanish month names', async ({ page }) => {
  await page.goto('/?lang=es')
  await expect(page.locator('html')).toHaveAttribute('lang', 'es')
  const current = page.locator('#experience ol > li').first()
  await expect(current).toContainText(/jul 2026 – Presente/i)
})

test('a case study reads in Spanish', async ({ page }) => {
  await page.goto('/projects/eci-centauri/?lang=es')
  await expect(page.getByRole('heading', { level: 2, name: 'El problema' })).toBeAttached()
  await expect(page.getByRole('button', { name: /Todos los proyectos/ })).toBeVisible()
})

test('one way to the CV, one place for the social links', async ({ page }) => {
  await page.goto('/')
  // CV PDFs are linked only from the navbar menu
  const cvLinks = page.locator('a[href$=".pdf"]')
  await expect(cvLinks).toHaveCount(2)
  await expect(page.locator('[role="menu"] a[href$=".pdf"]')).toHaveCount(2)

  // email, GitHub profile and LinkedIn appear once each, all inside the contact footer
  for (const href of [`mailto:${profile.person.email}`, profile.links.github, profile.links.linkedin]) {
    await expect(page.locator(`a[href="${href}"]`), href).toHaveCount(1)
    await expect(page.locator(`#contact a[href="${href}"]`), href).toHaveCount(1)
  }
})

test('the footer shows Bogotá time and the build, not a "made with" line', async ({ page }) => {
  await page.goto('/')
  const footer = page.locator('#contact')
  await expect(footer.locator('time')).toHaveText(/\d{1,2}:\d{2}/)
  await expect(footer.getByRole('link', { name: /Build/ })).toHaveAttribute('href', /github\.com\/AnderssonProgramming\/AnderssonProgramming\.github\.io/)
  await expect(footer).not.toContainText(/Made with/i)
})

test('command palette: Ctrl+K opens it and Enter runs a command', async ({ page, isMobile }) => {
  test.skip(isMobile, 'keyboard shortcut')
  await page.goto('/')
  await page.keyboard.press('Control+k')
  const dialog = page.getByRole('dialog', { name: 'Command menu' })
  await expect(dialog).toBeVisible()
  await page.keyboard.type('certif')
  await expect(dialog.getByRole('option')).toHaveCount(1)
  await page.keyboard.press('Enter')
  await expect(dialog).toBeHidden()
  await expect(page.locator('#certifications')).toBeInViewport({ timeout: 5000 })
})

test('command palette: the list scrolls with the mouse wheel', async ({ page, isMobile }) => {
  test.skip(isMobile, 'mouse wheel')
  test.setTimeout(60_000)
  // smooth scrolling is on for real visitors; it must not swallow the wheel inside the dialog
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/?scene=off')
  await page.keyboard.press('Control+k')
  const list = page.getByRole('dialog', { name: 'Command menu' }).getByRole('listbox')
  await expect(list).toBeVisible()
  await list.hover()
  await page.mouse.wheel(0, 300)
  await expect.poll(() => list.evaluate((el) => el.scrollTop)).toBeGreaterThan(50)
})
