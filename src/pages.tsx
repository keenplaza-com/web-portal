import type { ReactNode } from 'react'
import { Button, Icon } from '@keenvector/kvcl'
import { leadsOnline } from './api'
import { ArtCard, type Kind, type Tone } from './Art'
import { DirectContact, LeadForm } from './Contact'
import { COMING_SOON, FACTS, FAQ, FEATURES, ORDER_STEPS, PLAN, PLAN_KEENVECTOR, PLAN_STORE, STEPS, USE_CASES } from './content'
import { FEATURE_PAGES } from './features'
import { ADMIN_URL, Go, SIGNUP_URL, WRAP } from './App'

/* ------------------------------------------------------------------ shared pieces */
const H1 = 'kp-heading m-0 text-[clamp(42px,5.4vw,84px)] leading-[0.98]'
export const H2 = 'kp-heading m-0 text-[clamp(34px,4.6vw,64px)] leading-[1.02]'
const LEAD = 'mt-6 max-w-[560px] text-[17px] leading-relaxed md:text-[19px]'

export function PageHero({ lines, text, children }: { lines: string[]; text: string; children?: ReactNode }) {
  return (
    <section className="bg-page pt-16 pb-12 md:pt-24 md:pb-20">
      <div className={WRAP}>
        <h1 className={H1}>
          {lines.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </h1>
        <p className={`${LEAD} text-fg-muted`}>{text}</p>
        {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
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

/** A browser window around a drawn example store: its name, a headline and two products. */
function ExampleStore({ name, url, head, kind, tone, bg, accent }: { name: string; url: string; head: string; kind: Kind; tone: Tone; bg: string; accent: string }) {
  return (
    <div className="overflow-hidden rounded-[18px] border border-white/10 bg-white text-[#141414]">
      <div className="flex h-9 items-center gap-1.5 border-b border-[#DADDE3] bg-[#F3F4F6] px-3">
        {['#E9A9A0', '#EBCB8B', '#A9C9A4'].map((c) => (
          <i key={c} className="size-2.5 rounded-full" style={{ background: c }} />
        ))}
        <span className="ml-3 truncate rounded-full bg-white px-3 py-0.5 text-[11px] text-[#676C77]">{url}</span>
      </div>
      <div className="flex items-center justify-between px-4 py-2.5 text-[13px] font-bold">
        {name}
        <span className="flex gap-3 text-[11px] font-medium text-[#676C77]">
          <span>New in</span>
          <span>Shop all</span>
        </span>
      </div>
      <div className="grid grid-cols-[1.2fr_1fr] items-center gap-3 px-4 pb-4" style={{ background: bg }}>
        <div className="py-5">
          <b className="kp-heading block text-[22px] leading-tight">{head}</b>
          <span className="mt-3 inline-block rounded-md px-3 py-1.5 text-[11px] font-semibold text-white" style={{ background: accent }}>
            Shop now
          </span>
        </div>
        <ArtCard kind={kind} tone={tone} bg="rgba(255,255,255,.55)" arch ratio="4 / 5" />
      </div>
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
      <section className="bg-surface pt-14 pb-16 md:pt-24 md:pb-28">
        <div className={`${WRAP} grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]`}>
          <div>
            <h1 className={H1}>
              <span className="block">Your store,</span>
              <span className="block">your brand,</span>
              <span className="block">one platform.</span>
            </h1>
            <p className={`${LEAD} text-fg-muted`}>
              KeenPlaza runs your online store: catalog, stock, pricing, payments, delivery and returns, built for Indian businesses.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button as="a" href={SIGNUP_URL} size="lg">
                Start your store
              </Button>
              <Button as="a" href="#contact" size="lg" variant="outline">
                Request a callback
              </Button>
            </div>
            <p className="mt-8 max-w-[52ch] text-[15px] text-fg-subtle">Prices in rupees with GST and cash on delivery. Online payments go to your own Razorpay. Selling the same week.</p>
          </div>
          <div className="mx-auto w-full max-w-[420px] rounded-[32px] bg-[#FBEFD9] p-8 dark:bg-surface-2">
            <ArtCard kind="tote" tone="sand" bg="transparent" arch ratio="4 / 5" />
          </div>
        </div>
      </section>

      <section className="bg-[#000] py-20 text-white md:py-28">
        <div className={WRAP}>
          <h2 className={`${H2} max-w-[820px] text-white`}>A storefront as individual as your brand.</h2>
          <p className={`${LEAD} text-white/75`}>
            Each business gets its own address, colours and home page. The same engine runs underneath, so stock, orders and payments always agree.
          </p>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <ExampleStore name="Sharma Home & Kitchen" url="sharmahome.shop.keenplaza.com" head="Warm light for every room." kind="lamp" tone="sand" bg="#EFE6D8" accent="#8A5A12" />
            <ExampleStore name="Aarna Atelier" url="aarna.shop.keenplaza.com" head="The monsoon edit." kind="dress" tone="terracotta" bg="#F2E1D8" accent="#C4684A" />
            <ExampleStore name="Court & Co." url="courtco.shop.keenplaza.com" head="Built to walk all day." kind="sneaker" tone="teal" bg="#DCEBE9" accent="#2F2A8F" />
          </div>
          <p className="mt-5 text-sm text-white/55">Example stores, drawn for this page.</p>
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
          <ol className="mt-12 grid list-none gap-0 p-0 md:grid-cols-7">
            {ORDER_STEPS.map((s, i) => (
              <li key={s.title} className="relative flex gap-4 pb-6 md:block md:pb-0 md:pr-4">
                <span className="relative z-10 grid size-9 flex-none place-items-center rounded-full border-2 border-brand-500 bg-surface text-sm font-bold text-brand-500">{i + 1}</span>
                {i < ORDER_STEPS.length - 1 ? (
                  <span aria-hidden="true" className="absolute top-9 left-[17px] h-full w-0.5 bg-line md:top-[17px] md:left-9 md:h-0.5 md:w-full" />
                ) : null}
                <span className="md:mt-4 md:block">
                  <b className="block text-[17px]">{s.title}</b>
                  <span className="text-[15px] text-fg-muted">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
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
      <PageHero lines={['Everything a store needs,', 'nothing it does not.']} text="Every module talks to the others: an order holds stock, prices come from your offers, delivery updates the customer." />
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
      <PageHero lines={['Whatever you sell,', 'it fits.']} text="From the corner kirana to an electronics showroom, the same platform adapts to how you work.">
        {USE_CASES.map((u) => (
          <a key={u.id} href={`#${u.id}`} className="rounded-full border-[1.5px] border-line-strong px-5 py-2.5 text-[15px] font-semibold text-fg no-underline hover:border-fg">
            {u.label}
          </a>
        ))}
      </PageHero>
      <section className="bg-page pb-20 md:pb-28">
        <div className={`${WRAP} grid gap-8`}>
          {USE_CASES.map((u) => (
            <article key={u.id} id={u.id} className="scroll-mt-24 rounded-[32px] p-6 text-[#141414] md:rounded-[40px] md:p-14" style={{ background: u.bg }}>
              <div className="grid items-center gap-10 md:grid-cols-[1.4fr_0.6fr]">
                <div>
                  <p className="m-0 text-[17px] font-semibold text-[#4A4A4A]">{u.label}</p>
                  <h2 className="kp-heading m-0 mt-2 text-[clamp(26px,3vw,40px)] leading-tight">{u.head}</h2>
                  <ul className="mt-6 grid list-none gap-3 p-0">
                    {u.points.map((p) => (
                      <li key={p} className="flex gap-3 text-[17px]">
                        <Icon name="check" size={20} className="mt-0.5 flex-none" /> {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mx-auto w-full max-w-[220px] max-md:hidden">
                  <ArtCard kind={u.kind} tone={u.tone} bg="rgba(255,255,255,.6)" arch ratio="4 / 5" />
                </div>
              </div>
              <h3 className="kp-heading m-0 mt-10 text-[24px]">A sample day</h3>
              <dl className="m-0 mt-4 grid gap-5 md:grid-cols-3">
                {DAY.map((d) => (
                  <div key={d} className="border-t-2 border-[#141414] pt-3">
                    <dt className="text-[15px] font-semibold capitalize">{d}</dt>
                    <dd className="m-0 mt-1 text-[17px] leading-relaxed">{u.day[d]}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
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
      <PageHero lines={['One plan.', 'Store and messages.']} text={`${PLAN.monthly} per month, or ${PLAN.yearly} per year, for KeenPlaza with KeenVector. Your first 3 months are free: no card, no setup fee, and we email you before any billing starts.`} />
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
