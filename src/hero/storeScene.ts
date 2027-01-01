import { CylinderGeometry, ExtrudeGeometry, MeshLambertMaterial, Shape } from 'three'
import { BRAND, INK, LINE, MUTED, mix, ramp, type Built, type Kit } from './stage'

// Features, online store: three stores on the sides of one turning block. The look changes; the platform under it never does.
const STORES = [
  { name: 'Sharma Home', url: 'sharmahome', head: ['Warm light for', 'every room.'], bg: '#EFE6D8', accent: '#8A5A12', item: 'Brass table lamp', price: '₹1,499', left: [12, 11] },
  { name: 'Aarna Atelier', url: 'aarna', head: ['The monsoon', 'edit.'], bg: '#F2E1D8', accent: '#B0522F', item: 'Rust midi dress', price: '₹1,899', left: [7, 6] },
  { name: 'Court & Co.', url: 'courtco', head: ['Built to walk', 'all day.'], bg: '#DCEBE9', accent: '#2F2A8F', item: 'Violet court shoe', price: '₹2,299', left: [21, 20] }
]
const W = 330, H = 330, EACH = 3.5, IN = W / 2 / Math.tan(Math.PI / 3)

export function build({ wide, group, mesh, keep, slab, text, box, tick, art, width }: Kit): Built {
  const all = group(0, wide ? 20 : 12)
  all.scale.setScalar(wide ? 1 : 0.62)
  all.rotation.x = 0.2

  const base = mesh(keep(new CylinderGeometry(232, 232, 30, 96)), keep(new MeshLambertMaterial({ color: BRAND })), all)
  base.position.y = -H / 2 - 24
  const top = mesh(keep(new CylinderGeometry(212, 212, 8, 96)), keep(new MeshLambertMaterial({ color: '#7C66F8' })), all)
  top.position.y = -H / 2 - 6

  const block = group(0, 0, 0, all)
  const sides = STORES.map((s, i) => {
    const g = group(0, 0, 0, block)
    g.rotation.y = (i * Math.PI * 2) / 3
    const face = group(0, 0, IN, g)
    const made = slab(W, H, 14, 6, '#ffffff', LINE, face, (x) => {
      box(x, 1.5, 1.5, W - 3, 30, [12, 12, 0, 0], '#F3F4F6')
      ;['#E9A9A0', '#EBCB8B', '#A9C9A4'].forEach((c, k) => box(x, 14 + k * 13, 13, 8, 8, 4, c))
      box(x, 64, 7, 210, 19, 9.5, '#ffffff')
      text(x, `${s.url}.shop.keenplaza.com`, 76, 17.5, 11, 500, MUTED)
      text(x, s.name, 20, 52, 17, 700, INK)
      text(x, 'Shop all', W - 20, 52, 13, 500, MUTED, 'right')
      box(x, 1.5, 72, W - 3, H - 73.5, [0, 0, 12, 12], s.bg)
      s.head.forEach((l, k) => text(x, l, 20, 118 + k * 29, 27, 650, INK))
      box(x, 20, 172, 88, 32, 6, s.accent)
      text(x, 'Shop now', 64, 189, 14, 600, '#ffffff', 'center')
      text(x, s.item, 20, 274, 15, 600, INK)
      text(x, s.price, 20, 297, 20, 650, INK)
    })
    // the product stands a little in front of the page
    const card = group(84, -36, 30, face)
    const product = slab(128, 190, 64, 6, '#FFFDF9', '#E4DCCF', card, (x) => art(x, i, 2, 34, 124))
    return { light(v: number) { made.light(v); product.light(v) }, card }
  })
  const apex = (k: number) => [Math.sin((k * Math.PI * 2) / 3 + Math.PI / 3), Math.cos((k * Math.PI * 2) / 3 + Math.PI / 3)].map((v) => v * (W / Math.sqrt(3) - 8)) as [number, number]
  const lid = new Shape().moveTo(...apex(0)).lineTo(...apex(1)).lineTo(...apex(2)).closePath()
  const cap = mesh(keep(new ExtrudeGeometry(lid, { depth: 6, bevelEnabled: false })), keep(new MeshLambertMaterial({ color: '#E3E6EB' })), block)
  cap.rotation.x = Math.PI / 2
  cap.position.y = H / 2 - 2

  // what the same admin shows for each store
  const notes = STORES.map((s) => {
    const g = group(wide ? 122 : 58, wide ? -186 : -112, wide ? 210 : 150), line = `${s.left[0]} in stock, now ${s.left[1]}`
    g.scale.setScalar(wide ? 1 : 0.74)
    const w = Math.max(width(`Order paid, ${s.price}`, 18, 650), width(line, 15, 500)) + 76
    return { g, y: g.position.y, made: slab(w, 74, 14, 8, '#ffffff', LINE, g, (x) => {
      tick(x, 32, 37, 15)
      text(x, `Order paid, ${s.price}`, 58, 28, 18, 650, INK)
      text(x, line, 58, 50, 15, 500, MUTED)
    }) }
  })

  return {
    draw(t) {
      const i = Math.floor(t / EACH) % 3, u = t - i * EACH, turn = ramp(u, 2.5, EACH)
      block.rotation.y = -((i + turn) * Math.PI * 2) / 3 - 0.3 + Math.sin((t / (EACH * 3)) * Math.PI * 2) * 0.05
      sides.forEach((s, k) => {
        s.light(mix(0.72, 1, Math.max(0, Math.cos(block.rotation.y + (k * Math.PI * 2) / 3))))
        s.card.visible = Math.cos(block.rotation.y + (k * Math.PI * 2) / 3) > 0
        s.card.position.z = 30 + Math.sin(((t / (EACH * 3)) * 3 + k / 3) * Math.PI * 2) * 6
      })
      notes.forEach((n, k) => {
        const v = k === i ? ramp(u, 0.5, 0.9) * (1 - ramp(u, 2.5, 2.8)) : 0
        n.made.fade(v)
        n.g.position.y = n.y - (1 - ramp(u, 0.5, 0.9)) * 26
      })
    }
  }
}
