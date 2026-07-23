import { Product } from '../types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod-iphone-16-pro-max',
    name: 'Apple iPhone 16 Pro Max',
    brand: 'Apple',
    category: 'smartphones',
    categoryLabel: 'Smartphones',
    price: 185000,
    originalPrice: 198000,
    rating: 4.9,
    reviewCount: 142,
    thumbnail: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=800&q=80'
    ],
    isFlashDeal: true,
    flashDealDiscount: 7,
    isTrending: true,
    warrantyType: 'Official Warranty',
    shortDescription: 'A18 Pro Bionic Chip, 48MP Fusion Camera, Grade 5 Titanium finish with Camera Control button.',
    fullDescription: 'The iPhone 16 Pro Max is built with a lightweight Grade 5 Titanium design with refined microblasted finishes. Features the giant 6.9-inch Super Retina XDR display, breakthrough A18 Pro chip, and pro camera system featuring 5x Telephoto and 48MP Ultra Wide sensor.',
    stockCount: 18,
    variants: [
      { id: 'v1', name: '256GB / Desert Titanium', storage: '256GB', color: 'Desert Titanium', colorHex: '#d8bfa7', price: 185000, originalPrice: 198000, inStock: true },
      { id: 'v2', name: '512GB / Natural Titanium', storage: '512GB', color: 'Natural Titanium', colorHex: '#a0a09a', price: 215000, originalPrice: 228000, inStock: true },
      { id: 'v3', name: '1TB / Black Titanium', storage: '1TB', color: 'Black Titanium', colorHex: '#3a3a3c', price: 252000, originalPrice: 265000, inStock: true }
    ],
    specs: [
      { label: 'Processor', value: 'Apple A18 Pro (3nm)' },
      { label: 'Display', value: '6.9-inch Super Retina XDR OLED, 120Hz ProMotion' },
      { label: 'Camera', value: '48MP Main + 48MP Ultra Wide + 12MP 5x Telephoto' },
      { label: 'Battery', value: '4,685 mAh with 25W MagSafe Charging' },
      { label: 'OS', value: 'iOS 18 with Apple Intelligence' }
    ],
    reviews: [
      { id: 'r1', userName: 'Tanvir Hossain', rating: 5, comment: 'Authentic product delivered within 4 hours in Dhaka! Amazing camera quality and battery life.', date: '2026-07-15', verifiedPurchase: true },
      { id: 'r2', userName: 'Sabrina Ahmed', rating: 5, comment: 'Dazzle Elite Tech warranty is seamless. Desert Titanium color is gorgeous!', date: '2026-07-18', verifiedPurchase: true }
    ]
  },
  {
    id: 'prod-samsung-s25-ultra',
    name: 'Samsung Galaxy S25 Ultra 5G',
    brand: 'Samsung',
    category: 'smartphones',
    categoryLabel: 'Smartphones',
    price: 165000,
    originalPrice: 178000,
    rating: 4.8,
    reviewCount: 98,
    thumbnail: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=800&q=80'
    ],
    isFlashDeal: true,
    flashDealDiscount: 7,
    isTrending: true,
    warrantyType: 'Official Warranty',
    shortDescription: 'Snapdragon 8 Gen 4 for Galaxy, 200MP Quad Camera, built-in S Pen, Titanium Armor frame.',
    fullDescription: 'Unleash ultimate AI productivity with Galaxy AI on the Samsung Galaxy S25 Ultra. Boasts a crystal clear 200MP camera system with 100x Space Zoom, antireflective Armor Glass, and integrated S Pen.',
    stockCount: 12,
    variants: [
      { id: 'v11', name: '12GB/256GB / Titanium Black', storage: '256GB', color: 'Titanium Black', colorHex: '#222222', price: 165000, originalPrice: 178000, inStock: true },
      { id: 'v12', name: '12GB/512GB / Titanium Gray', storage: '512GB', color: 'Titanium Gray', colorHex: '#777777', price: 188000, originalPrice: 199000, inStock: true }
    ],
    specs: [
      { label: 'Processor', value: 'Qualcomm Snapdragon 8 Gen 4 (3nm)' },
      { label: 'Display', value: '6.8-inch Dynamic AMOLED 2X, 120Hz, 2600 nits' },
      { label: 'Camera', value: '200MP + 50MP Periscope + 50MP Ultra Wide + 10MP Telephoto' },
      { label: 'Battery', value: '5,000 mAh with 45W Fast Charging' },
      { label: 'Stylus', value: 'Built-in S Pen with Gesture Support' }
    ],
    reviews: [
      { id: 'r3', userName: 'Fahim Rahman', rating: 5, comment: 'The zoom and Galaxy AI photo editing are insane. Thanks Elite Tech Dazzle for genuine device!', date: '2026-07-10', verifiedPurchase: true }
    ]
  },
  {
    id: 'prod-macbook-pro-m3-max',
    name: 'Apple MacBook Pro 16" M3 Max',
    brand: 'Apple',
    category: 'laptops',
    categoryLabel: 'Laptops & Computers',
    price: 385000,
    originalPrice: 410000,
    rating: 5.0,
    reviewCount: 45,
    thumbnail: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=800&q=80'
    ],
    isFlashDeal: false,
    isTrending: true,
    warrantyType: 'Official Warranty',
    shortDescription: '16-core CPU, 40-core GPU, 36GB Unified Memory, Liquid Retina XDR display in Space Black.',
    fullDescription: 'The 16-inch MacBook Pro with M3 Max pushes performance to the extreme. Engineered for creators, 3D artists, and developers. Features up to 22 hours of battery life and studio-quality 6-speaker sound system.',
    stockCount: 6,
    variants: [
      { id: 'v21', name: '36GB RAM / 1TB SSD - Space Black', storage: '1TB SSD', color: 'Space Black', colorHex: '#1e1e1e', price: 385000, originalPrice: 410000, inStock: true },
      { id: 'v22', name: '64GB RAM / 2TB SSD - Space Black', storage: '2TB SSD', color: 'Space Black', colorHex: '#1e1e1e', price: 475000, originalPrice: 495000, inStock: true }
    ],
    specs: [
      { label: 'Chip', value: 'Apple M3 Max (16-core CPU, 40-core GPU)' },
      { label: 'Memory', value: '36GB / 64GB Unified RAM' },
      { label: 'Display', value: '16.2-inch Liquid Retina XDR, 1600 nits peak brightness' },
      { label: 'Ports', value: '3x Thunderbolt 4, HDMI, SDXC, MagSafe 3, Headphone jack' }
    ],
    reviews: [
      { id: 'r4', userName: 'Abrar Chowdhury', rating: 5, comment: 'Renders 4K video instantly! Unbeatable battery life for heavy programming work.', date: '2026-06-28', verifiedPurchase: true }
    ]
  },
  {
    id: 'prod-sony-wh1000xm5',
    name: 'Sony WH-1000XM5 Wireless Headphones',
    brand: 'Sony',
    category: 'audio',
    categoryLabel: 'Audio & Sound',
    price: 38500,
    originalPrice: 42000,
    rating: 4.9,
    reviewCount: 210,
    thumbnail: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80'
    ],
    isFlashDeal: true,
    flashDealDiscount: 8,
    isTrending: true,
    warrantyType: 'Dazzle Replacement Warranty',
    shortDescription: 'Industry-leading Active Noise Cancellation, 30-hour battery, crystal clear hands-free calling.',
    fullDescription: 'The WH-1000XM5 headphones rewrite the rules for distraction-free listening. Two processors and eight microphones control noise canceling for unmatched clarity and deep audio immersion.',
    stockCount: 25,
    variants: [
      { id: 'v31', name: 'Black Edition', color: 'Black', colorHex: '#111111', price: 38500, originalPrice: 42000, inStock: true },
      { id: 'v32', name: 'Silver Edition', color: 'Silver', colorHex: '#e0e0e0', price: 38500, originalPrice: 42000, inStock: true }
    ],
    specs: [
      { label: 'Noise Cancellation', value: 'HD Noise Canceling Processor QN1 & V1' },
      { label: 'Battery Life', value: 'Up to 30 hours with ANC on' },
      { label: 'Driver Unit', value: '30mm precision engineered precision driver' },
      { label: 'Weight', value: '250g Ultra Lightweight' }
    ],
    reviews: [
      { id: 'r5', userName: 'Mahmudul Hasan', rating: 5, comment: 'Active Noise Cancellation wipes out Dhaka traffic noise completely. 10/10 sound stage!', date: '2026-07-02', verifiedPurchase: true }
    ]
  },
  {
    id: 'prod-apple-watch-s10',
    name: 'Apple Watch Series 10 GPS + Cellular',
    brand: 'Apple',
    category: 'wearables',
    categoryLabel: 'Wearables & Smartwatches',
    price: 58000,
    originalPrice: 63000,
    rating: 4.8,
    reviewCount: 76,
    thumbnail: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80'
    ],
    isFlashDeal: false,
    isNewArrival: true,
    warrantyType: 'Official Warranty',
    shortDescription: 'Thinnest Apple Watch ever with wide-angle OLED display, depth gauge, ECG & Sleep Apnea notifications.',
    fullDescription: 'Apple Watch Series 10 features our largest and most advanced display in our thinnest case design ever. Powered by S10 SiP with fast charging to 80% in just 30 minutes.',
    stockCount: 15,
    variants: [
      { id: 'v41', name: '46mm / Jet Black Aluminum', storage: '46mm', color: 'Jet Black', colorHex: '#0d0d0d', price: 58000, originalPrice: 63000, inStock: true },
      { id: 'v42', name: '42mm / Rose Gold Aluminum', storage: '42mm', color: 'Rose Gold', colorHex: '#b76e79', price: 54000, originalPrice: 59000, inStock: true }
    ],
    specs: [
      { label: 'Display', value: 'Wide-angle OLED Always-On Retina' },
      { label: 'Chip', value: 'S10 SiP with 64-bit dual-core processor' },
      { label: 'Health Sensors', value: 'Electrical heart sensor (ECG), Blood Oxygen, Sleep Apnea detection' },
      { label: 'Water Resistance', value: '50 meters water resistant, EN13319 depth gauge' }
    ],
    reviews: [
      { id: 'r6', userName: 'Nusrat Jahan', rating: 5, comment: 'Jet Black finish looks incredibly premium. Fast charging works like a charm.', date: '2026-07-14', verifiedPurchase: true }
    ]
  },
  {
    id: 'prod-google-pixel-9-pro',
    name: 'Google Pixel 9 Pro XL 5G',
    brand: 'Google',
    category: 'smartphones',
    categoryLabel: 'Smartphones',
    price: 138000,
    originalPrice: 148000,
    rating: 4.7,
    reviewCount: 64,
    thumbnail: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80'
    ],
    isFlashDeal: true,
    flashDealDiscount: 7,
    warrantyType: 'International Warranty',
    shortDescription: 'Google Tensor G4, Gemini Nano AI integrated, 50MP Triple Camera with Super Res Zoom.',
    fullDescription: 'Designed by Google with advanced AI at the core. Pixel 9 Pro XL delivers incredible computational photography, Magic Editor tools, and guaranteed 7 years of Android OS updates.',
    stockCount: 10,
    variants: [
      { id: 'v51', name: '16GB/256GB / Hazel', storage: '256GB', color: 'Hazel', colorHex: '#808782', price: 138000, originalPrice: 148000, inStock: true },
      { id: 'v52', name: '16GB/256GB / Obsidian', storage: '256GB', color: 'Obsidian', colorHex: '#232323', price: 138000, originalPrice: 148000, inStock: true }
    ],
    specs: [
      { label: 'Processor', value: 'Google Tensor G4 + Titan M2 security coprocessor' },
      { label: 'Display', value: '6.8-inch Super Actua OLED, 120Hz, 3000 nits' },
      { label: 'Camera', value: '50MP Main + 48MP Ultra Wide + 48MP 5x Telephoto' },
      { label: 'RAM', value: '16GB LPDDR5X for Gemini AI processing' }
    ],
    reviews: [
      { id: 'r7', userName: 'Shahriar Alam', rating: 5, comment: 'Stock Android experience plus Gemini AI is unmatched. Very smooth delivery from Dazzle!', date: '2026-07-11', verifiedPurchase: true }
    ]
  },
  {
    id: 'prod-airpods-pro-2',
    name: 'Apple AirPods Pro 2 (USB-C)',
    brand: 'Apple',
    category: 'audio',
    categoryLabel: 'Audio & Sound',
    price: 28500,
    originalPrice: 31000,
    rating: 4.9,
    reviewCount: 320,
    thumbnail: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=800&q=80'
    ],
    isFlashDeal: false,
    isTrending: true,
    warrantyType: 'Official Warranty',
    shortDescription: 'H2 chip, 2x more Active Noise Cancellation, Adaptive Audio, USB-C MagSafe Charging Case.',
    fullDescription: 'AirPods Pro 2 feature up to 2x more Active Noise Cancellation, plus Adaptive Audio that dynamically tailors noise control to your environment. Precision finding case with speaker & lanyard loop.',
    stockCount: 30,
    variants: [
      { id: 'v61', name: 'White / USB-C Case', color: 'White', colorHex: '#ffffff', price: 28500, originalPrice: 31000, inStock: true }
    ],
    specs: [
      { label: 'Chip', value: 'Apple H2 Headphone Chip + U1 Case Chip' },
      { label: 'Audio Features', value: 'Adaptive Audio, Personalized Spatial Audio with dynamic head tracking' },
      { label: 'Battery', value: 'Up to 6 hours listening time (30 hours total with case)' },
      { label: 'Case Connector', value: 'USB-C / MagSafe / Apple Watch charger compatible' }
    ],
    reviews: [
      { id: 'r8', userName: 'Anisur Rahman', rating: 5, comment: 'Original Apple product with verified serial number. Sound quality and transparency mode are world class.', date: '2026-07-09', verifiedPurchase: true }
    ]
  },
  {
    id: 'prod-anker-737-powerbank',
    name: 'Anker 737 Power Bank (PowerCore 24K)',
    brand: 'Anker',
    category: 'accessories',
    categoryLabel: 'Power & Accessories',
    price: 15500,
    originalPrice: 17500,
    rating: 4.9,
    reviewCount: 180,
    thumbnail: 'https://images.unsplash.com/photo-1622445268465-843d3141865c?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1622445268465-843d3141865c?auto=format&fit=crop&w=800&q=80'
    ],
    isFlashDeal: true,
    flashDealDiscount: 11,
    warrantyType: 'Dazzle Replacement Warranty',
    shortDescription: '24,000mAh 3-Port 140W Fast Charging with Smart Digital Display.',
    fullDescription: 'Charge your laptop, phone, and tablet simultaneously with 140W ultra-powerful output. Features an informative smart digital screen that shows remaining power, power input, and output watts in real time.',
    stockCount: 22,
    variants: [
      { id: 'v71', name: '24,000mAh Black', color: 'Black', colorHex: '#222222', price: 15500, originalPrice: 17500, inStock: true }
    ],
    specs: [
      { label: 'Capacity', value: '24,000 mAh / 86.4Wh' },
      { label: 'Output Power', value: 'Max 140W (Power Delivery 3.1)' },
      { label: 'Ports', value: '2x USB-C (140W each), 1x USB-A (18W)' },
      { label: 'Display', value: 'Color Smart Digital Display' }
    ],
    reviews: [
      { id: 'r9', userName: 'Kazi Farhan', rating: 5, comment: 'Can charge my MacBook Pro while traveling across Bangladesh! Essential gadget.', date: '2026-07-01', verifiedPurchase: true }
    ]
  },
  {
    id: 'prod-asus-rog-ally-x',
    name: 'Asus ROG Ally X Gaming Handheld',
    brand: 'Asus',
    category: 'gaming',
    categoryLabel: 'Gaming & PC',
    price: 108000,
    originalPrice: 115000,
    rating: 4.8,
    reviewCount: 38,
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80'
    ],
    isFlashDeal: false,
    isNewArrival: true,
    warrantyType: 'Official Warranty',
    shortDescription: 'AMD Ryzen Z1 Extreme, 24GB LPDDR5X RAM, 1TB SSD, 80Wh huge battery, Windows 11 Home.',
    fullDescription: 'Play all your AAA PC games on the go with ROG Ally X. Upgraded with twice the battery capacity (80Wh), ergonomic grip, dual USB-C ports with Thunderbolt 4 support, and faster 24GB memory.',
    stockCount: 8,
    variants: [
      { id: 'v81', name: '24GB RAM / 1TB SSD - Black', storage: '1TB SSD', color: 'Black', colorHex: '#121212', price: 108000, originalPrice: 115000, inStock: true }
    ],
    specs: [
      { label: 'Processor', value: 'AMD Ryzen Z1 Extreme (8-core/16-thread)' },
      { label: 'Graphics', value: 'AMD RDNA 3 graphics (up to 8.6 TFlops)' },
      { label: 'Memory', value: '24GB LPDDR5X-7500' },
      { label: 'Display', value: '7-inch FHD 120Hz FreeSync Premium Touchscreen' },
      { label: 'Battery', value: '80Wh 4-cell Li-ion' }
    ],
    reviews: [
      { id: 'r10', userName: 'Tariq Hasan', rating: 5, comment: 'Runs GTA V, Cyberpunk, and FIFA smoothly anywhere. Top tier gaming handheld.', date: '2026-06-25', verifiedPurchase: true }
    ]
  }
];

export const MOCK_CATEGORIES = [
  { id: 'all', name: 'All Products', icon: 'Sparkles', count: MOCK_PRODUCTS.length },
  { id: 'smartphones', name: 'Smartphones', icon: 'Smartphone', count: 4 },
  { id: 'laptops', name: 'MacBooks & Laptops', icon: 'Laptop', count: 1 },
  { id: 'wearables', name: 'Wearables & Watches', icon: 'Watch', count: 1 },
  { id: 'audio', name: 'Audio & Sound', icon: 'Headphones', count: 2 },
  { id: 'gaming', name: 'Gaming & PC', icon: 'Gamepad2', count: 1 },
  { id: 'accessories', name: 'Power & Accessories', icon: 'Zap', count: 1 },
];

export const MOCK_BRANDS = [
  'All Brands',
  'Apple',
  'Samsung',
  'Google',
  'Sony',
  'Anker',
  'Asus'
];
