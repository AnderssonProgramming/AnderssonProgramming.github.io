import { readFileSync } from 'node:fs'
import { execSync } from 'node:child_process'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const SITE = 'https://anderssonprogramming.github.io'
/** Commit the footer links to: CI's GITHUB_SHA, else the local HEAD, else 'dev'. */
const buildSha = () => {
  if (process.env.GITHUB_SHA) return process.env.GITHUB_SHA
  try {
    return execSync('git rev-parse HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim()
  } catch {
    return 'dev'
  }
}

const readJson = (path: string) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))

/**
 * Publishes src/content/profile.json at /profile.json, so my-profile-mvp (same origin)
 * can sync the shared facts: roles, dates, projects and links.
 */
const publishProfile = (): Plugin => ({
  name: 'publish-profile',
  generateBundle() {
    const source = readFileSync(new URL('./src/content/profile.json', import.meta.url), 'utf8')
    JSON.parse(source) // fail the build on invalid JSON rather than publish it
    this.emitFile({ type: 'asset', fileName: 'profile.json', source })
  },
})

const escapeAttr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Replaces one <meta> or <link> attribute value in the built index.html, or fails the build. */
function setTag(html: string, selector: RegExp, value: string) {
  if (!selector.test(html)) throw new Error(`case-study pages: ${selector} not found in index.html`)
  return html.replace(selector, (_m, before: string, after: string) => `${before}${escapeAttr(value)}${after}`)
}

/**
 * GitHub Pages serves files, not routes. For every case study, emit
 * projects/<id>/index.html: the app shell with that page's own title, description,
 * canonical URL and share-preview tags, so links to it unfurl properly and it returns 200.
 * Also emits 404.html (the app renders its own not-found page), sitemap.xml and robots.txt.
 */
const caseStudyPages = (): Plugin => ({
  name: 'case-study-pages',
  // after Vite's own HTML plugin has put index.html into the bundle
  enforce: 'post',
  generateBundle(_options, bundle) {
    const index = bundle['index.html']
    if (!index || index.type !== 'asset') return // dev server: nothing to emit
    const shell = String(index.source)

    const profile = readJson('./src/content/profile.json')
    const { caseStudies } = readJson('./src/content/case-studies.json')
    const urls = [`${SITE}/`]

    // profile.json's caseStudy flags tell my-profile-mvp where to link: they must match the pages
    const flagged = profile.projects.filter((p: { caseStudy?: boolean }) => p.caseStudy).map((p: { id: string }) => p.id).sort()
    const written = caseStudies.map((cs: { id: string }) => cs.id).sort()
    if (flagged.join() !== written.join()) {
      throw new Error(`profile.json caseStudy flags [${flagged}] don't match case-studies.json [${written}]`)
    }

    for (const cs of caseStudies) {
      const project = profile.projects.find((p: { id: string }) => p.id === cs.id)
      if (!project) throw new Error(`case-studies.json: no project "${cs.id}" in profile.json`)
      const name = project.title.split(' | ')[0]
      const url = `${SITE}/projects/${cs.id}/`
      const title = `${name}: case study · Andersson Sánchez`
      // share previews use a JPEG twin of the screenshot: not every unfurler accepts WebP
      const image = cs.media[0] ? `${SITE}${cs.media[0].src.replace(/\.webp$/, '.jpg')}` : `${SITE}/og-image.jpg`
      urls.push(url)

      let html = shell.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(title)}</title>`)
      html = setTag(html, /(<meta name="description" content=")[^"]*(")/, cs.summary)
      html = setTag(html, /(<meta property="og:title" content=")[^"]*(")/, title)
      html = setTag(html, /(<meta property="og:description" content=")[^"]*(")/, cs.summary)
      html = setTag(html, /(<meta property="og:type" content=")[^"]*(")/, 'article')
      html = setTag(html, /(<meta property="og:url" content=")[^"]*(")/, url)
      html = setTag(html, /(<meta property="og:image" content=")[^"]*(")/, image)
      html = setTag(html, /(<meta name="twitter:image" content=")[^"]*(")/, image)
      html = setTag(html, /(<link rel="canonical" href=")[^"]*(")/, url)
      if (cs.media[0]) {
        // the JPEG twin is the screenshot scaled to at most 1280px wide
        const scale = Math.min(1, 1280 / cs.media[0].width)
        html = setTag(html, /(<meta property="og:image:width" content=")[^"]*(")/, String(Math.round(cs.media[0].width * scale)))
        html = setTag(html, /(<meta property="og:image:height" content=")[^"]*(")/, String(Math.round(cs.media[0].height * scale)))
      }
      this.emitFile({ type: 'asset', fileName: `projects/${cs.id}/index.html`, source: html })
    }

    this.emitFile({ type: 'asset', fileName: '404.html', source: shell.replace(/<link rel="canonical"[^>]*>\s*/, '') })
    this.emitFile({
      type: 'asset',
      fileName: 'sitemap.xml',
      source:
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n') +
        '\n</urlset>\n',
    })
    this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n` })
  },
})

/**
 * Arriving from the other site (same origin), a cross-site view transition animates to this
 * page's first frame, which should be the rendered app, not an empty #root. An inline head
 * script then adds a render-blocking copy of the entry script (same module, so it runs once;
 * main.tsx renders synchronously in that case). Direct visits are not blocked, which keeps
 * first paint and blocking time as they were.
 */
const renderBlockingOnArrival = (): Plugin => ({
  name: 'render-blocking-on-arrival',
  transformIndexHtml: {
    order: 'post',
    handler: (html) => {
      const src = html.match(/<script type="module" crossorigin src="([^"]+)"><\/script>/)?.[1]
      if (!src) throw new Error('render-blocking-on-arrival: entry script not found')
      const inline =
        `<script>try{if(document.referrer&&new URL(document.referrer).origin===location.origin){` +
        `var s=document.createElement('script');s.type='module';s.crossOrigin='';s.src=${JSON.stringify(src)};` +
        `s.setAttribute('blocking','render');document.head.appendChild(s)}}catch(e){}</script>`
      return html.replace('</head>', `  ${inline}\n  </head>`)
    },
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), publishProfile(), renderBlockingOnArrival(), caseStudyPages()],
  base: '/',
  define: { __BUILD_SHA__: JSON.stringify(buildSha()) },
})
