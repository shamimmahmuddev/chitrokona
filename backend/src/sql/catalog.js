const ANIME_STICKERS = [
  ["Sakura Daydream Fox", "A pink fox curled among cherry blossoms.", 85],
  ["Ramen Nap Cat", "A sleepy cat tucked into a red bowl of ramen noodles.", 80],
  ["Crescent Moon Witch", "A violet-haired witch holds a glowing crescent under a starry hat.", 95],
  ["Crimson Koi Wave", "An orange koi arcs over a foaming blue wave.", 90],
  ["Rainy Day Frog", "A cheerful green frog shelters beneath a leaf umbrella.", 80],
  ["Strawberry Spell Wand", "A strawberry magic wand wrapped in a pink bow and little wings.", 85],
  ["Boba Boo", "A mint-green ghost sips bubble tea in a tiny witch hat.", 80],
  ["Neon Arcade Bot", "A cat-eared robot plays a retro arcade console under neon lights.", 95],
  ["Cloud Nap Dragon", "A sleepy indigo dragon curls up in a swirl of purple clouds.", 90],
  ["Onigiri Samurai", "A determined rice-ball samurai holds a wooden practice sword.", 80],
  ["Midnight Mail Bat", "A lavender courier bat carries a wax-sealed envelope.", 85],
  ["Sunflower School Days", "A smiling schoolgirl tips her yellow hat among sunflowers.", 80],
  ["Orbit Bunny", "A rabbit astronaut floats beside a ringed planet.", 95],
  ["Bamboo Flute Red Panda", "A red panda plays a bamboo flute beneath leafy stems.", 90],
  ["Manga Focus", "A monochrome manga eye framed by dramatic ink speed lines.", 80],
].map(([name, description, price], index) => ({
  _id: `anime-studio-${String(index + 1).padStart(2, '0')}`,
  name,
  description,
  category: 'Anime',
  price,
  size: '3x3 inch',
  finish: 'Waterproof Matte',
  image: `/catalog/anime/${String(index + 1).padStart(2, '0')}.jpg`,
}));

const UNIVERSITY_IMAGES = [
  'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&q=80',
  'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=500&q=80',
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&q=80',
  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=500&q=80',
  'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=500&q=80',
  'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=500&q=80'
];

const UNIVERSITY_TITLES = [
  'Thesis Mode Activated', 'Powered By Iced Coffee', 'Lab Report Submitted On Time', 'Late Night Study Session',
  'Ctrl + Z My Semester', 'Campus Hangout & Chai', '4.00 CGPA Dreamer', 'Deadline Survivor Badge',
  'Library Quiet Zone', 'Presentation Day Ready', 'Bug Fixed At 3 AM', 'Exam Week Survival Kit',
  'Future Graduate Crest', 'Note-Taking Pro Sticker', 'Group Project Hero', 'Graduation Cap & Story'
];

const UNIVERSITY_STICKERS = UNIVERSITY_TITLES.map((title, idx) => ({
  _id: `university-${idx + 1}`,
  name: `${title} #${String(idx + 1).padStart(2, '0')}`,
  category: 'University',
  price: 70 + (idx % 5) * 5,
  finish: ['Waterproof Matte', 'Holographic Waterproof', 'Glossy Waterproof'][idx % 3],
  size: idx % 3 === 0 ? 'Original Size' : '3x3 inch',
  image: UNIVERSITY_IMAGES[idx % UNIVERSITY_IMAGES.length],
  description: `University student sticker #${idx + 1} (${title}) for laptops, bottles & notebooks.`
}));

const SUNDARBANS_STICKERS = [
  { name: 'Royal Bengal Tiger Prowl', sub: 'Tiger', price: 95, finish: 'Holographic Waterproof', image: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=500&q=80' },
  { name: 'Sundarbans Mangrove Mist', sub: 'Sundarbans', price: 85, finish: 'Waterproof Matte', image: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=500&q=80' },
  { name: 'Chitra Spotted Deer Herd', sub: 'Animal', price: 80, finish: 'Glossy Waterproof', image: 'https://images.unsplash.com/photo-1484406566174-9da000fda645?w=500&q=80' },
  { name: 'Sundarbans Kingfisher Bird', sub: 'Bird', price: 80, finish: 'Holographic Waterproof', image: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=500&q=80' },
  { name: 'Mangrove River Sunset', sub: 'Sundarbans', price: 85, finish: 'Glossy Waterproof', image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=500&q=80' },
  { name: 'Bengal Tiger Fierce Gaze', sub: 'Tiger', price: 95, finish: 'Glossy Waterproof', image: 'https://images.unsplash.com/photo-1615963244664-5b845b2025ee?w=500&q=80' },
  { name: 'Forest Wildlife Stag', sub: 'Animal', price: 80, finish: 'Waterproof Matte', image: 'https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=500&q=80' },
  { name: 'Coastal Heron & Birdlife', sub: 'Bird', price: 80, finish: 'Waterproof Matte', image: 'https://images.unsplash.com/photo-1522926193341-e9ffd686c60f?w=500&q=80' }
].map((item, idx) => ({
  _id: `sundarbans-${idx + 1}`,
  name: item.name,
  category: 'Sundarbans',
  price: item.price,
  finish: item.finish,
  size: 'Original Size',
  image: item.image,
  description: `Sundarbans special (${item.sub}) sticker & print crafted in Dhaka with waterproof finish.`
}));

const COUNTRY_TRENDY_STICKERS = [
  { name: 'Bangladesh Red-Green Crest', country: 'Bangladesh', price: 80, finish: 'Holographic Waterproof', image: 'https://images.unsplash.com/photo-1596524430615-b46475ddff6e?w=500&q=80' },
  { name: 'Tokyo Neon Shibuya Vibe', country: 'Japan', price: 85, finish: 'Holographic Waterproof', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=500&q=80' },
  { name: 'Seoul K-Street Glow', country: 'South Korea', price: 85, finish: 'Glossy Waterproof', image: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=500&q=80' },
  { name: 'New York Sunset Skyline', country: 'USA', price: 80, finish: 'Waterproof Matte', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=500&q=80' },
  { name: 'Istanbul Bosphorus Heritage', country: 'Turkey', price: 85, finish: 'Holographic Waterproof', image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=500&q=80' },
  { name: 'Rome Classic Vespas & Art', country: 'Italy', price: 80, finish: 'Glossy Waterproof', image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=500&q=80' },
  { name: 'Paris Golden Hour Atelier', country: 'France', price: 85, finish: 'Waterproof Matte', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=500&q=80' },
  { name: 'Berlin Techno Minimal', country: 'Germany', price: 80, finish: 'Waterproof Matte', image: 'https://images.unsplash.com/photo-1560969184-10fe8719e047?w=500&q=80' },
  { name: 'Rio Tropical Carnival', country: 'Brazil', price: 85, finish: 'Holographic Waterproof', image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=500&q=80' },
  { name: 'Banff Maple Trail', country: 'Canada', price: 80, finish: 'Glossy Waterproof', image: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=500&q=80' },
  { name: 'Bangkok Night Market Pop', country: 'Thailand', price: 80, finish: 'Holographic Waterproof', image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=500&q=80' },
  { name: 'London Red Bus & Fog', country: 'UK', price: 85, finish: 'Glossy Waterproof', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=500&q=80' }
].map((item, idx) => ({
  _id: `country-${idx + 1}`,
  name: item.name,
  category: 'Country Stickers',
  price: item.price,
  finish: item.finish,
  size: 'Original Size',
  image: item.image,
  description: `Trendy ${item.country} inspired sticker crafted in Dhaka with durable waterproof finish.`
}));

const NATURAL_IMAGES = [
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&q=80',
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&q=80',
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&q=80',
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=500&q=80',
  'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=500&q=80',
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=500&q=80',
  'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=500&q=80',
  'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=500&q=80'
];

const NATURAL_THEMES = [
  'Misty Pine Forest', 'Golden Mountain Peak', 'Calm River Bend', 'Starry Night Sky',
  'Sunlit Meadow Bloom', 'Ocean Wave Drift', 'Autumn Leaf Trail', 'Wildflower Horizon',
  'Emerald Valley Mist', 'Crescent Moon Cloud', 'Tropical Palm Breeze', 'Alpine Waterfall',
  'Lotus Pond Morning', 'Sunset Dune Ridge', 'Fern Leaf Macro', 'Northern Aurora Glow'
];

const NATURAL_STICKERS_200 = Array.from({ length: 200 }, (_, i) => {
  const theme = NATURAL_THEMES[i % NATURAL_THEMES.length];
  return {
    _id: `natural-${i + 1}`,
    name: `${theme} #${String(i + 1).padStart(3, '0')}`,
    category: 'Natural Stickers',
    price: 70 + (i % 5) * 5,
    finish: ['Waterproof Matte', 'Glossy Waterproof', 'Holographic Waterproof'][i % 3],
    size: i % 3 === 0 ? 'Original Size' : '3x3 inch',
    image: NATURAL_IMAGES[i % NATURAL_IMAGES.length],
    description: `Nature collection sticker #${i + 1} (${theme}) with crisp print detail and outdoor durability.`
  };
});

const ISLAMIC_IMAGES = [
  'https://images.unsplash.com/photo-1584286595398-a59f21d313f5?w=500&q=80',
  'https://images.unsplash.com/photo-1564769625905-50e93615e769?w=500&q=80',
  'https://images.unsplash.com/photo-1542816417-0983c9c9ad53?w=500&q=80',
  'https://images.unsplash.com/photo-1519817650390-64a93db51149?w=500&q=80',
  'https://images.unsplash.com/photo-1591604125445-5260d1c0c4bd?w=500&q=80',
  'https://images.unsplash.com/photo-1585036156171-384164a8c675?w=500&q=80'
];

const ISLAMIC_TITLES = [
  'Kufic Calligraphy Crest', 'Bismillah Gold Emblem', 'Al-Aqsa Dome Serenity', 'Grand Mosque Archway',
  'Ramadan Crescent Lantern', 'Thuluth Arabic Script', 'Tasbih & Peace Beads', 'Sacred Kaaba Silhouette',
  'Sabr & Shukr Minimal', 'Madinah Dome Dawn', 'Geometric Star Tile Art', 'Quran Pages & Light',
  'Eid Mubarak Calligraphy', 'Emerald Mosque Courtyard', 'Dua & Gratitude Badge', 'Calligraphy Gold Foil',
  'Peace & Barakah Crest', 'Night Sky Crescent Art', 'Classic Arabesque Frame', 'Alhamdulillah Minimal Print'
];

const ISLAMIC_STICKERS_20 = ISLAMIC_TITLES.map((title, idx) => ({
  _id: `islamic-${idx + 1}`,
  name: `${title} #${String(idx + 1).padStart(2, '0')}`,
  category: 'Islamic',
  price: 75 + (idx % 5) * 5,
  finish: ['Holographic Waterproof', 'Glossy Waterproof', 'Waterproof Matte'][idx % 3],
  size: idx % 3 === 0 ? 'Original Size' : '4x4 inch',
  image: ISLAMIC_IMAGES[idx % ISLAMIC_IMAGES.length],
  description: `Islamic collection print & sticker #${idx + 1} (${title}) crafted in Dhaka.`
}));

const INITIAL_PHOTOS = [
  ...UNIVERSITY_STICKERS,
  ...SUNDARBANS_STICKERS,
  ...COUNTRY_TRENDY_STICKERS,
  ...NATURAL_STICKERS_200,
  ...ISLAMIC_STICKERS_20,
  ...ANIME_STICKERS,
  {
    _id: 'extra-1',
    name: 'Cyber Katana Die-Cut',
    category: 'Anime',
    price: 80,
    finish: 'Holographic Waterproof',
    size: 'Original Size',
    image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=500&q=80',
    description: 'High-contrast waterproof art print & die-cut sticker crafted in Dhaka.'
  },
  {
    _id: 'extra-2',
    name: 'Midnight Drift JDM',
    category: 'Bike & Car',
    price: 90,
    finish: 'Glossy Waterproof',
    size: '3.5x2.5 inch',
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=500&q=80',
    description: 'Weatherproof automotive & studio print with sharp detail.'
  },
  {
    _id: 'extra-3',
    name: 'Debug & Ship Code',
    category: 'Programming',
    price: 75,
    finish: 'Waterproof Matte',
    size: '3x3 inch',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&q=80',
    description: 'Clean developer print on archival photo/vinyl stock.'
  },
  {
    _id: 'extra-4',
    name: '404 Brain Not Found',
    category: 'Funny',
    price: 70,
    finish: 'Glossy Waterproof',
    size: '3x3 inch',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&q=80',
    description: 'Playful studio print available in original and standard print sizes.'
  }
];

export default INITIAL_PHOTOS;
