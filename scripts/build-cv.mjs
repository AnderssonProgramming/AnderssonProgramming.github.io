// Renders the CV templates in cv/ to the PDFs the site links to (profile.json links.cv / links.atsCv).
// Usage: node scripts/build-cv.mjs [--png]   (--png also writes page previews to test-results/cv/)
// Fonts: the templates use Segoe UI and Calibri, so render on Windows to match the committed PDFs.
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const jobs = [
  { src: 'cv/designed.html', out: 'public/CV - ANDERSSON D SANCHEZ M - EN.pdf' },
  { src: 'cv/ats.html', out: 'public/Andersson_Sanchez_CV_ATS.pdf' },
];
const png = process.argv.includes('--png');

const browser = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome' });
const page = await browser.newPage({ viewport: { width: 816, height: 1056 } });
for (const job of jobs) {
  await page.goto(pathToFileURL(root + job.src).href);
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: root + job.out, format: 'Letter', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 }, preferCSSPageSize: true });
  if (png) {
    mkdirSync(root + 'test-results/cv', { recursive: true });
    const name = job.src.replace(/^cv\/|\.html$/g, '');
    await page.emulateMedia({ media: 'print' });
    await page.screenshot({ path: `${root}test-results/cv/${name}.png`, fullPage: true });
    await page.emulateMedia({ media: 'screen' });
  }
  console.log('wrote', job.out);
}
await browser.close();
