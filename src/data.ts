// Centralised content for Travel Explorer Tanzania.
// Frontend-only: images are remote (Unsplash) so no local assets are required.

export type Category = 'Wildlife' | 'Beaches' | 'Mountains' | 'Cultural Sites'

export interface Destination {
  id: string
  name: string
  location: string
  category: Category
  rating: number
  description: string
  image: string
  featured?: boolean
}

export interface Package {
  id: string
  name: string
  days: number
  tagline: string
  price: number
  image: string
  features: string[]
  popular?: boolean
}

export interface Testimonial {
  id: string
  name: string
  country: string
  avatar: string
  rating: number
  text: string
}

export interface Faq {
  id: string
  question: string
  answer: string
}

export interface Stat {
  id: string
  label: string
  value: number
  suffix: string
}

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1100&q=80`

export const destinations: Destination[] = [
  {
    id: 'serengeti',
    name: 'Serengeti National Park',
    location: 'Northern Tanzania',
    category: 'Wildlife',
    rating: 4.9,
    description:
      'Witness the legendary Great Migration as millions of wildebeest and zebra sweep across endless golden plains.',
    image: img('photo-1516426122078-c23e76319801'),
    featured: true,
  },
  {
    id: 'kilimanjaro',
    name: 'Mount Kilimanjaro',
    location: 'Kilimanjaro Region',
    category: 'Mountains',
    rating: 4.9,
    description:
      "Conquer Africa's highest peak — a snow-capped giant rising 5,895m above the savannah.",
    image: img('photo-1589553416260-f586c8f1514f'),
    featured: true,
  },
  {
    id: 'zanzibar',
    name: 'Zanzibar Beach',
    location: 'Zanzibar Archipelago',
    category: 'Beaches',
    rating: 4.8,
    description:
      'Powder-white sand, turquoise water and the spice-scented alleys of historic Stone Town.',
    image: img('photo-1505881502353-a1986add3762'),
    featured: true,
  },
  {
    id: 'ngorongoro',
    name: 'Ngorongoro Crater',
    location: 'Arusha Region',
    category: 'Wildlife',
    rating: 4.9,
    description:
      "The world's largest intact volcanic caldera — a natural amphitheatre teeming with the Big Five.",
    image: img('photo-1547970810-dc1eac37d174'),
    featured: true,
  },
  {
    id: 'lake-manyara',
    name: 'Lake Manyara',
    location: 'Arusha Region',
    category: 'Wildlife',
    rating: 4.6,
    description:
      'Famous for tree-climbing lions and vast flocks of flamingos painting the lake shore pink.',
    image: img('photo-1534177616072-ef7dc120449d'),
  },
  {
    id: 'tarangire',
    name: 'Tarangire National Park',
    location: 'Manyara Region',
    category: 'Wildlife',
    rating: 4.7,
    description:
      'A landscape of ancient baobabs and the largest elephant herds in northern Tanzania.',
    image: img('photo-1549366021-9f761d450615'),
  },
  {
    id: 'mikumi',
    name: 'Mikumi National Park',
    location: 'Morogoro Region',
    category: 'Wildlife',
    rating: 4.5,
    description:
      "Open horizons often called 'the little Serengeti', perfect for an accessible southern safari.",
    image: img('photo-1503656142023-618e7d1f435a'),
  },
  {
    id: 'ruaha',
    name: 'Ruaha National Park',
    location: 'Iringa Region',
    category: 'Wildlife',
    rating: 4.7,
    description:
      "Tanzania's largest park — remote, wild and home to a tenth of the world's lion population.",
    image: img('photo-1456926631375-92c8ce872def'),
  },
  {
    id: 'mafia-island',
    name: 'Mafia Island',
    location: 'Pwani Region',
    category: 'Beaches',
    rating: 4.6,
    description:
      'A marine paradise where you can swim alongside gentle whale sharks in crystal lagoons.',
    image: img('photo-1544551763-46a013bb70d5'),
  },
  {
    id: 'stone-town',
    name: 'Stone Town',
    location: 'Zanzibar City',
    category: 'Cultural Sites',
    rating: 4.7,
    description:
      'A UNESCO World Heritage maze of coral-stone houses, carved doors and Swahili history.',
    image: img('photo-1571406252241-db0280bd36cd'),
  },
  {
    id: 'maasai-village',
    name: 'Maasai Cultural Village',
    location: 'Ngorongoro Highlands',
    category: 'Cultural Sites',
    rating: 4.8,
    description:
      'Step into the traditions of the Maasai people — their dances, crafts and timeless way of life.',
    image: img('photo-1523805009345-7448845a9e53'),
  },
  {
    id: 'meru',
    name: 'Mount Meru',
    location: 'Arusha National Park',
    category: 'Mountains',
    rating: 4.6,
    description:
      "Tanzania's second-highest summit — a dramatic, less-crowded climb with sweeping crater views.",
    image: img('photo-1464822759023-fed622ff2c3b'),
  },
]

export const packages: Package[] = [
  {
    id: 'safari-adventure',
    name: 'Safari Adventure Package',
    days: 5,
    tagline: 'Serengeti & Ngorongoro',
    price: 1450,
    image: img('photo-1521651201144-634f700b36ef'),
    features: [
      'Game drives in Serengeti & Ngorongoro',
      'Professional safari guide',
      'Full-board lodge accommodation',
      '4x4 pop-up roof Land Cruiser',
      'All park fees included',
    ],
    popular: true,
  },
  {
    id: 'kilimanjaro-climb',
    name: 'Kilimanjaro Climbing Package',
    days: 7,
    tagline: 'Machame Route to Uhuru Peak',
    price: 1980,
    image: img('photo-1609198092458-38a293c7ac4b'),
    features: [
      '7-day Machame route trek',
      'Certified mountain guides & porters',
      'Quality camping equipment',
      'Oxygen & first-aid support',
      'Summit certificate',
    ],
  },
  {
    id: 'zanzibar-holiday',
    name: 'Zanzibar Holiday Package',
    days: 4,
    tagline: 'Beach & Resort Escape',
    price: 890,
    image: img('photo-1586861635167-e5223aadc9fe'),
    features: [
      'Beachfront resort stay',
      'Stone Town & spice farm tour',
      'Sunset dhow cruise',
      'Snorkelling excursion',
      'Airport transfers',
    ],
  },
  {
    id: 'tanzania-explorer',
    name: 'Tanzania Explorer Package',
    days: 10,
    tagline: 'Safari + Beach Combined',
    price: 2750,
    image: img('photo-1535941339077-2dd1c7963098'),
    features: [
      'Northern safari circuit',
      'Ngorongoro Crater descent',
      '4 nights in Zanzibar',
      'Internal flights included',
      'Dedicated trip coordinator',
    ],
    popular: true,
  },
]

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Emily Carter',
    country: 'United Kingdom',
    avatar: 'https://i.pravatar.cc/120?img=47',
    rating: 5,
    text: 'The Serengeti migration left us speechless. Every detail was handled perfectly — our guide knew exactly where the action was. A trip of a lifetime!',
  },
  {
    id: 't2',
    name: 'Lucas Müller',
    country: 'Germany',
    avatar: 'https://i.pravatar.cc/120?img=12',
    rating: 5,
    text: 'Summiting Kilimanjaro was the hardest and most rewarding thing I have ever done. The team kept us safe and motivated the whole way to Uhuru Peak.',
  },
  {
    id: 't3',
    name: 'Sofia Rossi',
    country: 'Italy',
    avatar: 'https://i.pravatar.cc/120?img=32',
    rating: 5,
    text: 'Zanzibar was pure paradise. From Stone Town to the spice farms and those sunsets — Travel Explorer made it effortless and unforgettable.',
  },
  {
    id: 't4',
    name: 'James Mwangi',
    country: 'Kenya',
    avatar: 'https://i.pravatar.cc/120?img=15',
    rating: 5,
    text: 'Professional, affordable and genuinely passionate about Tanzania. The combined safari and beach package was incredible value. Highly recommended.',
  },
  {
    id: 't5',
    name: 'Aiko Tanaka',
    country: 'Japan',
    avatar: 'https://i.pravatar.cc/120?img=45',
    rating: 5,
    text: 'Wonderful 24/7 support and warm guides. Ngorongoro Crater felt like another world. I will be booking my next adventure with them for sure.',
  },
]

export const faqs: Faq[] = [
  {
    id: 'f1',
    question: 'How do I book a tour?',
    answer:
      'Simply choose a package or destination, fill in the contact form on this page, and our travel coordinators will reach out within 24 hours to confirm dates, customise your itinerary and finalise the booking.',
  },
  {
    id: 'f2',
    question: 'What should I carry during a safari?',
    answer:
      'We recommend light neutral-coloured clothing, a hat, sunglasses, sunscreen, insect repellent, a refillable water bottle, binoculars and a good camera. A light jacket is useful for cool early-morning game drives.',
  },
  {
    id: 'f3',
    question: 'Are your packages family-friendly?',
    answer:
      'Absolutely. Many of our safaris and beach holidays are designed with families in mind, with flexible pacing, child-friendly accommodation and guides experienced in travelling with children of all ages.',
  },
  {
    id: 'f4',
    question: 'Do you provide airport pickup?',
    answer:
      'Yes. Complimentary airport pickup and drop-off is included in most of our packages. Just share your flight details and our driver will be waiting for you on arrival.',
  },
]

export const stats: Stat[] = [
  { id: 's1', label: 'Happy Travelers', value: 5000, suffix: '+' },
  { id: 's2', label: 'Destinations', value: 150, suffix: '+' },
  { id: 's3', label: 'Tour Packages', value: 300, suffix: '+' },
  { id: 's4', label: 'Years Experience', value: 10, suffix: '+' },
]

export const whyChooseUs = [
  {
    id: 'w1',
    title: 'Expert Tour Guides',
    text: 'Licensed local guides with deep knowledge of Tanzania’s wildlife, culture and hidden gems.',
    icon: 'compass',
  },
  {
    id: 'w2',
    title: 'Affordable Packages',
    text: 'Transparent pricing and tailored itineraries that deliver outstanding value for every budget.',
    icon: 'tag',
  },
  {
    id: 'w3',
    title: 'Safe Travel Experience',
    text: 'Your safety comes first — well-maintained vehicles, trusted lodges and full trip support.',
    icon: 'shield',
  },
  {
    id: 'w4',
    title: '24/7 Customer Support',
    text: 'A dedicated coordinator is reachable around the clock before, during and after your journey.',
    icon: 'headset',
  },
] as const
