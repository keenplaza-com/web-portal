import type { Kind, Tone } from './Art'

// Every claim here must hold today (kb/14-market-positioning.md, "Do not claim"): anything NOT_IN_V1.md
// lists as missing or unproven is absent or says "coming soon". The copy is the one the one-page site
// carried before the 2026-12-19 redesign; the redesign changed layout, not promises.

export const FEATURES: { title: string; text: string; soon?: boolean }[] = [
  { title: 'Your own online store', text: 'A storefront at yourstore.shop.keenplaza.com with your colours, your home page and your catalog: products, variants, brands, categories, specifications.' },
  { title: 'Pricing that sells', text: 'Offers on products or whole categories, coupon codes, GST on every bill, free delivery above an amount you set. Every total is computed server-side.' },
  { title: 'Stock you can trust', text: 'Per-warehouse ledger, checkout holds that expire on their own, low-stock alerts, transfers.' },
  { title: 'Cash or online', text: 'Cash on delivery and online payment through your own Razorpay account. Turn either off per store.' },
  { title: 'Delivery, tracked', text: 'Ship with your courier and mark each step: shipped, out for delivery, delivered. Customers follow the same timeline. Courier booking from the admin is coming soon.' },
  { title: 'Returns and refunds', text: 'Customers request a return within the days you set; you accept or decline. Online orders refund automatically.' },
  { title: 'Email and password login', text: 'You and your customers sign in with email and a password; you can also continue with Google. A WhatsApp code login is coming soon.' },
  { title: 'Staff logins with roles', text: 'Give your team the access they need and nothing more.' },
  { title: 'Services and bookings', text: 'Bookings, slots and professionals in the same cart: buy the AC, book the installation. Not available yet.', soon: true }
]

// Facts about the product, not traction: shown still, never counted up like a metric.
export const FACTS = [
  { value: '₹0', label: 'to open your store during early access' },
  { value: '7', label: 'order steps on one timeline' },
  { value: 'Same week', label: 'from first call to selling' },
  { value: 'Your Razorpay', label: 'online payments settle to you' }
]

export const STEPS = [
  { title: 'Tell us about your business', text: 'Leave your WhatsApp number. We call you back within a working day.' },
  { title: 'We set up your store with you', text: 'Your catalog, colours, payments and couriers, done together.' },
  { title: 'Start selling the same week', text: 'Share your link. Orders, stock and delivery run from one admin.' }
]

export const ORDER_STEPS = [
  { title: 'Awaiting payment', text: 'The order holds its stock' },
  { title: 'Paid', text: 'Online through your Razorpay, or cash on delivery' },
  { title: 'Confirmed', text: 'Prices as your offers set them' },
  { title: 'Packed', text: 'Marked by you or your team' },
  { title: 'Shipped', text: 'Handed to your courier' },
  { title: 'Out for delivery', text: 'The customer sees the same step' },
  { title: 'Delivered', text: 'Returns open for the days you set' }
]

export const FAQ = [
  { q: 'Do I need my own Razorpay account?', a: 'Yes for online payments: you connect your keys in Settings → Payments and money settles straight to you. Cash on delivery works without it.' },
  { q: 'Can I use my own domain?', a: 'Not yet. Every store runs at yourstore.shop.keenplaza.com with its own https address; your own domain is coming soon.' },
  { q: 'How do customers log in?', a: 'With email and a password. Login with a one-time code on WhatsApp is coming soon.' },
  { q: 'How do I log in to my store admin?', a: 'At admin.keenplaza.com with your email and password, or Continue with Google.' },
  { q: 'What does it cost to start?', a: 'Nothing during early access. Paid plans are announced before billing launches.' }
]

// One plan until billing exists: nothing enforces tiers, so selling them would promise gates that aren't there.
export const EARLY_ACCESS = ['Your storefront at yourstore.shop.keenplaza.com', 'Cash on delivery and online payments (your Razorpay)', 'Stock across warehouses, with transfers', 'Offers, coupon codes and GST on every bill', 'Staff logins with roles', 'Returns within the days you set, refunds for online orders']
export const COMING_SOON = ['Your own domain', 'Services and bookings', 'Marketplace listings', 'WhatsApp code login', 'Courier booking from the admin']

// Use cases: each point is one of the features above, said for that trade. No rental (bookings are not built).
export const USE_CASES: { id: string; label: string; kind: Kind; tone: Tone; bg: string; head: string; points: string[] }[] = [
  { id: 'kirana', label: 'Kirana & grocery', kind: 'bottle', tone: 'sage', bg: '#E4ECE6', head: 'Weekly staples, delivered by the shop people already trust.', points: ['Cash on delivery for regulars', 'Low-stock alerts before the shelf is empty', 'Free delivery above an amount you set'] },
  { id: 'fashion', label: 'Fashion', kind: 'dress', tone: 'terracotta', bg: '#F2E1D8', head: 'Collections with variants and a brand you control.', points: ['A variant for each size and colour, each with its own stock', 'Return days set for each product', 'A home page in your colours'] },
  { id: 'electronics', label: 'Electronics', kind: 'watch', tone: 'charcoal', bg: '#E9E7E2', head: 'High-value orders that need careful stock and payments.', points: ['Online payment through your Razorpay', 'GST on every bill', 'Stock holds that expire on their own'] },
  { id: 'home', label: 'Home & kitchen', kind: 'lamp', tone: 'sand', bg: '#EFE6D8', head: 'Bulky goods, several warehouses, one clear stock count.', points: ['Transfers between warehouses', 'Free delivery above an amount you set', 'Offers on whole categories'] },
  { id: 'beauty', label: 'Beauty', kind: 'bottle', tone: 'blush', bg: '#F5E8E2', head: 'Small-batch products with launches and coupons.', points: ['Coupon codes for launches', 'Offers on products or categories', 'Automatic refunds on online orders'] }
]
