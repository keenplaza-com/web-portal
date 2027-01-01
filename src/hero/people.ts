// The people of the godown scene, built from smooth cross-sections. 1 unit is 1 cm; everyone is about 170 tall.
import { BufferAttribute, BufferGeometry, CatmullRomCurve3, CapsuleGeometry, MeshStandardMaterial, SphereGeometry, TubeGeometry, Vector3, type Group, type Mesh } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mix } from './stage'

/** Height, half width, half depth, and how far forward the middle sits. */
export type Ring = [y: number, rx: number, rz: number, z?: number]

/** A closed smooth body through the rings, top or bottom first. */
export function loft(rings: Ring[], around = 28) {
  const pos: number[] = [], uv: number[] = [], index: number[] = [], steps = 5
  const at = (i: number, k: 0 | 1 | 2 | 3) => rings[Math.max(0, Math.min(rings.length - 1, i))][k] ?? 0
  const rows = (rings.length - 1) * steps
  for (let r = 0; r <= rows; r++) {
    const i = Math.min(Math.floor(r / steps), rings.length - 2), t = r / steps - i
    // Catmull-Rom between rings, so the outline has no corners
    const v = ([0, 1, 2, 3] as const).map((k) => {
      const a = at(i - 1, k), b = at(i, k), c = at(i + 1, k), d = at(i + 2, k)
      return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)
    })
    for (let s = 0; s <= around; s++) {
      const a = (s / around) * Math.PI * 2 + Math.PI // the seam is at the back
      pos.push(Math.sin(a) * Math.max(v[1], 0.01), v[0], Math.cos(a) * Math.max(v[2], 0.01) + v[3])
      uv.push(s / around, r / rows)
    }
  }
  const up = rings[rings.length - 1][0] > rings[0][0], W = around + 1
  for (let r = 0; r < rows; r++) for (let s = 0; s < around; s++) {
    const a = r * W + s, b = a + 1, c = a + W, d = c + 1
    if (up) index.push(a, b, d, a, d, c)
    else index.push(a, d, b, a, c, d)
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3))
  g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2))
  g.setIndex(index)
  g.computeVertexNormals()
  const n = g.attributes.normal
  for (let r = 0; r <= rows; r++) {
    const a = r * W, b = a + around, v = new Vector3(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize()
    n.setXYZ(a, v.x, v.y, v.z)
    n.setXYZ(b, v.x, v.y, v.z)
  }
  return g
}

type Look = { skin: string; lip: string; top: MeshStandardMaterial; legs: MeshStandardMaterial; hair: MeshStandardMaterial; shoes: string; scarf?: MeshStandardMaterial; build?: number }
type Tools = { group: (x?: number, y?: number, z?: number, parent?: Group) => Group; solid: (g: BufferGeometry, m: MeshStandardMaterial, x: number, y: number, z: number, parent: Group) => Mesh; plain: (c: string, rough?: number) => MeshStandardMaterial }

export function makePerson({ group, solid, plain }: Tools, street: Group, x: number, z: number, turn: number, o: Look) {
  const woman = !!o.scarf, g = group(x, 0, z, street), skin = plain(o.skin, 0.52), dark = plain('#1b1512', 0.35)
  g.rotation.y = turn
  g.scale.setScalar(woman ? 0.96 : 1)
  const legs = [-1, 1].map((s) => {
    const leg = group(0, 88, 0, g)
    solid(loft(woman ? [[84, 6.4, 7.4], [70, 7, 8], [47, 5.6, 6.2], [30, 5.2, 6], [14, 3.6, 4.2], [7, 3.5, 4]] : [[92, 7.6, 8.6], [80, 8.6, 9.8], [68, 8.7, 9.6], [50, 7.4, 8], [30, 6.9, 7.8], [12, 6.2, 7.4], [5, 6.5, 8]]), o.legs, s * 8, -88, 0, leg)
    solid(new RoundedBoxGeometry(8.6, 7, 25, 4, 3.2), plain(o.shoes, 0.45), s * 8.2, -83.4, 4, leg).rotation.y = s * 0.12
    solid(new RoundedBoxGeometry(8.4, 2, 24.6, 2, 0.9), plain('#4a3626', 0.8), s * 8.2, -86.9, 4, leg).rotation.y = s * 0.12
    return leg
  })
  const body = group(0, 0, 0, g), b = o.build ?? 1
  solid(loft(woman
    ? [[54, 21, 15.5], [57, 20.8, 15.2], [74, 18.6, 13.6], [92, 16.6, 12], [105, 13.6, 10.2], [117, 14.6, 11.2, 0.8], [126, 15.6, 11.4, 1], [135, 16, 9.8, 0], [141, 13.4, 8.2, -0.5], [145.5, 7.4, 6.6, -0.6], [147, 5.6, 5.6, -0.5]]
    : [[75, 18.2 * b, 13 * b], [76.5, 18.6 * b, 13.4 * b], [95, 17.2 * b, 12.6 * b], [106, 16.4 * b, 11.6 * b], [119, 18 * b, 12 * b], [130, 19.4 * b, 12], [138, 19, 10.6], [143, 15, 9], [147, 8, 7.2, -0.4], [149, 6.4, 6.4, -0.4]], 36), o.top, 0, 0, 0, body)
  solid(loft([[142, 6, 6, -0.6], [148, 5.1, 5.3, -0.2], [156, 5.2, 5.6, 0.2]], 20), skin, 0, 0, 0, body)
  if (!woman) {
    // collar and button line
    for (const s of [-1, 1]) { const c = solid(new RoundedBoxGeometry(6.4, 4.6, 1.2, 2, 0.5), o.top, s * 3.6, 146.6, 6.4, body); c.rotation.set(-0.55, s * 0.5, s * -0.5) }
    for (let i = 0; i < 5; i++) solid(new SphereGeometry(0.55, 8, 6), plain('#f4efe6', 0.4), 0, 136 - i * 11, [11.3, 12.2, 11.9, 11.7, 12.1][i] * (i > 1 ? b : 1), body)
  } else {
    const path = [[7, 92, 15], [9, 112, 14.4], [10.5, 130, 12.6], [11, 142, 6], [11, 143.4, -2], [10, 130, -11.6], [8, 104, -12.6], [6, 80, -15]].map((p) => new Vector3(...(p as [number, number, number])))
    solid(new TubeGeometry(new CatmullRomCurve3(path), 50, 3.6, 10), o.scarf!, 0, 0, 0, body).scale.z = 1.02
  }

  const head = group(0, 155, 0, body), face = group(0, 9, 1, head)
  solid(loft([[-11.6, 1.6, 1.8, 5], [-11, 3.6, 3.6, 4.6], [-8.6, 5.5, 6, 2.9], [-5, 6.7, 8, 1.2], [-1, 7.2, 8.9, 0.5], [3, 7.5, 9.3, 0], [7, 7.3, 9.1, -0.4], [10, 5.6, 7.1, -0.7], [11.8, 2.6, 3.4, -0.8], [12.2, 0.2, 0.2, -0.8]], 36), skin, 0, 0, 0, face)
  solid(loft([[3, 0.7, 0.7], [0.5, 1, 1.5], [-2, 1.7, 2.3], [-3.3, 1.5, 1.6], [-3.9, 0.3, 0.3]], 14), skin, 0, 0, 8.9, face)
  for (const s of [-1, 1]) {
    const white = solid(new SphereGeometry(1.45, 16, 12), plain('#f6f1ea', 0.25), s * 3, 1.7, 7.9, face)
    white.scale.set(1.15, 0.72, 0.9)
    solid(new SphereGeometry(0.82, 14, 10), dark, s * 2.95, 1.65, 8.75, face).scale.z = 0.6
    const lid = solid(new CapsuleGeometry(0.42, 2.5, 3, 8), skin, s * 3, 2.75, 8.75, face)
    lid.rotation.set(0, s * 0.3, Math.PI / 2)
    const brow = solid(new CapsuleGeometry(woman ? 0.34 : 0.52, 3, 3, 8), o.hair, s * 3.2, 4.5, 8.5, face)
    brow.rotation.set(0, s * 0.35, Math.PI / 2 - s * 0.1)
    solid(new SphereGeometry(1, 12, 10), skin, s * 7.5, 0.2, -0.6, face).scale.set(0.9, 2.7, 1.7)
  }
  const mouth = solid(new CapsuleGeometry(0.62, 3, 4, 10), plain(o.lip, 0.5), 0, -5.9, 8.25, face)
  mouth.rotation.z = Math.PI / 2
  mouth.scale.z = 0.7
  const crown = solid(loft([[-6, 4.4, 3.6, -5.8], [-3, 6.8, 5.6, -4.4], [1, 7.9, 7.4, -2.6], [5, 8.4, 9, -1.2], [8.6, 8, 9.1, -0.5], [11.6, 6.2, 7.2, -0.5], [13.4, 2.8, 3.4, -0.9], [13.8, 0.2, 0.2, -1]], 32), o.hair, 0, 0, 0, face)
  crown.scale.x = 1.02
  if (woman) solid(loft([[9, 5, 4, -7], [2, 7.6, 5.4, -7.2], [-8, 7.8, 4.6, -7.6], [-20, 7, 3.8, -9], [-32, 5, 3, -10.4], [-39, 1.4, 1, -11]], 24), o.hair, 0, 0, 0, face)

  /** Shoulder, then elbow; the hand carries whatever it holds. */
  const arm = (s: number) => {
    const upper = group(s * (woman ? 15 : 17.6), 138, 0, body), fore = group(0, -29, 0, upper), r = woman ? 0.86 : 1
    solid(loft([[3.6, 0.3, 0.3], [3, 3.4 * r, 3.8 * r], [0, 4.9 * r, 5.6 * r], [-8, 4.9 * r, 5.4 * r], [woman ? -28 : -21, 4.7 * r, 5 * r], [woman ? -29 : -22, 4 * r, 4.3 * r]], 20), o.top, 0, 0, 0, upper)
    solid(loft([[-14, 3.7 * r, 4 * r], [-26, 3.5 * r, 3.7 * r], [-31, 3.3 * r, 3.5 * r]], 16), skin, 0, 0, 0, upper)
    solid(loft(woman ? [[2, 3.6, 3.8], [-4, 3.9, 4], [-16, 3.3, 3.4], [-17, 2.6, 2.7]] : [[3, 2.6, 2.6], [0, 3.6, 3.8], [-6, 3.7, 3.9], [-16, 2.8, 2.9], [-25, 2.3, 2]], 16), woman ? o.top : skin, 0, 0, 0, fore)
    if (woman) solid(loft([[-14, 2.6, 2.7], [-25, 2, 1.8]], 14), skin, 0, 0, 0, fore)
    const hand = group(0, -25, 0, fore)
    solid(new RoundedBoxGeometry(2.8, 8.4, 6.6, 4, 1.3), skin, 0, -4, 0, hand)
    for (let i = 0; i < 4; i++) { const f = solid(new CapsuleGeometry(0.78, 5.2, 4, 8), skin, -s * 0.9, -10, -2.4 + i * 1.6, hand); f.rotation.z = -s * 0.32 }
    const thumb = solid(new CapsuleGeometry(0.9, 4, 4, 8), skin, -s * 1, -4.6, 4.1, hand)
    thumb.rotation.set(-0.5, 0, -s * 0.3)
    return { upper, fore, hand }
  }
  return { g, body, head, legs, left: arm(1), right: arm(-1) }
}
export type Person = ReturnType<typeof makePerson>

/** One hand holds a phone (`v`), the other taps it (`tap`). */
export const holdPhone = (p: Person, v: number, tap: number, clock: number) => {
  p.right.upper.rotation.set(mix(-0.1, -0.62, v), 0, mix(-0.1, 0.1, v))
  p.right.fore.rotation.set(mix(-0.25, -1.35, v), 0, mix(0, 0.45, v))
  p.left.upper.rotation.set(mix(0, -0.6, tap), 0, mix(0.1, -0.15, tap))
  p.left.fore.rotation.set(mix(-0.12, -1.4, tap) + tap * Math.max(0, Math.sin(clock * 11)) * 0.1, 0, mix(0, -0.55, tap))
  p.head.rotation.x = v * 0.34
}
export const carry = (p: Person, v: number) => [p.left, p.right].forEach((a, i) => {
  a.upper.rotation.set(mix(a.upper.rotation.x, -0.5, v), 0, mix(a.upper.rotation.z, i ? -0.05 : 0.05, v))
  a.fore.rotation.set(mix(a.fore.rotation.x, -1.1, v), 0, mix(a.fore.rotation.z, 0, v))
})
export const walk = (p: Person, w: { far: number; go: number }) => {
  const s = Math.sin((w.far * Math.PI) / 68) * 0.42 * w.go
  p.legs[0].rotation.x = s
  p.legs[1].rotation.x = -s
  p.left.upper.rotation.x += s * 0.8
  p.right.upper.rotation.x -= s * 0.8
  p.body.position.y += Math.abs(s) * -3
}
/** Where someone is along a path of [time, x, z] points, which way they face, and how far they have walked. */
export const along = (path: [number, number, number][], t: number) => {
  let far = 0
  for (let i = 1; i < path.length; i++) {
    const [t0, x0, z0] = path[i - 1], [t1, x1, z1] = path[i], v = Math.min(Math.max((t - t0) / (t1 - t0), 0), 1), d = Math.hypot(x1 - x0, z1 - z0)
    if (t < t1 || i === path.length - 1) return { x: mix(x0, x1, v), z: mix(z0, z1, v), far: far + d * v, go: d && v > 0 && v < 1 ? 1 : 0 }
    far += d
  }
  return { x: path[0][1], z: path[0][2], far, go: 0 }
}
