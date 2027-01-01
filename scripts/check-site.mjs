// Runs at the end of `npm run build`: reads the HTML the build wrote and fails on a missing page,
// a repeated title, a dead link, a heavy or undescribed picture, or a claim the product cannot keep.
import assert from 'node:assert/strict'
import { existsSync, readFileSync, statSync } from 'node:fs'

const DIST = new URL('../dist', import.meta.url).pathname
const read = (f) => readFileSync(DIST + f, 'utf8')
const decode = (s) => s.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
const text = (html) => decode(html.replace(/<!-- -->/g, '').replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '))
const count = (html, re) => (html.match(re) ?? []).length

const paths = [...read('/sitemap.xml').matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1] || '/')
assert.ok(paths.length >= 7, 'sitemap lists the pages')
const fileOf = (p) => (p === '/' ? '/index.html' : `${p}/index.html`)
const pages = Object.fromEntries(
  paths.map((p) => {
    assert.ok(existsSync(DIST + fileOf(p)), `dist${fileOf(p)} exists`)
    return [p, read(fileOf(p))]
  })
)

// kb/14-market-positioning.md "Do not claim", NOT_IN_V1.md, and wording the site once got wrong
// (the shop sets return days per product, 0 to 365; it is not a fixed 7).
const NEVER = /tracking recorded|(within|for) 7 days|Blue ?Dart|warranty reminder|birthday|campaign|workflow|mobile app|chatbot/i
// Found wrong in review, 2026-12-22: there is no screen to add staff, sales are not in the stock history, typing
// a count replaces it, packing moves no stock, and only the theme has a preview.
const WRONG = [/Can my staff log in|Give your team the access/, /History of every stock change/, /type what arrived/, /Pack a red M/, /Preview at desktop/, /Those who bought it/, /With email and a password\. Login/, /GST (is )?on every bill|Yes, on every bill/]
const seen = { title: new Map(), description: new Map() }

function checkImages(name, html) {
  for (const [img] of html.matchAll(/<img\b[^>]*>/g)) {
    assert.ok(/\balt="[^"]+"/.test(img), `${name}: picture without alt text: ${img}`)
    const src = /\bsrc="([^"]+)"/.exec(img)[1]
    assert.ok(existsSync(DIST + src), `${name}: missing picture ${src}`)
    assert.ok(statSync(DIST + src).size <= 200 * 1024, `${name}: ${src} is over 200 KB`)
  }
}

for (const [p, html] of Object.entries(pages)) {
  assert.equal(count(html, /<h1[\s>]/g), 1, `${p}: exactly one h1`)
  const title = decode(/<title>([^<]*)<\/title>/.exec(html)[1])
  const description = decode(/<meta name="description" content="([^"]*)"/.exec(html)[1])
  for (const [kind, value] of Object.entries({ title, description })) {
    assert.ok(!seen[kind].has(value), `${p}: same ${kind} as ${seen[kind].get(value)}`)
    seen[kind].set(value, p)
  }
  assert.ok(description.length >= 50 && description.length <= 160, `${p}: description is ${description.length} characters`)
  const canonical = /<link rel="canonical" href="([^"]+)"/.exec(html)[1]
  assert.equal(new URL(canonical).pathname, p, `${p}: canonical`)
  assert.ok(html.includes(`<meta property="og:url" content="${canonical}"`), `${p}: og:url`)
  assert.ok(decode(html).includes(`<meta property="og:title" content="${title}"`), `${p}: og:title`)

  for (const [, raw] of html.slice(html.indexOf('<body')).matchAll(/\bhref="([^"]+)"/g)) {
    const href = decode(raw)
    if (!/^[/#]/.test(href)) continue
    const [to, id] = href.split('#')
    const target = pages[to || p]
    assert.ok(target, `${p}: dead link ${href}`)
    if (id) assert.ok(target.includes(`id="${id}"`), `${p}: ${href} has no such section`)
  }
  if (html.includes('id="contact"')) assert.ok(!html.includes('href="/#contact"'), `${p}: every enquiry link stays on this page's own form`)
  checkImages(p, html)
  if (p !== '/privacy' && p !== '/terms') {
    // What people see, plus what search results and screen readers say.
    const said = [text(html), title, description, ...[...html.matchAll(/\b(?:alt|aria-label)="([^"]*)"/g)].map((m) => decode(m[1]))].join(' | ')
    const bad = NEVER.exec(said)
    assert.ok(!bad, `${p}: must not say "${bad?.[0]}"`)
    for (const w of WRONG) assert.ok(!w.test(said), `${p}: wrong claim ${w}`)
  }
}

// The menu and footer tell screen readers which page is open.
for (const p of paths) {
  if (p === '/' || p === '/contact' || p === '/ppt') continue // /ppt is a full-screen deck without the menu
  for (const [a] of pages[p].matchAll(/<a\b[^>]*>/g)) if (a.includes(`href="${p}"`)) assert.ok(a.includes('aria-current="page"'), `${p}: link to the open page without aria-current: ${a}`)
  assert.ok(pages[p].includes('aria-current="page"'), `${p}: no link marked as the open page`)
}

const AREAS = ['online-store', 'products-and-stock', 'orders-and-returns', 'payments-and-pricing', 'customers-and-reviews', 'reports'].map((s) => `/features/${s}`)
for (const p of AREAS) {
  assert.ok(pages[p], `${p} is a page`)
  const main = /<main[\s\S]*<\/main>/.exec(pages[p])[0]
  for (const other of AREAS) if (other !== p) assert.ok(main.includes(`href="${other}"`), `${p} links to ${other}`)
  assert.ok(main.includes('id="contact"') && main.includes('href="#contact"'), `${p}: enquiry button leads to its own form`)
  // A screenshot's description is announced once: by its alt text.
  for (const [, alt] of main.matchAll(/<img\b[^>]*src="\/screens\/[^>]*\balt="([^"]+)"/g)) {
    assert.ok(!main.includes(`aria-label="${alt}"`), `${p}: picture description repeated as a label`)
    assert.ok(!main.includes(`<figcaption`) || main.includes(`<span aria-hidden="true">${alt}`), `${p}: caption read out again: ${alt}`)
  }
  assert.ok(/<img\b[^>]*src="\/screens\//.test(main) && text(main).includes('Sample data'), `${p}: has a labelled product screenshot`)
}

// Ayurvedic: how the shop runs, never what a product does for health.
assert.ok(!/\b(cures?|heals?|treats?|remed(y|ies)|immunity)\b/i.test(text(pages['/use-cases'])), '/use-cases: no health claims')
for (const p of paths) assert.ok(!/early access/i.test(text(pages[p])), `${p}: the offer is 3 free months, not early access`)
const trades = ['Weekly staples, delivered by the shop people already trust.', 'Collections with variants and a brand you control.', 'High-value orders that need careful stock and payments.', 'Bulky goods, several warehouses, one clear stock count.', 'Small-batch products with launches and coupons.', 'Every jar and packet size, with its own price and stock.']
for (const t of trades) assert.ok(text(pages['/use-cases']).includes(t), `/use-cases shows: ${t}`)
assert.equal(count(text(pages['/use-cases']), /A sample day/g), 6, '/use-cases: a sample day for each trade')
for (const t of ['Reviews buyers can trust', 'Reports without a spreadsheet', 'Count stock by typing']) assert.ok(text(pages['/']).includes(t), `/ shows: ${t}`)
assert.equal(count(pages['/'], /<details/g), 15, '/: 15 questions')
assert.equal(count(pages['/pricing'], /<details/g), 3, '/pricing: 3 questions')

// No screen adds a person: KeenPlaza adds staff by hand, so the site must say to ask us.
assert.ok(text(pages['/']).includes('Yes. Tell us who, and we add them for you.'), '/: staff logins are added by us')
// One plan, announced before billing exists: the price never stands without the free months.
for (const t of ['KeenPlaza with KeenVector', '₹2,500', 'per month', '₹25,000', 'per year', '2 months free', 'First 3 months free', 'KeenVector message charges are extra']) assert.ok(text(pages['/pricing']).includes(t), `/pricing shows: ${t}`)
assert.ok(text(pages['/']).includes('₹2,500 per month'), '/: the cost question names the price')
assert.ok(!text(pages['/pricing']).includes('Staff logins with roles'), '/pricing: staff logins are not coming soon, and not self-service')

for (const t of ['₹2,500 per month', '₹25,000 per year', 'joined before 26 December 2026, the 3 months start on that date']) assert.ok(text(pages['/terms']).includes(t), `/terms: the fee matches the pricing page: ${t}`)

// KeenPlaza adds GST to orders but makes no bill, and sellers mark delivery steps themselves.
assert.ok(!/GST bill|delivery tracking/i.test(text(pages['/terms'])), '/terms: promises GST bills or delivery tracking')

assert.ok(text(read('/404.html')).includes('That page isn’t here.'), '404 page')

console.log(`site check: ${paths.length} pages ok`)
