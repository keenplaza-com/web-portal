import type { Kind, Tone } from '../Art'
import type { PhotoId } from '../Photo'
import type { Agent } from './demos'

// Example shops for the /ppt deck. Products and numbers are made up. The agent answers only from `details`.
export type Product = { name: string; price: number; photo: PhotoId }
export type Trade = { id: string; label: string; name: string; head: string; /** the drawn product of the AI photo slide */ art: [Kind, Tone]; products: Product[]; sizes: [string, string, string]; kinds: [string, string]; agent: Agent }

const common = (ship: string, ret: string) => [
  { id: 'ship', label: 'Delivery', value: ship },
  { id: 'pay', label: 'Payment', value: 'cash on delivery, UPI and cards' },
  { id: 'ret', label: 'Returns', value: ret }
]
const agent = (label: string, value: string, q: string, k: RegExp, line: (v: string) => string, ship: string, ret: string): Agent => ({
  details: [{ id: 'main', label, value }, ...common(ship, ret)],
  asks: [
    { q, k, a: (d) => line(d.main) },
    { q: 'When will I get it?', k: /when|deliver|ship|days|reach/i, a: (d) => `We deliver ${d.ship}.` },
    { q: 'Can I pay cash?', k: /pay|cash|cod|upi|card/i, a: (d) => `You can pay by ${d.pay}.` },
    { q: 'Can I return it?', k: /return|refund|exchange/i, a: (d) => `Returns: ${d.ret}.` }
  ]
})

export const TRADES: Trade[] = [
  {
    id: 'fashion', label: 'Fashion', name: 'Rang Boutique', head: 'New festive collection', sizes: ['S', 'M', 'L'], kinds: ['Navy', 'Black'],
    art: ['dress', 'terracotta'],
    products: [{ name: 'Sleeveless dress', price: 1499, photo: 'dress' }, { name: 'Festive lehenga', price: 4999, photo: 'lehenga' }, { name: 'Linen blazer', price: 2499, photo: 'blazer' }, { name: 'Day tote', price: 899, photo: 'tote' }],
    agent: agent('Sizes', 'S to XXL, and we alter for free', 'Do you have my size?', /size|fit|xl|small|large|alter/i, (v) => `We have ${v}.`, 'all over India in 4 to 6 days', 'within 7 days with the tag on')
  },
  {
    id: 'kirana', label: 'Kirana and grocery', name: 'Shree Kirana', head: 'Weekly staples at your door', sizes: ['500 ml', '1 L', '5 L'], kinds: ['Groundnut oil', 'Sesame oil'],
    art: ['bottle', 'sand'],
    products: [{ name: 'Groundnut oil', price: 449, photo: 'groundnut-oil' }, { name: 'Sesame oil', price: 399, photo: 'sesame-oil' }, { name: 'Honey', price: 325, photo: 'honey' }, { name: 'Cloth bag', price: 99, photo: 'cloth-bag' }],
    agent: agent('Shop hours', 'every day, 8 am to 9 pm', 'Are you open today?', /open|time|hour|today|close/i, (v) => `We are open ${v}.`, 'within 3 km on the same day', 'damaged packs are replaced at your door')
  },
  {
    id: 'electronics', label: 'Electronics', name: 'Volt Electronics', head: 'Watches and more, in stock', sizes: ['40 mm', '44 mm', '46 mm'], kinds: ['Black', 'Silver'],
    art: ['watch', 'charcoal'],
    products: [{ name: 'Smart watch', price: 3999, photo: 'smart-watch' }, { name: 'Classic watch', price: 2799, photo: 'classic-watch' }, { name: 'Desk lamp', price: 1299, photo: 'desk-lamp' }, { name: 'Laptop bag', price: 1199, photo: 'laptop-bag' }],
    agent: agent('Smart watch battery', '7 days on one charge', 'How long is the battery?', /battery|charge|long/i, (v) => `The smart watch runs ${v}.`, 'all over India in 3 to 5 days', 'within 10 days in the original box')
  },
  {
    id: 'home', label: 'Home and kitchen', name: 'Ghar Studio', head: 'Warm light for every room', sizes: ['Small', 'Medium', 'Large'], kinds: ['White', 'Sand'],
    art: ['lamp', 'sand'],
    products: [{ name: 'Table lamp', price: 1799, photo: 'table-lamp' }, { name: 'Clay vase', price: 749, photo: 'clay-vase' }, { name: 'Ring vase', price: 1199, photo: 'tall-vase' }, { name: 'Market bag', price: 499, photo: 'cloth-bag' }],
    agent: agent('Lamp size', '45 cm tall, bulb included', 'How big is the lamp?', /big|size|tall|height|lamp/i, (v) => `The table lamp is ${v}.`, 'all over India in 5 to 7 days', 'within 7 days if unused')
  },
  {
    id: 'beauty', label: 'Beauty', name: 'Neem & Co', head: 'Small batches, made this month', sizes: ['30 ml', '50 ml', '100 ml'], kinds: ['Face oil', 'Hair oil'],
    art: ['bottle', 'blush'],
    products: [{ name: 'Face oil', price: 599, photo: 'face-oil' }, { name: 'Hair oil', price: 449, photo: 'hair-oil' }, { name: 'Cotton bag', price: 249, photo: 'tote' }, { name: 'Gift bag', price: 149, photo: 'gift-bag' }],
    agent: agent('Ingredients', 'neem, sesame oil and rose, with no added colour', 'What is in it?', /what|ingredient|made|natural/i, (v) => `It is made with ${v}.`, 'all over India in 3 to 5 days', 'within 7 days if the seal is not broken')
  }
]
