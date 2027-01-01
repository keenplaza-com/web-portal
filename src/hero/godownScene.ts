import { CapsuleGeometry, CatmullRomCurve3, CylinderGeometry, DoubleSide, Matrix4, PlaneGeometry, Quaternion, SphereGeometry, TorusGeometry, TubeGeometry, Vector3, type Group, type MeshStandardMaterial } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { along, carry, holdPhone, loft, makePerson, walk, type Person } from './people'
import { BRAND, INK, LINE, MUTED, OK, mix, ramp, type Built, type Kit } from './stage'
import { L, makeStreet } from './street'

// Home: one online order, from her front room to your godown and back to her door, in six steps of five seconds
// (the words are in live/GodownLive.tsx). 1 unit is 1 cm.
// 0 she orders, 1 the order arrives and the count drops, 2 it is packed and the rider collects it, 3 he rides off,
// 4 he rings her before he gets there, 5 the courier's OTP, the parcel, delivered.
const STEP = 5
type Pen = CanvasRenderingContext2D

export async function build(kit: Kit): Promise<Built> {
  const { breathe, wide, renderer, group, paint, slab, text, box, tick, width } = kit
  const { all, street, rnd, grain, tile, std, plain, brick, plaster, concrete, teak, oak, print, cotton, mirror, glass, stripes, iron, solid, block, soft, sign, carton, phone, glow, lampLight, edge, grime, lay, corners, raised, awning, touch, ground, tree, lampPost, pot, join, joinLimbs, sky } = await makeStreet(kit)
  await breathe()
  // ---- the street
  const back = -190, front = 0
  await ground()
  // neighbours, so the two shops stand in a street
  for (const [x, w, c, h] of [[-655, 170, '#d9c3a0', 380], [640, 190, '#c9b6a8', 430]] as const) {
    block(w, h, 180, plain(c, 0.95), x, 0, back + 82)
    block(w + 8, 10, 190, plain('#efe7da'), x, h, back + 82)
    const d = x + (x < 0 ? 42 : -48)
    block(72, 208, 5, plain('#efe7da'), d, 0, front - 16)
    block(58, 200, 4, teak, d, 4, front - 13, undefined, [120, 96])
    for (const y of [18, 108]) block(40, 74, 2, oak, d, y, front - 11, undefined, [120, 96])
    solid(new CapsuleGeometry(1.1, 14, 4, 10), plain('#b98d3e', 0.3, 0.85), d + (x < 0 ? -22 : -22), 104, front - 7)
    block(92, 9, 34, concrete, d, 0, front + 2, undefined, [200, 200])
    awning(104, 58, d, 238, front - 16, stripes, 6)
    block(54, 62, 4, glass, x + (x < 0 ? 24 : -40), 272, front - 14)
    lay(grime, w, 150, x, h - 75, back + 173.2)
    lay(edge, w, 50, x, 25, back + 173.4, [0, 0, Math.PI])
    block(66, 6, 10, plain('#efe7da'), x + (x < 0 ? 24 : -40), 266, front - 12)
  }

  await breathe()
  // ---- the godown: brick, a rolled-up shutter, steel racks
  const gx = -318
  block(470, 268, 16, brick, gx, 0, back - 8, undefined, [192, 128])
  block(20, 268, 190, brick, gx - 232, 0, back + 95, undefined, [192, 128])
  block(20, 268, 190, brick, gx + 232, 0, back + 95, undefined, [192, 128])
  block(444, 3, 200, concrete, gx, 0, back + 100, undefined, [200, 200])
  block(444, 8, 180, plain('#6f6a64'), gx, 268, back + 84)
  // the beam, the shutter roll and the board over the opening
  const beam = front - 2
  block(488, 62, 20, brick, gx, 268, beam, undefined, [192, 128])
  block(500, 8, 34, concrete, gx, 330, beam, undefined, [200, 200])
  for (let i = 0; i < 5; i++) block(440, 4.6, 3, plain('#8d959e', 0.4, 0.7), gx, 244 + i * 5, beam - 4)
  solid(new CylinderGeometry(11, 11, 440, 20), plain('#7c858f', 0.4, 0.7), gx, 264, beam - 16).rotation.z = Math.PI / 2
  block(190, 40, 4, plain('#26304a', 0.5), gx, 279, beam + 11)
  raised('Godown', 27, gx, 299, beam + 13.4, '#f6efe0', '#b9a67f')
  for (const k of [-84, 84]) solid(new SphereGeometry(1.5, 10, 8), plain('#c9ccd2', 0.3, 0.9), gx + k, 299, beam + 13.4)
  solid(new CapsuleGeometry(1.2, 20, 4, 10), plain('#3a3f46', 0.4, 0.7), gx, 250, beam + 0.5).rotation.z = L
  // the staff door at the back, with its step and handle
  block(86, 210, 5, plain('#3f5578', 0.5, 0.3), gx + 174, 3, back + 2)
  block(74, 200, 4, plain('#6d7f99', 0.5, 0.3), gx + 174, 6, back + 5)
  block(40, 46, 2, glass, gx + 174, 138, back + 7)
  solid(new CapsuleGeometry(1.2, 13, 4, 10), plain('#c9ccd2', 0.3, 0.9), gx + 148, 106, back + 11).rotation.z = L
  block(96, 9, 34, concrete, gx + 174, 3, back + 18, undefined, [200, 200])
  corners(444, 266, gx, back + 1)
  for (const y of [82, 146, 206]) lay(edge, 318, 40, gx - 40, y - 23, back + 1.6)
  lay(grime, 480, 62, gx, 299, beam + 10.6); lay(grime, 256, 190, gx - 110, 170, back + 1.3); lay(grime, 256, 150, gx + 70, 180, back + 1.3)
  lay(edge, 488, 24, gx, 318, beam + 10.9)
  block(444, 2.4, 30, concrete, gx, 0, front + 24, undefined, [200, 200])

  const steel = plain('#3f5578', 0.45, 0.55), tray = plain('#55688a', 0.5, 0.5)
  for (const x of [gx - 196, gx - 40, gx + 116]) for (const z of [back + 14, back + 62]) block(5, 206, 5, steel, x, 3, z)
  for (const y of [18, 82, 146, 206]) { block(318, 3, 54, tray, gx - 40, y, back + 38); block(318, 7, 2, steel, gx - 40, y - 3, back + 65) }
  ;[[-168, 21], [-114, 21], [-66, 21], [-8, 21], [46, 21], [88, 21], [-166, 85], [-112, 85], [-4, 85], [50, 85], [-170, 149], [-120, 149], [-64, 149], [4, 149], [86, 149]].forEach(([x, y], i) => {
    const c = carton(gx + x, y, back + 38 + rnd(-3, 3), [1, 0.9, 0.82][i % 3])
    c.rotation.y = rnd(-0.08, 0.08)
  })
  // a hand trolley against the wall, and a tube light
  const red = plain('#b3261e', 0.45, 0.2), trolley = group(gx + 196, 3, back + 104, street)
  trolley.rotation.set(-0.2, -1.2, 0, 'YXZ')
  for (const s of [-1, 1]) { solid(new CapsuleGeometry(1.5, 120, 4, 10), red, s * 17, 66, 0, trolley); solid(new CylinderGeometry(10, 10, 5, 22), plain('#1c1c1e', 0.9), s * 23, 10, -4, trolley).rotation.z = Math.PI / 2 }
  for (const y of [30, 62, 94, 126]) block(34, 2.4, 2.4, red, 0, y, 0, trolley)
  block(44, 2, 24, red, 0, 2, 12, trolley)
  block(120, 3, 4, glow('#fff6e2', 1.6), gx - 20, 246, back + 70)
  lampLight(430, 250, gx - 20, 205, back + 4)

  await breathe()
  // ---- her home: a painted house, its front room open to us, the front door on the right
  const sx = 272, SW = 500, cream = plain('#efe7da', 0.7)
  const paintwork = std({ map: tile(160, 160, (g) => { box(g, 0, 0, 160, 160, 0, '#9db7ab'); grain(g, 160, 160, 1400, ['#fff', '#6f8d80'], [3, 2], 0.05) }), roughness: 0.95 })
  const PAINTED: [number, number] = [160, 160], PLANK: [number, number] = [120, 96], doorX = 458
  block(SW, 262, 14, plaster, sx, 0, back - 7, undefined, PAINTED)
  block(SW, 3, 190, oak, sx, 0, back + 95, undefined, PLANK)
  block(14, 262, 186, paintwork, sx - SW / 2 + 7, 0, back + 93, undefined, PAINTED)
  block(14, 262, 186, plaster, sx + SW / 2 - 7, 0, back + 93, undefined, PAINTED)
  block(SW, 8, 180, plain('#e5dccd'), sx, 262, back + 84)
  for (const [x, w] of [[35, 26], [400, 22], [512, 20]] as const) { block(w, 250, 22, paintwork, x, 0, front, undefined, PAINTED); block(w + 4, 14, 26, cream, x, 0, front) }
  block(SW, 74, 22, paintwork, sx, 250, front, undefined, PAINTED)
  block(92, 34, 22, paintwork, 456, 216, front, undefined, PAINTED)
  // the doorway, its mat, a bell and a light
  for (const x of [414, 499]) block(6, 216, 26, cream, x, 0, front)
  block(91, 6, 26, cream, 456.5, 212, front)
  block(112, 3, 62, concrete, 456, 0, front + 40, undefined, [200, 200])
  soft(70, 1.4, 38, 0.6, plain('#7a5a3c', 1), 456, 3, front + 44)
  block(5, 9, 2, cream, 401, 128, front + 12)
  soft(10, 15, 9, 2, glow('#ffe0a3', 1.8), 401, 184, front + 16)
  awning(122, 62, 457, 250, front + 11, stripes, 7)
  corners(472, 262, sx, back + 1)
  lay(edge, 500, 70, sx, 287, front + 11.5); lay(grime, 300, 66, 170, 289, front + 11.7)
  lay(grime, 500, 120, sx, 458, front + 1.4); lay(edge, 26, 30, 35, 16, front + 11.6, [0, 0, Math.PI])
  // upstairs: a balcony, a door left open to the evening and a lit window
  block(SW, 196, 18, paintwork, sx, 324, front - 8, undefined, PAINTED)
  block(SW + 14, 11, 76, cream, sx, 322, front + 20)
  for (const [x, w, y, h, lit] of [[sx - 120, 96, 333, 150, 0], [sx + 120, 84, 366, 92, 1]] as const) {
    block(w + 12, h + 8, 6, cream, x, y - 2, front)
    block(w, h, 3, lit ? glow('#f2c878', 0.75) : glass, x, y, front + 3)
    block(3, h, 3, cream, x, y, front + 5)
    block(w, 3, 3, cream, x, y + h * 0.62, front + 5)
  }
  for (let i = 0; i <= 40; i++) block(1.6, 62, 1.6, iron, sx - SW / 2 + i * (SW / 40), 333, front + 54)
  block(SW + 4, 4, 4, teak, sx, 394, front + 54, undefined, PLANK)
  // the front room: window and curtains, sofa, lamp, picture, rug
  const CLOTH = [print('#b3552f', '#f0d9ae', '#5a1f12'), print('#2c5c4c', '#e9dcb8', '#c98a2b'), print('#d09a35', '#7c2f1c', '#fff3d6')]
  block(104, 116, 4, cream, 112, 98, back + 2)
  block(94, 106, 2, plain('#8fb2d8', 0.15, 0.2), 112, 103, back + 4)
  block(3, 106, 3, cream, 112, 103, back + 5)
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) solid(new CylinderGeometry(4.4, 5, 190, 12), CLOTH[2], 112 + s * (40 + i * 8), 124, back + 11)
  solid(new CapsuleGeometry(1.5, 158, 4, 10), plain('#b98d3e', 0.3, 0.85), 112, 221, back + 11).rotation.z = Math.PI / 2
  const sofa = cotton('#45667a'), SO = 282
  soft(176, 24, 74, 6, sofa, SO, 14, back + 48)
  soft(176, 52, 22, 8, sofa, SO, 32, back + 18)
  for (const s of [-1, 1]) { soft(20, 44, 76, 8, sofa, SO + s * 90, 12, back + 48); soft(74, 13, 58, 5, sofa, SO + s * 39, 36, back + 52) }
  for (const x of [SO - 88, SO + 88]) for (const z of [back + 20, back + 78]) block(5, 12, 5, teak, x, 3, z)
  for (const [x, m, r] of [[SO - 56, 0, 0.24], [SO + 52, 1, -0.2]] as const) { const c = soft(38, 36, 12, 5.5, CLOTH[m], x, 47, back + 38); c.rotation.set(-0.3, 0, r) }
  block(96, 66, 3, teak, SO, 132, back + 2, undefined, PLANK)
  sign(88, 58, SO, 165, back + 4.4, (g) => {
    box(g, 0, 0, 88, 58, 0, '#f3e3c4')
    g.fillStyle = '#d9773f'; g.beginPath(); g.arc(60, 22, 10, 0, 7); g.fill()
    for (const [y, c] of [[34, '#8fa98f'], [42, '#5b7f74'], [50, '#2f5550']] as const) { g.fillStyle = c; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(24, y - 13, 48, y + 9, 88, y - 7); g.lineTo(88, 58); g.lineTo(0, 58); g.fill() }
  })
  soft(210, 1.6, 84, 0.7, CLOTH[0], 250, 3, back + 128)
  solid(new CylinderGeometry(13, 15, 3, 24), iron, 396, 4.5, back + 34)
  solid(new CylinderGeometry(1.2, 1.2, 150, 10), iron, 396, 80, back + 34)
  solid(new CylinderGeometry(12, 20, 26, 28, 1, true), glow('#f7dcae', 0.8), 396, 164, back + 34).material.side = 2
  lampLight(300, 260, 372, 150, back + 1)
  lampLight(360, 240, 200, 190, back + 1)
  await breathe()
  // ---- the packing table in the godown, and stock that came in earlier
  const TX = gx + 84, TZ = 118
  block(136, 5, 58, oak, TX, 79, TZ, undefined, PLANK)
  for (const x of [-60, 60]) for (const z of [-22, 22]) block(6, 79, 6, steel, TX + x, 0, TZ + z)
  block(120, 3, 44, tray, TX, 22, TZ)
  carton(TX - 30, 25, TZ, 0.8)
  solid(new CylinderGeometry(6, 6, 5, 24), plain('#c9a26a', 0.4), TX + 52, 86.5, TZ + 8).rotation.x = Math.PI / 2
  ;[[0, 0], [54, 0], [26, 36]].forEach(([x, y], i) => { carton(gx - 158 + x, y, 84).rotation.y = [0, -0.09, 0.14][i] })
  touch(150, 74, gx - 131, 86, street, 0.7)
  touch(170, 84, TX, TZ, street, 0.7)
  pot(-92, front + 34, 1)
  pot(378, front + 34, 0.8)
  touch(430, 40, gx, back + 30)
  touch(220, 90, SO, back + 50)

  await breathe()
  // ---- the street's own life: a tree and a bench in the gap, lamps, the courier's scooter, wires
  await tree(-24, -110)
  for (let i = 0; i < 4; i++) block(94, 3, 8.6, teak, -27, 43, -32 + i * 10.4, undefined, PLANK)
  for (const y of [58, 71]) block(94, 9, 3, teak, -27, y, -39, undefined, PLANK)
  for (const x of [-66, 12]) { block(5, 82, 4, iron, x, 0, -39); block(5, 43, 4, iron, x, 0, -2); block(5, 3, 40, iron, x, 40, -20) }
  touch(112, 58, -27, -18, street, 0.7);
  lampPost(-116)
  lampPost(566)
  // electricity poles behind, and the wires that cross every street
  for (const [x, z] of [[-470, -300], [150, -330]]) { block(12, 620, 12, concrete, x, 0, z); for (const y of [560, 592]) block(96, 5, 6, iron, x, y, z + 8) }
  for (let i = 0; i < 6; i++) {
    const y = 565 + (i % 2) * 32, x = -470 + (i % 3) * 42 - 42, far = i < 4
    solid(new TubeGeometry(new CatmullRomCurve3(far ? [new Vector3(x - 420, y - 10, -240), new Vector3(x - 210, y - 44, -270), new Vector3(x, y, -292), new Vector3(x + 300, y - 62 - i * 5, -306), new Vector3(x + 620, y, -322)] : [new Vector3(x, y, -292), new Vector3(-260, 470 - i * 6, -230), new Vector3(24, 470 + i * 7, -60)]), 40, 0.9, 5), iron, 0, 0, 0)
  }

  await join()

  await breathe()
  // ---- the courier's scooter
  const ride = group(0, -14, 232, street), blue = plain('#2f6391', 0.28, 0.25), rubber = plain('#1b1b1d', 0.9), chrome = plain('#c9ccd2', 0.22, 0.95), seat = plain('#2a211c', 0.6)
  for (const x of [-60, 62]) { solid(new TorusGeometry(17, 5.4, 12, 28), rubber, x, 22.4, 0, ride); solid(new CylinderGeometry(12, 12, 6, 24), chrome, x, 22.4, 0, ride).rotation.x = L }
  const tail = solid(new SphereGeometry(30, 26, 18), blue, -44, 52, 0, ride); tail.scale.set(1.3, 0.62, 0.52); tail.rotation.z = -0.12
  soft(58, 6, 30, 2.6, blue, 8, 24, 0, ride)
  const shield = soft(7, 66, 40, 3.2, blue, 43, 27, 0, ride); shield.rotation.z = 0.22
  const guard = solid(new SphereGeometry(23, 22, 14, 0, Math.PI * 2, 0, 1.5), blue, 62, 24, 0, ride); guard.scale.set(1.08, 1.05, 0.46)
  solid(new CapsuleGeometry(2.4, 74, 4, 10), chrome, 47, 58, 0, ride).rotation.z = 0.24
  solid(new CapsuleGeometry(1.8, 52, 4, 10), rubber, 36, 99, 0, ride).rotation.x = L
  const nose = solid(new SphereGeometry(10, 18, 14), blue, 39, 97, 0, ride); nose.scale.set(1, 0.9, 1.3)
  solid(new SphereGeometry(6, 16, 12), glow('#fff2d0', 0.9), 46, 97, 0, ride).scale.x = 0.55
  for (const z of [-24, 24]) { solid(new CapsuleGeometry(0.6, 16, 3, 6), chrome, 36, 109, z, ride); solid(new CylinderGeometry(6, 6, 1.4, 20), chrome, 36, 120, z, ride).rotation.z = L }
  soft(64, 9, 25, 4, seat, -30, 72, 0, ride)
  soft(44, 38, 42, 2, plain('#234a6c', 0.7), -66, 82, 0, ride)
  soft(46, 5, 44, 2, plain('#1b3b57', 0.7), -66, 119, 0, ride)
  const stand = group(-14, 22, 13, ride)
  solid(new CapsuleGeometry(1.2, 24, 3, 8), chrome, 0, -11, 3, stand).rotation.x = -0.4
  touch(190, 64, 0, 0, ride, 0.6)

  // ---- people
  const tools = { group, solid, plain }, black = plain('#15110f', 0.42)
  await breathe()
  const keeper = makePerson(tools, street, TX, 62, 0.15, { skin: '#a46a43', lip: '#8a4a38', top: cotton('#a98a4e'), legs: cotton('#3a4356'), hair: black, shoes: '#3a2c22', build: 1.06 })
  await breathe()
  const buyer = makePerson(tools, street, 0, 0, 0, { skin: '#bd855b', lip: '#a3463f', top: print('#a32f55', '#f1d3a2', '#5e1230'), legs: cotton('#e9dfcd'), hair: plain('#1a1310', 0.38), shoes: '#8a5a34', scarf: cotton('#d9a345') })
  await breathe()
  const courier = makePerson(tools, street, 0, 0, 0, { skin: '#b0764c', lip: '#8f4f3c', top: cotton('#3b6ea5'), legs: cotton('#2e313a'), hair: black, shoes: '#2a201a' })
  // someone walking past, and someone reading on the bench
  await breathe()
  const passer = makePerson(tools, street, 0, 0, 0, { skin: '#9a6240', lip: '#82442f', top: cotton('#5f7f62'), legs: cotton('#4a4038'), hair: black, shoes: '#2a201a' })
  await breathe()
  const reader = makePerson(tools, street, -48, -14, 0.12, { skin: '#a8704a', lip: '#8a4c3a', top: cotton('#ece5d6'), legs: cotton('#8f8a80'), hair: plain('#8b8782', 0.6), shoes: '#5a3d28' })
  reader.g.position.y = -32
  /** Bent legs for someone who sits; `gap` is how far apart the knees are. */
  const seated = (p: Person, m: MeshStandardMaterial, shoe: string, gap: number) => [-1, 1].map((k) => {
    const leg = group(0, 88, 0, p.g), thigh = group(k * gap, -4, 0, leg), shin = group(k * gap, -6, 44, leg)
    thigh.rotation.x = -1.52
    solid(loft([[4, 8, 8], [-10, 8.6, 8.8], [-46, 7, 7.2]]), m, 0, 0, 0, thigh)
    solid(loft([[7, 6.6, 7], [-16, 6.6, 7.2], [-42, 6.4, 7.6]]), m, 0, 0, 0, shin)
    solid(new RoundedBoxGeometry(8.6, 7, 25, 4, 3.2), plain(shoe, 0.5), 0, -46, 5, shin)
    return leg
  })
  reader.legs.forEach((leg) => { leg.visible = false })
  seated(reader, cotton('#8f8a80'), '#5a3d28', 8.5)
  const bent = seated(courier, cotton('#2e313a'), '#2a201a', 14)
  const news2 = std({ side: DoubleSide, roughness: 1, map: paint(60, 40, (g) => {
    box(g, 0, 0, 60, 40, 0, '#ece7da')
    box(g, 3, 3, 25, 4, 0, '#333'); box(g, 33, 3, 24, 11, 0, '#9a958a')
    for (let i = 0; i < 12; i++) { box(g, 3, 10 + i * 2.4, rnd(18, 25), 0.9, 0, '#8b877d'); if (i > 2) box(g, 33, 10 + i * 2.4, rnd(17, 24), 0.9, 0, '#8b877d') }
  }) })
  for (const s of [-1, 1]) { const o = solid(new PlaneGeometry(27, 38), news2, s * 12.6, 122, 42, reader.g); o.rotation.set(-0.35, s * -0.38, 0); const uv = o.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) / 2 + (s > 0 ? 0.5 : 0)) }
  const cap = plain('#274d78', 0.85), capOn = group(0, 0, 0, courier.head), helmet = group(0, 0, 0, courier.head)
  solid(loft([[13.6, 8.6, 10, 0.4], [17, 9, 10.4, 0.2], [21, 7.8, 9], [24, 3.4, 4], [24.4, 0.2, 0.2]], 28), cap, 0, 0, 0, capOn)
  solid(new RoundedBoxGeometry(13.5, 1.2, 10, 3, 0.5), cap, 0, 15, 13.6, capOn).rotation.x = 0.14
  solid(loft([[7, 9.4, 9.6, -2], [12, 10.6, 12, -0.6], [18, 10.9, 12.6, -0.4], [24, 8.6, 10, -0.6], [28, 3.4, 4, -0.8], [28.6, 0.2, 0.2, -0.8]], 30), plain('#e9e4d8', 0.25), 0, 0, 0, helmet)
  solid(new RoundedBoxGeometry(17, 1.4, 8, 3, 0.6), plain('#274d78', 0.4), 0, 15.5, 13.4, helmet).rotation.x = 0.2
  buyer.g.position.y = 3 // the floor of the house
  for (const p of [keeper, buyer, passer]) touch(62, 50, 0, 2, p.g, 0.7)
  const mark = touch(62, 50, 0, 2, courier.g, 0.7)
  const keeperPhone = phone(keeper.right.hand), buyerPhone = phone(buyer.right.hand), riderPhone = phone(courier.right.hand)
  const inHand = buyerPhone.quaternion.clone(), arm = new Quaternion()
  const atEar = new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(new Vector3(0, 0.28, 0.96), new Vector3(0, -0.96, 0.28), new Vector3(1, 0, 0)))

  // the front door, hung on its right side
  const door = group(495, 3, front - 4, street)
  block(77, 208, 5, teak, -38.5, 0, 0, door, PLANK)
  for (const y of [22, 112]) block(53, 76, 1.6, oak, -38.5, y, 3, door, PLANK)
  const brassy = plain('#b98d3e', 0.3, 0.85)
  block(5, 22, 1.4, brassy, -70, 92, 3.4, door)
  solid(new CapsuleGeometry(1.2, 11, 4, 10), brassy, -64, 104, 7, door).rotation.z = L
  solid(new SphereGeometry(1.6, 12, 10), plain('#1c1c1e', 0.2, 0.5), -38.5, 152, 4, door)

  // the kurta, the open box it goes into, and the closed parcel
  const kurta = soft(27, 6, 22, 2, CLOTH[0], 0, 0, 0), PY = 84
  const open = group(TX - 6, PY, TZ, street)
  const kraft = plain('#bd8e5a', 0.9)
  block(36, 1, 30, kraft, 0, 0, 0, open)
  for (const s of [-1, 1]) {
    block(36, 24, 1, kraft, 0, 0, s * 14.5, open)
    block(1, 24, 29, kraft, s * 17.5, 0, 0, open)
    const a = group(s * 17.5, 24, 0, open), b = group(0, 24, s * 14.5, open)
    block(13, 0.8, 29, kraft, s * 6.5, 0, 0, a)
    block(35, 0.8, 12, kraft, 0, 0, s * 6, b)
    a.rotation.z = -s * 0.6
    b.rotation.x = s * 0.7
  }
  const parcel = group(0, 0, 0, street)
  carton(0, -12.6, 0, 0.7, parcel)

  await joinLimbs([keeper.g, buyer.g, courier.g, passer.g, reader.g, ride, door, open, parcel])

  await breathe()
  // ---- what people see on their screens: drawn cards that face the visitor
  const cards = group(0, 0, 0, all)
  const big = wide ? 1 : 1.12
  const card = (w: number, h: number, x: number, y: number, z: number, fill: string, edge: string, draw: (g: Pen) => void) => {
    const g = group(x, y, z, cards)
    const made = slab(w, h, 16, 8, fill, edge, g, draw)
    return { show(v: number) { made.fade(v); g.scale.setScalar(mix(0.8, 1, v) * big); g.position.y = y - (1 - v) * 20; g.rotation.y = -all.rotation.y }, g }
  }
  const PW = 226, KX = TX + 2, HX = 176, white = '#ffffff'
  const head = (g: Pen, t: string) => { text(g, t, 20, 29, 21, 650, INK); box(g, 20, 48, PW - 40, 1.5, 0, LINE) }
  const done = (g: Pen, y: number, t: string) => {
    const w = width(t, 17, 650) + 26, x = (PW - w) / 2
    box(g, 20, y, PW - 40, 30, 7, '#E3F2E9')
    tick(g, x + 9, y + 15, 9)
    text(g, t, x + 26, y + 16, 17, 650, OK)
  }
  const button = (g: Pen, y: number, t: string) => { box(g, 20, y, PW - 40, 30, 7, BRAND); text(g, t, PW / 2, y + 16, 17, 600, white, 'center') }
  // her phone: the store page, then paid, then delivered
  const shop = [0, 1].map((paid) => card(PW, 182, HX, 306, 112, white, LINE, (g) => {
    head(g, 'Aarna Atelier')
    box(g, 20, 60, 66, 68, 8, '#F6E8D6')
    g.fillStyle = '#b3552f'
    g.beginPath()
    for (const [x, y] of [[46, 68], [60, 68], [74, 80], [68, 90], [63, 86], [67, 121], [39, 121], [43, 86], [38, 90], [32, 80]]) g.lineTo(x, y)
    g.fill()
    text(g, 'Cotton kurta, M', 98, 72, 17, 600, INK)
    text(g, '₹1,299', 98, 95, 20, 650, INK)
    text(g, 'In stock', 98, 117, 16, 600, OK)
    if (paid) done(g, 138, 'Order placed')
    else button(g, 138, 'Pay ₹1,299')
  }))
  const say = (t: string, x: number, y: number, z: number, ours: boolean) => {
    const w = width(t, 21, 600) + 36
    return card(w, 50, x, y, z, ours ? BRAND : white, ours ? '#3F27C4' : LINE, (g) => text(g, t, 18, 26, 21, 600, ours ? white : INK))
  }
  const nearby = say("I'm nearby with your parcel.", wide ? -52 : -6, 226, 196, true), home = say("Okay, I'm home.", wide ? HX + 12 : HX - 30, wide ? 240 : 296, 100, false)
  const askOtp = say('Your OTP, please?', 318, 240, 130, true), otp = say('4826', doorX + 18, 240, 130, false)
  const out = card(208, 52, 0, 246, 200, white, LINE, (g) => { tick(g, 27, 26, 11, BRAND); text(g, 'Out for delivery', 47, 27, 20, 650, INK) })
  // her order updates on WhatsApp, sent through KeenVector: confirmed, out for delivery, delivered
  const update = (words: string, x: number, y: number) => card(236, 92, x, y, 124, '#E7F8EC', '#9FD8B2', (g) => {
    text(g, 'WhatsApp', 20, 24, 15, 700, '#0B6B4F')
    text(g, 'Aarna Atelier', 20, 46, 16, 500, INK)
    text(g, words, 20, 69, 18, 700, INK)
  })
  const confirmed = update('Your order is confirmed', HX, 262), coming = update('Out for delivery', wide ? HX : HX + 76, 262), arrived = update('Delivered', doorX - 40, 285)
  // the godown's screen: the order, the count before and after, then packed
  const order = card(PW, 146, KX, 292, 112, white, LINE, (g) => {
    head(g, 'New order')
    text(g, 'Cotton kurta, M', 20, 70, 18, 600, INK)
    text(g, '1', PW - 20, 70, 18, 600, INK, 'right')
    done(g, 96, 'Paid ₹1,299')
  })
  const count = [12, 11].map((n) => card(PW, 118, KX, 292, 112, white, LINE, (g) => {
    head(g, 'Cotton kurta, M')
    text(g, 'In stock', 20, 84, 19, 500, MUTED)
    text(g, String(n), PW - 20, 84, 38, 650, n === 12 ? INK : OK, 'right')
  }))
  const pack = [0, 1].map((ok) => card(PW, 104, KX, 292, 112, white, LINE, (g) => { head(g, 'Cotton kurta, M'); if (ok) done(g, 60, 'Packed'); else button(g, 60, 'Mark packed') }))
  // the order on its way
  const nw = width('New order', 20, 650) + 36
  const news = card(nw, 48, 0, 0, 150, BRAND, '#3F27C4', (g) => text(g, 'New order', nw / 2, 25, 20, 650, white, 'center'))

  const S = (n: number, s = 0) => STEP * n + s
  // he parks at the godown, walks to the table and back to his box; later from the kerb to her door
  const PARK = -60, HERE = 245, KERB = 204, TAKE = TX + 104
  const TO_TABLE: [number, number, number][] = [[S(2, 2.2), PARK - 28, KERB], [S(2, 2.9), TAKE, 116], [S(2, 4), TAKE, 116], [S(2, 4.7), PARK - 80, KERB - 4], [S(3, 0.6), PARK - 80, KERB - 4], [S(3, 1), PARK - 28, KERB]]
  const TO_DOOR: [number, number, number][] = [[S(5, 0.8), HERE - 28, KERB], [S(5, 1.9), 366, 88]]
  const HERS: [number, number, number][] = [[S(4, 4), HX, -48], [S(5, 0.6), doorX - 2, -48], [S(5, 1.5), doorX + 2, 50]]
  /** An angle that moves from one [time, angle] to the next. */
  const turn = (keys: [number, number][], t: number) => keys.reduce((a, [when, to], i) => (i ? mix(a, to, ramp(t, keys[i - 1][0], when)) : to), 0)
  const PAST: [number, number, number][] = [[4.5, 760, 146], [16, -760, 146]]

  const drift = await sky(), canvas = renderer.domElement
  let frames = 0

  let lastX = 0
  const scale = wide ? 0.95 : 0.67
  all.scale.setScalar(scale)
  return {
    lift: 0.1,
    draw(t, clock) {
      const at = (a: number, b = a + 0.35) => ramp(t, a, b), within = (a: number, b: number) => at(a) * (1 - at(b, b + 0.3))
      const part = (a: number, b: number) => Math.min(Math.max((t - a) / (b - a), 0), 1)
      canvas.style.opacity = String(Math.min(1, t / 0.4)) // the story starts again: a new day, not a jump
      // phones are too narrow for both places: the view walks between them and goes along with the rider
      const look = turn([[S(1, 0.1), 238], [S(1, 1.3), gx + 54], [S(3, 1.6), gx + 54], [S(3, 3.6), 330], [S(3, 4.5), 330], [S(4, 0.3), 62], [S(4, 4.1), 62], [S(5, 0.2), 330]], t)
      all.position.set(wide ? 0 : -look * scale, -165 * scale, 0)
      all.rotation.y = wide ? 0.15 + Math.sin(clock * 0.35) * 0.035 : 0.08
      mirror.offset.x = all.rotation.y * 1.4 // reflections slide as the view moves
      drift(clock)

      // screens and words
      const pay = S(0, 2.8), drop = S(1, 3.9), packed = S(2, 2.5)
      shop[0].show(t < pay ? at(0.5) : 0)
      shop[1].show(t >= pay ? 1 - at(S(1, 0)) : 0)
      const fly = at(S(1, 0.1), S(1, 1.2))
      news.show(within(S(1, 0.05), S(1, 1.1)))
      news.g.position.set(mix(HX, KX, fly), mix(290, 292, fly) + Math.sin(fly * Math.PI) * 70, 150)
      order.show(within(S(1, 1.2), S(1, 2.7)))
      count[0].show(t < drop ? at(S(1, 3)) : 0)
      count[1].show(t >= drop ? 1 - at(S(2, 0)) : 0)
      if (t >= drop && t < drop + 0.4) count[1].g.scale.multiplyScalar(1 + Math.sin(((t - drop) / 0.4) * Math.PI) * 0.09)
      pack[0].show(t < packed ? at(S(2, 0.3)) : 0)
      pack[1].show(t >= packed ? 1 - at(S(3, 0)) : 0)
      out.show(within(S(3, 1), S(3, 3.9)))
      confirmed.show(within(S(1, 1.3), S(1, 4.6)))
      coming.show(within(S(3, 3.1), S(4, 1.4)))
      nearby.show(within(S(4, 1.9), S(4, 3.9)))
      home.show(within(S(4, 2.8), S(4, 4)))
      askOtp.show(within(S(5, 1.9), S(5, 3.3)))
      otp.show(within(S(5, 2.6), S(5, 3.4)))
      arrived.show(at(S(5, 3.9)))

      // the scooter: in from the left, off to the right, round the block, a stop to ring her, then her door
      const slow = (v: number) => 1 - (1 - v) ** 2
      const rx = t < S(3) ? mix(-840, PARK, slow(part(S(2, 0.3), S(2, 1.9)))) : t < S(4) ? mix(PARK, 860, part(S(3, 1.5), S(3, 4.3)) ** 2) : t < S(4, 4) ? mix(-840, -40, slow(part(S(4, 0.1), S(4, 1.6)))) : mix(-40, HERE, at(S(4, 4.1), S(5, 0)))
      const moving = Math.min(1, Math.abs(rx - lastX) * 2)
      lastX = rx
      ride.visible = courier.g.visible = t > S(2, 0.3)
      ride.position.set(rx, -14 + Math.sin(clock * 31) * 0.25 * moving, 232)
      out.g.position.x = rx - 20
      const on = t < S(3) ? 1 - at(S(2, 1.9), S(2, 2.2)) : t < S(5) ? at(S(3, 1), S(3, 1.35)) : 1 - at(S(5, 0), S(5, 0.35)), up = on > 0.5
      const he = along(t < S(4) ? TO_TABLE : TO_DOOR, t), she = along(HERS, t)
      const ground = -14 * Math.min(Math.max((he.z - 172) / 18, 0), 1)
      courier.g.position.set(mix(he.x, rx - 28, on), mix(ground, -14, on), mix(he.z, 232, on))
      if (up) courier.g.position.y = ride.position.y
      courier.g.rotation.y = turn([[S(2, 1.9), 1.57], [S(2, 2.3), 3.59], [S(2, 2.8), 3.59], [S(2, 3), 4.23], [S(2, 3.9), 4.23], [S(2, 4.2), 6.5], [S(3, 0.5), 6.6], [S(3, 0.9), 7.85], [S(5, 0.4), 7.85], [S(5, 0.8), 8.51], [S(5, 1.8), 8.51], [S(5, 2), 8.11]], t)
      courier.legs.forEach((l) => { l.visible = !up })
      bent.forEach((l) => { l.visible = up })
      helmet.visible = up
      stand.rotation.z = -1.35 * on // folded back while he rides
      capOn.visible = mark.visible = !up
      buyer.g.position.set(she.x, 3, she.z)
      buyer.g.rotation.y = turn([[S(4, 3.9), -0.45], [S(4, 4.2), 1.4], [S(5, 0.5), 1.4], [S(5, 0.8), 0], [S(5, 1.3), 0], [S(5, 1.7), -1.25]], t)
      door.rotation.y = -1.45 * at(S(5, 0.3), S(5, 0.8))
      const ring = within(S(4, 1.7), S(4, 3.8)), code = within(S(5, 1.9), S(5, 3.1))
      buyerPhone.visible = t < S(4, 4) || code > 0.05
      keeperPhone.visible = t < S(2)
      riderPhone.visible = ring > 0.05

      // the kurta goes into the box and the box is closed; then table, rider, scooter box, rider, her hands
      const lower = at(S(2, 0.8), S(2, 1.5)), shut = t >= S(2, 2.2), take = at(S(2, 3.2), S(2, 3.7)), load = at(S(3, 0.05), S(3, 0.55)) * (1 - at(S(5, 0.4), S(5, 0.8))), give = at(S(5, 3.4), S(5, 3.8))
      kurta.visible = open.visible = t > S(1, 4) && !shut
      kurta.position.set(mix(TX + 30, TX - 6, lower), PY + 5 + Math.sin(lower * Math.PI) * 42, TZ)
      parcel.visible = shut && load < 0.99
      const ahead = (p: Person, d: number): [number, number] => [p.g.position.x + Math.sin(p.g.rotation.y) * d, p.g.position.z + Math.cos(p.g.rotation.y) * d]
      const [hx, hz] = ahead(courier, 41), [bx, bz] = ahead(buyer, 38), hy = courier.g.position.y + 117
      const step = (table: number, hand: number, trunk: number, her: number) => mix(mix(mix(table, hand, take), trunk, load), her, give)
      parcel.position.set(step(TX - 6, hx, rx - 66, bx), step(PY + 12.6, hy, 87, 112) + Math.sin(load * Math.PI) * 34, step(TZ, hz, 232, bz))
      parcel.rotation.y = take * (1 - load) * courier.g.rotation.y

      // bodies: breathing, walking, reading a phone, ringing, carrying
      ;[keeper, buyer, courier, passer, reader].forEach((p, i) => { p.body.position.y = Math.sin(clock * 1.7 + i * 2) * 0.9; p.head.rotation.set(0, 0, Math.sin(clock * 0.8 + i) * 0.03) })
      const hold = (p: Person, v: number, tap: number) => holdPhone(p, v, tap, clock)
      // the hand goes to the jaw and the phone lies along the cheek, screen inwards
      const call = (p: Person, v: number, ph: Group) => {
        const { upper, fore } = p.right
        upper.rotation.set(mix(upper.rotation.x, -1.57, v), 0, mix(upper.rotation.z, -0.33, v))
        fore.rotation.set(mix(fore.rotation.x, -2.54, v), 0, mix(fore.rotation.z, 0.25, v))
        ph.quaternion.copy(inHand).slerp(arm.copy(upper.quaternion).multiply(fore.quaternion).invert().multiply(atEar), v)
        p.head.rotation.x = mix(p.head.rotation.x, 0.02, v)
      }
      hold(keeper, within(S(1, 1), S(2, -0.3)), within(S(1, 1.5), S(1, 2.6)))
      const busy = within(S(2, 0.4), S(2, 2.7))
      carry(keeper, busy)
      keeper.left.fore.rotation.x += busy * (0.35 + Math.sin(clock * 7) * 0.12)
      keeper.right.fore.rotation.x += busy * (0.35 - Math.sin(clock * 7) * 0.12)
      keeper.head.rotation.x += busy * 0.36
      keeper.g.rotation.y = mix(0.15, 0.7, within(S(2, 2.8), S(3, 1)))

      hold(buyer, Math.max(1 - at(S(4, 3.7), S(4, 4)), code), within(0.6, pay + 0.2))
      call(buyer, ring, buyerPhone)
      walk(buyer, she)
      carry(buyer, at(S(5, 3.1), S(5, 3.5)))
      buyer.head.rotation.x = Math.max(buyer.head.rotation.x, at(S(5, 3.8), S(5, 4.1)) * 0.22)

      hold(courier, 0, 0)
      walk(courier, he)
      courier.body.rotation.x = on * 0.16
      if (up) for (const [a, k] of [[courier.left, 1], [courier.right, -1]] as const) { a.upper.rotation.set(-0.78, 0, k * 0.16); a.fore.rotation.set(-0.36, 0, k * -0.06) }
      call(courier, ring, riderPhone)
      carry(courier, at(S(2, 2.9), S(2, 3.3)) * (1 - at(S(3, 0.4), S(3, 0.7))) + at(S(5, 0.4), S(5, 0.7)) * (1 - at(S(5, 3.7), S(5, 4.1))))

      const gone = along(PAST, t)
      passer.g.visible = gone.go > 0
      passer.g.position.set(gone.x, 0, gone.z)
      passer.g.rotation.y = -1.57
      hold(passer, 0, 0)
      walk(passer, gone)
      carry(reader, 1)
      reader.head.rotation.x = 0.3
    }
  }
}
