// Copy for the six pages under /features (docs/superpowers/specs/2026-12-22-marketing-site-content-design.md).
// Same rule as content.ts: every line must be something a merchant can do today.
export type FeaturePageCopy = {
  slug: string
  nav: string
  head: string
  intro: string
  /** For search results, 50 to 160 characters. */
  description: string
  /** Files in public/screens, made by scripts/screens.mjs. */
  /** `admin`: has the store admin's side menu, cropped on phones. */
  screens: { file: string; alt: string; admin?: true }[]
  steps: string[]
  features: string[]
  faq: { q: string; a: string }[]
}

export const FEATURE_PAGES: FeaturePageCopy[] = [
  {
    slug: 'online-store',
    nav: 'Online store',
    head: 'A shop that looks like yours.',
    intro: 'Customers stop asking for photos and prices in chat. They open your link, browse and order.',
    description: 'Your own online store on KeenPlaza: your colours and home page, search and filters, quick view, and pages for your story and policies.',
    screens: [
      { file: 'store-home.jpg', alt: 'A clothing store’s home page: its name, a large banner and its product categories' },
      { file: 'product-page.jpg', alt: 'A dress on the store, with colour dots, sizes, rating, price and stock' }
    ],
    steps: [
      'Pick your colours, corners and heading font',
      'Fill your home page: banner, tiles, shop details',
      'Share your link'
    ],
    features: [
      'Your address at yourstore.shop.keenplaza.com, with https',
      'Home page with announcement, banner, tiles and category rows',
      'Preview your colours and font at desktop and phone size before you save',
      'Search with suggestions',
      'Filters for category, brand, rating and details you choose, such as fabric',
      'Quick view without leaving the list',
      'Zoomable product photos',
      'About us page and Contact page with your own questions',
      'Your shipping, return and privacy policies'
    ],
    faq: [
      { q: 'Do I need a designer?', a: 'No. You choose colours and fill in text and photos; the layout is ready.' },
      { q: 'Does it work on phones?', a: 'Yes. Every store page is made for phones as well as computers.' },
      { q: 'Can I use my own domain?', a: 'Yes. Your store starts on a free keenplaza.com address. Tell us your domain, and we connect it for you.' }
    ]
  },
  {
    slug: 'products-and-stock',
    nav: 'Products and stock',
    head: 'Know what is on the shelf.',
    intro: 'One count for every size and colour, so you stop selling what you no longer have.',
    description: 'One stock count for every size and colour. Add variants on a grid, count or receive stock by typing, and see what needs restocking.',
    screens: [
      { file: 'variant-grid.jpg', admin: true, alt: 'One dress in two colours and three sizes, each with its own code, price and opening stock' },
      { file: 'stock.jpg', admin: true, alt: 'The list of items that need restocking, with the count on the shelf and the alert level' }
    ],
    steps: [
      'Add a product with photos',
      'Tick its colours and sizes; each gets its own price and stock',
      'Count or receive stock by typing numbers'
    ],
    features: [
      'Colour and size grid, up to 100 combinations at a time',
      'Photos per colour',
      'Price and MRP for each combination',
      'Brands, categories and specifications',
      'Type the shelf count straight into the list',
      'Count stock mode for the whole shop',
      'Receive a delivery on one grid',
      'Needs restock list with your own alert level',
      'Several warehouses, with transfers',
      'Stock held during checkout and released if the order is not paid',
      'Recent history of counts, deliveries and transfers'
    ],
    faq: [
      { q: 'What if two people buy the last piece?', a: 'Checkout holds the stock, so only one order gets it.' },
      { q: 'Can I import from Excel?', a: 'Not yet. Combinations of one product are added together on a grid.' },
      { q: 'I have one shop, no warehouse.', a: 'Then you see one simple count.' }
    ]
  },
  {
    slug: 'orders-and-returns',
    nav: 'Orders and returns',
    head: 'Every order, one clear next step.',
    intro: 'See what to pack, what is out and what came back. Your customer sees the same steps.',
    description: 'See what to pack, what is out and what came back. Your customer follows the same steps, and online orders refund automatically.',
    screens: [
      { file: 'orders.jpg', admin: true, alt: 'Orders waiting to be packed, each with one button for the next step' },
      { file: 'order-timeline.jpg', alt: 'What the customer sees: each step of the order with its date, now out for delivery' }
    ],
    steps: [
      'The order arrives with its stock held',
      'You pack it and hand it to your courier',
      'Mark each step; the customer’s timeline follows'
    ],
    features: [
      'Separate lists for orders to pack, payment pending, shipped, returns and closed',
      'One button for the next step',
      'Today page listing what needs you',
      'Customer order page with a timeline',
      'Return requests, accepted or declined by you',
      'Return days set for each product, or no returns',
      'Automatic refund on online orders',
      'Pay now for unfinished payments',
      'Buy again for repeat orders'
    ],
    faq: [
      { q: 'Do you deliver?', a: 'No. You use your own courier or delivery person. With your own Shiprocket account you can also compare couriers and book one from the order. You pay Shiprocket directly.' },
      { q: 'Who decides on a return?', a: 'You do.' },
      { q: 'Can a customer change the total?', a: 'No. Totals are worked out by KeenPlaza, not in the browser.' }
    ]
  },
  {
    slug: 'payments-and-pricing',
    nav: 'Payments and pricing',
    head: 'The right total, every time.',
    intro: 'Offers, coupons, GST and delivery charges are added up for you.',
    description: 'Cash on delivery and online payment through your own Razorpay, with offers, coupons, GST and delivery charges added up for you.',
    screens: [
      { file: 'offers.jpg', admin: true, alt: 'Running and scheduled offers: percent off, buy 2 get 1 free, and an amount off' }
    ],
    steps: [
      'Set your prices and confirm your GST codes',
      'Add offers, coupons and a free-delivery amount',
      'Choose cash on delivery, online payment or both'
    ],
    features: [
      'Cash on delivery',
      'Online payment through your own Razorpay account',
      'Money settles to you',
      'Offers on products, brands or whole categories',
      'Scheduled offers you can pause',
      'Coupon codes with usage shown',
      'Delivery options with your own fees',
      'Free delivery above an amount, with "add ₹X more" at checkout',
      'GST added from the HSN code you confirm for each category',
      'MRP and selling price'
    ],
    faq: [
      { q: 'Do I need Razorpay?', a: 'Only for online payments. Cash on delivery works without it.' },
      { q: 'Does KeenPlaza hold my money?', a: 'No. Online payments settle to your Razorpay account.' },
      { q: 'Can products have different GST rates?', a: 'Yes. Each product follows the HSN code of its category, or its own code. You confirm the codes; ask your accountant if you are unsure.' }
    ]
  },
  {
    slug: 'customers-and-reviews',
    nav: 'Customers and reviews',
    head: 'Give new buyers a reason to trust you.',
    intro: 'Real reviews on your products, and a record of who buys from you.',
    description: 'Star ratings with a verified purchase badge, customer groups, enquiries and accounts, so new buyers have a reason to trust your shop.',
    screens: [
      { file: 'reviews.jpg', admin: true, alt: 'Reviews with stars, the customer’s words and a verified purchase badge' }
    ],
    steps: [
      'A customer orders and receives the product',
      'They rate it on your store',
      'Their stars show on the product and in the list'
    ],
    features: [
      'Star ratings and written reviews',
      'Verified purchase badge',
      'Hide a review, or show it again',
      'Customer list with addresses and recent orders',
      'Groups by number of orders, spend or last order',
      'Offers for one group',
      'Enquiries from your Contact page in one list',
      'Customer accounts with saved addresses',
      'Sign in with email or Google'
    ],
    faq: [
      { q: 'Can I delete a bad review?', a: 'You can hide it. Its stars then leave the rating.' },
      { q: 'Who can review?', a: 'Signed-in customers, once per product. Those who received it get the badge.' },
      { q: 'Do customers need an account?', a: 'Yes, to order. Email and a password, or Google.' }
    ]
  },
  {
    slug: 'reports',
    nav: 'Reports',
    head: 'See what sells, and what sits.',
    intro: 'Sales, best sellers and repeat customers, from your real orders.',
    description: 'Sales, best sellers, products that did not sell and repeat customers, from your real orders. Download sales and product reports as CSV.',
    screens: [
      { file: 'reports-sales.jpg', admin: true, alt: 'Thirty days of sales: revenue, orders, average order, refunds and a chart by day' }
    ],
    steps: [
      'Orders come in',
      'Reports fill themselves',
      'Pick a period and compare it with the one before'
    ],
    features: [
      'Sales and orders today against yesterday',
      'Revenue for 7, 30 or 90 days, or 12 months',
      'Average order and refunds',
      'Best sellers by units and revenue',
      'Products that did not sell',
      'New and returning customers, and repeat rate',
      'Top customers',
      'CSV downloads for sales and products'
    ],
    faq: [
      { q: 'Can I open reports in Excel?', a: 'Yes. Sales and product reports download as CSV files, which Excel opens.' },
      { q: 'Do you count visitors?', a: 'No. Reports cover orders, products and customers.' }
    ]
  }
]
