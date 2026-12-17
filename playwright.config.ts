import { defineConfig, devices } from '@playwright/test'

const PORT = 4173
const CI = !!process.env.CI

/**
 * Runs against the production build (`vite preview` serving dist/), like the deployed site.
 * Locally it uses the installed Google Chrome; CI installs Playwright's Chromium.
 */
export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: CI,
  retries: CI ? 1 : 0,
  reporter: CI ? [['github'], ['html', { open: 'never' }]] : [['list'], ['html', { open: 'never' }]],
  // Screenshot baselines are per OS (fonts render differently). Linux baselines are generated
  // by the "Update visual baselines" workflow; until they exist, CI records them instead of failing.
  updateSnapshots: CI ? 'missing' : 'default',
  expect: {
    // A small absolute budget: GPU noise on the blurred hero orbs and text anti-aliasing flip up
    // to ~75px under load (the cross-site tests run the WebGL athlete site), while a real change (e.g. a removed 24px icon) moves hundreds. A ratio budget
    // (0.1% = ~1,300px on mobile) once missed exactly such an icon.
    toHaveScreenshot: { animations: 'disabled', caret: 'hide', maxDiffPixels: 150 },
  },
  use: {
    baseURL: `http://localhost:${PORT}`,
    channel: CI ? undefined : 'chrome',
    reducedMotion: 'reduce',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: [
    {
      command: `npx vite preview --port ${PORT} --strictPort`,
      url: `http://localhost:${PORT}`,
      reuseExistingServer: !CI,
    },
    {
      // both sites on one origin, for the cross-site view-transition tests
      command: 'node scripts/serve-sites.mjs 4175',
      url: 'http://localhost:4175',
      reuseExistingServer: !CI,
    },
  ],
})
