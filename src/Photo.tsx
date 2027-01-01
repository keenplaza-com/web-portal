// Real product photos for the example shops, in public/products. All are free Unsplash photos (unsplash.com/license:
// commercial use, no credit needed), cropped square; maker's marks on the watch, laptop bag and tote are blanked.
// Source of each: images.unsplash.com/photo-<id>
export const PHOTOS = {
  dress: '1519554318711-aaf73ece6ff9', lehenga: '1724856604403-60304b28906c', blazer: '1691053318576-4bf08315e877', tote: '1574365569389-a10d488ca3fb',
  'canvas-shoe': '1586556694812-fdae68467216', loafer: '1777987601447-266e128de448', sandal: '1562273138-f46be4ebdf33',
  'groundnut-oil': '1552592074-ea7a91b851b3', 'sesame-oil': '1676751926100-ae4228ba0da4', honey: '1587049352851-8d4e89133924', 'cloth-bag': '1544816155-12df9643f363',
  'smart-watch': '1660844817855-3ecc7ef21f12', 'classic-watch': '1617317376997-8748e6862c01', 'desk-lamp': '1621447980929-6638614633c8', 'laptop-bag': '1763034179057-acad3a072568',
  'table-lamp': '1773895314378-61929a946fcc', 'clay-vase': '1674390521253-79caf82d0ceb', 'tall-vase': '1643569556871-91ec60671ed7',
  'face-oil': '1741896135512-084b251887f7', 'hair-oil': '1671493234254-15fc6c91aa87', 'gift-bag': '1677753727712-c79ce4c420c1'
} as const
export type PhotoId = keyof typeof PHOTOS

export const Photo = ({ id, alt, ratio = '1 / 1' }: { id: PhotoId; alt: string; ratio?: string }) => (
  <img src={`/products/${id}.webp`} alt={alt} width={640} height={640} loading="lazy" decoding="async" className="block h-auto w-full rounded-lg object-cover" style={{ aspectRatio: ratio }} />
)
