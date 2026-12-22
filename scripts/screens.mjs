// Makes public/screens/*.jpg: the real store admin and storefront, with their API answered here by sample
// data for "Aarna Atelier", the example store on the home page. People are invented and products are drawn.
//
//   cd ../tenant-admin-portal && VITE_GATEWAY_URL=http://mock.gw npm run dev -- --port 5196
//   cd ../tenant-web-portal   && VITE_GATEWAY_URL=http://mock.gw npm run dev -- --port 5195
//   node scripts/screens.mjs [name ...]        ADMIN_URL and STORE_URL override the two addresses
//
// Fails on a page error or a call it has no answer for, so a broken screen is never saved.
// Playwright comes from kvcl's node_modules, the only package that installs it.
import { mkdirSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'
import { chromium } from '../../../kvcl/node_modules/playwright/index.mjs'

const ADMIN = process.env.ADMIN_URL ?? 'http://localhost:5196'
const STORE = process.env.STORE_URL ?? 'http://localhost:5195'
const HOST = 'aarna.shop.keenplaza.com'
const OUT = new URL('../public/screens/', import.meta.url).pathname
const NOW = new Date('2026-12-18T11:20:00+05:30')
const T = 't1'
const ago = (days, hours = 0) => new Date(NOW - (days * 24 + hours) * 3600e3).toISOString()

/* ---- catalogue */
const COLOURS = { Terracotta: ['terracotta', '#C4684A'], Emerald: ['emerald', '#2E6B57'], Plum: ['plum', '#6B3A55'] }
const SIZES = ['S', 'M', 'L', 'XL']
const attributes = [
  { id: 'colour', name: 'Colour', data_type: 'enum', options: Object.keys(COLOURS), is_filter: true, swatches: Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[1]])) },
  { id: 'size', name: 'Size', data_type: 'enum', options: SIZES, is_filter: true, swatches: {} },
  { id: 'fabric', name: 'Fabric', data_type: 'text', options: [], is_filter: false, swatches: {} }
].map((a) => ({ tenant_id: T, status: 'active', used_in: 4, ...a }))
const categories = ['Dresses', 'Festive', 'Jackets', 'Bags', 'Shoes'].map((name, i) => ({ id: `c${i}`, tenant_id: T, name, slug: name.toLowerCase(), sort_order: i, status: 'active' }))
const brands = [{ id: 'b0', tenant_id: T, name: 'Aarna Atelier' }]
const AXES = [{ attribute_id: 'colour', name: 'Colour', values: Object.keys(COLOURS) }, { attribute_id: 'size', name: 'Size', values: SIZES }]
// title, category, kind, tone, price, MRP, rating, ratings, has colours and sizes
const products = [
  ['Linen wrap dress', 0, 'dress', 'terracotta', 2490, 3200, 4.6, 38, true],
  ['Festive lehenga', 1, 'lehenga', 'plum', 8900, 10500, 4.8, 21, false],
  ['Wool blazer', 2, 'blazer', 'charcoal', 5400, 6200, 4.4, 16, false],
  ['Canvas tote', 3, 'tote', 'sand', 890, 1200, 4.5, 52, false],
  ['Everyday sneaker', 4, 'sneaker', 'teal', 2990, 3490, 4.3, 27, false],
  ['Cotton day dress', 0, 'dress', 'emerald', 1890, 2400, 4.7, 19, false],
  ['Evening tote', 3, 'tote', 'plum', 1490, 1900, 4.2, 11, false],
  ['Silk wrap dress', 0, 'dress', 'blush', 4250, 4990, 0, 0, true]
].map(([title, c, kind, tone, price, mrp, rating_avg, rating_count, sized], i) => ({
  id: `p${i}`, tenant_id: T, category_id: `c${c}`, brand_id: 'b0', title, kind, tone, price: price * 100, mrp: mrp * 100, rating_avg, rating_count, created_at: ago(40 - i),
  description: `${title} from our own workshop, cut and finished by hand in small batches.`, highlights: ['Made in small batches', 'Easy to care for'],
  status: 'active', returnable: true, return_days: 10, warranty_months: 0, journeys: [], options: sized ? AXES : []
}))
const variantsOf = (p) => {
  const base = { product_id: p.id, status: 'active', price_minor: p.price, mrp_minor: p.mrp, weight_grams: 400 }
  const code = p.title.toUpperCase().split(' ').map((w) => w.slice(0, 5)).join('-')
  if (p.id === 'p7') return [] // the grid screen: options chosen, no SKU made yet
  if (!p.options.length) return [{ ...base, id: `${p.id}v0`, sku_code: code, options: {} }]
  return Object.keys(COLOURS).flatMap((c, i) => SIZES.map((s, j) => ({ ...base, id: `${p.id}v${i * 4 + j}`, sku_code: `${code}-${c.slice(0, 3).toUpperCase()}-${s}`, options: { colour: c, size: s } })))
}
const variants = products.flatMap(variantsOf)
const priceOf = (id) => variants.find((v) => v.id === id)
const LEVELS = [14, 3, 0, 9, 22, 2, 17, 6, 11, 0, 8, 4]
const stockOf = (sku_id) => {
  const n = LEVELS[variants.findIndex((v) => v.id === sku_id) % LEVELS.length]
  return { sku_id, available: n, status: n === 0 ? 'out' : n <= 5 ? 'low' : 'in_stock', on_hand: n, reserved: 0, track_inventory: true, reorder_level: 5, default_warehouse_id: 'w1' }
}
const asset = (owner_id, kind, tone, n, colour) => {
  const url = `http://mock.gw/art/${kind}/${tone}.svg`
  return { id: `${owner_id}m${n}`, tenant_id: T, owner_type: 'product', owner_id, urls: { thumb: url, card: url, full: url }, url, width: 1200, height: 1500, bytes: 1, alt: `${kind} in ${tone}`, sort_order: n, created_at: ago(30), ...(colour ? { option_attribute_id: 'colour', option_value: colour } : {}) }
}
const photosOf = (id) => {
  const p = products.find((x) => x.id === id)
  if (!p) return []
  return p.options.length ? Object.entries(COLOURS).map(([c, [tone]], n) => asset(id, p.kind, tone, n, c)) : [asset(id, p.kind, p.tone, 0)]
}

/* ---- orders, reviews, offers, reports */
const PEOPLE = [['Meera Joshi', 'Pune', 'Maharashtra'], ['Arjun Nair', 'Kochi', 'Kerala'], ['Farah Sheikh', 'Surat', 'Gujarat'], ['Kabir Sethi', 'Jaipur', 'Rajasthan'], ['Ananya Rao', 'Mysuru', 'Karnataka'], ['Dev Patel', 'Rajkot', 'Gujarat'], ['Ishita Sen', 'Kolkata', 'West Bengal'], ['Rohan Kulkarni', 'Nashik', 'Maharashtra']]
const order = (i, status, hours, method, lines, history) => {
  const [name, city, state] = PEOPLE[i % PEOPLE.length]
  const ls = lines.map(([ref_id, qty], n) => {
    const sub = priceOf(ref_id).price_minor * qty
    const tax = Math.round(sub * 0.05)
    return { id: n + 1, kind: 'product', ref_id, qty, unit_price_minor: priceOf(ref_id).price_minor, subtotal_minor: sub, discount_minor: 0, tax_minor: tax, line_total_minor: sub + tax, offers: [], returnable: true, return_days: 10, warranty_months: 0, return_status: '' }
  })
  const sum = (k) => ls.reduce((a, l) => a + l[k], 0)
  return {
    id: `${(0x4a17c3e0 + i * 0x1b3d57).toString(16)}-0000-4000-8000-000000000000`, customer_id: `u${i}`, status, payment_method: method, delivery_method: 'standard', currency: 'INR',
    subtotal_minor: sum('subtotal_minor'), offer_discount_minor: 0, coupon_discount_minor: 0, tax_minor: sum('tax_minor'), shipping_minor: 0, total_minor: sum('line_total_minor'),
    shipping_address: { name, phone: '', line1: 'Sample address', line2: '', city, state, pincode: '' }, refund_minor: 0, offers: [], lines: ls, history, created_at: ago(0, hours), updated_at: ago(0, hours)
  }
}
const step = (from, to, hours, actor = 'admin') => ({ from, to, actor, created_at: ago(0, hours) })
const tracked = order(0, 'OUT_FOR_DELIVERY', 50, 'online', [['p0v1', 1], ['p3v0', 1]], [
  step('', 'CREATED', 50, 'customer'), step('CREATED', 'PAID', 49.9, 'system'), step('PAID', 'CONFIRMED', 49.8, 'system'), step('CONFIRMED', 'PACKED', 44), step('PACKED', 'SHIPPED', 27), step('SHIPPED', 'OUT_FOR_DELIVERY', 2)
])
const orders = [
  order(1, 'CONFIRMED', 1, 'online', [['p1v0', 1]]), order(2, 'CONFIRMED', 2, 'cod', [['p3v0', 2]]), order(3, 'PACKED', 5, 'online', [['p0v5', 1], ['p4v0', 1]]),
  order(4, 'CONFIRMED', 7, 'cod', [['p5v0', 1]]), order(5, 'PACKED', 20, 'online', [['p2v0', 1]]), order(6, 'CONFIRMED', 22, 'online', [['p0v8', 2]]),
  order(7, 'PAYMENT_PENDING', 3, 'online', [['p6v0', 1]]), tracked, order(9, 'SHIPPED', 30, 'cod', [['p4v0', 1]]), order(10, 'RETURN_REQUESTED', 190, 'online', [['p6v0', 1]]),
  order(11, 'DELIVERED', 120, 'cod', [['p3v0', 1]]), order(12, 'DELIVERED', 140, 'online', [['p1v0', 1]])
]
const reviews = [
  [0, 'Meera J.', 5, 'Fits just right', 'Took a medium in terracotta. The linen is soft and the colour is the same as the photo.', true, 0.4],
  [3, 'Farah S.', 5, 'My daily bag now', 'Holds a laptop and lunch. The stitching is strong.', true, 1.2],
  [1, 'Ishita S.', 4, 'Lovely for a wedding', 'Beautiful work. The blouse needed a small alteration.', true, 2.1],
  [4, 'Dev P.', 4, 'Comfortable', 'Good for long walks. Half a size large for me.', false, 3.5],
  [5, 'Ananya R.', 5, 'Light and airy', 'Wore it all day in the heat.', true, 4.2],
  [2, 'Kabir S.', 4, 'Smart jacket', 'Warm without being heavy.', true, 6]
].map(([p, author_name, rating, title, body, verified, d], i) => ({ id: `r${i}`, product_id: `p${p}`, product_title: products[p].title, author_name, rating, title, body, verified, status: 'published', created_at: ago(d) }))
const offers = [
  ['Festive week', 'percent', 15, [['category', 'c1']], ago(3), ago(-6), 24],
  ['Two totes, one free', 'bogo', 0, [['category', 'c3']], ago(10), null, 17],
  ['₹300 off dresses', 'flat', 30000, [['category', 'c0']], ago(5), ago(-12), 31],
  ['Sneaker launch', 'percent', 10, [['product', 'p4']], ago(2), ago(-4), 9],
  ['New Year sale', 'percent', 20, [['brand', 'b0']], ago(-13), ago(-20), 0]
].map(([name, discount_type, discount_value, t, starts_at, ends_at, used_count], i) => ({
  id: `o${i}`, tenant_id: T, name, discount_type, discount_value, buy_qty: discount_type === 'bogo' ? 2 : 0, get_qty: discount_type === 'bogo' ? 1 : 0, min_cart_minor: 0, used_count, stackable: false, excludes_coupons: false,
  starts_at, ...(ends_at ? { ends_at } : {}), status: 'active', targets: t.map(([type, id]) => ({ type, id })), created_at: ago(12)
}))
function sales(q) {
  const from = new Date(q.get('from') ?? '2026-12-18'), to = new Date(q.get('to') ?? '2026-12-18')
  const series = []
  for (let d = new Date(from), i = 0; d <= to; d.setDate(d.getDate() + 1), i++) {
    const n = 4 + Math.round(2.5 * Math.sin(i / 2.3) + i / 9 + (d.getDay() % 6 === 0 ? 2 : 0))
    series.push({ start: d.toISOString().slice(0, 10), orders: n, revenue_minor: n * 264300 + (i % 4) * 41000, refunds_minor: i % 9 === 5 ? 149000 : 0, cancelled: 0, refunded_orders: i % 9 === 5 ? 1 : 0 })
    series.at(-1).net_minor = series.at(-1).revenue_minor - series.at(-1).refunds_minor
  }
  const sum = (k) => series.reduce((a, b) => a + b[k], 0)
  const totals = Object.fromEntries(['orders', 'revenue_minor', 'refunds_minor', 'net_minor', 'cancelled', 'refunded_orders'].map((k) => [k, sum(k)]))
  totals.aov_minor = Math.round(totals.revenue_minor / totals.orders)
  const previous = { ...totals, orders: Math.round(totals.orders * 0.88), revenue_minor: Math.round(totals.revenue_minor * 0.86) }
  return { series, totals, previous }
}

/* ---- the API */
const site = {
  tenant_id: T, tenant_status: 'active', store_id: 's1', store_name: 'Aarna Atelier', hostname: HOST, template: 'classic', template_version: 1,
  theme: { primary: '#8A3F2B', secondary: '#2E6B57', accent: '#C9820F', corners: 'default', font: 'serif' },
  content: {
    announcement: 'Free delivery on orders above ₹1,999',
    hero: { headline: 'The monsoon edit', subline: 'Light layers in linen and cotton, made in small batches.', cta_label: 'Shop dresses', cta_link: '/c/dresses' },
    badges: ['Cash on delivery', 'Easy returns', 'Made in small batches'], rails: ['c0', 'c3'], about: 'A small clothing workshop.'
  }
}
const PERMISSIONS = ['customers', 'offers', 'settings', 'orders', 'catalog', 'inventory'].flatMap((r) => ['view', 'create', 'update', 'delete'].map((a) => `${r}:${a}`))
const summary = (id) => {
  const p = products.find((x) => x.id === id)
  return { rating_avg: p.rating_avg, rating_count: p.rating_count, histogram: [0, 1, 2, Math.round(p.rating_count * 0.3), p.rating_count - 3 - Math.round(p.rating_count * 0.3)] }
}
/** Answer for one call, or undefined when there is none (the run then fails). */
function answer(method, path, q, body) {
  const m = (re) => re.exec(path)?.slice(1)
  let r
  if (path === '/v1/auth/refresh') return { access_token: 'a', refresh_token: 'r' }
  if (path === '/v1/me') return { id: 'u0', phone: '', email: 'owner@example.com', has_password: true, status: 'active' }
  if (path === '/v1/tenants/mine') return { tenants: [{ id: T, name: 'Aarna Atelier', slug: 'aarna', status: 'active', role_id: 'owner' }] }
  if (path === `/v1/tenants/${T}/permissions`) return { role_id: 'owner', permissions: PERMISSIONS }
  if (path === `/v1/tenants/${T}/enquiries`) return { enquiries: [], unread: 2 }
  if (path === `/v1/tenants/${T}/storefront` || path === '/v1/sites/resolve') return site
  if (path === `/v1/tenants/${T}/feature-flags`) return { feature_flags: [] }
  if (path === `/v1/tenants/${T}/keenvector` || path === `/v1/tenants/${T}/keenvector/journeys`) return { configured: false, linked: false, journeys: [] }
  if (path === '/v1/categories') return { categories }
  if (path === '/v1/brands') return { brands }
  if (path === '/v1/attributes') return { attributes }
  if (path === '/v1/products') return { products: q.get('offset') > 0 ? [] : products.filter((p) => !q.get('ids') || q.get('ids').split(',').includes(p.id)) }
  if ((r = m(/^\/v1\/products\/(\w+)$/))) return products.find((p) => p.id === r[0])
  if ((r = m(/^\/v1\/products\/(\w+)\/variants$/))) return { variants: variants.filter((v) => v.product_id === r[0]) }
  if (/\/specifications$/.test(path)) return { specifications: [{ attribute_id: 'fabric', name: 'Fabric', data_type: 'text', value: 'Pure linen' }] }
  if ((r = m(/^\/v1\/products\/(\w+)\/reviews$/))) return { summary: summary(r[0]), reviews: reviews.filter((x) => x.product_id === r[0]) }
  if (/\/reviews\/mine$/.test(path)) return { review: null, verified: false }
  if (path === '/v1/reviews') return q.get('status') === 'hidden' ? { reviews: [], total: 1 } : { reviews, total: q.get('status') ? 184 : 185 }
  if (path === '/v1/search') return { hits: [], total: 0, category_facets: [], brand_facets: [], attribute_facets: [] }
  if (path === '/v1/public/media') return { by_owner: Object.fromEntries((q.get('owner_ids') ?? '').split(',').map((id) => [id, photosOf(id)]).filter(([, a]) => a.length)) }
  if (path === '/v1/media') return { assets: photosOf(q.get('owner_id')) }
  if ((r = m(/^\/v1\/price-lists\/(\w+)$/))) return { variant_id: r[0], price_minor: priceOf(r[0]).price_minor, mrp_minor: priceOf(r[0]).mrp_minor, currency: 'INR' }
  if (path === '/v1/compute') {
    const sub = priceOf(body.variant_id).price_minor * body.qty
    return { currency: 'INR', unit_price_minor: sub / body.qty, subtotal_minor: sub, discount_minor: 0, tax_minor: Math.round(sub * 0.05), line_total_minor: sub + Math.round(sub * 0.05), offer_discount_minor: 0, coupon_discount_minor: 0 }
  }
  if (path === '/v1/stock/summary') return { stock: body.sku_ids.map(stockOf) }
  if ((r = m(/^\/v1\/stock\/(\w+)$/))) return stockOf(r[0])
  if (path === '/v1/warehouses') return { warehouses: [{ id: 'w1', tenant_id: T, name: 'Workshop', address: '', serviceable_pincodes: [], sku_count: variants.length, units: 214 }] }
  if (path === '/v1/offers/live') return { offers: [] }
  if (path === '/v1/offers') return { offers }
  if (path === '/v1/segments') return { segments: [] }
  if (path === '/v1/shipping-methods') return { methods: [{ key: 'standard', label: 'Standard delivery', description: '3 to 5 days', fee_minor: 6000, free_above_minor: 199900, enabled: true, sort_order: 0 }] }
  if (path === '/v1/store/orders' || path === '/v1/orders') return { orders }
  if ((r = m(/^\/v1\/(?:store\/)?orders\/([\w-]+)$/))) return orders.find((o) => o.id === r[0])
  if (path === '/v1/store/shipments') return { shipments: [] }
  if (path === '/v1/customers') return { customers: [] }
  if (path === '/v1/customers/me') return { id: 'u0', tenant_id: T, user_id: 'u0', display_name: 'Meera Joshi', order_count: 1, total_spent_minor: 0, consent: { email: false, whatsapp: false, sms: false }, occasions: {}, created_at: ago(60) }
  if (path === '/v1/carts') return { cart: { id: 'k', tenant_id: T, customer_id: 'u0', currency: 'INR', status: 'active' }, lines: [], summary: null }
  if (path === '/v1/analytics/sales') return sales(q)
}

/* ---- the pictures: name → address, a text that proves the screen is ready, and what to do before the shot */
const SHOTS = {
  'store-home': { url: `${STORE}/?host=${HOST}`, ready: 'The monsoon edit' },
  'product-page': { url: `${STORE}/p/p0?host=${HOST}`, ready: 'Linen wrap dress' },
  'order-timeline': { url: `${STORE}/orders/${tracked.id}?host=${HOST}`, ready: 'Out for delivery', login: true },
  'variant-grid': {
    url: `${ADMIN}/#products?product=p7`, ready: 'Pick at least one value', login: true, tab: 'Variants',
    act: async (page) => {
      for (const v of ['Terracotta', 'Emerald', 'S', 'M', 'L']) await page.getByRole('button', { name: v, exact: true }).click()
      const every = page.getByText('Same for every row').locator('xpath=ancestor::*[.//input][1]').locator('input')
      for (const [n, v] of ['4250', '4990', '6', '400'].entries()) await every.nth(n).fill(v)
      await page.getByRole('button', { name: 'Apply to all' }).click()
      await page.getByText('Add SKUs', { exact: true }).evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 90))
    }
  },
  stock: { url: `${ADMIN}/#inventory`, ready: 'Needs restock', login: true },
  orders: { url: `${ADMIN}/#orders?status=CONFIRMED,PACKED`, ready: 'Meera Joshi|Arjun Nair', login: true },
  offers: { url: `${ADMIN}/#offers`, ready: 'Festive week', login: true },
  reviews: { url: `${ADMIN}/#reviews`, ready: 'Fits just right', login: true },
  'reports-sales': { url: `${ADMIN}/#an-sales`, ready: 'Average order', login: true }
}

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
const { ProductArt } = await vite.ssrLoadModule('/src/Art.tsx')
const art = (kind, tone) =>
  renderToStaticMarkup(createElement(ProductArt, { kind, tone }))
    .replace('<svg viewBox="0 0 240 280"', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -20 280 350"')
    .replace(/width="100%" height="100%"/, 'width="1120" height="1400"')
    .replace('<defs>', '<rect x="-20" y="-20" width="280" height="350" fill="#F1EBE2"/><defs>')

mkdirSync(OUT, { recursive: true })
const only = process.argv.slice(2)
const browser = await chromium.launch()
const failures = []
await Promise.all(
  Object.entries(SHOTS)
    .filter(([name]) => !only.length || only.includes(name))
    .map(async ([name, shot]) => {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: 'light', reducedMotion: 'reduce', locale: 'en-IN', timezoneId: 'Asia/Kolkata' })
      const page = await context.newPage()
      const problem = (m) => failures.push(`${name}: ${m}`)
      page.on('pageerror', (e) => problem(e.message))
      await page.clock.setFixedTime(NOW)
      await page.addInitScript(
        ([login, tab]) => {
          localStorage.setItem('kv_mode', 'light')
          if (login) sessionStorage.setItem('keenplaza.refresh_token', 'r')
          if (tab) sessionStorage.setItem('kp.editor.tab', tab)
        },
        [!!shot.login, shot.tab]
      )
      await page.route('http://mock.gw/**', async (route) => {
        const req = route.request()
        const url = new URL(req.url())
        const headers = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }
        if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers })
        const [, kind, tone] = /^\/art\/(\w+)\/(\w+)\.svg$/.exec(url.pathname) ?? []
        if (kind) return route.fulfill({ contentType: 'image/svg+xml', headers, body: art(kind, tone) })
        const body = answer(req.method(), url.pathname, url.searchParams, req.postDataJSON())
        if (!body) problem(`no answer for ${req.method()} ${url.pathname}`)
        return route.fulfill({ status: body ? 200 : 500, contentType: 'application/json', headers, body: JSON.stringify(body ?? {}) })
      })
      try {
        await page.goto(shot.url, { waitUntil: 'domcontentloaded', timeout: 40_000 })
        await page.getByText(new RegExp(shot.ready)).first().waitFor({ timeout: 30_000 })
        await shot.act?.(page)
        await page.waitForLoadState('networkidle', { timeout: 15_000 })
        await page.evaluate(() => document.fonts.ready)
        await page.waitForTimeout(700)
        await page.screenshot({ path: `${OUT}${name}.jpg`, type: 'jpeg', quality: 80 })
        console.log(`${name} saved`)
      } catch (e) {
        problem(e.message.split('\n')[0])
      }
      await context.close()
    })
)
await browser.close()
await vite.close()
if (failures.length) {
  console.error([...new Set(failures)].join('\n'))
  process.exit(1)
}
