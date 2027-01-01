import { PLAN } from '../content'
import { BRAND, CREAM, INK, MUTED, ramp, type Built, type Kit } from './stage'

// Pricing: the first three months drop in at ₹0, and only then the price.
export function build({ wide, group, slab, text, box }: Kit): Built {
  const all = group(wide ? -14 : -8, wide ? 0 : 2)
  all.scale.setScalar(wide ? 0.96 : 0.58)
  all.rotation.set(0.1, 0.3, 0)
  const pages = [1, 2, 3, 4].map((m, i) => {
    const paid = m === 4, w = paid ? 222 : 168, h = paid ? 252 : 190
    const g = group(0, 0, 0, all), ink = paid ? '#ffffff' : INK
    const made = slab(w, h, 20, 20, paid ? BRAND : CREAM, paid ? '#3F27C4' : '#DDC79E', g, (x) => {
      text(x, `Month ${m}`, 22, 44, 22, 600, ink)
      box(x, 22, 64, w - 44, 2, 1, paid ? 'rgba(255,255,255,.35)' : 'rgba(20,20,20,.15)')
      text(x, paid ? PLAN.monthly : '₹0', 22, h - 88, paid ? 62 : 58, 650, ink)
      text(x, paid ? 'per month' : 'free', 22, h - 38, 20, 500, paid ? '#ffffff' : MUTED)
    })
    return { g, made, x: [-186, -96, -6, 112][i], y: [-58, -34, -10, 10][i], z: [-90, -30, 30, 110][i] }
  })
  return {
    draw(t) {
      const out = ramp(t, 8.3, 8.9)
      pages.forEach((p, i) => {
        const a = i * 0.7 + (i === 3 ? 0.5 : 0), v = ramp(t, a, a + 0.7), sway = Math.sin(((t / 9) * 2 + i * 0.17) * Math.PI * 2) * 4
        p.made.fade(v * (1 - out))
        p.g.position.set(p.x, p.y + (1 - v) * 130 + sway, p.z)
        p.g.rotation.x = (1 - v) * -0.5
      })
    }
  }
}
