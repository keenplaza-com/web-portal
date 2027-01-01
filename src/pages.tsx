import type { ReactNode } from 'react'
import { Button, Icon } from '@keenvector/kvcl'
import { leadsOnline } from './api'
import { ArtCard } from './Art'
import { DirectContact, LeadForm } from './Contact'
import { COMING_SOON, FACTS, FAQ, FEATURES, ORDER_STEPS, PLAN, PLAN_KEENVECTOR, PLAN_STORE, STEPS, USE_CASES } from './content'
import { FEATURE_PAGES } from './features'
import { ADMIN_URL, Go, SIGNUP_URL, WRAP } from './App'
import { HeroScene, type SceneName } from './hero/HeroScene'
import { GodownLive } from './live/GodownLive'
import { SKY, TradesLive } from './live/TradesLive'
import { OrderLive } from './live/OrderLive'
import { StockLive } from './live/StockLive'
import { StoreLive } from './live/StoreLive'

/* ------------------------------------------------------------------ shared pieces */
const H1 = 'kp-heading m-0 text-[clamp(42px,5.4vw,84px)] leading-[0.98]'
/** Beside a 3D picture the column is half as wide. */
const H1_SIDE = 'kp-heading m-0 text-[clamp(40px,4vw,58px)] leading-[1]'
export const H2 = 'kp-heading m-0 text-[clamp(34px,4.6vw,64px)] leading-[1.02]'
const LEAD = 'mt-6 max-w-[560px] text-[17px] leading-relaxed md:text-[19px]'

/** `scene`: the 3D picture beside the headline. */
export function PageHero({ lines, text, scene, children }: { lines: string[]; text: string; scene?: SceneName; children?: ReactNode }) {
  return (
    <section className="bg-page pt-16 pb-12 md:pt-24 md:pb-20">
      <div className={`${WRAP} ${scene ? 'grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-12' : ''}`}>
        <div>
          <h1 className={scene ? H1_SIDE : H1}>
            {lines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h1>
          <p className={`${LEAD} text-fg-muted`}>{text}</p>
          {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
        </div>
        {scene ? <HeroScene name={scene} /> : null}
      </div>
    </section>
  )
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold text-fg [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden="true" className="text-[26px] leading-none text-brand-500 transition-transform group-open:rotate-45 motion-reduce:transition-none">
              +
            </span>
          </summary>
          <p className="m-0 max-w-[62ch] pb-5 leading-relaxed text-fg-muted">{f.a}</p>
        </details>
      ))}
    </div>
  )
}

export function ContactBand() {
  return (
    <section id="contact" className="scroll-mt-20 bg-brand-500 py-20 text-white md:py-28">
      <div className={`${WRAP} grid items-start gap-10 lg:grid-cols-[1fr_1.1fr]`}>
        <div>
          <h2 className={`${H2} text-white`}>Open your store this week.</h2>
          <p className={`${LEAD} text-white/85`}>
            {leadsOnline
              ? "Leave your number. We'll call you back on WhatsApp within a working day, set up your store with you, and you're selling the same week."
              : "Message us on WhatsApp or call. We'll set up your store with you, and you're selling the same week."}
          </p>
          <ul className="mt-8 grid list-none gap-3 p-0 text-[17px]">
            {['No card, no setup fee', 'Your Razorpay, your money', 'Real people, on WhatsApp'].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <Icon name="check" size={18} /> {t}
              </li>
            ))}
          </ul>
        </div>
        {leadsOnline ? <LeadForm /> : <DirectContact />}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ home */
export function HomePage() {
  return (
    <>
      <section className="bg-surface pt-10 pb-16 md:pt-12 md:pb-24">
        <div className={WRAP}>
          <div className="grid items-end gap-x-12 lg:grid-cols-[1.35fr_1fr]">
            <h1 className="kp-heading m-0 text-[clamp(42px,4.6vw,68px)] leading-none">
              <span className="block lg:inline">Your store, </span>
              <span className="block lg:inline">your brand, </span>
              <span className="block">one platform.</span>
            </h1>
            <div>
              <p className="m-0 max-w-[560px] text-[17px] leading-relaxed text-fg-muted max-lg:mt-5">
                KeenPlaza runs your online store: catalog, stock, pricing, payments, delivery and returns, built for Indian businesses.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button as="a" href={SIGNUP_URL} size="lg">
                  Start your store
                </Button>
                <Button as="a" href="#contact" size="lg" variant="outline">
                  Request a callback
                </Button>
              </div>
            </div>
          </div>
          <GodownLive />
        </div>
      </section>

      <section className="bg-page py-16 md:py-24">
        <div className={WRAP}>
          <HeroScene name="shops" className="overflow-hidden rounded-[24px] bg-linear-to-b from-[#6482B6] via-[#B9A0A6] to-[#F2C79C]" />
          <div className="mt-8 grid items-end gap-x-12 gap-y-6 lg:grid-cols-[1.35fr_1fr]">
            <div>
              <h2 className={H2}>It's time to set up your shop on KeenPlaza.</h2>
              <p className={`${LEAD} text-fg-muted`}>Every shop on this street is a website with its own address. Yours can be next, with your name over the door.</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Button as="a" href={SIGNUP_URL} size="lg">
                Start your store
              </Button>
              <Button as="a" href="#contact" size="lg" variant="outline">
                Request a callback
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#000] py-20 text-white md:py-28">
        <div className={WRAP}>
          <h2 className={`${H2} max-w-[820px] text-white`}>A storefront as individual as your brand.</h2>
          <p className={`${LEAD} text-white/75`}>
            Each business gets its own address, colours and home page. The same engine runs underneath, so stock, orders and payments always agree. Try it with your own name.
          </p>
          <StoreLive />
          <p className="mt-5 text-sm text-white/55">Example products, drawn for this page. Nothing you type here is saved or sent.</p>
        </div>
      </section>

      <section className="bg-page py-20 md:py-28">
        <div className={WRAP}>
          <h2 className={`${H2} max-w-[820px]`}>Run the whole business from one admin.</h2>
          <div className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
                <div key={f.title} className="border-t-2 border-fg pt-4">
                  <h3 className="kp-heading m-0 text-[26px]">{f.title}</h3>
                  <p className="mt-2 leading-relaxed text-fg-muted">{f.text}</p>
                </div>
              ))}
          </div>
          <Go to="/features" className="mt-10 inline-flex items-center gap-2 text-[17px] font-semibold text-brand-500 no-underline hover:underline">
            Every feature <Icon name="chevron" size={18} />
          </Go>
        </div>
      </section>

      <section className="bg-surface py-20 md:py-28">
        <div className={WRAP}>
          <h2 className={`${H2} max-w-[820px]`}>One order, every module in step.</h2>
          <p className={`${LEAD} text-fg-muted`}>You don't wire anything together. An order holds stock, takes its price from your offers, and delivery updates the timeline your customer sees.</p>
          <OrderLive />
        </div>
      </section>

      <section className="bg-page py-20 md:py-28">
        <div className={`${WRAP} grid items-center gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-14`}>
          <div>
            <h2 className={H2}>Count the shelf. Type the number.</h2>
            <p className={`${LEAD} text-fg-muted`}>New stock in the godown? Your team member types the new count, and your online store sells from it. Anything running low goes on the restock list.</p>
          </div>
          <StockLive />
        </div>
      </section>

      <section className="border-y border-line bg-page">
        <dl className={`${WRAP} m-0 grid grid-cols-2 gap-8 py-14 lg:grid-cols-4`}>
          {FACTS.map((f) => (
            <div key={f.label}>
              <dt className="kp-figure text-[clamp(36px,4vw,56px)] leading-none text-fg">{f.value}</dt>
              <dd className="m-0 mt-2 text-[15px] text-fg-muted">{f.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-surface py-20 md:py-28">
        <div className={WRAP}>
          <h2 className={`${H2} max-w-[820px]`}>From a phone call to your first order.</h2>
          <ol className="mt-12 grid list-none gap-10 p-0 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="border-t border-line pt-5">
                <span className="kp-figure text-[44px] leading-none text-brand-500">{i + 1}</span>
                <h3 className="kp-heading m-0 mt-3 text-[26px]">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-fg-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-page py-20 md:py-28">
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_1.4fr]`}>
          <div>
            <h2 className={H2}>Before you start.</h2>
            <p className={`${LEAD} text-fg-muted`}>Anything else? Ask on the form below and we'll call you back on WhatsApp.</p>
          </div>
          <Faq items={FAQ} />
        </div>
      </section>

      <ContactBand />
    </>
  )
}

/* ------------------------------------------------------------------ features */
export function FeaturesPage() {
  return (
    <>
      <PageHero scene="modules" lines={['Everything a store needs,', 'nothing it does not.']} text="Every module talks to the others: an order holds stock, prices come from your offers, delivery updates the customer." />
      <section className="bg-page pb-20 md:pb-28">
        <div className={WRAP}>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURE_PAGES.map((f) => (
              <Go
                key={f.slug}
                to={`/features/${f.slug}`}
                className="flex flex-col rounded-[24px] border border-line bg-surface p-7 text-fg no-underline transition-colors hover:border-brand-500"
              >
                <h2 className="kp-heading m-0 text-[28px]">{f.nav}</h2>
                <p className="mt-3 leading-relaxed text-fg-muted">{f.intro}</p>
                <ul className="m-0 mt-5 grid list-none gap-2 p-0 text-[15px]">
                  {f.features.slice(0, 3).map((x) => (
                    <li key={x} className="flex gap-2.5">
                      <Icon name="check" size={18} className="mt-0.5 flex-none text-brand-500" /> {x}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto pt-6 font-semibold text-brand-500">See all of it</span>
              </Go>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-2.5 rounded-[24px] bg-[#FBEFD9] p-6 text-[#141414]">
            <b className="mr-1">On the roadmap:</b>
            {COMING_SOON.map((r) => (
              <span key={r} className="rounded-full bg-white/70 px-3 py-1 text-sm font-semibold text-[#7A4F1B]">
                {r}
              </span>
            ))}
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  )
}

/* ------------------------------------------------------------------ use cases */
const DAY = ['morning', 'afternoon', 'evening'] as const

export function UseCasesPage() {
  return (
    <>
      <section className="bg-page pt-10 pb-14 md:pt-14 md:pb-20">
        <div className={WRAP}>
          <div className="grid items-end gap-x-12 lg:grid-cols-[1.45fr_1fr]">
            <h1 className={H1_SIDE}>
              <span className="block">Whatever you sell,</span>
              <span className="block">it fits.</span>
            </h1>
            <p className={`${LEAD} text-fg-muted lg:mb-1`}>From the corner kirana to an electronics shop, the same platform adapts to how you work.</p>
          </div>
          <TradesLive />
        </div>
      </section>
      <section className="pt-14 pb-20 md:pt-20 md:pb-28">
        <div className={WRAP}>
          <h2 className={H2}>How each shop uses it.</h2>
          <div className="mt-4">
            {USE_CASES.map((u) => (
              <article key={u.id} id={u.id} className="grid scroll-mt-20 gap-7 border-b border-line py-10 last:border-b-0 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:py-14">
                <img src={`/hero/trade-${u.id}.webp`} alt={u.shop} width={360} height={380} loading="lazy" className={`block h-auto w-full max-w-[420px] self-start rounded-[24px] ${SKY}`} />
                <div>
                  <h3 className="kp-heading m-0 text-[clamp(26px,2.6vw,36px)] leading-tight">{u.label}</h3>
                  <p className="m-0 mt-2 max-w-[560px] text-[19px] leading-relaxed text-fg-muted">{u.head}</p>
                  <ul className="m-0 mt-5 grid list-none gap-2.5 p-0">
                    {u.points.map((p) => (
                      <li key={p} className="flex gap-3 text-[17px]">
                        <Icon name="check" size={20} className="mt-0.5 flex-none text-brand-500" /> {p}
                      </li>
                    ))}
                  </ul>
                  <h4 className="m-0 mt-8 text-[17px] font-semibold">A sample day</h4>
                  <dl className="m-0 mt-3 grid gap-4 lg:grid-cols-3 lg:gap-6">
                    {DAY.map((d) => (
                      <div key={d} className="max-lg:grid max-lg:grid-cols-[96px_1fr]">
                        <dt className="text-[15px] font-semibold text-brand-500 capitalize">{d}</dt>
                        <dd className="m-0 text-[16px] leading-relaxed lg:mt-1">{u.day[d]}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  )
}

/* ------------------------------------------------------------------ pricing */
const PRICING_FAQ = ['Do I need my own Razorpay account?', 'Can I use my own domain?', 'What does it cost to start?']

export function PricingPage() {
  return (
    <>
      <PageHero scene="months" lines={['One plan.', 'Store and messages.']} text={`${PLAN.monthly} per month, or ${PLAN.yearly} per year, for KeenPlaza with KeenVector. Your first 3 months are free: no card, no setup fee, and we email you before any billing starts.`} />
      <section className="bg-page pb-20 md:pb-28">
        <div className={`${WRAP} grid items-start gap-8 lg:grid-cols-[1.2fr_1fr]`}>
          <article className="flex flex-col rounded-[32px] bg-[#000] p-8 text-white md:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="kp-heading m-0 text-[30px]">{PLAN.name}</h2>
              <span className="rounded-full bg-[#FBEFD9] px-3 py-1 text-xs font-semibold text-[#7A4F1B]">First 3 months free</span>
            </div>
            <dl className="mt-6 mb-3 grid gap-3 sm:grid-cols-2">
              {[
                { name: 'Monthly', price: PLAN.monthly, per: 'per month' },
                { name: 'Yearly', price: PLAN.yearly, per: 'per year', note: '2 months free' }
              ].map((o) => (
                <div key={o.name} className="rounded-2xl border border-white/20 p-5">
                  <dt className="flex min-h-6 items-center justify-between gap-2 text-[15px] font-semibold">
                    {o.name}
                    {o.note ? <span className="text-[13px] text-[#F2B33D]">{o.note}</span> : null}
                  </dt>
                  <dd className="m-0 mt-3">
                    <span className="kp-figure block text-[52px] leading-none">{o.price}</span>
                    <span className="mt-1 block text-sm text-white/70">{o.per}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-0 mb-7 text-sm text-white/70">Pay by month or by year, after your 3 free months.</p>
            {[
              { from: 'Your store, by KeenPlaza', items: PLAN_STORE },
              { from: 'Your messages, by KeenVector', items: PLAN_KEENVECTOR }
            ].map((g) => (
              <div key={g.from} className="mb-7">
                <h3 className="m-0 mb-3 text-[15px] font-semibold text-white/70">{g.from}</h3>
                <ul className="m-0 grid list-none gap-3 p-0">
                  {g.items.map((f) => (
                    <li key={f} className="flex gap-3 text-[16px]">
                      <span className="mt-0.5 flex-none text-[#F2B33D]">
                        <Icon name="check" size={18} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="mt-0 mb-8 text-sm text-white/70">KeenVector message charges are extra. Prices exclude applicable taxes.</p>
            <Button as="a" href={SIGNUP_URL} size="lg">
              Sign up free
            </Button>
            <Go to="/#contact" className="mt-3 text-center text-[15px] text-white/80 underline-offset-4 hover:underline">
              Or request a callback
            </Go>
          </article>
          <div>
            <h2 className="kp-heading m-0 text-[30px]">Coming soon</h2>
            <ul className="mt-4 grid list-none gap-2 p-0 text-[17px] text-fg-muted">
              {COMING_SOON.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <div className="mt-10">
              <Faq items={FAQ.filter((f) => PRICING_FAQ.includes(f.q))} />
            </div>
            <p className="mt-6 text-[15px] text-fg-muted">
              Already selling with us?{' '}
              <a href={ADMIN_URL} className="font-semibold text-brand-500">
                Log in to your store
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
