import type { Kind, Tone } from './Art'

// Every claim here must hold today (kb/14-market-positioning.md, "Do not claim"): anything NOT_IN_V1.md
// lists as missing or unproven is absent or says "coming soon". The copy is the one the one-page site
// carried before the 2026-12-19 redesign; the redesign changed layout, not promises.

// The cards on the home page; /features shows its six areas (features.ts).
export const FEATURES: { title: string; text: string }[] = [
  { title: 'Your own online store', text: 'A storefront at yourstore.shop.keenplaza.com with your colours, your home page and your catalog: products, variants, brands, categories, specifications.' },
  { title: 'Pricing that sells', text: 'Offers on products or whole categories, coupon codes, GST from the HSN codes you confirm, free delivery above an amount you set. Every total is computed server-side.' },
  { title: 'Stock you can trust', text: 'Per-warehouse ledger, checkout holds that expire on their own, low-stock alerts, transfers.' },
  { title: 'Cash or online', text: 'Cash on delivery and online payment through your own Razorpay account. Turn either off per store.' },
  { title: 'Delivery, tracked', text: 'Ship with your courier and mark each step: shipped, out for delivery, delivered. Customers follow the same timeline. Connect your own Shiprocket account to compare couriers and book from the order.' },
  { title: 'Returns and refunds', text: 'Customers request a return within the days you set; you accept or decline. Online orders refund automatically.' },
  { title: 'Reviews buyers can trust', text: 'Ratings from your customers, with a badge for verified purchases.' },
  { title: 'Reports without a spreadsheet', text: 'Sales, best sellers and repeat customers from your real orders.' },
  { title: 'Count stock by typing', text: 'Type the shelf count or receive a delivery on one grid.' }
]

// Facts about the product, not traction: shown still, never counted up like a metric.
export const FACTS = [
  { value: '₹0', label: 'for your first 3 months' },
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
  { q: 'Can I use my own domain?', a: 'Yes. Every store starts at yourstore.shop.keenplaza.com with its own https address. Already own a domain? Tell us, and we connect it for you.' },
  { q: 'How do customers log in?', a: 'With email and a password, or with Google. Login with a one-time code on WhatsApp is coming soon.' },
  { q: 'How do I log in to my store admin?', a: 'At admin.keenplaza.com with your email and password, or Continue with Google.' },
  { q: 'Can my staff have their own login?', a: 'Yes. Tell us who, and we add them for you.' },
  { q: 'What does it cost to start?', a: 'Nothing. Your first 3 months are free. After that, KeenPlaza with KeenVector is ₹2,500 per month, or ₹25,000 per year, which is 2 months free. We tell you by email before any billing starts.' },
  { q: 'What do I need to start?', a: 'Your product photos, prices and a phone number. We help with the rest.' },
  { q: 'Can I sell without online payment?', a: 'Yes. Turn on cash on delivery only.' },
  { q: 'Do you deliver my orders?', a: 'No. You use your own courier or delivery person, or book a courier from the order with your own Shiprocket account.' },
  { q: 'How do returns work?', a: 'Customers ask within the days you set for each product; you accept or decline.' },
  { q: 'Can I sell sizes and colours?', a: 'Yes, each with its own price and stock.' },
  { q: 'Do customers need an app?', a: 'No. Your store opens in the phone’s browser.' },
  { q: 'Can I run offers?', a: 'Yes: on products, brands or categories, plus coupon codes.' },
  { q: 'Is GST added?', a: 'Yes, if your store is registered for GST. You confirm the HSN code for each category you sell, and GST is added at that code’s rate. Not registered? No GST is added.' },
  { q: 'Can I see my sales?', a: 'Yes, with best sellers and repeat customers.' }
]

// One plan: nothing enforces tiers, so selling them would promise gates that aren't there. Billing isn't
// built yet, so the price always stands next to the free months (the terms promise an e-mail before billing).
export const PLAN = { name: 'KeenPlaza with KeenVector', monthly: '₹2,500', yearly: '₹25,000' }
export const PLAN_KEENVECTOR = ['One inbox for WhatsApp, Instagram, website chat and email', 'Leads and contacts in one place', 'A chat assistant on your store']
export const PLAN_STORE = ['Your storefront at yourstore.shop.keenplaza.com, or on your own domain', 'Cash on delivery and online payments (your Razorpay)', 'Stock across warehouses, with transfers', 'Offers, coupon codes and GST by HSN code', 'Returns within the days you set, refunds for online orders']
export const COMING_SOON = ['Services and bookings', 'Marketplace listings', 'WhatsApp code login']

// Use cases: each point is one of the features above, said for that trade. No rental (bookings are not built).
export const USE_CASES: { id: string; label: string; kind: Kind; tone: Tone; shop: string; head: string; points: string[]; day: { morning: string; afternoon: string; evening: string } }[] = [
  { id: 'kirana', label: 'Kirana & grocery', kind: 'bottle', tone: 'sage', shop: 'A grocery shop with jars of pulses, sacks of grain and crates of fruit; a card shows what needs restock', head: 'Weekly staples, delivered by the shop people already trust.', points: ['Cash on delivery for regulars', 'Low-stock alerts before the shelf is empty', 'Free delivery above an amount you set'], day: { morning: 'Check Needs restock, then receive the delivery', afternoon: 'Pack orders and send your delivery person', evening: 'Mark orders delivered' } },
  { id: 'fashion', label: 'Fashion', kind: 'dress', tone: 'terracotta', shop: 'A clothes shop with kurtas on stands; a card shows the stock of each size', head: 'Collections with variants and a brand you control.', points: ['A variant for each size and colour, each with its own stock', 'Return days set for each product', 'A home page in your colours'], day: { morning: 'Add a kurta in 3 colours and 5 sizes on one grid', afternoon: 'Sell a red M; only that count drops', evening: 'Accept a return request' } },
  { id: 'electronics', label: 'Electronics', kind: 'watch', tone: 'charcoal', shop: 'An electronics shop with screens, speakers and phones; a card shows a paid order', head: 'High-value orders that need careful stock and payments.', points: ['Online payment through your Razorpay', 'GST from the HSN codes you confirm', 'Stock holds that expire on their own'], day: { morning: 'Fill specifications so buyers can compare', afternoon: 'An online payment goes to your Razorpay', evening: 'Check which models did not sell' } },
  { id: 'home', label: 'Home & kitchen', kind: 'lamp', tone: 'sand', shop: 'A home shop with lamps and vases; a card shows a transfer between two godowns', head: 'Bulky goods, several warehouses, one clear stock count.', points: ['Transfers between warehouses', 'Free delivery above an amount you set', 'Offers on whole categories'], day: { morning: 'Transfer lamps between warehouses', afternoon: 'Start an offer on a whole category', evening: 'Look at average order for the month' } },
  { id: 'beauty', label: 'Beauty', kind: 'bottle', tone: 'blush', shop: 'A beauty shop with bottles and tubes; a card shows a coupon code', head: 'Small-batch products with launches and coupons.', points: ['Coupon codes for launches', 'Offers on products or categories', 'Automatic refunds on online orders'], day: { morning: 'Share a coupon code for a launch', afternoon: 'Watch how often the code is used', evening: 'Read new reviews' } },
  // Only how the shop runs: what a product does for health is a claim we must not make.
  { id: 'ayurvedic', label: 'Ayurvedic store', kind: 'bottle', tone: 'emerald', shop: 'An Ayurvedic shop with jars, bottles and a brass mortar; a card shows one powder in three sizes', head: 'Every jar and packet size, with its own price and stock.', points: ['100 g, 250 g and 500 g as variants of one product', 'Ingredients and how to use, in each product’s details', 'Return days set for each product, or no returns'], day: { morning: 'Receive a delivery of oils and powders on one grid', afternoon: 'Pack cash on delivery and online orders together', evening: 'See the best sellers and what is running low' } }
]
