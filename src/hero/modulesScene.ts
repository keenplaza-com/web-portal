import { BoxGeometry, MeshLambertMaterial } from 'three'
import { BRAND, INK, LINE, mix, MUTED, ramp, type Built, type Kit } from './stage'

// Features: one order travels across the six areas; each lifts as the order reaches it and stays ticked.
const TILES = [
  ['Online store', 'Order placed'], ['Payments', 'Offer, GST, total'], ['Stock', 'One piece held'],
  ['Orders', 'Packed and shipped'], ['Customers', 'Sees the same steps'], ['Reports', 'Counted as a sale']
]
// the order's way round: along the top, back along the bottom
const AT = [[-1, 1], [0, 1], [1, 1], [1, -1], [0, -1], [-1, -1]]
const TW = 176, TH = 132, GAP = 14

export function build({ wide, group, mesh, keep, slab, text, tick }: Kit): Built {
  const floor = group(0, wide ? -16 : -8)
  floor.scale.setScalar(wide ? 0.9 : 0.53)
  floor.rotation.set(-0.86, 0, 0)
  const board = group(0, 0, 0, floor)
  board.rotation.z = 0.36
  const spot = AT.map(([c, r]) => [c * (TW + GAP), (r * (TH + GAP)) / 2])
  const tiles = TILES.map(([name, what], i) => {
    const g = group(spot[i][0], spot[i][1], 0, board)
    slab(TW, TH, 16, 18, '#ffffff', LINE, g, (x) => {
      // phones show the board at half size: only the name, larger
      text(x, name, 18, wide ? 34 : 38, wide ? 25 : 29, 650, INK)
      if (wide) text(x, what, 18, 62, 17, 500, MUTED)
    })
    const done = group(TW / 2 - 30, -TH / 2 + 30, 1, g)
    const mark = slab(34, 34, 17, 1, '#ffffff', '#ffffff', done, (x) => tick(x, 17, 17, 15, BRAND))
    return { g, done, mark }
  })
  const parcel = group(0, 0, 0, board)
  const carton = mesh(keep(new BoxGeometry(62, 62, 46)), keep(new MeshLambertMaterial({ color: '#C79A62' })), parcel, 23)
  const tape = mesh(keep(new BoxGeometry(63, 14, 47)), keep(new MeshLambertMaterial({ color: '#8A5A12' })), parcel, 23)
  carton.rotation.z = tape.rotation.z = 0.12

  return {
    draw(t) {
      // 1.15 s a tile: 0.5 to arrive, the rest to stay; the last 2 s rest and clear
      const at = Math.min(t / 1.15, 5.999), i = Math.floor(at), go = ramp(at - i, 0, 0.45), from = Math.max(i - 1, 0)
      const end = ramp(t, 8.3, 8.9)
      parcel.position.set(mix(spot[from][0], spot[i][0], go) + 34, mix(spot[from][1], spot[i][1], go) - 34, 10 + Math.sin(go * Math.PI) * 54 + (i === 0 ? (1 - go) * 160 : 0) + end * 200)
      parcel.scale.setScalar(Math.max(0.001, (i === 0 ? go : 1) * (1 - end)))
      tiles.forEach((k, n) => {
        const here = n === i ? go : n === i - 1 ? 1 - go : 0
        k.g.position.z = here * 16 * (1 - end)
        const on = (n < i - 1 ? 1 : n === i - 1 ? ramp(go, 0.5, 1) : n === 5 && i === 5 ? ramp(t, 7.4, 7.8) : 0) * (1 - end)
        k.mark.fade(on)
        k.done.scale.setScalar(0.5 + on * 0.5)
      })
    }
  }
}
