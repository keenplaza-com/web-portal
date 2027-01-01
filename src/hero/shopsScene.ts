import { CapsuleGeometry, CylinderGeometry, MeshStandardMaterial, PlaneGeometry, SphereGeometry, TorusGeometry, type Group } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { along, loft, makePerson, walk } from './people'
import { BRAND, INK, LINE, mix, ramp, type Built, type Kit } from './stage'
import { BACK, FRONT, makeShops, W, type Shop } from './shopfront'
import { L, makeStreet } from './street'

// Home: a street of online shops, each with its web address under the window. The last one is the visitor's:
// its owner rolls up the shutter and the first customer walks over. 1 unit is 1 cm; the loop is 12 seconds.

export async function build(kit: Kit): Promise<Built> {
  const { breathe, wide, scene, renderer, sun, group, mesh, keep, paint, text, box, tick, slab, width } = kit
  const st = await makeStreet(kit)
  const { all, street, print, cotton, plain, mirror, teak, iron, solid, block, soft, sign, carton, touch, ground, tree, lampPost, pot, join, joinLimbs, sky } = st
  // later in the day than the order story: a lower, warmer sun and brighter shop windows
  sun.intensity = 2.3
  sun.color.set('#ffd9ae')
  sun.position.set(-620, 560, 760)
  renderer.toneMappingExposure = 1
  scene.environmentIntensity = 0.3

  await ground()
  const { vase, lamp, bag, shoe, CLOTH, front, upstairs } = makeShops(kit, st)
  const SHOPS: Shop[] = [
    { name: 'Sharma Home', url: 'sharmahome.shop.keenplaza.com', paint: '#a8512f', board: '#7f3a20', cloth: '#b85c37', goods: (_, shelf, top) => {
      shelf.forEach(([sx, sy], i) => { if (i % 3 === 2) lamp(sx, sy, BACK + 18, 0.72); else vase(sx, sy, BACK + 18, 0.85, ['#c96a43', '#e9e3d8', '#3c7d80'][(i * 2) % 3]) })
      lamp(_ - 62, top, BACK + 84, 1.15); vase(_ - 24, top, BACK + 86, 1, '#2f7b82'); vase(_ + 4, top, BACK + 82, 0.75, '#d98b55')
    } },
    { name: 'Aarna Atelier', url: 'aarna.shop.keenplaza.com', paint: '#1f6a4c', board: '#154a35', cloth: '#257a58', goods: (x, shelf, top) => {
      shelf.forEach(([sx, sy], i) => { if (i % 3 === 1) for (let k = 0; k < 4; k++) soft(27, 5, 24, 1.8, CLOTH[k % 2], sx, sy + k * 5, BACK + 18); else bag(sx, sy, BACK + 18, 0.72, ['#6f4630', '#d8ab5b', '#2c6a4e'][i % 3]) })
      bag(x - 50, top, BACK + 84, 1.5, '#235f46'); bag(x + 2, top, BACK + 84, 0.95, '#c58b43')
    } },
    { name: 'Court & Co.', url: 'courtco.shop.keenplaza.com', paint: '#2c47b0', board: '#1c2f7e', cloth: '#3450c4', goods: (x, shelf, top) => {
      shelf.forEach(([sx, sy], i) => shoe(sx, sy, BACK + 18, 0.95, ['#24262c', '#d3543c', '#e0a63a', '#3c7d80', '#f0ebe2', '#7a4fb0'][i % 6]))
      shoe(x - 48, top, BACK + 86, 1.85, '#cf4a32'); shoe(x + 8, top, BACK + 84, 1.1, '#2b6f74')
    } },
    { name: 'Your store', url: 'yourstore.shop.keenplaza.com', paint: BRAND, board: '#3c22c4', cloth: '#6a4ff8', goods: (x, shelf, top) => {
      shelf.forEach(([sx, sy], i) => { carton(sx, sy, BACK + 20, 0.62 - (i % 2) * 0.1) })
      sign(104, 40, x - 42, 158, BACK + 46, (g) => { box(g, 0, 0, 104, 40, 4, '#ffffff'); text(g, 'Your brand here', 52, 21, 14, 650, BRAND, 'center') })
      for (const s of [-44, 44]) solid(new CylinderGeometry(0.4, 0.4, 62, 6), iron, x - 42 + s, 208, BACK + 46)
      carton(x - 62, top, BACK + 84, 0.8); carton(x - 20, top, BACK + 84, 0.64); carton(x - 58, top + 29, BACK + 84, 0.55)
    } }
  ]
  const X = SHOPS.map((_, i) => -450 + i * W), mine = X[3]

  await breathe()
  await breathe()
  for (const [i, shop] of SHOPS.entries()) await front(shop, X[i])
  upstairs(4)
  for (const x of [-300, 0, 300, 600]) pot(x, FRONT + 34, 0.86)
  await tree(-672, 60)
  lampPost(-243)
  lampPost(312)
  // a bench under the tree
  const bx = -640
  for (let i = 0; i < 4; i++) block(104, 3, 8.6, teak, bx, 43, FRONT + 92 + i * 10.4, undefined, [120, 96])
  for (const x of [-44, 44]) { block(5, 43, 4, iron, bx + x, 0, FRONT + 94); block(5, 43, 4, iron, bx + x, 0, FRONT + 122); block(5, 3, 34, iron, bx + x, 40, FRONT + 108) }
  touch(128, 64, bx, FRONT + 108, street, 0.7)
  await join()

  await breathe()
  // ---- the shutter of the visitor's shop; it rolls up behind the name board
  const shutter = group(mine, 0, FRONT + 4, street), slat = plain('#b9bfc9', 0.38, 0.55), IN = W - 50
  for (let i = 0; i < 30; i++) { const o = solid(new CylinderGeometry(4.3, 4.3, IN, 8, 1, false, 0, Math.PI), slat, 0, 7 + i * 8, 6, shutter); o.rotation.set(0, 0, L); o.scale.x = 1 }
  block(IN, 7, 9, plain('#6d7480', 0.4, 0.6), 0, 0, 7, shutter)
  solid(new CapsuleGeometry(1.4, 18, 4, 10), iron, 0, 15, 14, shutter).rotation.z = L
  const notice = sign(150, 46, -4, 128, 12.6, (g) => { box(g, 0, 0, 150, 46, 4, '#ffffff'); text(g, 'Opening soon', 75, 24, 22, 650, BRAND, 'center') }, shutter)

  await breathe()
  // ---- people: the owner, the first customer, someone passing
  const tools = { group, solid, plain }, black = plain('#15110f', 0.42)
  await breathe()
  const owner = makePerson(tools, street, mine + 6, FRONT + 70, Math.PI, { skin: '#b0764c', lip: '#8f4f3c', top: cotton('#4b3bb5'), legs: cotton('#2e313a'), hair: black, shoes: '#2a201a' })
  await breathe()
  const guest = makePerson(tools, street, 0, 0, 0, { skin: '#bd855b', lip: '#a3463f', top: print('#c98a2b', '#fff0cf', '#7c2f1c'), legs: cotton('#e9dfcd'), hair: plain('#1a1310', 0.38), shoes: '#8a5a34', scarf: cotton('#2f7b82') })
  await breathe()
  const passer = makePerson(tools, street, 0, 0, 0, { skin: '#9a6240', lip: '#82442f', top: cotton('#7d8f6a'), legs: cotton('#4a4038'), hair: black, shoes: '#2a201a' })
  for (const p of [owner, guest, passer]) touch(62, 50, 0, 2, p.g, 0.7)
  await joinLimbs([owner.g, guest.g, passer.g])

  // the shop's address, once it is open
  const label = 'Your shop is open', cw = width(label, 21, 650) + 62, cards = group(0, 0, 0, all), at0 = group(mine, 0, 0, cards)
  const open = slab(cw, 52, 16, 8, '#ffffff', LINE, at0, (g) => { tick(g, 29, 26, 11); text(g, label, 50, 27, 21, 650, INK) })

  const GUEST: [number, number, number][] = [[2.4, mine - 520, 138], [6.2, mine + 40, 112]]
  const PAST: [number, number, number][] = [[0, 180, 150], [7.5, -820, 150]]
  const drift = await sky(), canvas = renderer.domElement, scale = wide ? 0.9 : 0.66
  all.scale.setScalar(scale)
  return {
    lift: 0.1,
    draw(t, clock) {
      const at = (a: number, b = a + 0.4) => ramp(t, a, b)
      canvas.style.opacity = String(Math.min(1, t / 0.4))
      // the visitor's shop is at the near end of the street
      all.rotation.y = (wide ? -0.3 : -0.14) + Math.sin(clock * 0.3) * 0.03
      all.position.set(wide ? -14 : -(mine - 34) * scale, -165 * scale, wide ? -60 : 0)
      mirror.offset.x = all.rotation.y * 1.4
      drift(clock)

      const up = at(1, 3.4)
      shutter.position.y = up * 238
      shutter.visible = up < 0.995
      // what has gone up behind the name board is rolled away: nothing may show above it
      for (const c of shutter.children) c.visible = c.position.y + shutter.position.y < (c === notice ? 214 : 236)
      const v = at(3.7)
      open.fade(v)
      at0.scale.setScalar(mix(0.8, 1, v) * (wide ? 1.05 : 1.1))
      at0.position.set(mine, 344 - (1 - v) * 20, 60)
      at0.rotation.y = -all.rotation.y

      const she = along(GUEST, t), he = along(PAST, t)
      guest.g.visible = t > GUEST[0][0]
      guest.g.position.set(she.x, 0, she.z)
      guest.g.rotation.y = mix(1.5, 1.95, at(6, 6.5))
      passer.g.visible = he.go > 0
      passer.g.position.set(he.x, 0, he.z)
      passer.g.rotation.y = -1.57
      ;[owner, guest, passer].forEach((p, i) => {
        p.body.position.y = Math.sin(clock * 1.7 + i * 2) * 0.9
        p.head.rotation.set(0, 0, Math.sin(clock * 0.8 + i) * 0.03)
        for (const [a, s] of [[p.left, 1], [p.right, -1]] as const) { a.upper.rotation.set(0, 0, s * 0.1); a.fore.rotation.set(-0.18, 0, 0) }
      })
      walk(guest, she)
      walk(passer, he)
      // the owner lifts the shutter with both arms, turns round and greets
      const lift = at(0.5, 1) * (1 - at(3.3, 3.8)), high = at(1, 3)
      for (const a of [owner.left, owner.right]) { a.upper.rotation.x -= lift * mix(0.5, 2.75, high); a.fore.rotation.x -= lift * mix(0.3, 0.1, high) }
      owner.head.rotation.x = -lift * high * 0.35
      owner.g.position.x = mix(mine + 6, mine + 118, at(3.6, 4.4))
      owner.g.rotation.y = Math.PI - at(3.6, 4.5) * mix(2.9, 3.85, at(5.6, 6.3))
      const hello = at(5.4, 5.8) * (1 - at(7.4, 7.9))
      owner.right.upper.rotation.z -= hello * 0.7
      owner.right.upper.rotation.x -= hello * 1.1
      owner.right.fore.rotation.x -= hello * 1.5
      owner.right.fore.rotation.z += Math.sin(clock * 9) * 0.25 * hello
      const nod = at(7.6, 8) * (1 - at(9.4, 9.8))
      guest.head.rotation.x = Math.sin(clock * 5) * 0.09 * nod
      guest.right.upper.rotation.x -= nod * 0.6
      guest.right.fore.rotation.x -= nod * 0.9
    }
  }
}
