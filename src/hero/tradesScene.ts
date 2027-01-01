import { CapsuleGeometry, CylinderGeometry, PlaneGeometry, SphereGeometry, TorusGeometry, type Group } from 'three'
import { carry, holdPhone, loft, makePerson } from './people'
import { BRAND, INK, LINE, MUTED, OK, mix, ramp, type Built, type Kit } from './stage'
import { BACK, FRONT, makeShops, W, type Shop } from './shopfront'
import { L, makeStreet } from './street'

// Use cases: one street, a shop for each trade in USE_CASES (same order). The view walks from shop to shop, five
// seconds each, and goes straight to the one the visitor picks. Each card is something that trade sees in KeenPlaza.
const EACH = 5

export async function build(kit: Kit): Promise<Built> {
  const { breathe, wide, scene, renderer, sun, group, mesh, keep, text, box, tick, slab } = kit
  const st = await makeStreet(kit)
  const { all, street, print, cotton, plain, std, mirror, teak, oak, iron, solid, block, soft, sign, carton, phone, glow, touch, ground, tree, lampPost, pot, join, joinLimbs, sky, rnd } = st
  sun.intensity = 2.5
  sun.color.set('#ffdfba')
  renderer.toneMappingExposure = 1
  scene.environmentIntensity = 0.32
  await ground(3200)
  const { vase, lamp, CLOTH, front, upstairs } = makeShops(kit, st)

  // ---- goods of each trade
  const scaled = (rings: number[][], s: number) => rings.map(([a, b, d]) => [a * s, b * s, d * s] as [number, number, number])
  const paper = plain('#f4ecdc', 0.8)
  /** A jar or tin: body, a paper label round it, a lid. */
  const jar = (x: number, y: number, z: number, s: number, fill: string, lid: string, tall = 1) => {
    solid(loft(scaled([[0, 7, 7], [1, 8, 8], [20 * tall, 8, 8], [23 * tall, 6.4, 6.4]], s), 20), plain(fill, 0.25), x, y, z)
    solid(new CylinderGeometry(8.2 * s, 8.2 * s, 9 * s * tall, 20, 1, true), paper, x, y + 10 * s * tall, z)
    solid(new CylinderGeometry(7 * s, 7 * s, 4.6 * s, 20), plain(lid, 0.45), x, y + (23 * tall + 2) * s, z)
  }
  const bottle = (x: number, y: number, z: number, s: number, fill: string, cap: string) => {
    solid(loft(scaled([[0, 6, 6], [1, 6.6, 6.6], [20, 6.6, 6.6], [26, 2.6, 2.6], [31, 2.4, 2.4]], s), 18), plain(fill, 0.2), x, y, z)
    solid(new CylinderGeometry(6.8 * s, 6.8 * s, 10 * s, 18, 1, true), paper, x, y + 10 * s, z)
    solid(new CylinderGeometry(3 * s, 3 * s, 5 * s, 14), plain(cap, 0.4), x, y + 33 * s, z)
  }
  const tube = (x: number, y: number, z: number, s: number, fill: string, cap: string) => {
    solid(new CylinderGeometry(4.4 * s, 4.4 * s, 6 * s, 16), plain(cap, 0.35), x, y + 3 * s, z)
    solid(loft(scaled([[6, 6, 5], [14, 6.6, 4.6], [32, 7.4, 0.7]], s), 18), plain(fill, 0.35), x, y, z)
  }
  /** An open sack, its rim rolled down, heaped with what is in it. */
  const sack = (x: number, z: number, s: number, heap: string) => {
    solid(loft(scaled([[0, 17, 15], [3, 20, 18], [22, 21, 19], [38, 18, 16]], s), 24), cotton('#b79a6b'), x, 0, z)
    solid(new TorusGeometry(17.4 * s, 3 * s, 10, 26), cotton('#c4a878'), x, 38 * s, z).rotation.x = L
    solid(new SphereGeometry(16.6 * s, 20, 12), plain(heap, 1), x, 37 * s, z).scale.y = 0.5
  }
  const crate = (x: number, z: number, colour: string) => {
    for (const k of [-1, 1]) for (const y of [2, 12]) { block(46, 8, 2, oak, x, y, z + k * 15, undefined, [120, 96]); block(2, 8, 30, oak, x + k * 22, y, z, undefined, [120, 96]) }
    block(44, 12, 28, teak, x, 1, z, undefined, [120, 96])
    for (let i = 0; i < 18; i++) solid(new SphereGeometry(5.4, 12, 9), plain(colour, 0.6), x - 17 + (i % 6) * 6.8, 17 + rnd(0, 5), z - 9 + Math.floor(i / 6) * 9)
  }
  /** A kurta on a dress stand (`legs`) or hanging from a rail. */
  const kurta = (x: number, y: number, z: number, s: number, cloth: ReturnType<typeof print>, legs = false) => {
    const g = group(x, y, z, street)
    g.scale.setScalar(s)
    solid(loft([[0, 19, 8], [30, 14, 7], [44, 11.4, 6], [58, 14, 7], [66, 15, 6], [70, 6, 4.4], [72, 4.6, 4]], 26), cloth, 0, 0, 0, g)
    for (const k of [-1, 1]) solid(new CapsuleGeometry(4.2, 26, 5, 12), cloth, k * 18, 50, 0, g).rotation.z = k * 0.3
    if (legs) { solid(new CylinderGeometry(1.4, 1.4, 40, 10), iron, 0, -20, 0, g); solid(new CylinderGeometry(12, 13, 2.4, 22), iron, 0, -40, 0, g); solid(new SphereGeometry(4, 14, 10), teak, 0, 76, 0, g) }
  }
  const screen = (x: number, y: number, z: number, w: number, h: number, colour: string) => {
    soft(w, h, 3, 1, plain('#15171c', 0.3, 0.3), x, y + 3, z)
    solid(new PlaneGeometry(w - 3, h - 3), glow(colour, 0.85), x, y + 3 + h / 2, z + 1.7)
    soft(w * 0.34, 3, 10, 1, plain('#15171c', 0.3, 0.3), x, y, z)
  }
  const handset = (x: number, y: number, z: number, colour: string) => {
    const g = group(x, y, z, street)
    g.rotation.x = -0.22
    soft(10, 20, 1.3, 0.6, plain('#1b1d22', 0.25, 0.4), 0, 0, 0, g)
    solid(new PlaneGeometry(8.8, 18.4), glow(colour, 0.9), 0, 10, 0.8, g)
  }
  const speaker = (x: number, y: number, z: number, s: number) => {
    soft(18 * s, 30 * s, 16 * s, 1.6, plain('#2b2f38', 0.55), x, y, z)
    for (const [r, h] of [[6.2, 10], [3.6, 22]]) { const o = solid(new CylinderGeometry(r * s, r * s, 1, 22), plain('#0e0f12', 0.35, 0.4), x, y + h * s, z + 8 * s); o.rotation.x = L }
  }
  const headphones = (x: number, y: number, z: number, c: string) => {
    solid(new TorusGeometry(9, 1.3, 8, 24, Math.PI), plain(c, 0.4), x, y + 12, z)
    for (const k of [-1, 1]) solid(new CylinderGeometry(5, 5, 4, 18), plain(c, 0.5), x + k * 9, y + 9, z).rotation.z = L
  }

  await breathe()
  const INDIGO = print('#2d4a86', '#dfe6f4', '#c98a2b')
  const SHOPS: Shop[] = [
    { name: 'Patel Kirana', url: 'patel.shop.keenplaza.com', paint: '#1f6f78', board: '#124a51', cloth: '#22808a', goods: (x, shelf, top) => {
      shelf.forEach(([sx, sy], i) => { for (const k of [-10, 10]) jar(sx + k, sy, BACK + 18, 0.98, ['#c8862e', '#a5402a', '#d9c48d', '#6f7f3a'][(i + (k > 0 ? 2 : 0)) % 4], ['#c0392b', '#2d6a4f'][i % 2], i % 3 ? 1 : 1.3) })
      for (const [i, c] of ['#d8a13a', '#b6502c', '#e2d2a4', '#8a9a48', '#c27b2f'].entries()) jar(x - 90 + i * 25, top, BACK + 86, 1.35, c, '#b23a2c', 1.1)
      // beside the shop, so its web address stays readable
      sack(x - 158, FRONT + 40, 0.95, '#e3c069'); sack(x - 202, FRONT + 46, 0.82, '#a8502d')
      crate(x - 250, FRONT + 44, '#e08a2c'); crate(x - 300, FRONT + 46, '#a8324a')
    } },
    { name: 'Aarna Atelier', url: 'aarna.shop.keenplaza.com', paint: '#a8452f', board: '#77301f', cloth: '#bb5538', goods: (x, shelf, top) => {
      shelf.forEach(([sx, sy], i) => { for (let k = 0; k < 4 + (i % 2); k++) soft(29, 5.4, 25, 2, [CLOTH[0], INDIGO, CLOTH[1]][(k + i) % 3], sx, sy + k * 5.4, BACK + 18) })
      kurta(x - 82, 64 + top * 0.66, BACK + 92, 0.98, CLOTH[0], true); kurta(x - 32, 64 + top * 0.66, BACK + 92, 0.98, INDIGO, true); kurta(x + 16, 64 + top * 0.66, BACK + 92, 0.98, CLOTH[1], true)
    } },
    { name: 'Bright Gadgets', url: 'bright.shop.keenplaza.com', paint: '#2b3a63', board: '#1b2542', cloth: '#33477c', goods: (x, shelf, top) => {
      shelf.forEach(([sx, sy], i) => { if (i % 3 === 0) speaker(sx, sy, BACK + 18, 0.95); else if (i % 3 === 1) headphones(sx, sy, BACK + 20, ['#d3543c', '#e9e5dc', '#3c7d80'][i % 3]); else { handset(sx - 7, sy, BACK + 20, '#8fb6ff'); handset(sx + 7, sy, BACK + 20, '#ffb48f') } })
      screen(x - 66, top, BACK + 84, 74, 44, '#6f9dff'); screen(x + 8, top, BACK + 86, 42, 27, '#9be0cf')
    } },
    { name: 'Sharma Home', url: 'sharmahome.shop.keenplaza.com', paint: '#a8742a', board: '#77501a', cloth: '#bd8634', goods: (x, shelf, top) => {
      shelf.forEach(([sx, sy], i) => { if (i % 3 === 2) lamp(sx, sy, BACK + 18, 0.72); else vase(sx, sy, BACK + 18, 0.85, ['#c96a43', '#e9e3d8', '#3c7d80'][(i * 2) % 3]) })
      lamp(x - 72, top, BACK + 84, 1.25); vase(x - 34, top, BACK + 86, 1.15, '#2f7b82'); vase(x - 2, top, BACK + 82, 0.85, '#d98b55')
    } },
    { name: 'Meera Beauty', url: 'meera.shop.keenplaza.com', paint: '#a34f6f', board: '#74344d', cloth: '#b75f80', goods: (x, shelf, top) => {
      shelf.forEach(([sx, sy], i) => { for (const k of [-11, 0, 11]) { const c = ['#e9a8b4', '#f3ddd2', '#c86f86'][(i + k + 33) % 3]; if ((i + k) % 2) tube(sx + k, sy, BACK + 18, 0.88, c, '#f7f2ea'); else bottle(sx + k, sy, BACK + 18, 0.82, c, '#b98a4c') } })
      for (const [i, c] of ['#e6a0ae', '#f1d9cc', '#b95f78', '#e9c5b0'].entries()) if (i % 2) jar(x - 84 + i * 28, top, BACK + 86, 1.15, c, '#c29a5a', 0.7); else bottle(x - 84 + i * 28, top, BACK + 86, 1.35, c, '#c29a5a')
      tube(x + 26, top, BACK + 86, 1.25, '#efb9c2', '#ffffff')
    } },
    { name: 'Tulsi Ayurveda', url: 'tulsi.shop.keenplaza.com', paint: '#2e6b45', board: '#1c482d', cloth: '#37804f', goods: (x, shelf, top) => {
      shelf.forEach(([sx, sy], i) => { for (const k of [-10, 10]) if ((i + (k > 0 ? 1 : 0)) % 2) bottle(sx + k, sy, BACK + 18, 0.94, '#6b3f1c', '#1f2a1f'); else jar(sx + k, sy, BACK + 18, 0.95, '#8a5a24', '#2f6b3c') })
      // one powder in its three sizes, and a brass mortar
      for (const [i, s] of [0.85, 1.15, 1.5].entries()) jar(x - 88 + i * 27, top, BACK + 86, s, '#7c6a2b', '#2f6b3c')
      const brass = plain('#b08a3e', 0.25, 0.85)
      solid(loft([[0, 12, 12], [3, 12, 12], [6, 6, 6], [10, 11, 11], [26, 15, 15], [27, 13, 13], [12, 9, 9]], 26), brass, x + 10, top, BACK + 86)
      solid(new CapsuleGeometry(2.4, 32, 4, 12), brass, x + 17, top + 32, BACK + 86).rotation.z = -0.35
    } }
  ]
  const N = SHOPS.length, X = SHOPS.map((_, i) => (i - (N - 1) / 2) * W)
  for (const [i, s] of SHOPS.entries()) await front(s, X[i])
  upstairs(N)
  for (const x of [-300, 300, 600, 900]) pot(x, FRONT + 34, 0.86)
  await tree(-985, 60)
  await tree(1010, 60)
  for (const x of [-594, 6, 606]) lampPost(x)
  await join()

  // ---- a person at each shop, and what they hold
  const tools = { group, solid, plain }, black = plain('#15110f', 0.42), dark = '#2a201a'
  type Look = Parameters<typeof makePerson>[5]
  const PEOPLE: [Look, number, number, 'phone' | 'box'][] = [
    [{ skin: '#a86f45', lip: '#8a4a38', top: cotton('#c9b183'), legs: cotton('#3a3a40'), hair: black, shoes: dark }, 96, 0.1, 'phone'],
    [{ skin: '#bd855b', lip: '#a3463f', top: INDIGO, legs: cotton('#e9dfcd'), hair: plain('#1a1310', 0.38), shoes: '#8a5a34', scarf: cotton('#c9973a') }, 92, -0.2, 'phone'],
    [{ skin: '#b0764c', lip: '#8f4f3c', top: cotton('#3f6f9c'), legs: cotton('#2e313a'), hair: black, shoes: dark }, 92, -0.35, 'box'],
    [{ skin: '#9a6240', lip: '#82442f', top: cotton('#7d8f6a'), legs: cotton('#4a4038'), hair: black, shoes: dark }, 92, 0.3, 'box'],
    [{ skin: '#c08a62', lip: '#a8423f', top: print('#b9607d', '#ffe9dc', '#7c2f4a'), legs: cotton('#f0e6d8'), hair: plain('#1a1310', 0.38), shoes: '#8a5a34', scarf: cotton('#f0d9c2') }, 92, -0.1, 'phone'],
    [{ skin: '#a86f45', lip: '#8a4a38', top: cotton('#e6dcc6'), legs: cotton('#5a4a38'), hair: plain('#8b8883', 0.6), shoes: dark }, 92, 0.2, 'phone']
  ]
  const people = [] as { p: ReturnType<typeof makePerson>; box: boolean }[]
  for (const [i, [look, dx, turn, holds]] of PEOPLE.entries()) {
    await breathe()
    const p = makePerson(tools, street, X[i] + dx, FRONT + 74, turn, look), hand: Group = group(0, 0, 0, p.g)
    touch(62, 50, 0, 2, p.g, 0.7)
    if (holds === 'box') carton(0, 104, 41, 0.7, hand)
    else phone(p.right.hand)
    people.push({ p, box: holds === 'box' })
  }
  await joinLimbs(people.map((x) => x.p.g))

  // ---- what each trade sees in KeenPlaza; example numbers
  type Pen = CanvasRenderingContext2D
  const CW = 236, line = (g: Pen) => box(g, 20, 46, CW - 40, 1, 0, LINE)
  const title = (g: Pen, t: string) => { text(g, t, 20, 26, 20, 700, INK); line(g) }
  const row = (g: Pen, y: number, a: string, b: string, c = INK) => { text(g, a, 20, y, 17, 500, INK); text(g, b, CW - 20, y, 17, 700, c, 'right') }
  const sizes = (g: Pen, list: [string, string][]) => list.forEach(([size, value], i) => {
    const w = (CW - 34) / list.length - 6, x = 20 + i * (w + 6)
    box(g, x, 58, w, 52, 8, '#F3F1FB')
    text(g, size, x + w / 2, 73, 15, 500, MUTED, 'center')
    text(g, value, x + w / 2, 95, 20, 700, INK, 'center')
  })
  const CARDS: [number, (g: Pen) => void][] = [
    [112, (g) => { title(g, 'Needs restock'); row(g, 69, 'Toor dal, 1 kg', '4 left', '#B3411F'); row(g, 93, 'Basmati rice, 5 kg', '2 left', '#B3411F') }],
    [124, (g) => { title(g, 'Cotton kurta'); sizes(g, [['S', '6'], ['M', '11'], ['L', '8'], ['XL', '3']]) }],
    [112, (g) => { title(g, 'Smart speaker'); text(g, '₹4,999', 20, 69, 18, 700, INK); tick(g, 30, 93, 9); text(g, 'Paid to your Razorpay', 46, 94, 16, 600, OK) }],
    [112, (g) => { title(g, 'Transfer, 6 lamps'); row(g, 69, 'From', 'Main godown'); row(g, 93, 'To', 'City godown') }],
    [112, (g) => { title(g, 'Coupon code'); box(g, 20, 57, 104, 38, 8, '#EFEBFF'); text(g, 'GLOW10', 72, 77, 19, 700, BRAND, 'center'); text(g, '10% off', CW - 20, 77, 18, 700, INK, 'right') }],
    [124, (g) => { title(g, 'Amla powder'); sizes(g, [['100 g', '₹90'], ['250 g', '₹190'], ['500 g', '₹340']]) }]
  ]
  const cards = CARDS.map(([h, draw], i) => { const at = group(X[i], 0, 0, street); return { at, h, ...slab(CW, h, 16, 8, '#ffffff', LINE, at, draw) } })

  const drift = await sky(), scale = wide ? 1.08 : 0.74
  all.scale.setScalar(scale)
  let look = NaN, before = 0, calm = false
  return {
    lift: 0.1,
    calm: () => calm,
    draw(t, clock) {
      const now = Math.min(Math.floor(t / EACH), N - 1), on = t - now * EACH
      // the view walks to the shop, from wherever it is
      look = Number.isNaN(look) ? X[now] : mix(look, X[now], 1 - Math.exp(-Math.min(clock - before, 0.1) * 3.2))
      before = clock
      calm = Math.abs(look - X[now]) < 0.5
      street.position.x = -look - (wide ? 0 : 14)
      all.rotation.y = (wide ? -0.2 : -0.1) + Math.sin(clock * 0.3) * 0.03
      all.position.y = -165 * scale
      mirror.offset.x = all.rotation.y * 1.4 + look * 0.0006
      drift(clock)
      cards.forEach((c, i) => {
        const v = i === now ? ramp(on, 0.7, 1.1) : 0
        c.fade(v)
        c.at.visible = v > 0.01
        c.at.scale.setScalar(mix(0.8, 1, v))
        c.at.position.set(X[i] - 20, 288 + c.h / 2 - (1 - v) * 20, 190)
        c.at.rotation.y = -all.rotation.y
      })
      people.forEach(({ p, box: boxed }, i) => {
        p.g.visible = Math.abs(X[i] - look) < 800
        p.body.position.y = Math.sin(clock * 1.7 + i * 2) * 0.9
        p.head.rotation.set(0, 0, Math.sin(clock * 0.8 + i) * 0.03)
        holdPhone(p, boxed ? 0 : 1, i === now && !boxed ? ramp(on, 1.3, 1.6) * (1 - ramp(on, 3.4, 3.8)) : 0, clock)
        if (boxed) carry(p, 1)
      })
    }
  }
}
