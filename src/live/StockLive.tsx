import { useState } from 'react'
import { useSteps } from './useSteps'

// Home: the shelf count, typed straight into a grid. The demo fills it once; the visitor can take over.
const COLOURS = [{ name: 'Rust', dot: '#C4684A' }, { name: 'Forest', dot: '#2E6B57' }], SIZES = ['S', 'M', 'L', 'XL']
const BEFORE = [14, 9, 6, 12, 8, 15, 11, 7], COUNTED = [14, 4, 6, 12, 8, 2, 11, 7], ALERT = 5
/** What the demo types, one cell a step: the two counts that turned out lower. */
const TYPED = [1, 5]

export function StockLive() {
  const { ref, step, stop, playing } = useSteps(5, 1500)
  const [own, setOwn] = useState<string[] | null>(null)
  const auto = BEFORE.map((n, i) => String(!playing || TYPED.indexOf(i) >= 0 && step > TYPED.indexOf(i) ? COUNTED[i] : n))
  const cells = own ?? auto
  const busy = playing && !own ? TYPED[step - 1] : undefined
  const num = cells.map((c) => Number(c) || 0)
  const low = num.flatMap((n, i) => (n <= ALERT ? [{ n, name: `${COLOURS[Math.floor(i / 4)].name}, ${SIZES[i % 4]}` }] : []))
  const take = () => {
    stop()
    setOwn(cells)
  }
  return (
    <div ref={ref} className="grid gap-5 rounded-[24px] border border-line-strong bg-surface p-5 md:p-8 xl:grid-cols-[1fr_210px] xl:gap-10">
      <div className="min-w-0">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="kp-heading m-0 text-[24px]">Cotton kurta</h3>
          <span className="text-fg-muted">
            <b className="kp-figure text-[26px] text-fg">{num.reduce((a, b) => a + b, 0)}</b> pieces
          </span>
        </div>
        <table className="mt-4 w-full table-fixed border-separate border-spacing-x-1.5 border-spacing-y-2 text-left text-[16px]">
          <thead>
            <tr>
              <th scope="col" className="w-[84px] font-medium text-fg-muted">Colour</th>
              {SIZES.map((s) => <th key={s} scope="col" className="text-center font-medium text-fg-muted">{s}</th>)}
            </tr>
          </thead>
          <tbody>
            {COLOURS.map((c, r) => (
              <tr key={c.name}>
                <th scope="row" className="font-medium">
                  <span className="inline-flex items-center gap-2"><i className="size-3 flex-none rounded-full" style={{ background: c.dot }} />{c.name}</span>
                </th>
                {SIZES.map((s, k) => {
                  const i = r * 4 + k
                  return (
                    <td key={s} className="p-0">
                      <input
                        aria-label={`${c.name}, size ${s}, pieces on the shelf`}
                        inputMode="numeric"
                        value={cells[i]}
                        onFocus={(e) => { take(); e.target.select() }}
                        onChange={(e) => { const v = e.target.value.replace(/\D/g, '').slice(0, 3); setOwn(cells.map((x, n) => (n === i ? v : x))) }}
                        className={`kp-figure h-14 w-full min-w-0 rounded-lg border-2 bg-page text-center text-[26px] text-fg transition-colors motion-reduce:transition-none ${busy === i ? 'border-brand-500' : num[i] <= ALERT ? 'border-[#C9820F]' : 'border-line'}`}
                      />
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="min-h-[150px] border-t border-line pt-5 xl:border-t-0 xl:border-l xl:pt-0 xl:pl-8">
        <h3 className="m-0 text-[17px] font-semibold">Needs restock</h3>
        <ul className="m-0 mt-3 grid list-none gap-2 p-0" aria-live={own ? 'polite' : 'off'}>
          {low.slice(0, 4).map((l) => <li key={l.name} className="flex justify-between gap-3"><span>{l.name}</span><b>{l.n} left</b></li>)}
          {low.length > 4 ? <li className="text-fg-muted">and {low.length - 4} more</li> : null}
          {low.length ? null : <li className="text-fg-muted">Nothing is running low.</li>}
        </ul>
        <p className="mt-4 mb-0 text-[15px] text-fg-muted">Alert at {ALERT} or fewer.</p>
      </div>
    </div>
  )
}
