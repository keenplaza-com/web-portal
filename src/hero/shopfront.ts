import { CapsuleGeometry, CylinderGeometry, PlaneGeometry, SphereGeometry, TorusGeometry } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { loft } from './people'
import { INK, type Kit } from './stage'
import { L, type Street } from './street'

// A row of shops: the front, the lit room behind it, the goods on the shelves and the floor above. Used by the
// street on Home and the street of trades on Use cases. 1 unit is 1 cm.
export const W = 300, FRONT = 0, BACK = -150
const D = FRONT - BACK

/** `goods` gets the places on the shelves and the height of the counter's top. */
export type Shop = { name: string; url: string; paint: string; board: string; cloth: string; goods: (x: number, shelf: [number, number][], top: number) => void }

export function makeShops(kit: Kit, street3d: Street) {
  const { breathe, group, mesh, keep, text, box, width } = kit
  const { street, tile, std, plain, brick, plaster, concrete, teak, oak, print, folds, mirror, glass, iron, solid, block, soft, sign, glow, lampLight, edge, grime, lay, corners, raised, awning, touch } = street3d
  const brass = plain('#a98a4c', 0.3, 0.8), cream = plain('#efe7da', 0.7), stone = plain('#d8d0c4', 0.85), BRICK: [number, number] = [192, 128], WOOD: [number, number] = [120, 96]
  // the street's reflection, lying thinly on the shop windows
  const pane = std({ map: mirror, transparent: true, opacity: 0.2, depthWrite: false, roughness: 0.08, metalness: 0.2, envMapIntensity: 2 })

  // ---- goods
  const vase = (x: number, y: number, z: number, s: number, c: string) => solid(loft([[0, 6, 6], [2, 7, 7], [14, 11, 11], [24, 8, 8], [30, 4, 4], [34, 5.4, 5.4], [34.4, 4, 4]].map(([a, b, d]) => [a * s, b * s, d * s]), 22), plain(c, 0.3), x, y, z)
  const lamp = (x: number, y: number, z: number, s: number) => {
    solid(loft([[0, 7, 7], [3, 7, 7], [5, 3, 3], [14, 6.5, 6.5], [24, 2.4, 2.4], [30, 1.6, 1.6]].map(([a, b, d]) => [a * s, b * s, d * s]), 20), plain('#2a2320', 0.3, 0.3), x, y, z)
    solid(new CylinderGeometry(9 * s, 15 * s, 18 * s, 26, 1, true), glow('#ffe2a8', 0.9), x, y + 37 * s, z).material.side = 2
  }
  const bag = (x: number, y: number, z: number, s: number, c: string) => {
    const m = plain(c, 0.45)
    solid(loft([[0, 19, 7], [1.5, 20, 8], [14, 18, 7], [25, 14, 4.6], [26, 12, 3]].map(([a, b, d]) => [a * s, b * s, d * s]), 28), m, x, y, z)
    solid(new TorusGeometry(8.5 * s, 1.1 * s, 8, 22, Math.PI), m, x, y + 25 * s, z)
    solid(new RoundedBoxGeometry(5 * s, 4 * s, 2 * s, 2, 0.6), brass, x, y + 15 * s, z + 7.4 * s)
  }
  const shoe = (x: number, y: number, z: number, s: number, c: string) => {
    const g = group(x, y, z, street), m = plain(c, 0.6)
    g.scale.setScalar(s)
    g.rotation.y = 0.25
    solid(new RoundedBoxGeometry(31, 4, 11.4, 3, 1.9), plain('#f6f2ea', 0.6), 0, 2, 0, g)
    const toe = solid(new SphereGeometry(8, 20, 14), m, 7, 4, 0, g); toe.scale.set(1.15, 0.85, 0.66)
    solid(loft([[3, 11, 5.2], [9, 9.6, 5], [14, 6.6, 4.3], [18, 5.6, 4], [18.4, 4, 2.8]], 22), m, -5.4, 0, 0, g)
    for (let i = 0; i < 4; i++) solid(new CapsuleGeometry(0.5, 5.4, 3, 6), plain('#f6f2ea', 0.7), -0.4 + i * 2.5, 13.4 - i * 1.5, 0, g).rotation.x = L
    solid(new RoundedBoxGeometry(9, 2.2, 10.9, 2, 0.8), plain('#f6f2ea', 0.6), -4, 8, 0, g).rotation.z = 0.5
  }
  const CLOTH = [print('#b3552f', '#f0d9ae', '#5a1f12'), print('#2c5c4c', '#e9dcb8', '#c98a2b')]


  /** One shop front: pillars, name board, window, door with handle and step, awning, lit room behind. */
  const front = async (s: Shop, x: number) => {
    const coat = std({ color: s.paint, roughness: 0.42, bumpMap: folds, bumpScale: 0.5 }), deep = plain(s.board, 0.45)
    const IN = W - 50, winW = 156, winX = x - IN / 2 + winW / 2, doorW = IN - winW - 8, doorX = x + IN / 2 - doorW / 2
    // the room
    block(W, 250, 10, plaster, x, 0, BACK - 5, undefined, [160, 160])
    block(W, 3, D, oak, x, 0, BACK + D / 2, undefined, WOOD)
    for (const k of [-1, 1]) block(10, 250, D, plaster, x + k * (W / 2 - 5), 0, BACK + D / 2, undefined, [160, 160])
    block(W, 6, D, cream, x, 244, BACK + D / 2)
    corners(W - 20, 244, x, BACK + 0.8)
    lampLight(280, 230, x - 30, 150, BACK + 1.6)
    const shelf: [number, number][] = []
    for (const y of [104, 152]) for (const [cx, n] of [[x - 84, 2], [x + 44, 3]] as const) {
      const w = n * 40
      block(w, 3.4, 32, teak, cx, y, BACK + 17, undefined, WOOD)
      lay(edge, w, 26, cx, y - 13, BACK + 1.9)
      for (let k = 0; k < n; k++) shelf.push([cx - w / 2 + 20 + k * 40, y + 3.4])
    }
    block(138, 60, 44, teak, x - 34, 3, BACK + 86, undefined, WOOD)
    for (let k = 0; k < 4; k++) block(30, 46, 1.4, oak, x - 84 + k * 33.4, 9, BACK + 108.6, undefined, WOOD)
    soft(146, 4, 50, 1.4, plain('#efebe3', 0.2), x - 34, 63, BACK + 86)
    touch(170, 74, x - 34, BACK + 88)
    for (const k of [-70, 20]) { solid(new CylinderGeometry(0.4, 0.4, 30, 6), iron, x + k, 229, BACK + 96); solid(new SphereGeometry(6, 16, 12), glow('#ffe3ad', 2.2), x + k, 210, BACK + 96) }
    s.goods(x, shelf, 67)

    await breathe()
    // the front
    for (const k of [-1, 1]) {
      const px = x + k * (W / 2 - 13)
      block(25, 250, 22, coat, px, 0, FRONT); block(29, 20, 27, deep, px, 0, FRONT); block(29, 9, 27, deep, px, 232, FRONT); block(13, 176, 3, deep, px, 38, FRONT + 11)
      lay(edge, 25, 44, px, 42, FRONT + 12.8, [0, 0, Math.PI])
    }
    block(W, 56, 24, coat, x, 246, FRONT)
    block(W - 2, 7, 38, cream, x, 302, FRONT + 2)
    block(W - 58, 38, 4, deep, x, 255, FRONT + 13)
    lay(edge, W, 20, x, 292, FRONT + 15.6)
    raised(s.name, 27, x, 274, FRONT + 15.4, '#fdf6e6', mixDark(s.board))
    block(winW + 8, 38, 20, coat, winX, 0, FRONT); block(winW - 14, 24, 2, deep, winX, 7, FRONT + 10)
    block(winW + 10, 5, 28, cream, winX, 38, FRONT + 2)
    sign(width(s.url, 12.5, 600) + 18, 20, winX + 9, 19, FRONT + 11.6, (g) => { const w = width(s.url, 12.5, 600) + 18; box(g, 0, 0, w, 20, 2, '#ffffff'); text(g, s.url, w / 2, 10.5, 12.5, 600, INK, 'center') })
    block(3.6, 204, 8, iron, winX + 2, 43, FRONT); block(winW, 3.4, 8, iron, winX, 204, FRONT)
    for (const [cx, w] of [[winX - winW / 4, winW / 2 - 2], [winX + winW / 4, winW / 2 - 2]] as const) mesh(keep(new PlaneGeometry(w, 203)), pane, street).position.set(cx, 144, FRONT + 3)
    await breathe()
    // the door
    const dx = doorX
    block(7, 246, 20, coat, dx - doorW / 2 - 1, 0, FRONT)
    for (const k of [-1, 1]) block(8, 214, 6, coat, dx + k * (doorW / 2 - 6), 4, FRONT - 4)
    block(doorW - 8, 50, 6, coat, dx, 4, FRONT - 4); block(doorW - 8, 10, 6, coat, dx, 208, FRONT - 4); block(doorW, 4, 12, coat, dx, 218, FRONT)
    block(doorW - 24, 20, 1.4, brass, dx, 14, FRONT - 0.4)
    mesh(keep(new PlaneGeometry(doorW - 20, 154)), pane, street).position.set(dx, 131, FRONT - 2)
    solid(new CapsuleGeometry(1.5, 34, 4, 12), brass, dx - doorW / 2 + 11, 112, FRONT + 4.5)
    for (const k of [-14, 14]) solid(new CylinderGeometry(1, 1, 6, 8), brass, dx - doorW / 2 + 11, 112 + k, FRONT + 1.5).rotation.x = L
    soft(doorW + 20, 9, 40, 1.6, stone, dx, 0, FRONT + 26)
    touch(doorW + 54, 62, dx, FRONT + 32, street, 0.7)
    lay(edge, W - 50, 40, x, 226, FRONT + 11.9)
    awning(W - 26, 74, x, 248, FRONT + 13, std({ map: tile(32, 16, (g) => { box(g, 0, 0, 32, 16, 0, '#f4ede0'); box(g, 0, 0, 16, 16, 0, s.cloth) }), bumpMap: folds, bumpScale: 1.6, roughness: 0.95, side: 2 }), 11)
    for (const k of [-1, 1]) solid(new CapsuleGeometry(0.9, 72, 3, 8), iron, x + k * (W / 2 - 16), 232, FRONT + 46).rotation.x = L + 0.36
    touch(W, 40, x, FRONT + 20, street, 0.6)
  }

  /** Above `n` shops: one brick wall, a string course, windows that mirror the street, a cornice; houses at both ends. */
  const upstairs = (n: number) => {
    const wall = W * n + 40, end = wall / 2
    block(wall, 176, 20, brick, 0, 309, FRONT - 6, undefined, BRICK)
    block(wall + 6, 9, 32, stone, 0, 306, FRONT)
    block(wall + 16, 12, 44, stone, 0, 485, FRONT - 2); block(wall + 8, 8, 32, stone, 0, 477, FRONT - 2)
    lay(edge, wall, 40, 0, 457, FRONT + 4.6)
    for (let x = 190 - end; x < end - 150; x += 385) lay(grime, 260, 110, x, 420, FRONT + 4.8)
    const curtain = glow('#f3cd86', 0.7)
    for (let i = 0; i < n * 2.5; i++) {
      const x = 62 - end + i * 124, lit = i % 4 === 2
      block(68, 92, 7, cream, x, 352, FRONT + 4)
      block(58, 82, 3, lit ? curtain : glass, x, 357, FRONT + 7)
      block(3, 82, 3, cream, x, 357, FRONT + 9); block(58, 3, 3, cream, x, 404, FRONT + 9)
      block(82, 6, 18, stone, x, 346, FRONT + 9)
      lay(edge, 82, 26, x, 333, FRONT + 4.7); lay(grime, 78, 42, x, 324, FRONT + 4.9)
      lay(edge, 58, 24, x, 427, FRONT + 9.2)
    }
    // the houses at both ends
    for (const k of [-1, 1]) {
      block(300, 430, 170, plain(k < 0 ? '#cdb897' : '#b9a79c', 0.95), k * (end + 170), 0, BACK + 60)
      block(310, 10, 180, cream, k * (end + 170), 430, BACK + 60)
      lay(grime, 300, 180, k * (end + 170), 340, BACK + 145.4)
      for (const x of [k * (end + 80), k * (end + 170)]) { block(60, 84, 5, cream, x, 290, BACK + 146); block(50, 74, 3, glass, x, 295, BACK + 149) }
      block(74, 210, 6, cream, k * (end + 70), 0, BACK + 146); block(60, 200, 5, teak, k * (end + 70), 4, BACK + 149, undefined, WOOD); block(94, 9, 34, concrete, k * (end + 70), 0, BACK + 164)
    }
  }
  return { vase, lamp, bag, shoe, CLOTH, front, upstairs }
}

/** The side of a raised letter: its board's colour, darker. */
const mixDark = (hex: string) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * 0.55).toString(16).padStart(2, '0')).join('')
