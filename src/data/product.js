const unsplash = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=80`;

export const PRODUCT = {
  brand: 'AERIS',
  name: 'Velocity Knit Runner',
  category: 'Performance Running',
  price: 148,
  compareAtPrice: 185,
  rating: 4.8,
  reviewCount: 2347,
  sku: 'AR-2024-118',
  tagline: 'A featherlight daily trainer built for cadence, recovery runs, and everything in between.',
  description:
    'The Velocity Knit Runner pairs a breathable, one-piece engineered knit upper with a nitrogen-infused midsole that returns energy on every stride. A rocker geometry rolls you forward smoothly, while the recycled rubber outsole grips wet pavement without the extra weight.',
  bulletPoints: [
    'Nitrogen-infused foam midsole for an 82% energy-return ride',
    'Seamless engineered knit upper that moves with your foot',
    'Recycled rubber outsole, 8mm drop, 214 g (US 9)',
    'Machine washable, vegan construction',
  ],
  images: [
    { id: 'angle-1', src: unsplash('1542291026-7eec264c27ff'), alt: 'Velocity Knit Runner in Flame, side profile' },
    { id: 'angle-2', src: unsplash('1608231387042-66d1773070a5'), alt: 'Velocity Knit Runner in Frost, front quarter view' },
    { id: 'angle-3', src: unsplash('1595950653106-6c9ebd614d3a'), alt: 'Velocity Knit Runner heel and outsole detail' },
    { id: 'angle-4', src: unsplash('1600185365483-26d7a4cc7519'), alt: 'Velocity Knit Runner in Onyx, three-quarter view' },
  ],
  colors: [
    { id: 'flame', name: 'Flame', hex: '#E4572E' },
    { id: 'onyx', name: 'Onyx', hex: '#1C1D21' },
    { id: 'bone', name: 'Bone', hex: '#E5DCCB' },
    { id: 'frost', name: 'Frost', hex: '#C9D4DC' },
  ],
  sizes: [
    { value: '6', available: false },
    { value: '6.5', available: true },
    { value: '7', available: true },
    { value: '7.5', available: true },
    { value: '8', available: true },
    { value: '8.5', available: true },
    { value: '9', available: true },
    { value: '9.5', available: true },
    { value: '10', available: true },
    { value: '10.5', available: true },
    { value: '11', available: false },
    { value: '12', available: true },
  ],
  ratingBreakdown: [
    { stars: 5, count: 1902 },
    { stars: 4, count: 301 },
    { stars: 3, count: 94 },
    { stars: 2, count: 31 },
    { stars: 1, count: 19 },
  ],
};

export const REVIEWS = [
  {
    id: 1,
    name: 'Maya Chen',
    verified: true,
    rating: 5,
    date: 'March 12, 2024',
    title: 'Best daily trainer I have owned',
    body:
      'Put 140 miles on these already and they still feel brand new. The knit upper is the standout — no break-in period at all, and my wide feet finally found a runner that does not pinch. The Flame colorway gets compliments every run.',
    helpful: 128,
    fit: 'True to size',
  },
  {
    id: 2,
    name: 'Daniel Okafor',
    verified: true,
    rating: 5,
    date: 'February 28, 2024',
    title: 'Featherlight without feeling flimsy',
    body:
      'I am a heavier runner and expected a shoe this light to bottom out. It does not. The foam is springy but stable, and the rocker keeps my form honest on tired legs. Ordered a second pair in Onyx the same week.',
    helpful: 96,
    fit: 'Half size up',
  },
  {
    id: 3,
    name: 'Priya Natarajan',
    verified: true,
    rating: 4,
    date: 'February 10, 2024',
    title: 'Gorgeous and fast, runs slightly narrow',
    body:
      'The design is flawless and the energy return is real — my tempo runs improved within two weeks. Deducting one star only because the toe box runs a touch narrow for me. Try the wide option if you are between sizes.',
    helpful: 71,
    fit: 'Half size up',
  },
  {
    id: 4,
    name: 'Sofia Marino',
    verified: true,
    rating: 5,
    date: 'January 22, 2024',
    title: 'Recovery days feel like cheat days',
    body:
      'Bought these for easy miles and now I reach for them on long runs too. The cushioning never feels mushy, and they are genuinely washable — threw them in on gentle and they came out looking new.',
    helpful: 58,
    fit: 'True to size',
  },
  {
    id: 5,
    name: 'Liam Gallagher',
    verified: false,
    rating: 3,
    date: 'January 5, 2024',
    title: 'Nice shoe, sizing caught me out',
    body:
      'Great looking shoe and the foam is clearly premium, but my usual 10 ended up a full size too snug. Reordered in an 11 and they fit perfectly. Measure your foot against the size chart before you buy.',
    helpful: 22,
    fit: 'Size up',
  },
];
