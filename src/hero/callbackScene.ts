import { BRAND, INK, LINE, MUTED, mix, ramp, type Built, type Kit } from './stage'

// Contact: a question, an answer, and a call back.
export function build({ wide, group, slab, text, width, tick }: Kit): Built {
  const all = group(0, wide ? 10 : 6)
  all.scale.setScalar(wide ? 0.94 : 0.62)
  all.rotation.set(0.06, -0.22, 0)
  const say = (lines: string[], ours: boolean, x: number, y: number, z: number) => {
    const g = group(x, y, z, all), w = Math.max(...lines.map((l) => width(l, 24, 600))) + 52, h = lines.length * 32 + 40
    const made = slab(w, h, 24, 14, ours ? BRAND : '#ffffff', ours ? '#3F27C4' : LINE, g, (p) => lines.forEach((l, i) => text(p, l, 26, 37 + i * 32, 24, 600, ours ? '#ffffff' : INK)))
    return { g, y, made }
  }
  const parts = [
    { ...say(['I sell sarees in Surat.', 'Can I sell online?'], false, -96, 106, 0), at: 0.3 },
    { ...say(['Yes. We set up your', 'store with you.'], true, 92, -12, 60), at: 2 }
  ]
  const g = group(-64, -128, 110, all)
  const call = slab(286, 84, 20, 14, '#ffffff', LINE, g, (x) => {
    tick(x, 42, 42, 19)
    text(x, 'Callback booked', 76, 32, 23, 650, INK)
    text(x, 'Within a working day', 76, 58, 18, 500, MUTED)
  })
  const all3 = [...parts, { g, y: -128, made: call, at: 3.7 }]
  return {
    draw(t) {
      const out = ramp(t, 8.3, 8.9)
      all3.forEach((p, i) => {
        const v = ramp(t, p.at, p.at + 0.5)
        p.made.fade(v * (1 - out))
        p.g.scale.setScalar(mix(0.8, 1, v))
        p.g.position.y = p.y - (1 - v) * 40 + Math.sin(((t / 9) * 2 + i * 0.25) * Math.PI * 2) * 4
      })
    }
  }
}
