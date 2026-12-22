// After `vite build` and the SSR build: one HTML file per route, 404.html and sitemap.xml in dist/.
import assert from 'node:assert/strict'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { NOT_FOUND_TITLE, render, ROUTES } from '../ssr/prerender.js'

const DIST = new URL('../dist', import.meta.url).pathname
const shell = readFileSync(`${DIST}/index.html`, 'utf8')
const site = new URL(/<link rel="canonical" href="([^"]+)"/.exec(shell)[1]).origin
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Replace exactly one match, or stop the build: index.html changed shape. */
function put(html, re, value) {
  assert.ok(re.test(html), `index.html has no ${re}`)
  return html.replace(re, (_, before, after) => before + value + after)
}

function page(path, title, description) {
  let html = shell
  html = put(html, /(<title>)[^<]*(<\/title>)/, esc(title))
  html = put(html, /(<meta property="og:title" content=")[^"]*(")/, esc(title))
  html = put(html, /(<meta name="description" content=")[^"]*(")/, esc(description))
  html = put(html, /(<meta property="og:description" content=")[^"]*(")/, esc(description))
  html = put(html, /(<link rel="canonical" href=")[^"]*(")/, site + path)
  html = put(html, /(<meta property="og:url" content=")[^"]*(")/, site + path)
  return put(html, /(<div id="root">)(<\/div>)/, render(path))
}

const paths = Object.keys(ROUTES)
for (const path of paths) {
  const dir = path === '/' ? DIST : DIST + path
  mkdirSync(dir, { recursive: true })
  writeFileSync(`${dir}/index.html`, page(path, ROUTES[path].title, ROUTES[path].description))
}
writeFileSync(
  `${DIST}/404.html`,
  page('/404', NOT_FOUND_TITLE, ROUTES['/'].description).replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex" />')
)
writeFileSync(
  `${DIST}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${site}${p}</loc></url>\n`).join('')}</urlset>\n`
)
console.log(`prerendered ${paths.length} pages`)
