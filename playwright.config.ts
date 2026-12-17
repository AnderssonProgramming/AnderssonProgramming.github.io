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
    // Renders are pixel-identical run to run on one OS, so any changed pixel counts; the default
    // per-pixel colour threshold still absorbs anti-aliasing. (A ratio budget missed a removed icon.)
    toHaveScreenshot: { animations: 'disabled', caret: 'hide', maxDiffPixels: 0 },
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
  webServer: {
    command: `npx vite preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !CI,
  },
})
