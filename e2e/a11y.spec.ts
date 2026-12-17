import AxeBuilder from '@axe-core/playwright'
import { test, expect, revealAll, settle } from './fixtures'

// WCAG 2.1 A + AA plus axe best practices (landmarks, heading order...), whole page, both themes.
for (const scheme of ['dark', 'light'] as const) {
  test(`no WCAG 2.1 AA or best-practice violations (${scheme})`, async ({ page }) => {
    test.setTimeout(60_000) // a long page, scrolled end to end
    await page.emulateMedia({ colorScheme: scheme })
    await page.goto('/')
    await revealAll(page)
    await settle(page) // measure contrast after entrance fades finish, not during them

    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
      .analyze()

    const summary = violations.map((v) => ({
      rule: v.id,
      impact: v.impact,
      help: v.help,
      targets: v.nodes.slice(0, 5).map((n) => n.target.join(' ')),
    }))
    expect(summary).toEqual([])
  })
}
