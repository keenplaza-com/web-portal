import { useEffect, useState, type MouseEvent, type ReactNode } from 'react'
import { Button, ColorModeToggle, Icon, LogoMark, Wordmark } from '@keenvector/kvcl'
import { leadsOnline } from './api'
import { WHATSAPP_URL } from './Contact'
import { Cursor } from './Cursor'
import { FEATURE_PAGES } from './features'
import { NOT_FOUND_TITLE, ROUTES } from './routes'

// KeenPlaza's marketing site (ADR 0016), redesigned 2026-12-19 from design-prototype/: home, features,
// use cases and pricing (owner decision on docs/01_Platform/architecture/redesign-port-gap-analysis.md).
// Public, no login, no tenant; the only call is the lead form. Paths are real (/features …): the
// build writes an HTML file for each (scripts/prerender.mjs).

export const ADMIN_URL = import.meta.env.VITE_ADMIN_URL ?? 'http://localhost:5173'
// Self sign-up lives in the store admin; ?signup opens its Sign up tab.
export const SIGNUP_URL = `${ADMIN_URL}/?signup`
export const WRAP = 'mx-auto w-full max-w-[1240px] px-5 md:px-10'

const NAV = [
  ['/features', 'Features'],
  ['/use-cases', 'Use cases'],
  ['/pricing', 'Pricing']
] as const

const LEGAL_NAV = [
  ['/contact', 'Contact'],
  ['/privacy', 'Privacy'],
  ['/terms', 'Terms']
] as const

const clean = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p)

/** The enquiry form: on this page if it has one (ContactBand), else on the home page. */
const enquiry = (path: string) => (path === '/' || path === '/use-cases' || (path.startsWith('/features') && path in ROUTES) ? '#contact' : '/#contact')

/** Path routing without a router: a link inside the site pushes history; Back and Forward re-render. */
function usePath(initial: string) {
  const [path, setPath] = useState(() => clean(initial))
  useEffect(() => {
    const on = () => setPath(clean(window.location.pathname))
    window.addEventListener('popstate', on)
    return () => window.removeEventListener('popstate', on)
  }, [])
  useEffect(() => {
    const r = ROUTES[path]
    document.title = r?.title ?? NOT_FOUND_TITLE
    if (r) document.querySelector('meta[name="description"]')?.setAttribute('content', r.description)
    // canonical and og:url follow the page; the site's origin comes from index.html (VITE_SITE_URL)
    const canon = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (canon) {
      const origin = new URL(canon.href).origin
      canon.href = origin + (path === '/' ? '/' : path)
      document.querySelector('meta[property="og:url"]')?.setAttribute('content', canon.href)
    }
  }, [path])
  return path
}

/** In-site link: plain <a href> (works without JS and in a new tab), pushState on a normal click. */
/** `path`, in menus only: marks the link to the open page for screen readers. */
export function Go({ to, path, className, children, onClick }: { to: string; path?: string; className?: string; children: ReactNode; onClick?: () => void }) {
  const go = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.()
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    const [p, hash] = to.split('#')
    e.preventDefault()
    if (p && p !== clean(window.location.pathname)) {
      window.history.pushState(null, '', to)
      window.dispatchEvent(new PopStateEvent('popstate'))
    }
    if (hash) requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' }))
    else window.scrollTo(0, 0)
  }
  return (
    <a href={to} className={className} onClick={go} aria-current={to === path ? 'page' : undefined}>
      {children}
    </a>
  )
}

// The official KeenPlaza logo exactly as the app draws it (owner rule: never restyle the logo).
function Brand({ slogan = false }: { slogan?: boolean }) {
  return (
    <Go to="/" className="inline-flex items-center gap-2.5 text-fg no-underline">
      <LogoMark variant="tile" size={slogan ? 40 : 34} />
      <Wordmark slogan={slogan} />
    </Go>
  )
}

function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [path])
  const link = (to: string) =>
    `rounded-md px-3 py-2 text-[15px] no-underline transition-colors hover:bg-fg/5 ${path === to || path.startsWith(`${to}/`) ? 'font-semibold text-fg' : 'text-fg-muted hover:text-fg'}`
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface">
      <nav aria-label="Main" className={`${WRAP} flex h-[68px] items-center gap-2`}>
        <Brand />
        <span className="flex-1" />
        <span className="hidden items-center gap-1 md:flex">
          {NAV.map(([to, label]) => (
            <Go key={to} to={to} path={path} className={link(to)}>
              {label}
            </Go>
          ))}
        </span>
        <span className="max-sm:hidden">
          <ColorModeToggle />
        </span>
        <a href={ADMIN_URL} className={`${link(ADMIN_URL)} font-semibold !text-fg max-sm:hidden`}>
          Log in
        </a>
        <Button as="a" href={SIGNUP_URL} size="sm" className="whitespace-nowrap">
          Sign up
        </Button>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mk-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
          className="grid size-11 place-items-center rounded-full bg-fg text-page md:hidden"
        >
          <Icon name={open ? 'close' : 'menu'} size={20} />
        </button>
      </nav>
      {open ? (
        <div id="mk-menu" className="border-t border-line bg-surface md:hidden">
          <div className={`${WRAP} grid py-3`}>
            {[...NAV, [enquiry(path), 'Request a callback'] as const].map(([to, label]) => (
              <Go key={to} to={to} path={path} onClick={() => setOpen(false)} className="kp-heading border-b border-line py-3 text-[26px] text-fg no-underline last:border-0">
                {label}
              </Go>
            ))}
            <a href={ADMIN_URL} className="py-3 text-[17px] text-fg-muted no-underline">
              Log in to your store
            </a>
          </div>
        </div>
      ) : null}
    </header>
  )
}

function Footer({ path }: { path: string }) {
  const col = 'grid content-start gap-2.5 text-[15px]'
  const a = 'text-white/75 no-underline hover:text-white'
  return (
    <footer className="bg-[#000] pt-16 pb-8 text-white md:pt-24" data-kv-mode="dark">
      <div className={WRAP}>
        <div className="grid grid-cols-2 gap-10 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <Brand slogan />
            <p className="mt-5 max-w-[32ch] text-[15px] text-white/65">Online stores for Indian businesses. ₹, GST and cash on delivery built in.</p>
          </div>
          <div className={col}>
            <b className="mb-1 font-semibold">KeenPlaza</b>
            {NAV.map(([to, label]) => (
              <Go key={to} to={to} path={path} className={a}>
                {label}
              </Go>
            ))}
          </div>
          <div className={col}>
            <b className="mb-1 font-semibold">Features</b>
            {FEATURE_PAGES.map((f) => (
              <Go key={f.slug} to={`/features/${f.slug}`} path={path} className={a}>
                {f.nav}
              </Go>
            ))}
          </div>
          <div className={col}>
            <b className="mb-1 font-semibold">Your store</b>
            <a href={SIGNUP_URL} className={a}>
              Sign up
            </a>
            <a href={ADMIN_URL} className={a}>
              Log in
            </a>
            <Go to={enquiry(path)} className={a}>
              Request a callback
            </Go>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-6 text-sm text-white/60">
          <p className="m-0 flex-1">© {new Date().getFullYear()} KeenPlaza, run by KeenVector. Online stores for Indian businesses.</p>
          {LEGAL_NAV.map(([to, label]) => (
            <Go key={to} to={to} path={path} className="text-white/60 no-underline hover:text-white">
              {label}
            </Go>
          ))}
        </div>
      </div>
    </footer>
  )
}

// Phones: the form sits several screens down, so a bar keeps it one tap away until it is on screen.
function CallbackBar({ path }: { path: string }) {
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    const form = document.getElementById('contact')
    if (!form) return setHidden(false)
    const io = new IntersectionObserver(([e]) => setHidden(e.isIntersecting))
    io.observe(form)
    return () => io.disconnect()
  }, [path])
  const direct = !leadsOnline && WHATSAPP_URL
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface p-3 transition-transform md:hidden motion-reduce:transition-none ${hidden ? 'translate-y-full' : ''}`}
      aria-hidden={hidden || undefined}
    >
      {direct ? (
        <Button as="a" href={WHATSAPP_URL} target="_blank" rel="noreferrer" block tabIndex={hidden ? -1 : undefined}>
          Message us on WhatsApp
        </Button>
      ) : (
        <Button as="a" href={enquiry(path)} block tabIndex={hidden ? -1 : undefined}>
          Request a callback
        </Button>
      )}
    </div>
  )
}

function NotFound() {
  return (
    <section className={`${WRAP} py-28`}>
      <h1 className="kp-heading m-0 text-[clamp(42px,5.4vw,84px)] leading-none">That page isn’t here.</h1>
      <p className="mt-5 text-lg text-fg-muted">
        <Go to="/" className="font-semibold text-brand-500">
          Go to the home page
        </Go>
      </p>
    </section>
  )
}

// initialPath: the build renders each page without a browser (src/prerender.tsx).
export function App({ initialPath = window.location.pathname }: { initialPath?: string }) {
  const path = usePath(initialPath)
  const Page = ROUTES[path]?.page ?? NotFound
  // a link to /#contact from another page lands on the form
  useEffect(() => {
    if (window.location.hash) requestAnimationFrame(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView())
  }, [path])
  // the product tour is a full-screen deck: no menu, footer or callback bar
  if (path === '/ppt') return <Page />
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-surface focus:p-3">
        Skip to content
      </a>
      <Header path={path} />
      <main id="main">
        <Page />
      </main>
      <CallbackBar path={path} />
      <Footer path={path} />
      <div className="h-[72px] md:hidden" aria-hidden="true" />
      <Cursor />
    </>
  )
}
