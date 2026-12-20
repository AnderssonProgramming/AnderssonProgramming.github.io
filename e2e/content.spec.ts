import { test, expect, profile, revealAll } from './fixtures'

// The page must show what profile.json says: this is what keeps both sites in agreement.

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test('hero shows the name and the shared headline', async ({ page }) => {
  await expect(page).toHaveTitle(/Andersson Sánchez/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/Andersson David\s*Sánchez Méndez/i)
  // the roles rotate visually; all of them are always in the text for screen readers
  for (const role of profile.headline) await expect(page.locator('#top')).toContainText(role)
})

test('every section is reachable', async ({ page }) => {
  for (const id of ['about', 'experience', 'coursework', 'projects', 'certifications']) {
    const section = page.locator(`section#${id}`)
    await section.scrollIntoViewIfNeeded()
    await expect(section.getByRole('heading', { level: 2 })).toBeVisible()
  }
})

test('timeline lists every experience entry with formatted dates', async ({ page }) => {
  const items = page.locator('#experience ol > li')
  await expect(items).toHaveCount(profile.experience.length)

  const current = profile.experience.find((e) => e.id === 'accenture')!
  const first = items.first()
  await expect(first).toContainText(current.title)
  await expect(first).toContainText(current.org)
  await expect(first).toContainText('Jul 2026 – Present')
  await expect(first).toContainText('Current')

  const milestone = items.filter({ hasText: 'NASA Space Apps Challenge 2025' })
  await expect(milestone).toContainText('Sep 2025 – Oct 2025')
  await expect(milestone).toContainText('Milestone')
})

test('role count is derived from the timeline', async ({ page }) => {
  const roles = profile.experience.filter((e) => !e.milestone).length
  const stat = page.locator('#about').getByText('Professional & Academic Roles').locator('..')
  await stat.scrollIntoViewIfNeeded()
  await expect(stat).toContainText(String(roles))
  await expect(page.locator('#about')).toContainText(`Top ${profile.achievements.nasaSpaceApps.rank}`)
})

test('project filters show the matching projects', async ({ page }) => {
  const section = page.locator('#projects')
  await section.scrollIntoViewIfNeeded()
  const cards = section.locator('h3')

  await expect(section.getByRole('button', { name: 'All Projects' })).toHaveAttribute('aria-pressed', 'true')
  await expect(cards).toHaveCount(profile.projects.length)

  const security = profile.projects.filter((p) => p.category === 'security')
  await section.getByRole('button', { name: 'Security' }).click()
  await expect(section.getByRole('button', { name: 'Security' })).toHaveAttribute('aria-pressed', 'true')
  await expect(cards).toHaveCount(security.length)
  for (const p of security) await expect(section.getByRole('heading', { name: p.title })).toBeVisible()
})

test('CVs, profile.json and the athlete-site link are served', async ({ page, request }) => {
  // the navbar CV menu is the only way to the CVs
  await page.getByTestId('cv-menu-button').click()
  for (const name of [/Professional CV/, /ATS-friendly CV/i]) {
    const href = await page.getByRole('menuitem', { name }).getAttribute('href')
    const res = await request.get(href!)
    expect(res.status(), href!).toBe(200)
    expect(res.headers()['content-type']).toContain('pdf')
  }

  const published = await request.get('/profile.json')
  expect(published.ok()).toBe(true)
  expect(await published.json()).toEqual(profile)

  await expect(page.getByRole('link', { name: /Off the clock/ })).toHaveAttribute('href', '/my-profile-mvp/')
})

test('all images load and new-tab links are safe', async ({ page }) => {
  await revealAll(page)
  // lazy images only load near the viewport: load them all, then check each one decoded
  const broken = await page.locator('img').evaluateAll(async (imgs) => {
    const list = imgs as HTMLImageElement[]
    list.forEach((i) => (i.loading = 'eager'))
    await Promise.all(list.map((i) => i.decode().catch(() => undefined)))
    return list.filter((i) => i.naturalWidth === 0).map((i) => i.src)
  })
  expect(broken).toEqual([])

  const unsafe = await page.locator('a[target="_blank"]').evaluateAll((links) =>
    links.filter((a) => !/noopener|noreferrer/.test(a.getAttribute('rel') ?? '')).map((a) => a.getAttribute('href')),
  )
  expect(unsafe).toEqual([])
})

// toBeVisible() counts opacity 0 as visible, so check that each heading's entrance animation
// actually ran. (Proportional thresholds on tall sections once left the projects header invisible.)
test('section headings fade in, however tall the section', async ({ page }) => {
  for (const id of ['about', 'experience', 'coursework', 'projects', 'certifications']) {
    const heading = page.locator(`section#${id} h2`).first()
    await heading.evaluate((el) => el.scrollIntoView({ block: 'center' }))
    await expect.poll(() => heading.evaluate((el) => {
      // the heading or any animated ancestor may hold the opacity
      let o = 1
      for (let n: Element | null = el; n; n = n.parentElement) o *= Number(getComputedStyle(n).opacity)
      return o
    }), { message: `#${id} heading opacity` }).toBe(1)
  }
})
