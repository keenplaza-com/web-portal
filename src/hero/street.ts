import { AdditiveBlending, AmbientLight, BoxGeometry, CapsuleGeometry, CatmullRomCurve3, CylinderGeometry, DoubleSide, HemisphereLight, MeshBasicMaterial, MeshStandardMaterial, NeutralToneMapping, NoColorSpace, PCFShadowMap, PlaneGeometry, PMREMGenerator, RepeatWrapping, SphereGeometry, TubeGeometry, Vector3, type BufferGeometry, type Group, type Material, type Mesh, type Texture } from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { loft } from './people'
import type { Kit } from './stage'

// What the two street scenes on Home share: evening light, materials, ground, sky, and the things found on any
// street. 1 unit is 1 cm. Everything is drawn here; nothing is downloaded.
type Pen = CanvasRenderingContext2D
export const L = Math.PI / 2

export type Street = Awaited<ReturnType<typeof makeStreet>>

export async function makeStreet(kit: Kit) {
  const { breathe, wide, scene, renderer, sun, trash, group, mesh, keep, paint, text, box, width } = kit
  // ---- light: a low warm sun, a cool sky, lamps inside
  renderer.toneMapping = NeutralToneMapping
  renderer.toneMappingExposure = 1.02
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFShadowMap
  renderer.shadowMap.autoUpdate = false
  const maker = new PMREMGenerator(renderer), room = new RoomEnvironment(), around = maker.fromScene(room, 0.04)
  scene.environment = around.texture
  scene.environmentIntensity = 0.34
  trash.push(around, maker, room)
  scene.children.filter((l): l is AmbientLight => l instanceof AmbientLight).forEach((l) => (l.intensity = 0.15))
  scene.add(new HemisphereLight('#d3ddf0', '#c09a76', 1.5))
  sun.color.set('#ffe8cc')
  sun.intensity = 2.9
  sun.position.set(-520, 640, 720)
  sun.castShadow = true
  sun.shadow.mapSize.setScalar(wide ? 2048 : 1024)
  Object.assign(sun.shadow.camera, { left: -760, right: 760, top: 560, bottom: -460, near: 100, far: 2400 })
  sun.shadow.radius = 5
  sun.shadow.normalBias = 1.2
  sun.shadow.bias = -0.0004

  const all = group()
  all.rotation.x = 0.015 // eye level
  const street = group(0, 0, 0, all)

  // ---- materials, all drawn here
  let seed = 11
  const rnd = (a = 0, b = 1) => a + ((seed = (seed * 16807) % 2147483647) / 2147483647) * (b - a)
  const grain = (g: Pen, w: number, h: number, n: number, colours: string[], size: [number, number], alpha: number) => {
    g.globalAlpha = alpha
    for (let i = 0; i < n; i++) { g.fillStyle = colours[i % colours.length]; g.fillRect(rnd(0, w), rnd(0, h), rnd(size[0] * 0.4, size[0]), rnd(size[1] * 0.4, size[1])) }
    g.globalAlpha = 1
  }
  const tile = (w: number, h: number, draw: (g: Pen) => void, bump = false): Texture => {
    const t = paint(w, h, draw)
    t.wrapS = t.wrapT = RepeatWrapping
    if (bump) t.colorSpace = NoColorSpace
    return t
  }
  const std = (o: ConstructorParameters<typeof MeshStandardMaterial>[0]) => keep(new MeshStandardMaterial({ roughness: 0.85, ...o }))
  const plains = new Map<string, MeshStandardMaterial>()
  const plain = (c: string, roughness = 0.8, metalness = 0) => {
    const k = c + roughness + metalness
    if (!plains.has(k)) plains.set(k, std({ color: c, roughness, metalness }))
    return plains.get(k)!
  }
  const blocks = (w: number, h: number, bw: number, bh: number, gap: number, joint: string, shades: string[]) => {
    const jobs: [number, number, string, number, number, number][] = []
    for (let r = 0; r * bh < h; r++) for (let k = 0; k * bw < w; k++) jobs.push([k * bw + (r % 2) * (bw / 2), r * bh, shades[Math.floor(rnd(0, shades.length))], rnd(0.3, 1), rnd(-0.5, 0.5), rnd(0, 0.9)])
    const each = (g: Pen, f: (c: string, v: number) => string) => jobs.forEach(([x, y, c, v, dy, cut]) => { for (const o of x + bw > w ? [0, -w] : [0]) box(g, x + o + gap / 2 + cut / 2, y + gap / 2 + dy, bw - gap - cut, bh - gap - cut * 0.4, gap * (0.5 + cut), f(c, v)) })
    return std({
      map: tile(w, h, (g) => { box(g, 0, 0, w, h, 0, joint); each(g, (c) => c); grain(g, w, h, w * h * 0.05, ['#000', '#fff', '#3a2016'], [2.4, 1.2], 0.07) }),
      bumpMap: tile(w, h, (g) => { box(g, 0, 0, w, h, 0, '#000'); each(g, (_, v) => `rgb(${170 * v + 60},${170 * v + 60},${170 * v + 60})`); grain(g, w, h, w * h * 0.06, ['#000', '#fff'], [2, 1.4], 0.16) }, true),
      bumpScale: 3.4, roughness: 0.92
    })
  }
  await breathe()
  const brick = blocks(192, 128, 24, 8, 1.3, '#a89a8b', ['#8a4a38', '#985643', '#7e4131', '#a2644f', '#8f4f3d', '#743a2c', '#9b6a55'])
  await breathe()
  const paving = blocks(240, 180, 60, 30, 1.2, '#7d746c', ['#b3a89e', '#a99e94', '#bdb3a9', '#afa196', '#a3988f'])
  await breathe()
  const plaster = std({ map: tile(160, 160, (g) => { box(g, 0, 0, 160, 160, 0, '#efe4d2'); grain(g, 160, 160, 900, ['#fff', '#cdbb9f'], [9, 7], 0.08) }), roughness: 0.95 })
  await breathe()
  const concrete = std({ map: tile(200, 200, (g) => { box(g, 0, 0, 200, 200, 0, '#a9a7a2'); grain(g, 200, 200, 1500, ['#fff', '#6d6a66', '#8b8884'], [12, 6], 0.07) }), roughness: 0.88 })
  const wood = (base: string, dark: string) => std({ map: tile(120, 96, (g) => {
    box(g, 0, 0, 120, 96, 0, base)
    for (let i = 0; i < 190; i++) { g.globalAlpha = rnd(0.05, 0.22); g.strokeStyle = i % 4 ? dark : '#fff2dc'; g.lineWidth = rnd(0.3, 1.1); const y = rnd(0, 96); g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(40, y + rnd(-3, 3), 80, y + rnd(-3, 3), 120, y); g.stroke() }
    g.globalAlpha = 1
  }), roughness: 0.6 })
  await breathe()
  const teak = wood('#8f5d36', '#4b2b14'), oak = wood('#b98a58', '#6d4522')
  await breathe()
  const board = std({ map: tile(50, 36, (g) => {
    box(g, 0, 0, 50, 36, 0, '#bd8e5a')
    grain(g, 50, 36, 500, ['#fff', '#7d5328'], [7, 0.5], 0.1)
    box(g, 21, 0, 8, 36, 0, '#d2b083')
    box(g, 33, 20, 13, 11, 0.6, '#f3eee4')
    for (let i = 0; i < 9; i++) box(g, 34.4 + i * 1.2, 21.5, rnd(0.3, 0.8), 5, 0, '#222')
    box(g, 34.4, 27.6, 8, 0.8, 0, '#777')
  }), roughness: 0.9 })
  const print = (base: string, ink: string, second: string) => std({ map: tile(96, 96, (g) => {
    box(g, 0, 0, 96, 96, 0, base)
    for (let r = 0; r < 12; r++) for (let k = 0; k < 8; k++) {
      const x = k * 12 + (r % 2) * 6 + 3, y = r * 8 + 4
      g.fillStyle = ink
      for (let p = 0; p < 4; p++) { g.beginPath(); g.ellipse(x + Math.cos(p * 1.571) * 1.5, y + Math.sin(p * 1.571) * 1.1, 1.1, 0.75, 0, 0, 7); g.fill() }
      g.fillStyle = second
      g.fillRect(x - 0.4, y - 0.3, 0.8, 0.6)
    }
    box(g, 0, 90, 96, 6, 0, ink)
    box(g, 0, 91.6, 96, 1, 0, second)
  }), roughness: 0.9 })
  // soft folds and weave, so cloth does not look like plastic
  await breathe()
  const folds = tile(128, 128, (g) => {
    box(g, 0, 0, 128, 128, 0, '#808080')
    for (let i = 0; i < 46; i++) { g.globalAlpha = rnd(0.06, 0.2); g.strokeStyle = i % 2 ? '#fff' : '#000'; g.lineWidth = rnd(2, 7); const x = rnd(0, 128); g.beginPath(); g.moveTo(x, rnd(-20, 60)); g.quadraticCurveTo(x + rnd(-14, 14), 70, x + rnd(-10, 10), rnd(80, 150)); g.stroke() }
    grain(g, 128, 128, 2600, ['#fff', '#000'], [1, 1], 0.12)
  }, true)
  const cotton = (c: string) => std({ color: c, roughness: 0.96, bumpMap: folds, bumpScale: 2.4 })

  // window glass: a dark room behind, and the sky, clouds and roofs across the street lying faintly on top
  await breathe()
  const mirror = tile(96, 128, (g) => {
    const sky = g.createLinearGradient(0, 0, 0, 128)
    sky.addColorStop(0, '#7f9dc4'); sky.addColorStop(0.55, '#8b97ab'); sky.addColorStop(0.62, '#3a4454'); sky.addColorStop(1, '#1d2733')
    g.fillStyle = sky; g.fillRect(0, 0, 96, 128)
    for (let i = 0; i < 16; i++) { g.globalAlpha = 0.13; g.fillStyle = '#fff'; g.beginPath(); g.ellipse(rnd(0, 96), rnd(10, 52), rnd(8, 20), rnd(3, 7), 0, 0, 7); g.fill() }
    g.globalAlpha = 0.85
    for (const [x, w, y] of [[0, 17, 66], [17, 14, 54], [31, 22, 72], [53, 12, 60], [65, 20, 50], [85, 11, 69]] as const) box(g, x, y, w, 128 - y, 0, '#2a3340')
    g.globalAlpha = 0.16
    g.fillStyle = '#fff'
    for (const x of [12, 44]) { g.beginPath(); g.moveTo(x + 26, 0); g.lineTo(x + 40, 0); g.lineTo(x + 2, 128); g.lineTo(x - 12, 128); g.fill() }
    g.globalAlpha = 1
  })
  await breathe()
  const glass = std({ map: mirror, roughness: 0.1, metalness: 0.15, envMapIntensity: 1.6 })
  await breathe()
  const asphalt = std({ map: tile(160, 160, (g) => { box(g, 0, 0, 160, 160, 0, '#5d5c60'); grain(g, 160, 160, 5000, ['#8b898c', '#37363a', '#77757a'], [1.3, 1.1], 0.5) }), roughness: 0.97 })

  // ---- building blocks
  const solid = (g: BufferGeometry, m: MeshStandardMaterial, x: number, y: number, z: number, parent: Group = street) => {
    const o = mesh(keep(g), m, parent)
    o.position.set(x, y, z)
    o.castShadow = o.receiveShadow = true
    return o
  }
  /** A block standing on `y`; a drawn material repeats every `size` centimetres. */
  const block = (w: number, h: number, d: number, m: MeshStandardMaterial, x: number, y: number, z: number, parent?: Group, size?: [number, number]) => {
    const g = new BoxGeometry(w, h, d)
    if (size) {
      const uv = g.attributes.uv, face = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]]
      for (let i = 0; i < uv.count; i++) { const f = face[Math.floor(i / 4)]; uv.setXY(i, (uv.getX(i) * f[0]) / size[0], (uv.getY(i) * f[1]) / size[1]) }
    }
    return solid(g, m, x, y + h / 2, z, parent)
  }
  const soft = (w: number, h: number, d: number, r: number, m: MeshStandardMaterial, x: number, y: number, z: number, parent?: Group) => solid(new RoundedBoxGeometry(w, h, d, 3, r), m, x, y + h / 2, z, parent)
  const sign = (w: number, h: number, x: number, y: number, z: number, draw: (g: Pen) => void, parent: Group = street) => {
    const m = mesh(keep(new PlaneGeometry(w, h)), std({ map: paint(w, h, draw), roughness: 0.6 }), parent)
    m.position.set(x, y, z)
    m.receiveShadow = true
    return m
  }
  const glow = (c: string, k: number) => std({ color: c, emissive: c, emissiveIntensity: k })
  const shade = keep(new MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, map: paint(64, 64, (g) => {
    const r = g.createRadialGradient(32, 32, 2, 32, 32, 32)
    r.addColorStop(0, 'rgba(25,15,8,.55)')
    r.addColorStop(1, 'rgba(25,15,8,0)')
    g.fillStyle = r
    g.fillRect(0, 0, 64, 64)
  }) }))
  const warm = keep(new MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, blending: AdditiveBlending, map: paint(64, 64, (g) => {
    const r = g.createRadialGradient(32, 32, 0, 32, 32, 32)
    r.addColorStop(0, 'rgba(255,190,110,.42)')
    r.addColorStop(0.5, 'rgba(255,180,100,.14)')
    r.addColorStop(1, 'rgba(255,170,90,0)')
    g.fillStyle = r
    g.fillRect(0, 0, 64, 64)
  }) }))
  /** Lamp light on the wall behind, drawn: a real lamp would be worked out for every pixel of the street. */
  const lampLight = (w: number, h: number, x: number, y: number, z: number) => mesh(keep(new PlaneGeometry(w, h)), warm, street).position.set(x, y, z)
  // drawn dirt and shade that lie on a surface; everything in `flats` is joined up like the rest of the scenery
  const film = (w: number, h: number, draw: (g: Pen) => void) => keep(new MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, map: paint(w, h, draw) }))
  await breathe()
  const edge = film(16, 64, (g) => {
    const r = g.createLinearGradient(0, 0, 0, 64)
    r.addColorStop(0, 'rgba(24,14,8,.62)'); r.addColorStop(0.35, 'rgba(24,14,8,.24)'); r.addColorStop(1, 'rgba(24,14,8,0)')
    g.fillStyle = r
    g.fillRect(0, 0, 16, 64)
  })
  await breathe()
  const grime = film(256, 128, (g) => {
    for (let i = 0; i < 46; i++) {
      const x = rnd(4, 252), h = rnd(20, 118), w = rnd(1.5, 7), r = g.createLinearGradient(0, 0, 0, h)
      r.addColorStop(0, `rgba(42,28,18,${rnd(0.06, 0.2)})`); r.addColorStop(1, 'rgba(42,28,18,0)')
      g.fillStyle = r
      g.fillRect(x, 0, w, h)
    }
  })
  await breathe()
  const cracks = film(640, 170, (g) => {
    for (let i = 0; i < 9; i++) { const x = rnd(40, 600), y = rnd(20, 150), q = rnd(14, 46), r = g.createRadialGradient(x, y, 1, x, y, q); r.addColorStop(0, `rgba(40,30,24,${rnd(0.1, 0.24)})`); r.addColorStop(1, 'rgba(40,30,24,0)'); g.fillStyle = r; g.fillRect(x - q, y - q, q * 2, q * 2) }
    g.strokeStyle = 'rgba(38,30,26,.7)'
    for (let i = 0; i < 11; i++) {
      let x = rnd(20, 620), y = rnd(10, 160), a = rnd(0, 6.3)
      g.lineWidth = rnd(0.5, 1.3)
      g.beginPath(); g.moveTo(x, y)
      for (let k = 0; k < 9; k++) { a += rnd(-0.7, 0.7); x += Math.cos(a) * rnd(4, 12); y += Math.sin(a) * rnd(3, 8); g.lineTo(x, y); if (k % 4 === 2) { g.lineTo(x + rnd(-12, 12), y + rnd(-8, 8)); g.moveTo(x, y) } }
      g.stroke()
    }
  })
  const lay = (m: MeshBasicMaterial, w: number, h: number, x: number, y: number, z: number, turn: [number, number, number] = [0, 0, 0]) => {
    const o = mesh(keep(new PlaneGeometry(w, h)), m, street)
    o.position.set(x, y, z)
    o.rotation.set(...turn)
  }
  const L = Math.PI / 2
  /** Darker corners of a room's back wall: along the ceiling, the floor and both sides. */
  const corners = (w: number, h: number, x: number, z: number) => {
    lay(edge, w, 80, x, h - 40, z); lay(edge, w, 46, x, 26, z, [0, 0, Math.PI])
    lay(edge, h, 74, x - w / 2 + 37, h / 2, z + 0.3, [0, 0, L]); lay(edge, h, 74, x + w / 2 - 37, h / 2, z + 0.3, [0, 0, -L])
  }
  /** Letters that stand off the board: the same word cut out several times, one behind the other. */
  const raised = (t: string, size: number, x: number, y: number, z: number, face: string, side: string) => {
    const w = width(t, size, 700) + 12, h = size * 1.4, map = paint(w, h, (g) => text(g, t, w / 2, h / 2 + 1, size, 700, '#fff', 'center'))
    const cut = [side, face].map((color) => std({ map, color, alphaTest: 0.5, roughness: 0.45 }))
    for (let i = 0; i < 7; i++) solid(new PlaneGeometry(w, h), cut[i === 6 ? 1 : 0], x, y, z + i * 0.65)
  }
  /** A cloth awning: it sags between its arms, folds run down it and the front edge hangs in scallops. */
  const awning = (w: number, d: number, x: number, y: number, z: number, m: MeshStandardMaterial, n: number) => {
    const wave = (u: number) => Math.cos(((u + w / 2) / w) * n * Math.PI * 2), top = new PlaneGeometry(w, d, n * 10, 10), lip = new PlaneGeometry(w, 16, n * 10, 4)
    for (const [g, hang] of [[top, 0], [lip, 1]] as const) {
      const p = g.attributes.position, uv = g.attributes.uv
      for (let i = 0; i < p.count; i++) {
        const u = p.getX(i), v = 1 - uv.getY(i), f = wave(u)
        if (hang) p.setXYZ(i, u, -d * 0.4 + f * 1.8 - v * (13 - f * 4), d * 0.92 + f * 2.2 * v + 0.4)
        else p.setXYZ(i, u, -d * 0.4 * v - Math.sin(v * Math.PI) * 4 + f * 1.8 * v, d * 0.92 * v)
        uv.setX(i, (uv.getX(i) * n) / 2)
      }
      g.computeVertexNormals()
      solid(g, m, x, y, z)
    }
  }
  const carton = (x: number, y: number, z: number, s = 1, parent?: Group) => soft(50 * s, 36 * s, 42 * s, 0.9, board, x, y, z, parent)
  /** A phone held in a hand, its screen lit. */
  const phone = (hand: Group) => {
    const p = group(2, -9, 3, hand)
    soft(8.6, 17, 1.1, 0.5, plain('#101114', 0.25, 0.4), 0, -8.5, 0, p)
    const glass = block(7.6, 15.4, 0.2, glow('#cfc6ff', 0.9), 0, -7.7, 0.6, p)
    glass.castShadow = false
    p.rotation.x = -1.95
    return p
  }
  /** The soft dark patch where something touches the floor. */
  const touch = (w: number, d: number, x: number, z: number, parent: Group = street, y = 3.6) => {
    const m = mesh(keep(new PlaneGeometry(w, d)), shade, parent)
    m.position.set(x, y, z)
    m.rotation.x = -Math.PI / 2
    return m
  }

  await breathe()
  const stripes = std({ map: tile(32, 16, (g) => { box(g, 0, 0, 32, 16, 0, '#f1e9db'); box(g, 0, 0, 16, 16, 0, '#b4573c') }), bumpMap: folds, bumpScale: 1.5, roughness: 0.95, side: DoubleSide })
  const iron = plain('#2c3036', 0.5, 0.5)

  /** Paving, kerb stones, the road and the lane behind. */
  const ground = async (long = 1900) => {
    block(long, 20, 387, paving, 0, -20, -21.5, undefined, [240, 180])
    const stone = [plain('#a9a49c', 0.95), plain('#9b968f', 0.95), plain('#b4afa6', 0.95)]
    for (let i = 0; i < long / 60; i++) soft(58.6, 17, 15, 1.6, stone[(i * 7) % 3], 20 - long / 2 + i * 60, -15 + rnd(-0.6, 1), 180 + rnd(-0.5, 0.5))
    block(long, 4, 420, asphalt, 0, -18, 397, undefined, [160, 160])
    block(3000, 4, 700, plain('#a39c95', 1), 0, -6, -560)
    for (let x = 310 - long / 2; x < long / 2; x += 640) lay(cracks, 640, 170, x, 0.5, 86, [-L, 0, 0])
    lay(edge, long, 26, 0, -13.6, 200, [-L, 0, 0])
  }
  const tree = async (tx: number, tz: number) => {
      const at = group(tx, 0, tz, street)
    await breathe()
    const bark = std({ map: tile(40, 120, (g) => { box(g, 0, 0, 40, 120, 0, '#6b5442'); grain(g, 40, 120, 700, ['#3f2f23', '#8f7660'], [1.6, 16], 0.35) }), bumpMap: folds, bumpScale: 4, roughness: 1 })
    solid(loft([[0, 17, 16], [8, 12, 12], [60, 9, 9, 2], [150, 8, 8, -2], [240, 7.4, 7.4, 3], [360, 4, 4, 0]], 18), bark, 0, 0, -2, at)
    for (const [r, y, k] of [[0.7, 300, 90], [-0.75, 280, 96], [0.25, 340, 80]] as const) { const o = solid(loft([[0, 5, 5], [k, 1.6, 1.6]], 10), bark, 0, y, 0, at); o.rotation.z = r }
    const LEAF = ['#3f7a3c', '#52904a', '#356b36', '#6aa355'].map((c) => plain(c, 0.75)), puff = [[-24, 440, -110, 74], [-78, 396, -104, 52], [34, 404, -120, 54], [-20, 376, -84, 50], [-58, 470, -124, 44], [14, 486, -116, 46]]
    for (let i = 0; i < 620; i++) {
      if (i % 60 === 0) await breathe()
      const [x, y, z, r] = puff[i % 6], a = rnd(0, 6.3), b = Math.acos(rnd(-1, 1)), q = r * Math.cbrt(rnd(0.35, 1))
      const leaf = solid(new SphereGeometry(8.5, 6, 4), LEAF[i % 4], x + 24 + Math.sin(b) * Math.cos(a) * q, y + Math.cos(b) * q * 0.8, z + 110 + Math.sin(b) * Math.sin(a) * q, at)
      leaf.scale.set(1, 0.16, 0.6)
      leaf.rotation.set(rnd(-0.9, 0.9), rnd(0, 6.3), rnd(-0.9, 0.9))
    }
    for (let i = 0; i < 16; i++) { const f = solid(new SphereGeometry(4.4, 6, 4), LEAF[i % 4], rnd(-86, 94), 0.8, rnd(50, 270), at); f.scale.set(1, 0.1, 0.55); f.rotation.y = rnd(0, 6) }
      touch(90, 70, tx, tz - 2, street, 0.7)
  }
  const lampPost = (x: number) => {
      solid(loft([[0, 9, 9], [12, 8, 8], [16, 3.6, 3.6], [250, 3, 3], [392, 2.4, 2.4]], 14), iron, x, 0, 164)
      solid(new TubeGeometry(new CatmullRomCurve3([new Vector3(x, 388, 164), new Vector3(x, 412, 160), new Vector3(x + 18, 424, 150), new Vector3(x + 44, 420, 140)]), 16, 2, 8), iron, 0, 0, 0)
      solid(new CylinderGeometry(5, 12, 9, 20), iron, x + 46, 416, 139)
      solid(new SphereGeometry(7.5, 16, 10), glow('#ffe7b8', 2), x + 46, 411, 139).scale.y = 0.6
      touch(44, 36, x, 166, street, 0.7)
      }
    const pot = (x: number, z: number, s: number) => {
      const pot = group(x, 0, z, street)
      pot.scale.setScalar(s)
      solid(loft([[0, 12, 12], [2, 12.6, 12.6], [26, 17, 17], [28, 19, 19], [33, 19, 19], [33.5, 16, 16], [30, 15, 15]], 28), plain('#a9532f', 0.85), 0, 0, 0, pot)
      for (let i = 0; i < 46; i++) {
        const a = i * 2.4, r = rnd(2, 19), leaf = solid(new SphereGeometry(6.4, 10, 8), plain(['#2f6d38', '#3d8244', '#285c32', '#4c9150'][i % 4], 0.6), Math.sin(a) * r, 36 + rnd(0, 44) * (1 - r / 34), Math.cos(a) * r, pot)
        leaf.scale.set(0.42, 1.25, 0.1)
        leaf.rotation.set(rnd(-0.9, 0.9), a, rnd(-0.9, 0.9))
      }
      touch(58, 44, 0, 0, pot, 0.6)
      }
    /** Call once all scenery stands. */
    const join = async () => {
    // The scenery never moves: join everything of one material into one piece, or a phone draws 300 of them a frame.
    street.updateWorldMatrix(true, true)
    const home = street.matrixWorld.clone().invert(), same = new Map<Material, BufferGeometry[]>(), flats: Material[] = [shade, edge, grime, cracks, warm]
    const found: Mesh[] = []
    street.traverse((o) => { found.push(o as Mesh) })
    for (const m of found) {
      if (!m.isMesh || !(m.castShadow || flats.includes(m.material as Material))) continue
      await breathe()
      const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()
      g.applyMatrix4(home.clone().multiply(m.matrixWorld))
      const key = m.material as Material
      if (!same.has(key)) same.set(key, [])
      same.get(key)!.push(g)
      m.visible = false
    }
    for (const [m, parts] of same) {
      await breathe()
      const o = mesh(keep(mergeGeometries(parts)), m, street)
      o.castShadow = o.receiveShadow = !flats.includes(m)
      parts.forEach((g) => g.dispose())
    }
  }
  const joinLimbs = async (people: Group[]) => {
    // Everything that moves as one limb and has one material becomes one piece: 30 pieces a person, not 70.
    const limbs: Group[] = []
    ;people.forEach((g) => g.traverse((o) => { if (!(o as Mesh).isMesh) limbs.push(o as Group) }))
    for (const limb of limbs) {
      await breathe()
      const mine = new Map<MeshStandardMaterial, Mesh[]>()
      for (const o of limb.children) { const m = o as Mesh; if (m.isMesh && m.castShadow && m.material instanceof MeshStandardMaterial) mine.set(m.material, [...(mine.get(m.material) ?? []), m]) }
      mine.forEach((list, m) => {
        if (list.length < 2) return
        const parts = list.map((x) => { x.updateMatrix(); return (x.geometry.index ? x.geometry.toNonIndexed() : x.geometry.clone()).applyMatrix4(x.matrix) })
        limb.remove(...list)
        solid(mergeGeometries(parts), m, 0, 0, 0, limb)
        parts.forEach((g) => g.dispose())
      })
      // eyes, buttons and the like are too small for anyone to miss their shadow
      for (const o of limb.children) {
        const m = o as Mesh
        if (!m.isMesh || !m.castShadow) continue
        m.geometry.computeBoundingSphere()
        m.castShadow = m.geometry.boundingSphere!.radius > 6
      }
    }
  }
  /** Roofs in the haze and drifting clouds; returns what moves the clouds. */
  const sky = async () => {
    // ---- far away: roofs in the evening haze, and clouds that drift
    const far = (w: number, h: number, m: MeshBasicMaterial, x: number, y: number, z: number, order: number) => { const o = mesh(keep(new PlaneGeometry(w, h)), m, all); o.position.set(x, y, z); o.renderOrder = order; return o }
    far(3000, 800, film(1200, 320, (g) => {
      for (const [colour, pane, low, high] of [['#b3bccd', '#c6cddb', 120, 300], ['#a7a6b3', '#bdb9c2', 90, 235], ['#a3978f', '#f0d3a0', 70, 190]] as const) {
        for (let x = -20; x < 1200;) {
          const w = rnd(44, 96), h = rnd(low, high), y = 320 - h
          box(g, x, y, w, h, 0, colour)
          box(g, x - 1, y, w + 2, 3, 0, pane)
          if (rnd() > 0.45) { box(g, x + w * 0.2, y - 13, 15, 11, 2, colour); box(g, x + w * 0.2 + 2, y - 3, 2, 4, 0, colour); box(g, x + w * 0.2 + 11, y - 3, 2, 4, 0, colour) }
          if (rnd() > 0.6) { box(g, x + w * 0.75, y - 24, 1, 24, 0, colour); box(g, x + w * 0.75 - 5, y - 20, 11, 1, 0, colour) }
          g.globalAlpha = 0.6
          for (let r = y + 11; r < 312; r += 15) for (let k = x + 7; k < x + w - 9; k += 13) if (rnd() > 0.3) box(g, k, r, 6, 8, 0, pane)
          g.globalAlpha = 1
          x += w + rnd(-4, 16)
        }
      }
    }), 0, 380, -780, -2)
    await breathe()
    const puffs = film(420, 150, (g) => {
      for (let i = 0; i < 70; i++) { const x = rnd(60, 360), q = rnd(16, 46) * (1 - Math.abs(x - 210) / 300), y = 96 - rnd(0, 46) * (1 - Math.abs(x - 210) / 190), r = g.createRadialGradient(x, y - q * 0.2, 1, x, y, q); r.addColorStop(0, 'rgba(255,250,243,.4)'); r.addColorStop(1, 'rgba(255,244,232,0)'); g.fillStyle = r; g.fillRect(x - q, y - q, q * 2, q * 2) }
    })
    const clouds = [[-900, 760, 760, 250], [-150, 880, 620, 200], [620, 780, 820, 270], [1250, 860, 600, 190]].map(([x, y, w, h]) => ({ x, o: far(w, h, puffs, x, y, -1150, -3) }))
      return (clock: number) => clouds.forEach((c) => { c.o.position.x = ((c.x + clock * 7 + 1500) % 3000) - 1500 })
  }
  return { all, street, rnd, grain, tile, std, plain, paving, brick, plaster, concrete, teak, oak, print, folds, cotton, mirror, glass, stripes, iron, solid, block, soft, sign, carton, phone, glow, lampLight, film, edge, grime, lay, corners, raised, awning, touch, ground, tree, lampPost, pot, join, joinLimbs, sky }
}
