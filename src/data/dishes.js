export const DISHES = [
  {
    id: 'shoyu-soupy',
    slug: 'soupy',
    name: 'SOUPY',
    subtitle: 'SHOYU',
    category: 'Master Broth Ramen',
    image: '/assets/noodle blue.png',
    background: '/assets/blue background.png',
    themeColor: '#205364',
    bgTone: '#1A3F4C',
    accentColor: '#4CA4BA',
    tagline: 'Slow-simmered 36-hour duck broth with hand-pulled noodles, charred baby bok choy & golden onsen egg.',
    price: '$28',
    spiceLevel: 1,
    prepTime: '36 Hours Extraction',
    pairing: 'Junmai Daiginjo Sake / Roasted Hojicha',
    tastingNotes: ['Rich Umami', 'Silky Broth', 'Smoky Char', 'Velvety Egg'],
    ingredients: [
      'Artisanal hand-pulled alkaline wheat noodles',
      '36-hour slow-reduced imperial duck & hen broth',
      'Aged double-fermented shoyu tare',
      'Charred tender baby bok choy with sesame oil',
      'Molten golden-yolk mirin onsen egg',
      'Toasted nori crisp & micro scallions'
    ],
    chefQuote: 'The duck broth is simmered at a precise 87°C across two days, yielding a clarity and velvet mouthfeel that honors dynastic culinary manuscripts.'
  },
  {
    id: 'shoyu-spicy',
    slug: 'spicy',
    name: 'SPICY',
    subtitle: 'SHOYU',
    category: 'Fiery Wok Ramen',
    image: '/assets/noodle red.png',
    background: '/assets/red background.png',
    themeColor: '#8C332A',
    bgTone: '#63211B',
    accentColor: '#D95345',
    tagline: 'Wok-fired high flame ramen infused with stone-ground Sichuan chili oil, crispy garlic flakes & toasted sesame.',
    price: '$30',
    spiceLevel: 4,
    prepTime: 'Instant Wok Hei',
    pairing: 'Smoky Oolong / Crisp Lychee Highball',
    tastingNotes: ['Numbing Peppercorn', 'Charred Wok Hei', 'Crisp Garlic', 'Deep Chili Warmth'],
    ingredients: [
      'Springy artisanal wheat noodles tossed over 800°F wok',
      'Stone-ground Sichuan red lantern chili infused tallow',
      'Fermented broad bean doubanjiang paste',
      'Crisped garlic chips & hand-roasted sesame seeds',
      'Braised Berkshire pork belly cubes',
      'Torn cilantro sprigs & scallion ribbons'
    ],
    chefQuote: 'Fire is our second ingredient. The wok hei imparts an ephemeral smoky aura that blooms when married with our hand-crushed chili emulsion.'
  },
  {
    id: 'shoyu-momos',
    slug: 'momos',
    name: 'MOMOS',
    subtitle: 'SHOYU',
    category: 'Imperial Dim Sum',
    image: '/assets/momo 5.png',
    background: '/assets/yellow background.png',
    themeColor: '#BA8A39',
    bgTone: '#8A6324',
    accentColor: '#E5B258',
    isLightBg: true,
    tagline: 'Hand-pleated imperial dumplings filled with Berkshire pork and scallions, served in aged black vinegar chili oil.',
    price: '$26',
    spiceLevel: 2,
    prepTime: 'Steamed to Order',
    pairing: 'Aged Pu-erh Tea / Plum Wine Spritz',
    tastingNotes: ['Delicate Wrapper', 'Bursting Broth', 'Tangy Chili', 'Ginger Fragrance'],
    ingredients: [
      'Thin paper-delicate handmade dumpling skin (24 pleats)',
      'Hand-chopped Berkshire pork with ginger & water chestnut',
      'Chilled broth gelatin that liquefies on steam',
      '10-year aged Zhenjiang black vinegar dressing',
      'Crisp garlic chili crisp & toasted white sesame',
      'Finely julienned young scallions'
    ],
    chefQuote: 'Each dumpling is hand-pleated with exactly 24 folds by our master dim sum artisans, locking in hot fragrant broth within a sheer wrapper.'
  },
  {
    id: 'shoyu-fries',
    slug: 'fries',
    name: 'FRIES',
    subtitle: 'SHOYU',
    category: 'Crisp Appetizer & Bites',
    image: '/assets/chicken 4.png',
    background: '/assets/orange background.png',
    themeColor: '#A64F30',
    bgTone: '#77351F',
    accentColor: '#E0724C',
    tagline: 'Double-fried imperial chicken cracklings and lotus roots glazed with candied garlic shoyu & five-spice dust.',
    price: '$24',
    spiceLevel: 3,
    prepTime: 'Flash Fried',
    pairing: 'Asahi Dry Reserve / Jasmine Green Tea',
    tastingNotes: ['Shattering Crunch', 'Sweet Heat Glaze', 'Fragrant Five-Spice', 'Candied Garlic'],
    ingredients: [
      'Crispy dry-tossed organic chicken thigh cracklings',
      'Thinly sliced flash-fried lotus root wafers',
      'Candied tamari & ginger reduction glaze',
      'House-milled five-spice powder (star anise, cinnamon, clove)',
      'Charred whole red dried chilies',
      'Toasted sesame seeds & fresh kaffir lime zest'
    ],
    chefQuote: 'The interplay between shattering crunch and sticky, fragrant five-spice glaze creates an addictive harmony that starts every banquet.'
  },
  {
    id: 'shoyu-freshy',
    slug: 'freshy',
    name: 'FRESHY',
    subtitle: 'SHOYU',
    category: 'Herbaceous Jade Noodles',
    image: '/assets/noodle green.png',
    background: '/assets/green background.png',
    themeColor: '#4A6B56',
    bgTone: '#324C3C',
    accentColor: '#70A381',
    tagline: 'Cold-spun spinach jade ribbon noodles with heirloom edamame, cucumber threads, tossed in citrus yuzu shoyu.',
    price: '$27',
    spiceLevel: 0,
    prepTime: 'Chilled & Tossed',
    pairing: 'Sparkling Yuzu Soda / Gyokuro Green Tea',
    tastingNotes: ['Refreshing Crisp', 'Citrus Bloom', 'Nutty Sesame', 'Clean Mineral Finish'],
    ingredients: [
      'Fresh spinach-pressed jade ribbons spun daily',
      'Japanese heirloom edamame beans in shell salt',
      'Crystalline cucumber threads & radishes',
      'Cold-pressed yuzu & aged white soy dressing',
      'Golden roasted white sesame butter drizzle',
      'Shiso leaf ribbons & edible marigold blossoms'
    ],
    chefQuote: 'Pure culinary serenity. The bright acidity of wild yuzu awakens the herbaceous spinach noodles, refreshing the palate like a bamboo rain shower.'
  }
];

export const REVIEWS = [
  {
    quote: "Indomie redefines modern Chinese noodle craftsmanship. The 36-hour duck broth alone deserves a pilgrimage, served in an atmosphere of effortless calm.",
    author: "Michelin Guide Review",
    location: "Global Culinary Heritage Edition",
    rating: 5
  },
  {
    quote: "A masterclass in modern Asian gastronomy. Every dish feels like an imperial ceremony, from the hand-pleated momos to the crackle of the wok.",
    author: "Architectural Digest",
    location: "World's Most Beautiful Restaurants",
    rating: 5
  },
  {
    quote: "From the fiery wok hei of the Shoyu Spicy to the cold serenity of the Jade Noodles, the balance here is supernatural.",
    author: "The World's 50 Best",
    location: "Signature Gastronomy Review",
    rating: 5
  }
];
