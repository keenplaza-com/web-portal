import { Icon } from '@keenvector/kvcl'
import { ORDER_STEPS } from '../content'
import { useSteps } from './useSteps'

// Home: one order seen from both sides. The visitor moves it along; the stock and the customer's page follow.
// Same rule as the product: the piece is held while payment is awaited, and sold once it is paid.
const NEXT = ['Customer pays', 'Confirm order', 'Mark packed', 'Mark shipped', 'Mark out for delivery', 'Mark delivered', 'Start again']
const LAST = ORDER_STEPS.length - 1

export function OrderLive() {
  const { ref, step, setStep, stop } = useSteps(ORDER_STEPS.length, 2200)
  const go = (n: number) => {
    stop()
    setStep(n)
  }
  const stock = [['On the shelf', step ? 11 : 12], ['Held for orders', step ? 0 : 1], ['Left to sell', 11]] as const
  return (
    <div ref={ref} className="mt-12 grid gap-5 lg:grid-cols-[1.35fr_1fr]">
      <div className="rounded-[24px] border border-line-strong bg-page p-5 md:p-8">
        <h3 className="m-0 text-[17px] font-semibold text-fg-muted">What you see</h3>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <b className="kp-heading text-[26px]">Order 1042, ₹1,899</b>
          <span className="rounded-full bg-fg px-3.5 py-1.5 text-[15px] font-semibold text-page" aria-live="polite">{ORDER_STEPS[step].title}</span>
        </div>
        <p className="mt-1 mb-0 text-fg-muted">Rust midi dress, size M</p>
        <ol className="m-0 mt-6 grid list-none grid-cols-7 gap-1.5 p-0">
          {ORDER_STEPS.map((s, i) => (
            <li key={s.title}>
              <button type="button" aria-label={`Go to: ${s.title}`} aria-current={i === step ? 'step' : undefined} onClick={() => go(i)} className="grid h-11 w-full items-center border-0 bg-transparent p-0">
                <span className={`h-2 rounded-full transition-colors duration-300 motion-reduce:transition-none ${i <= step ? 'bg-brand-500' : 'bg-line-strong'}`} />
              </button>
            </li>
          ))}
        </ol>
        <p className="m-0 mt-2 min-h-[3.2em] text-[17px] text-fg-muted">{ORDER_STEPS[step].text}.</p>
        <button type="button" onClick={() => go(step === LAST ? 0 : step + 1)} className="h-12 w-full rounded-lg border-0 bg-brand-500 px-6 text-[17px] font-semibold text-white transition-[scale,background-color] hover:bg-brand-600 active:scale-[0.98] motion-reduce:transition-none sm:w-[240px]">
          {NEXT[step]}
        </button>
        <dl className="m-0 mt-7 grid grid-cols-3 gap-4 border-t border-line-strong pt-5">
          {stock.map(([label, n]) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="text-[15px] text-fg-muted">{label}</dt>
              <dd className="kp-figure m-0 text-[40px] leading-none">{n}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="rounded-[24px] bg-[#FBEFD9] p-5 text-[#141414] md:p-8">
        <h3 className="m-0 text-[17px] font-semibold text-[#5A4A2C]">What your customer sees</h3>
        <ol className="m-0 mt-5 grid list-none p-0">
          {ORDER_STEPS.map((s, i) => (
            <li key={s.title} className="relative flex h-[52px] items-start gap-3.5">
              {i < LAST ? <span aria-hidden="true" className={`absolute top-7 left-[13px] h-6 w-0.5 transition-colors duration-300 motion-reduce:transition-none ${i < step ? 'bg-[#1F7A4D]' : 'bg-[#D9C79F]'}`} /> : null}
              <span aria-hidden="true" className={`grid size-7 flex-none place-items-center rounded-full border-2 transition-colors duration-300 motion-reduce:transition-none ${i <= step ? 'border-[#1F7A4D] bg-[#1F7A4D] text-white' : 'border-[#D9C79F] text-transparent'}`}>
                <Icon name="check" size={15} />
              </span>
              <span className={`text-[17px] leading-7 ${i === step ? 'font-bold' : i < step ? '' : 'text-[#6E5E40]'}`}>{s.title}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
