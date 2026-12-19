import type { Kind, Tone } from './Art'

// Sample data only. Every merchant, product, price and order below is made up for the prototype.
export type Product = { id: string; name: string; price: number; kind: Kind; tone: Tone; bg: string; stock: number; status: 'Live' | 'Draft' | 'Low stock'; cat: string }

export const PRODUCTS: Product[] = [
  { id: 'KP-1041', name: 'Marigold Leather Tote', price: 4299, kind: 'tote', tone: 'sand', bg: '#F4E7D5', stock: 42, status: 'Live', cat: 'Bags' },
  { id: 'KP-1042', name: 'Linen Wrap Dress', price: 3490, kind: 'dress', tone: 'sage', bg: '#E4ECE6', stock: 18, status: 'Live', cat: 'Dresses' },
  { id: 'KP-1043', name: 'Cotton Field Blazer', price: 5990, kind: 'blazer', tone: 'charcoal', bg: '#E8E6E1', stock: 4, status: 'Low stock', cat: 'Jackets' },
  { id: 'KP-1044', name: 'Court Sneaker', price: 3799, kind: 'sneaker', tone: 'teal', bg: '#DCEBE9', stock: 63, status: 'Live', cat: 'Footwear' },
  { id: 'KP-1045', name: 'Brass Arc Lamp', price: 6450, kind: 'lamp', tone: 'sand', bg: '#EFE6D8', stock: 9, status: 'Live', cat: 'Home' },
  { id: 'KP-1046', name: 'Terracotta Bloom Vase', price: 1290, kind: 'vase', tone: 'terracotta', bg: '#F2E1D8', stock: 27, status: 'Live', cat: 'Home' },
  { id: 'KP-1047', name: 'Field Watch 38mm', price: 7999, kind: 'watch', tone: 'charcoal', bg: '#E9E7E2', stock: 0, status: 'Draft', cat: 'Watches' },
  { id: 'KP-1048', name: 'Clay Gentle Cleanser', price: 649, kind: 'bottle', tone: 'blush', bg: '#F5E8E2', stock: 120, status: 'Live', cat: 'Beauty' }
]

export const MERCHANTS = {
  general: { name: 'Sharma Home & Kitchen', city: 'Pune', url: 'sharmahome.shop.keenplaza.com' },
  fashion: { name: 'Aarna Atelier', city: 'Jaipur', url: 'aarna.shop.keenplaza.com' },
  rental: { name: 'Rentique by Meher', city: 'Mumbai', url: 'rentique.shop.keenplaza.com' }
}

export type OrderStage = 'Awaiting payment' | 'Paid' | 'Packed' | 'Shipped' | 'Delivered'
export const STAGES: OrderStage[] = ['Awaiting payment', 'Paid', 'Packed', 'Shipped', 'Delivered']
export const ORDERS: { id: string; who: string; amt: number; stage: OrderStage; via: string; item: string }[] = [
  { id: '#1C16', who: 'Ananya Rao', amt: 4299, stage: 'Paid', via: 'UPI', item: 'Marigold Leather Tote' },
  { id: '#1C17', who: 'Vikram Shah', amt: 7999, stage: 'Packed', via: 'Card', item: 'Field Watch 38mm' },
  { id: '#1C18', who: 'Divya Menon', amt: 3490, stage: 'Shipped', via: 'COD', item: 'Linen Wrap Dress' },
  { id: '#1C19', who: 'Rahul Verma', amt: 6450, stage: 'Awaiting payment', via: 'UPI', item: 'Brass Arc Lamp' },
  { id: '#1C1A', who: 'Sana Qureshi', amt: 1939, stage: 'Delivered', via: 'COD', item: 'Vase + Cleanser' },
  { id: '#1C1B', who: 'Karthik Iyer', amt: 3799, stage: 'Paid', via: 'UPI', item: 'Court Sneaker' },
  { id: '#1C1C', who: 'Neha Kapoor', amt: 5990, stage: 'Packed', via: 'Card', item: 'Cotton Field Blazer' },
  { id: '#1C1D', who: 'Imran Khan', amt: 649, stage: 'Delivered', via: 'UPI', item: 'Clay Gentle Cleanser' }
]

export const RENTALS: { name: string; kind: Kind; tone: Tone; bg: string; price: number; days: number; retail: number; occasion: string }[] = [
  { name: 'Emerald Zardozi Lehenga', kind: 'lehenga', tone: 'emerald', bg: '#DDE9E2', price: 2800, days: 3, retail: 54000, occasion: 'Wedding' },
  { name: 'Ivory Silk Anarkali', kind: 'dress', tone: 'cream', bg: '#F1EADD', price: 1900, days: 3, retail: 28000, occasion: 'Sangeet' },
  { name: 'Midnight Velvet Blazer', kind: 'blazer', tone: 'plum', bg: '#EADFE4', price: 1500, days: 3, retail: 19000, occasion: 'Reception' },
  { name: 'Rose Gold Gown', kind: 'dress', tone: 'blush', bg: '#F6E6E0', price: 2400, days: 3, retail: 36000, occasion: 'Cocktail' },
  { name: 'Saffron Bandhgala Set', kind: 'blazer', tone: 'sand', bg: '#F4E7D5', price: 2100, days: 3, retail: 31000, occasion: 'Mehendi' },
  { name: 'Teal Brocade Lehenga', kind: 'lehenga', tone: 'teal', bg: '#DCEBE9', price: 3200, days: 3, retail: 61000, occasion: 'Wedding' }
]

export const FEATURES = [
  { id: 'store', title: 'Your own online store', text: 'A storefront at yourstore.shop.keenplaza.com with your colours, your home page and your catalog.' },
  { id: 'pricing', title: 'Pricing that sells', text: 'Offers on products or whole categories, coupon codes, GST on every bill, free delivery above an amount.' },
  { id: 'stock', title: 'Stock you can trust', text: 'Per-warehouse ledger, checkout holds that expire on their own, low-stock alerts, transfers.' },
  { id: 'pay', title: 'Cash or online', text: 'Cash on delivery and online payment through your own Razorpay account. Turn either off per store.' },
  { id: 'ship', title: 'Delivery, tracked', text: 'Ship with your courier and record each step. Customers follow the same timeline.' },
  { id: 'returns', title: 'Returns and refunds', text: 'Customers request a return within 7 days; you accept or decline. Online orders refund automatically.' },
  { id: 'roles', title: 'Staff logins with roles', text: 'Give your team the access they need and nothing more.' },
  { id: 'login', title: 'Email and password login', text: 'You and your customers sign in with email and a password, or continue with Google.' },
  { id: 'services', title: 'Services and bookings', text: 'Bookings, slots and professionals in the same cart. Coming soon.', soon: true }
]

export const STEPS = [
  { n: '01', title: 'Tell us about your business', text: 'Leave your WhatsApp number. We call you back within a working day.' },
  { n: '02', title: 'We set up your store with you', text: 'Catalog, colours, payments and couriers, done together.' },
  { n: '03', title: 'Add your products', text: 'Photos, prices, variants and stock across your warehouses.' },
  { n: '04', title: 'Start selling the same week', text: 'Share your link. Orders, stock and delivery run from one admin.' }
]

export const USECASES = [
  { id: 'kirana', label: 'Kirana & grocery', kind: 'bottle' as Kind, tone: 'sage' as Tone, bg: '#E4ECE6', head: 'Weekly staples, delivered by the shop you already trust.', points: ['Per-unit and per-weight pricing', 'Cash on delivery for regulars', 'Low-stock alerts before the shelf is empty'] },
  { id: 'fashion', label: 'Fashion', kind: 'dress' as Kind, tone: 'terracotta' as Tone, bg: '#F2E1D8', head: 'Collections with sizes, colours and a brand you control.', points: ['Variants by size and colour', 'Returns within 7 days', 'Editorial home page with your colours'] },
  { id: 'electronics', label: 'Electronics', kind: 'watch' as Kind, tone: 'charcoal' as Tone, bg: '#E9E7E2', head: 'High-value orders that need careful stock and payments.', points: ['Online payment through your Razorpay', 'GST on every bill', 'Stock holds that expire on their own'] },
  { id: 'rental', label: 'Rental clothing', kind: 'lehenga' as Kind, tone: 'emerald' as Tone, bg: '#DDE9E2', head: 'Rent by the day, with sizes, dates and deposits in one cart.', points: ['Date-based availability', 'Deposit and return tracking', 'Same checkout as a normal order'], soon: true },
  { id: 'home', label: 'Home & kitchen', kind: 'lamp' as Kind, tone: 'sand' as Tone, bg: '#EFE6D8', head: 'Bulky goods, multiple warehouses, one clear stock count.', points: ['Transfers between warehouses', 'Free delivery above an amount', 'Offers on whole categories'] },
  { id: 'beauty', label: 'Beauty', kind: 'bottle' as Kind, tone: 'blush' as Tone, bg: '#F5E8E2', head: 'Small-batch products with launches, bundles and coupons.', points: ['Coupon codes for launches', 'Bundles and offers', 'Automatic refunds on online orders'] }
]

export const inr = (n: number) => '₹' + n.toLocaleString('en-IN')
