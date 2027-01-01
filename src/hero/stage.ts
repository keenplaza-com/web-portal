import {
  AmbientLight, CanvasTexture, Color, DirectionalLight, ExtrudeGeometry, Group, MathUtils, Mesh, MeshBasicMaterial, PerspectiveCamera, Scene,
  Shape, ShapeGeometry, SRGBColorSpace, WebGLRenderer, type BufferGeometry, type Material
} from 'three'

// What every page-top scene shares: the camera, drawn cards with real thickness, the loop that runs only
// while it can be seen, and the clean-up. A scene file only builds its objects and says where they are at
// loop time `t`. Units are CSS pixels of the scene's design size, y up, origin in the middle.

export type StageOptions = { size: [number, number]; wide: boolean; start: number; loop: number; art: string[]; signal: AbortSignal; onLost: () => void; steps?: number; onStep?: (n: number) => void }
/** `t` is loop time; `clock` only ever grows, for small idle movement that must not jump. */
/** `lift` moves the picture down by that part of its height, the way a building photographer shifts the lens: the camera stays at eye level and walls stay upright. */
/** `calm` is true while only small things move: shadows are then redrawn less often. */
export type Built = { draw(t: number, clock: number): void; lift?: number; calm?: () => boolean }
export type Kit = ReturnType<typeof makeKit>
type Pen = CanvasRenderingContext2D
type Parent = Group | Scene

const FONT = "'Anek Latin'"
export const INK = '#141414', MUTED = '#5a5f6a', LINE = '#c5c9d1', BRAND = '#5B3DF5', CREAM = '#FBEFD9', OK = '#1F7A4D'

/** 0 before `a`, 1 after `b`, eased between. */
export const ramp = (t: number, a: number, b: number) => MathUtils.smoothstep(t, a, b)
export const mix = MathUtils.lerp

export function pill(w: number, h: number, r: number) {
  const x = w / 2, y = h / 2
  return new Shape().moveTo(-x + r, -y).lineTo(x - r, -y).absarc(x - r, -y + r, r, -Math.PI / 2, 0, false)
    .lineTo(x, y - r).absarc(x - r, y - r, r, 0, Math.PI / 2, false).lineTo(-x + r, y)
    .absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false).lineTo(-x, -y + r).absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false)
}

/** One of the page's own product drawings (an inline SVG), as something a canvas can draw. */
async function loadArt(svg: string) {
  const img = new Image(480, 480)
  img.src = `data:image/svg+xml,${encodeURIComponent(svg)}`
  await img.decode()
  return img
}

/** The site's font arrives through a stylesheet; wait for it, 3 s at most, because the cards are drawn once. */
async function brandFont() {
  for (let i = 0; i < 30; i++) {
    if ((await document.fonts.load(`semi-condensed 650 16px ${FONT}`, '₹A')).length) return
    await new Promise((r) => setTimeout(r, 100))
  }
}

/** Gives the page a turn when a scene has been building for a while, so clicks and scrolling keep working. */
function breather(signal: AbortSignal) {
  let since = performance.now()
  return async () => {
    if (performance.now() - since < 20) return
    await new Promise((r) => setTimeout(r))
    signal.throwIfAborted()
    since = performance.now()
  }
}

function makeKit(scene: Scene, renderer: WebGLRenderer, sun: DirectionalLight, ratio: number, images: HTMLImageElement[], o: StageOptions) {
  const trash: { dispose(): void }[] = []
  /** Remembers what was made, so the stage can free all of it. */
  const keep = <T extends { dispose(): void }>(t: T) => (trash.push(t), t)
  const mesh = <M extends Material | Material[]>(g: BufferGeometry, m: M, parent: Parent = scene, z = 0) => {
    const x = new Mesh(g, m)
    x.position.z = z
    parent.add(x)
    return x
  }
  const group = (x = 0, y = 0, z = 0, parent: Parent = scene) => {
    const g = new Group()
    g.position.set(x, y, z)
    parent.add(g)
    return g
  }
  const paint = (w: number, h: number, draw: (g: Pen) => void) => {
    const el = document.createElement('canvas'), k = ratio > 1 ? 3 : 2
    el.width = Math.ceil(w * k)
    el.height = Math.ceil(h * k)
    const g = el.getContext('2d')!
    g.scale(k, k)
    draw(g)
    const t = keep(new CanvasTexture(el))
    t.colorSpace = SRGBColorSpace
    t.anisotropy = 8
    return t
  }
  const text = (g: Pen, t: string, x: number, y: number, size: number, weight: number, color: string, align: CanvasTextAlign = 'left') => {
    g.font = `semi-condensed ${weight} ${size}px ${FONT}`
    g.fillStyle = color
    g.textAlign = align
    g.textBaseline = 'middle'
    g.fillText(t, x, y)
  }
  const ruler = document.createElement('canvas').getContext('2d')!
  const width = (t: string, size: number, weight: number) => {
    ruler.font = `semi-condensed ${weight} ${size}px ${FONT}`
    return Math.ceil(ruler.measureText(t).width)
  }
  const box = (g: Pen, x: number, y: number, w: number, h: number, r: number | number[], fill: string) => {
    g.fillStyle = fill
    g.beginPath()
    g.roundRect(x, y, w, h, r)
    g.fill()
  }
  const tick = (g: Pen, x: number, y: number, r: number, fill = OK) => {
    g.fillStyle = fill
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill()
    g.strokeStyle = '#fff'; g.lineWidth = r * 0.24; g.lineCap = g.lineJoin = 'round'
    g.beginPath(); g.moveTo(x - r * 0.4, y + r * 0.04); g.lineTo(x - r * 0.1, y + r * 0.34); g.lineTo(x + r * 0.42, y - r * 0.28); g.stroke()
  }
  const art = (g: Pen, i: number, x: number, y: number, size: number) => g.drawImage(images[i], x, y, size, size)
  const none = keep(new MeshBasicMaterial({ visible: false })) // slab caps: the drawn face is the front
  /** A card with real thickness at the sides and a crisp drawn front. */
  const slab = (w: number, h: number, r: number, depth: number, fill: string, edge: string, parent: Parent, draw: (g: Pen) => void, border = 1.5) => {
    const shape = keep(new ShapeGeometry(pill(w, h, r), 10)), uv = shape.attributes.uv, p = shape.attributes.position
    for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5)
    const front = keep(new MeshBasicMaterial({ toneMapped: false, map: paint(w, h, (g) => {
      g.fillStyle = edge
      g.fillRect(0, 0, w, h)
      box(g, border, border, w - border * 2, h - border * 2, Math.max(r - border, 0), fill)
      draw(g)
    }) }))
    const side = keep(new MeshBasicMaterial({ toneMapped: false, color: edge })), edgeColor = new Color(edge)
    mesh(shape, front, parent, 0.4)
    mesh(keep(new ExtrudeGeometry(pill(w, h, r), { depth, bevelEnabled: false, curveSegments: 10 })), [none, side], parent, -depth)
    return {
      fade(v: number) {
        front.opacity = side.opacity = v
        front.transparent = side.transparent = v < 1
        parent.visible = v > 0.01
      },
      /** 1 is fully lit; less is turned away from the light. */
      light(v: number) {
        front.color.setScalar(v)
        side.color.copy(edgeColor).multiplyScalar(v)
      }
    }
  }
  return { breathe: breather(o.signal), scene, renderer, sun, wide: o.wide, trash, keep, mesh, group, paint, text, width, box, tick, art, slab }
}

export async function createStage(canvas: HTMLCanvasElement, build: (kit: Kit) => Built | Promise<Built>, o: StageOptions) {
  const [images] = await Promise.all([Promise.all(o.art.map(loadArt)), brandFont()])
  o.signal.throwIfAborted()
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true })
  const ratio = Math.min(window.devicePixelRatio, 2)
  let sharp = ratio
  renderer.setPixelRatio(sharp)
  const scene = new Scene(), camera = new PerspectiveCamera(24, 1, 100, 4000)
  const sun = new DirectionalLight('#ffffff', 1.6)
  sun.position.set(-300, 600, 500)
  scene.add(new AmbientLight('#ffffff', 2), sun)
  const kit = makeKit(scene, renderer, sun, ratio, images, o)
  const free = () => {
    kit.trash.forEach((t) => t.dispose())
    renderer.dispose()
    renderer.forceContextLoss()
  }
  let built: Built
  try {
    built = await build(kit)
    // hand the drawings and the shaders to the graphics card bit by bit, not all in the first frame
    for (const t of kit.trash) if (t instanceof CanvasTexture) { renderer.initTexture(t); await kit.breathe() }
    await renderer.compileAsync(scene, camera)
    o.signal.throwIfAborted()
  } catch (e) {
    free()
    throw e
  }

  const part = o.loop / (o.steps ?? 1)
  let slow = 0, seenFrames = -90, spells = 0, drawn = 0
  let time = o.start, clock = 0, held = -1, step = -1, last = 0, raf = 0, near = false, dead = false
  const show = () => {
    built.draw(time, clock)
    renderer.render(scene, camera)
  }
  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight
    if (!w || !h || dead) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    // the whole design size always fits, whatever shape the column is
    camera.position.z = Math.max(o.size[1], o.size[0] / camera.aspect) / 2 / Math.tan(MathUtils.degToRad(12))
    if (built.lift) camera.setViewOffset(w, h, 0, -built.lift * h, w, h)
    camera.updateProjectionMatrix()
    renderer.shadowMap.needsUpdate = true
    show()
  }
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame)
    const dt = Math.min((now - last) / 1000, 0.1)
    // a device that cannot keep up gets fewer pixels, not fewer frames; three slow spells of 40 frames in a row, so a busy moment does not count
    if (++seenFrames > 15) slow += dt
    if (seenFrames === 55) {
      spells = slow / 40 > 1 / 40 ? spells + 1 : 0
      if (spells === 3 && sharp > 0.8) { spells = 0; sharp = Math.max(sharp * 0.8, 0.8); renderer.setPixelRatio(sharp); size() }
      seenFrames = slow = 0
    }
    clock += dt
    // a step the visitor picked plays once and rests at its end
    time = held < 0 ? (time + dt) % o.loop : Math.min(time + dt, (held + 1) * part - 0.01)
    last = now
    const s = Math.floor(time / part)
    if (s !== step) o.onStep?.((step = s))
    renderer.shadowMap.needsUpdate = ++drawn % (built.calm?.() ? 8 : 2) === 0 // shadows every second frame: nobody sees the difference, and a phone does
    show()
  }
  // runs only while the scene is on screen and the tab is in front
  const run = () => {
    const on = near && !document.hidden && !dead
    if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(frame) }
    if (!on && raf) { cancelAnimationFrame(raf); raf = 0 }
  }
  const seen = new IntersectionObserver(([e]) => { near = e.isIntersecting; run() })
  const shape = new ResizeObserver(size)
  const lost = (e: Event) => { e.preventDefault(); o.onLost() }
  size()
  seen.observe(canvas)
  shape.observe(canvas)
  document.addEventListener('visibilitychange', run)
  canvas.addEventListener('webglcontextlost', lost)

  const destroy = () => {
    dead = true
    run()
    seen.disconnect()
    shape.disconnect()
    document.removeEventListener('visibilitychange', run)
    canvas.removeEventListener('webglcontextlost', lost)
    free()
  }
  return {
    destroy,
    go(n: number) {
      held = step = n
      time = n * part
    }
  }
}
