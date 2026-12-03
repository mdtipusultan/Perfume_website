export interface FragranceSize {
  label: string;
  volume: string;
  type: string;
  price: number;
}

export interface Fragrance {
  id: string;
  index: string;
  name: string;
  watermark: string;
  category: string;
  eyebrow: string;
  subtitle: string;
  description: string;
  storyNote: string;
  keyNotes: string[];
  notes: {
    top: string;
    heart: string;
    base: string;
  };
  longevity: string;
  sillage: string;
  longevityScore: number; // out of 5
  sillageScore: number;   // out of 5
  occasions: string[];
  mood: 'opulent' | 'fresh' | 'warm' | 'earthy' | 'mysterious';
  image: string;
  isLight: boolean;
  theme: {
    bgFrom: string;
    bgVia: string;
    bgTo: string;
    glow: string;
    accent: string;
    accentSoft: string;
    edgeColor: string;
    buttonBg: string;
    buttonText: string;
    watermarkOpacity: string;
  };
  sizes: FragranceSize[];
  badge?: string;
}

export const BRAND_INFO = {
  name: 'ALFAAZ',
  fullName: 'Alfaaz BD',
  tagline: 'Inspired by Sunnah, expressed in fragrance',
  location: 'Dhaka, Bangladesh',
  phoneDisplay: '01776-622310',
  phoneRaw: '+8801776622310',
  whatsappNumber: '8801776622310',
  email: 'alfaazbdco@gmail.com',
  facebook: 'https://www.facebook.com/alfaazbd/',
  handle: '@alfaazbd',
  deliveryDhaka: 80,
  deliveryOutside: 150,
  freeDeliveryThreshold: 3000,
};

export const FRAGRANCES: Fragrance[] = [
  {
    id: 'rose-noir',
    index: '01',
    name: 'Rose Noir',
    watermark: 'ROSE NOIR',
    category: 'Floral Oud',
    eyebrow: 'FRAGRANCE 01 • FLORAL OUD',
    subtitle: 'The essence of royal devotion.',
    description:
      'Velvet Taif rose, dark ruby saffron, and aged royal oud opening slowly in warm golden light. Opulent, pure, and impossible to forget.',
    storyNote:
      'Crafted as a 100% alcohol-free pure attar & extrait inspired by timeless prophetic elegance — luminous on Friday mornings and intoxicating at evening gatherings.',
    keyNotes: ['TAIF ROSE', 'SAFFRON', 'ROYAL OUD'],
    notes: {
      top: 'Damask Rose & Red Saffron',
      heart: 'Taif Rose & Night Jasmine',
      base: 'Royal Oud & Golden Amber',
    },
    longevity: '14–18 Hours',
    sillage: 'Commanding',
    longevityScore: 5,
    sillageScore: 5,
    occasions: ['Jummah', 'Weddings', 'Evening Gatherings'],
    mood: 'opulent',
    image: '/images/rose-noir.jpg',
    isLight: false,
    theme: {
      bgFrom: '#450611',
      bgVia: '#220309',
      bgTo: '#090103',
      glow: 'rgba(185, 22, 48, 0.42)',
      accent: '#e5c17b',
      accentSoft: 'rgba(229, 193, 123, 0.25)',
      edgeColor: '#160206',
      buttonBg: 'rgba(255, 255, 255, 0.08)',
      buttonText: '#fbf6ee',
      watermarkOpacity: '0.075',
    },
    sizes: [
      { label: '12 ML', volume: '12ml', type: 'Pure Attar Oil', price: 1450 },
      { label: '30 ML', volume: '30ml', type: 'Extrait de Parfum', price: 2450 },
      { label: '50 ML', volume: '50ml', type: 'Extrait de Parfum', price: 3650 },
    ],
    badge: 'Bestseller',
  },
  {
    id: 'ocean-musk',
    index: '02',
    name: 'Ocean Musk',
    watermark: 'OCEAN MUSK',
    category: 'Fresh Aquatic',
    eyebrow: 'FRAGRANCE 02 • FRESH AQUATIC',
    subtitle: 'Purity carried on morning air.',
    description:
      'Crisp Calabrian bergamot and sunlit ocean mist folded into silky white tahara musk and mineral ambergris. Clean, uplifting, and effortlessly refined.',
    storyNote:
      'Designed for Dhaka’s warm days and serene Fajr mornings — a breathable aquatic-musk composition that radiates crisp cleanliness all day.',
    keyNotes: ['BERGAMOT', 'WHITE MUSK', 'AMBERGRIS'],
    notes: {
      top: 'Calabrian Bergamot & Sea Mist',
      heart: 'White Tahara Musk & Neroli',
      base: 'Silver Ambergris & Cedarwood',
    },
    longevity: '10–12 Hours',
    sillage: 'Moderate–Strong',
    longevityScore: 4,
    sillageScore: 4,
    occasions: ['Daily Wear', 'Office', 'Fajr & Morning'],
    mood: 'fresh',
    image: '/images/ocean-musk.jpg',
    isLight: false,
    theme: {
      bgFrom: '#58748a',
      bgVia: '#385063',
      bgTo: '#162430',
      glow: 'rgba(130, 178, 212, 0.35)',
      accent: '#e6eff7',
      accentSoft: 'rgba(230, 239, 247, 0.25)',
      edgeColor: '#253949',
      buttonBg: 'rgba(255, 255, 255, 0.12)',
      buttonText: '#ffffff',
      watermarkOpacity: '0.11',
    },
    sizes: [
      { label: '12 ML', volume: '12ml', type: 'Pure Attar Oil', price: 1250 },
      { label: '30 ML', volume: '30ml', type: 'Extrait de Parfum', price: 2150 },
      { label: '50 ML', volume: '50ml', type: 'Extrait de Parfum', price: 3200 },
    ],
    badge: 'Daily Signature',
  },
  {
    id: 'vanilla-silk',
    index: '03',
    name: 'Vanilla Silk',
    watermark: 'VANILLA SILK',
    category: 'Warm Gourmand',
    eyebrow: 'FRAGRANCE 03 • SILK GOURMAND',
    subtitle: 'Softness spun in golden warmth.',
    description:
      'Whipped Madagascar vanilla pod draped in sunlit wildflower honey, cashmere musk, and creamy Mysore sandalwood. Intimate, serene, and luminous.',
    storyNote:
      'A comforting signature loved by both men and women — settles into a second-skin golden veil of vanilla, musk, and warm sandalwood.',
    keyNotes: ['VANILLA POD', 'WHITE MUSK', 'SANDALWOOD'],
    notes: {
      top: 'Madagascar Vanilla & Honey',
      heart: 'Cashmere Silk & White Musk',
      base: 'Mysore Sandalwood & Benzoin',
    },
    longevity: '12–16 Hours',
    sillage: 'Enveloping',
    longevityScore: 5,
    sillageScore: 4,
    occasions: ['Intimate Evenings', 'Festive Eid', 'Gifting'],
    mood: 'warm',
    image: '/images/vanilla-silk.jpg',
    isLight: true,
    theme: {
      bgFrom: '#f3ece0',
      bgVia: '#e7dcc9',
      bgTo: '#d6c6ac',
      glow: 'rgba(210, 174, 114, 0.32)',
      accent: '#8a662b',
      accentSoft: 'rgba(138, 102, 43, 0.22)',
      edgeColor: '#dfd2bc',
      buttonBg: 'rgba(26, 20, 14, 0.08)',
      buttonText: '#1c150f',
      watermarkOpacity: '0.075',
    },
    sizes: [
      { label: '12 ML', volume: '12ml', type: 'Pure Attar Oil', price: 1350 },
      { label: '30 ML', volume: '30ml', type: 'Extrait de Parfum', price: 2250 },
      { label: '50 ML', volume: '50ml', type: 'Extrait de Parfum', price: 3400 },
    ],
    badge: 'Unisex Favorite',
  },
  {
    id: 'wild-forest',
    index: '04',
    name: 'Wild Forest',
    watermark: 'WILD FOREST',
    category: 'Woody Aromatic',
    eyebrow: 'FRAGRANCE 04 • WOODY AROMATIC',
    subtitle: 'Nature without boundaries.',
    description:
      'Crushed emerald tea leaves and Sylhet rain-kissed vetiver grounded by wild cedarwood and smoky agarwood. Fresh, noble, and untamed.',
    storyNote:
      'Paying homage to the lush green hills of Sylhet — where misty botanicals meet precious natural agarwood resins.',
    keyNotes: ['GREEN TEA', 'SYLHET VETIVER', 'AGARWOOD'],
    notes: {
      top: 'Emerald Green Tea & Cardamom',
      heart: 'Sylhet Vetiver & Cedar Leaf',
      base: 'Aged Agarwood & Oakmoss',
    },
    longevity: '12–15 Hours',
    sillage: 'Crisp & Noble',
    longevityScore: 4,
    sillageScore: 4,
    occasions: ['Executive Wear', 'Daytime', 'Outdoor Gatherings'],
    mood: 'earthy',
    image: '/images/wild-forest.jpg',
    isLight: false,
    theme: {
      bgFrom: '#0e422a',
      bgVia: '#072718',
      bgTo: '#03110a',
      glow: 'rgba(32, 165, 98, 0.35)',
      accent: '#d8be7c',
      accentSoft: 'rgba(216, 190, 124, 0.24)',
      edgeColor: '#062014',
      buttonBg: 'rgba(255, 255, 255, 0.08)',
      buttonText: '#f5f2ea',
      watermarkOpacity: '0.08',
    },
    sizes: [
      { label: '12 ML', volume: '12ml', type: 'Pure Attar Oil', price: 1550 },
      { label: '30 ML', volume: '30ml', type: 'Extrait de Parfum', price: 2650 },
      { label: '50 ML', volume: '50ml', type: 'Extrait de Parfum', price: 3850 },
    ],
    badge: 'Heritage Pick',
  },
  {
    id: 'midnight-oud',
    index: '05',
    name: 'Midnight',
    watermark: 'MIDNIGHT',
    category: 'Amber Oriental',
    eyebrow: 'FRAGRANCE 05 • AMBER ORIENTAL',
    subtitle: 'Mystery after dark.',
    description:
      'A velvet portrait of the midnight hours. Black orchid, curling bakhoor incense, and a slow-burning Cambodian oud & amber glow — spiritual and unforgettable.',
    storyNote:
      'Our crown jewel evening attar. Crafted for sacred nights, royal receptions, and moments that deserve a lasting, unforgettable trail.',
    keyNotes: ['BLACK ORCHID', 'BAKHOOR', 'CAMBODIAN OUD'],
    notes: {
      top: 'Black Orchid & Spiced Plum',
      heart: 'Royal Bakhoor & Myrrh',
      base: 'Cambodian Oud & Black Amber',
    },
    longevity: '18–24 Hours',
    sillage: 'Regal Trail',
    longevityScore: 5,
    sillageScore: 5,
    occasions: ['Royal Weddings', 'Night Gatherings', 'Eid & Ramadan'],
    mood: 'mysterious',
    image: '/images/midnight-oud.jpg',
    isLight: false,
    theme: {
      bgFrom: '#290b42',
      bgVia: '#150524',
      bgTo: '#07020d',
      glow: 'rgba(138, 56, 212, 0.38)',
      accent: '#e2c2ff',
      accentSoft: 'rgba(226, 194, 255, 0.24)',
      edgeColor: '#12041f',
      buttonBg: 'rgba(255, 255, 255, 0.09)',
      buttonText: '#f9f5ff',
      watermarkOpacity: '0.08',
    },
    sizes: [
      { label: '12 ML', volume: '12ml', type: 'Pure Attar Oil', price: 1750 },
      { label: '30 ML', volume: '30ml', type: 'Extrait de Parfum', price: 2950 },
      { label: '50 ML', volume: '50ml', type: 'Extrait de Parfum', price: 4250 },
    ],
    badge: 'Royal Reserve',
  },
];

export const GIFT_COFFRET = {
  id: 'sunnah-discovery-coffret',
  name: 'The Royal Sunnah Coffret',
  subtitle: 'All Five Signature Scents • 5 × 6 ML Pure Attar Box',
  price: 3850,
  originalPrice: 4650,
  image: '/images/gift-coffret.jpg',
  description:
    'Presented in a handcrafted obsidian-velvet magnetic coffret with gold foil embossing and a handwritten gift card. Ideal for Eid, Nikah, Jummah gifting, and distinguished corporate tokens.',
  includes: [
    'Rose Noir (6 ml Pure Attar)',
    'Ocean Musk (6 ml Pure Attar)',
    'Vanilla Silk (6 ml Pure Attar)',
    'Wild Forest (6 ml Pure Attar)',
    'Midnight Oud (6 ml Pure Attar)',
    'Gold-foiled Luxury Velvet Box & Personalized Card',
  ],
};
