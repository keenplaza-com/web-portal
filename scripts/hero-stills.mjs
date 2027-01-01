// Makes public/hero/*.webp: the picture each 3D page top shows before (or instead of) the live scene.
// Run `npx vite --port 5393` first, then: PLAYWRIGHT=<path to playwright> node scripts/hero-stills.mjs
// Add a scene's name to redo only that one, and then `wide` or `narrow` for one size.
// It opens the real pages, freezes each scene at its start moment and saves the canvas on a clear background.
import { execFileSync } from 'node:child_process'
import { mkdirSync, rmSync } from 'node:fs'
import { createRequire } from 'node:module'

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT ?? 'playwright')
const PAGES = { store: '/features/online-store', modules: '/features', trades: '/use-cases', months: '/pricing', callback: '/contact', godown: '/', shops: '/' }
const TRADES = ['kirana', 'fashion', 'electronics', 'home', 'beauty', 'ayurvedic'] // USE_CASES in src/content.ts, same order
const SIZE = { wide: { width: 1440, height: 1000 }, narrow: { width: 390, height: 1400 } }
mkdirSync('public/hero', { recursive: true })
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
for (const [shape, viewport] of Object.entries(SIZE)) {
  if (process.argv[3] && process.argv[3] !== shape) continue
  const p = await (await b.newContext({ viewport, deviceScaleFactor: 1.5 })).newPage()
  // drop the stage's own `frame` loop (src/hero/stage.ts), so the scene stays at its start moment
  await p.addInitScript(() => { const raf = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = (f) => (f.name === 'frame' ? ((window.__frame = f), 0) : raf(f)) })
  for (const [name, path] of Object.entries(PAGES)) {
    if (process.argv[2] && process.argv[2] !== name) continue
    // only the scene being photographed may load: without a graphics card two at once take minutes
    await p.unrouteAll()
    await p.route(/\/hero\/[a-z]\w*Scene\.ts/, (r) => (r.request().url().includes(`/${name}Scene.ts`) ? r.continue() : r.abort()))
    await p.goto(`http://localhost:5393${path}`)
    const scene = p.locator('main div:has(> canvas)').nth(name === 'shops' ? 1 : 0)
    await scene.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }))
    await scene.locator('picture.opacity-0').waitFor({ state: 'attached', timeout: 90000 })
    await p.addStyleTag({ content: '*{background:transparent!important}body *{visibility:hidden!important}main canvas{visibility:visible!important}' })
    const shoot = async (file) => {
      const png = `public/hero/${file}.png`
      const clip = await scene.locator('canvas').evaluate((c) => { const r = c.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height } })
      await p.screenshot({ path: png, clip, omitBackground: true, timeout: 60000 })
      execFileSync('python3', ['-c', 'import sys;from PIL import Image;Image.open(sys.argv[1]).save(sys.argv[2],quality=78,method=6)', png, png.replace('.png', '.webp')])
      rmSync(png)
      console.log(file)
    }
    await shoot(`${name}-${shape}`)
    // Use cases also shows each shop beside its text: pick it, play two and a half seconds, save
    if (name === 'trades' && shape === 'narrow')
      for (const [i, id] of TRADES.entries()) {
        await p.locator('main ul button').nth(i).evaluate((e) => e.click())
        await p.evaluate(() => {
          // only the last two frames are really drawn (shadows come every second frame)
          const gl = WebGL2RenderingContext.prototype, real = [gl.drawElements, gl.drawArrays]
          gl.drawElements = gl.drawArrays = () => {}
          for (let k = 0; k < 25; k++) {
            if (k === 23) [gl.drawElements, gl.drawArrays] = real
            window.__frame((window.__now = (window.__now ?? performance.now() + 1e4) + 100))
          }
        })
        await shoot(`trade-${id}`)
      }
  }
  await p.close()
}
await b.close()
