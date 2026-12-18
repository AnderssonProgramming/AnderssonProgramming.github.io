// Serves both sites from one origin, the way GitHub Pages does:
//   /                 -> this repo's dist/
//   /my-profile-mvp/  -> ../my-profile-mvp/dist/ (the sibling checkout, if built; or $SIBLING_DIST)
// Folder URLs serve index.html, folder URLs without a trailing slash redirect, and unknown
// paths get dist/404.html with status 404. Used by the cross-site view-transition tests.
//
// usage: node scripts/serve-sites.mjs [port=4175]
import { createServer } from 'node:http'
import { createReadStream, existsSync, statSync } from 'node:fs'
import { extname, join, normalize, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const port = Number(process.argv[2] ?? 4175)
const here = fileURLToPath(new URL('..', import.meta.url))
const roots = [
  { prefix: '/my-profile-mvp/', dir: resolve(here, process.env.SIBLING_DIST ?? '../my-profile-mvp/dist') },
  { prefix: '/', dir: resolve(here, 'dist') },
]
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jfif': 'image/jpeg',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
  '.glb': 'model/gltf-binary',
  '.wasm': 'application/wasm',
}

function send(res, status, file) {
  res.writeHead(status, { 'content-type': types[extname(file)] ?? 'application/octet-stream' })
  createReadStream(file).pipe(res)
}

createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname)
  const { prefix, dir } = roots.find((r) => path.startsWith(r.prefix) || path === r.prefix.slice(0, -1)) ?? roots[1]
  if (path === prefix.slice(0, -1) && prefix !== '/') return res.writeHead(301, { location: prefix }).end()
  const file = normalize(join(dir, path.slice(prefix.length - 1)))
  if (!file.startsWith(dir)) return res.writeHead(403).end()

  if (existsSync(file) && statSync(file).isFile()) return send(res, 200, file)
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!path.endsWith('/')) return res.writeHead(301, { location: `${path}/` }).end()
    if (existsSync(join(file, 'index.html'))) return send(res, 200, join(file, 'index.html'))
  }
  const notFound = join(roots[1].dir, '404.html')
  return existsSync(notFound) ? send(res, 404, notFound) : res.writeHead(404).end()
}).listen(port, () => console.log(`serving both sites on http://localhost:${port}`))
