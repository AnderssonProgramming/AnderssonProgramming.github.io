import AxeBuilder from '@axe-core/playwright'
import content from '../src/content/case-studies.json' with { type: 'json' }
import { test, expect, profile, settle } from './fixtures'

const name = (id: string) => profile.projects.find((p) => p.id === id)!.title.split(' | ')[0]

for (const cs of content.caseStudies) {
  test(`case study renders: ${cs.id}`, async ({ page }) => {
    await page.goto(`/projects/${cs.id}/`)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(name(cs.id), { ignoreCase: true })
    await expect(page).toHaveTitle(`${name(cs.id)}: case study · Andersson Sánchez`)
    await expect(page.getByText(cs.summary)).toBeVisible()
    for (const s of ['The problem', 'What I built', 'Decisions', 'Outcome']) {
      await expect(page.getByRole('heading', { level: 2, name: s })).toBeAttached()
    }
    // the architecture diagram lists every step
    for (const lane of cs.diagram.lanes) for (const step of lane.steps) {
      await expect(page.locator('figure').getByText(step.label, { exact: true }).first()).toBeAttached()
    }
  })
}

test('static HTML per case study carries its own share tags', async ({ request }) => {
  for (const cs of content.caseStudies) {
    const res = await request.get(`/projects/${cs.id}/`)
    expect(res.status()).toBe(200)
    const html = await res.text()
    expect(html).toContain(`<title>${name(cs.id)}: case study · Andersson Sánchez</title>`)
    expect(html).toContain(`<link rel="canonical" href="https://anderssonprogramming.github.io/projects/${cs.id}/"`)
    expect(html).toContain('<meta property="og:type" content="article"')
  }
  const sitemap = await (await request.get('/sitemap.xml')).text()
  for (const cs of content.caseStudies) expect(sitemap).toContain(`/projects/${cs.id}/</loc>`)
})

test('card → case study → back to the projects section', async ({ page }) => {
  await page.goto('/')
  const projects = page.locator('#projects')
  await projects.scrollIntoViewIfNeeded()
  await projects.getByRole('link', { name: 'Case study' }).first().click()
  await expect(page).toHaveURL(/\/projects\/eci-centauri\/$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/ECI-Centauri/i)

  await page.getByRole('button', { name: 'All projects' }).click()
  await expect(page).toHaveURL(/\/$/)
  await expect(page.locator('#projects h2')).toBeInViewport()
})

test('pager walks through every case study and wraps around', async ({ page }) => {
  await page.goto(`/projects/${content.caseStudies[0].id}/`)
  for (const next of [...content.caseStudies.slice(1), content.caseStudies[0]]) {
    await page.getByRole('navigation', { name: 'More case studies' }).getByRole('link', { name: /Next/ }).click()
    await expect(page).toHaveURL(new RegExp(`/projects/${next.id}/$`))
  }
})

test('navbar section links work from a case study', async ({ page, isMobile }) => {
  test.skip(isMobile, 'section links are behind the menu button on phones')
  await page.goto('/projects/rag-langchain/')
  await page.getByRole('navigation').first().getByRole('button', { name: 'About' }).click()
  await expect(page).toHaveURL(/\/$/)
  await expect(page.locator('#about h2')).toBeInViewport()
})

test('unknown project shows the not-found page', async ({ page }) => {
  await page.goto('/projects/does-not-exist/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/out of bounds/i)
  await page.getByRole('link', { name: 'Back to the portfolio' }).click()
  await expect(page).toHaveURL(/\/$/)
})

test('YouTube loads only when asked', async ({ page }) => {
  const youtube: string[] = []
  page.on('request', (r) => {
    if (/youtube|ytimg/.test(r.url())) youtube.push(r.url())
  })
  await page.goto('/projects/eci-centauri/')
  await expect(page.getByRole('button', { name: /Play: ECI Centauri demo video/ })).toBeVisible()
  await expect(page.locator('iframe')).toHaveCount(0)
  expect(youtube).toEqual([])
})

for (const scheme of ['dark', 'light'] as const) {
  test(`case studies have no axe violations (${scheme})`, async ({ page }) => {
    test.setTimeout(60_000)
    await page.emulateMedia({ colorScheme: scheme })
    // one page with a screenshot, one with only a diagram
    for (const id of ['compass-agentic-harness', 'agentic-security-auditor']) {
      await page.goto(`/projects/${id}/`)
      await settle(page) // measure contrast after the header fade-in, not during it
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
        .analyze()
      expect(violations.map((v) => `${id}: ${v.id} ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3)}`)).toEqual([])
    }
  })
}
