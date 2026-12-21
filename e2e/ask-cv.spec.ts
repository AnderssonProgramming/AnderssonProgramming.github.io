import AxeBuilder from '@axe-core/playwright'
import type { Page, Route } from '@playwright/test'
import { test, expect, settle } from './fixtures'

/*
 * The chat widget against a mocked worker. The real worker (worker/) is covered by unit
 * tests (tests/askCv.test.ts); these check the widget's side of the NDJSON protocol.
 */

declare global {
  interface Window {
    __askCvUrl?: string
  }
}

const ENDPOINT = 'https://ask-cv.test/chat'
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type' }

const ndjson = (...events: object[]) => events.map((e) => JSON.stringify(e)).join('\n') + '\n'

async function enable(page: Page, handler: (route: Route) => Promise<void> | void, path = '/') {
  await page.addInitScript((url) => {
    window.__askCvUrl = url
  }, ENDPOINT)
  await page.route(ENDPOINT, (route) =>
    route.request().method() === 'OPTIONS' ? route.fulfill({ status: 204, headers: CORS }) : handler(route),
  )
  await page.goto(path)
}

const launcher = (page: Page) => page.getByRole('button', { name: 'Ask my CV' })
const dialog = (page: Page) => page.getByRole('dialog', { name: 'Ask my CV' })
const answers = (page: Page) => dialog(page).locator('[data-role="assistant"]')

test('hidden unless an endpoint is configured', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('navigation').first()).toBeVisible()
  await expect(launcher(page)).toHaveCount(0)
})

test('asks, streams the answer and keeps the conversation', async ({ page }) => {
  const bodies: { messages: { role: string; content: string }[] }[] = []
  await enable(page, async (route) => {
    bodies.push(route.request().postDataJSON())
    const n = bodies.length
    await route.fulfill({
      headers: { ...CORS, 'Content-Type': 'application/x-ndjson' },
      body: ndjson({ text: `Answer ${n}, ` }, { text: 'from the CV.' }, { done: true, stop: 'end_turn' }),
    })
  })

  await launcher(page).click()
  await expect(dialog(page)).toBeVisible()
  await expect(page.getByLabel('Your question')).toBeFocused()

  await dialog(page).getByRole('button', { name: 'Which projects use Spring Boot?' }).click()
  await expect(answers(page).last()).toHaveText('Assistant: Answer 1, from the CV.')
  await expect(dialog(page).getByRole('status')).toHaveText('Answer 1, from the CV.')
  expect(bodies[0]).toEqual({ messages: [{ role: 'user', content: 'Which projects use Spring Boot?' }] })

  await page.getByLabel('Your question').fill('And the most recent one?')
  await page.getByLabel('Your question').press('Enter')
  await expect(answers(page).last()).toHaveText('Assistant: Answer 2, from the CV.')
  expect(bodies[1].messages.map((m) => m.role)).toEqual(['user', 'assistant', 'user'])
  expect(bodies[1].messages[1].content).toBe('Answer 1, from the CV.')
})

test('explains failures without breaking the conversation', async ({ page, pageErrors }) => {
  let call = 0
  await enable(page, async (route) => {
    call++
    if (call === 1) {
      await route.fulfill({ status: 429, headers: CORS, json: { error: 'Too many questions for now. Please try again shortly.' } })
    } else if (call === 2) {
      await route.fulfill({ status: 500, headers: CORS, json: { error: 'internal detail the visitor should not see' } })
    } else {
      await route.fulfill({
        headers: { ...CORS, 'Content-Type': 'application/x-ndjson' },
        body: ndjson({ text: 'Partial' }, { error: 'The assistant is busy right now. Please try again in a minute.' }),
      })
    }
  })
  await launcher(page).click()
  const input = page.getByLabel('Your question')

  await input.fill('First?')
  await input.press('Enter')
  await expect(answers(page).last()).toContainText('Too many questions for now')

  await input.fill('Second?')
  await input.press('Enter')
  await expect(answers(page).last()).toContainText('unavailable right now')
  await expect(answers(page).last()).not.toContainText('internal detail')

  await input.fill('Third?')
  await input.press('Enter')
  await expect(answers(page).last()).toContainText('Partial')
  await expect(answers(page).last()).toContainText('busy right now')

  // Chrome logs the 429 and 500 responses as console errors; those are the point of this test
  const unexpected = pageErrors.filter((e) => !/status of (429|500)/.test(e))
  pageErrors.splice(0, pageErrors.length, ...unexpected)
})

test('Escape closes the panel and returns focus to the launcher', async ({ page }) => {
  await enable(page, (route) => route.abort())
  await launcher(page).click()
  await expect(dialog(page)).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog(page)).toHaveCount(0)
  await expect(launcher(page)).toBeFocused()
  await expect(launcher(page)).toHaveAttribute('aria-expanded', 'false')
})

for (const scheme of ['dark', 'light'] as const) {
  test(`no accessibility violations (${scheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme })
    await enable(page, (route) =>
      route.fulfill({
        headers: { ...CORS, 'Content-Type': 'application/x-ndjson' },
        body: ndjson({ text: 'He works at Accenture as a QA associate.' }, { done: true, stop: 'end_turn' }),
      }),
    )
    await launcher(page).click()
    await dialog(page).getByRole('button', { name: 'What does he do at Accenture?' }).click()
    await expect(answers(page).last()).toContainText('Accenture as a QA')
    await settle(page)
    const { violations } = await new AxeBuilder({ page })
      .include('#ask-cv-panel')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
      .analyze()
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([])
  })
}

// Real visitors have smooth scrolling on (the suite defaults to reduced motion, which turns it off)
test('the panel stays below the navbar and its answers scroll with the mouse wheel', async ({ page, isMobile }) => {
  test.skip(isMobile, 'mouse wheel')
  test.setTimeout(60_000)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.setViewportSize({ width: 1366, height: 620 })
  const long = Array.from({ length: 40 }, (_, i) => `Line ${i + 1} of a long answer.`).join('\n')
  await enable(page, (route) =>
    route.fulfill({ headers: { ...CORS, 'Content-Type': 'application/x-ndjson' }, body: ndjson({ text: long }, { done: true, stop: 'end_turn' }) }),
    '/?scene=off',
  )
  await launcher(page).click()
  await dialog(page).getByRole('button', { name: 'Which projects use Spring Boot?' }).click()
  await expect(answers(page).last()).toContainText('Line 40')

  const nav = await page.locator('header').first().boundingBox()
  const panel = await dialog(page).boundingBox()
  expect(panel!.y).toBeGreaterThanOrEqual(nav!.y + nav!.height)

  const list = dialog(page).getByRole('list', { name: 'Conversation' })
  await list.evaluate((el) => (el.scrollTop = 0))
  const pageY = await page.evaluate(() => scrollY)
  await list.hover()
  await page.mouse.wheel(0, 400)
  await expect.poll(() => list.evaluate((el) => el.scrollTop)).toBeGreaterThan(100)
  expect(await page.evaluate(() => scrollY)).toBe(pageY)
})
