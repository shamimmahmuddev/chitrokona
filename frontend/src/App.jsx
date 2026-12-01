import React, { useState, useEffect } from 'react';
import heroImg from './assets/hero.png';
import ownerBikeImg from './assets/owner-bike.jpg';
import { ChatGPTStudioModal, SettingsModal, UserDashboardModal } from './components/ProStudioModals';

const PHOTO_SIZES = [
  { id: 'original', label: 'Original Size', price: 75 },
  { id: '3x3', label: '3x3 inch', price: 75 },
  { id: '4x4', label: '4x4 inch', price: 95 },
  { id: '3.5x2.5', label: '3.5x2.5 inch', price: 85 },
  { id: '4x6', label: '4x6 inch', price: 110 },
  { id: '5x7', label: '5x7 inch', price: 150 },
  { id: 'a4', label: 'A4 Size', price: 220 }
];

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

const ITEMS_PER_PAGE = 9;

const I18N = {
  bn: {
    brandSub: 'প্রতিটি ছবিতে একটি গল্প',
    prints: 'প্রিন্টস',
    customSize: 'কাস্টম সাইজ',
    stickers: 'স্টিকারস',
    gpt: 'চিত্রকোনা GPT',
    more: 'আরও ▾',
    cart: 'কার্ট',
    settings: 'সেটিংস',
    dashboard: 'ড্যাশবোর্ড',
    admin: 'অ্যাডমিন',
    login: 'লগ ইন',
    signup: 'সাইন আপ',
    heroTitle: 'ওয়ার্ল্ড কান্ট্রি ট্রেন্ডি স্টিকার, ২০০+ ন্যাচারাল স্টিকার ও কাস্টম প্রিন্ট',
    searchPlaceholder: 'কান্ট্রি স্টিকার, ন্যাচারাল স্টিকার, প্রিন্ট খুঁজুন...',
    searchBtn: 'খুঁজুন',
    quickSizes: 'দ্রুত সাইজ:',
    originalSize: 'অরিজিনাল সাইজ',
    studioBadge: 'চিত্রকোনা স্টুডিও',
    bannerTitle: 'ওয়ার্ল্ড কান্ট্রি ও ন্যাচারাল স্টিকার কালেকশন বা কাস্টম ছবি প্রিন্ট',
    bannerDesc: 'যেকোনো স্টিকার বা ছবিতে ক্লিক করে বিস্তারিত ও সাইজ দেখে সরাসরি অর্ডার করুন অথবা কার্টে যোগ করুন।',
    uploadCustomBtn: 'কাস্টম ছবি আপলোড করুন',
    itemsCount: 'আইটেম',
    addToCart: 'কার্টে যোগ করুন',
    orderNow: 'এখনই অর্ডার করুন',
    customFormTitle: 'কাস্টম ছবি ও অরিজিনাল সাইজ',
    customFormDesc: 'কাস্টম ছবি আপলোড করে অরিজিনাল বা স্ট্যান্ডার্ড সাইজ বেছে কার্টে যোগ করুন অথবা অর্ডার করুন।',
    backToStore: 'স্টোরে ফিরুন',
    customPhotoUpload: 'কাস্টম ছবি আপলোড',
    photoTitleLabel: 'ছবির শিরোনাম',
    photoTitlePlaceholder: 'যেমন: স্টুডিও পোর্ট্রেট / ইভেন্ট ফটো',
    photoSizeLabel: 'ছবির সাইজ',
    qtyLabel: 'পরিমাণ',
    previewEmpty: 'ছবি আপলোড করলে এখানে প্রিভিউ দেখা যাবে',
    printNoteLabel: 'প্রিন্ট নোট (ঐচ্ছিক)',
    printNotePlaceholder: 'প্রিন্ট বা ডেলিভারি সংক্রান্ত কোনো নোট থাকলে লিখুন...',
    selectCustomFirst: 'আগে একটি কাস্টম ছবি সিলেক্ট করুন।',
    customUploadedDefault: 'কাস্টম আপলোড করা ছবি',
    addedToCartNotice: (name, size) => `"${name}" (${size}) কার্টে যুক্ত হয়েছে।`,
    orderPlacedNotice: (name, size, total) => `অর্ডার সম্পন্ন হয়েছে: ${name} (${size}) — মোট ৳${total}`,
    orderAnimTitle: 'অর্ডার সফলভাবে সম্পন্ন হয়েছে!',
    cartCheckedOutNotice: (total) => `কার্টের সব আইটেমের অর্ডার কনফার্ম হয়েছে (৳${total})।`,
    selectSizeLabel: 'সাইজ নির্বাচন করুন',
    totalPriceLabel: 'মোট মূল্য:',
    shoppingCartTitle: 'শপিং কার্ট',
    emptyCartText: 'আপনার কার্ট বর্তমানে খালি।',
    totalLabel: 'মোট:',
    adminLoginTitle: 'অ্যাডমিন লগ ইন',
    userLoginTitle: 'লগ ইন',
    signupTitle: 'সাইন আপ',
    emailLabel: 'ইমেইল',
    passwordLabel: (isAdminMode) =>
      isAdminMode ? 'পাসওয়ার্ড (অ্যাডমিন ডেমো: admin1234)' : 'পাসওয়ার্ড (ডেমো: 1234)',
    passwordPlaceholder: 'পাসওয়ার্ড লিখুন',
    wrongAdminPass: 'ভুল অ্যাডমিন পাসওয়ার্ড! সঠিক অ্যাডমিন পাসওয়ার্ড দিন (ডেমো: admin1234)।',
    wrongUserPass: 'ভুল পাসওয়ার্ড! সঠিক পাসওয়ার্ড দিন (ডেমো: 1234)।',
    adminLoginSuccess: 'অ্যাডমিন হিসেবে লগইন সম্পন্ন হয়েছে। এখন ছবির আইকনে ক্লিক করে সব ছবি বদলাতে পারবেন।',
    userLoginSuccess: 'সফলভাবে লগইন হয়েছে।',
    signupSuccess: 'অ্যাকাউন্ট তৈরি ও লগইন সম্পন্ন হয়েছে।',
    adminLoginBtn: 'অ্যাডমিন লগ ইন',
    createAccountBtn: 'অ্যাকাউন্ট তৈরি করুন',
    adminOnlyNotice: 'শুধুমাত্র অ্যাডমিন ছবি পরিবর্তন করতে পারবেন।',
    adminChangeTitle: 'অ্যাডমিন ছবি পরিবর্তন',
    uploadNewPhoto: 'নতুন ছবি আপলোড করুন',
    orPhotoUrl: 'অথবা ছবির লিংক (URL)',
    resetDefaultBtn: 'ডিফল্ট রিসেট',
    cancelBtn: 'বাতিল',
    updatePhotoBtn: 'ছবি আপডেট করুন',
    provideFileOrUrl: 'নতুন ছবির ফাইল বা সঠিক ছবির লিংক দিন।',
    photoUpdatedNotice: 'অ্যাডমিন কর্তৃক ছবি সফলভাবে আপডেট করা হয়েছে।',
    photoResetNotice: 'ছবিটি ডিফল্ট অবস্থায় রিসেট করা হয়েছে।',
    showPassAria: 'পাসওয়ার্ড দেখুন',
    hidePassAria: 'পাসওয়ার্ড লুকান',
    changePhotoTitle: 'ছবি পরিবর্তন করুন (শুধুমাত্র অ্যাডমিন)',
    editBtn: 'এডিট',
    deleteBtn: 'ডিলিট',
    saveOrderBtn: 'সেভ করুন',
    addressLabel: 'ঠিকানা',
    orderUpdatedNotice: 'অর্ডার আপডেট করা হয়েছে।',
    orderDeletedNotice: 'অর্ডার ডিলিট করা হয়েছে।',
    pageLabel: 'পেজ',
    prevPage: 'আগের পেজ',
    nextPage: 'পরের পেজ'
  },
  en: {
    brandSub: 'Every Picture Has A Story',
    prints: 'Prints',
    customSize: 'Custom Size',
    stickers: 'Stickers',
    gpt: 'ChitroKona GPT',
    more: 'More ▾',
    cart: 'Cart',
    settings: 'Settings',
    dashboard: 'Dashboard',
    admin: 'Admin',
    login: 'Log in',
    signup: 'Sign up',
    heroTitle: 'World Country Trendy Stickers, 200+ Natural Stickers & Custom Prints',
    searchPlaceholder: 'Search country stickers, natural stickers, prints...',
    searchBtn: 'Search',
    quickSizes: 'Quick Sizes:',
    originalSize: 'Original Size',
    studioBadge: 'ChitroKona Studio',
    bannerTitle: 'World Country & Natural Stickers or Custom Photo Print',
    bannerDesc: 'Click any sticker or photo to inspect details and size for instant Order Now or Add to Cart.',
    uploadCustomBtn: 'Upload Custom Photo',
    itemsCount: 'items',
    addToCart: 'Add to Cart',
    orderNow: 'Order Now',
    customFormTitle: 'Custom Photo & Original Sizes',
    customFormDesc: 'Upload a custom photo, choose original or standard size, and Add to Cart or Order Now.',
    backToStore: 'Back to Store',
    customPhotoUpload: 'Custom Photo Upload',
    photoTitleLabel: 'Photo Title',
    photoTitlePlaceholder: 'e.g. Studio Portrait / Event Photo',
    photoSizeLabel: 'Photo Size',
    qtyLabel: 'Quantity',
    previewEmpty: 'Uploaded photo preview will appear here',
    printNoteLabel: 'Print Note (Optional)',
    printNotePlaceholder: 'Write any print or delivery note...',
    selectCustomFirst: 'Please select a custom photo first.',
    customUploadedDefault: 'Custom Uploaded Photo',
    addedToCartNotice: (name, size) => `"${name}" (${size}) added to cart.`,
    orderPlacedNotice: (name, size, total) => `Order placed: ${name} (${size}) — Total ৳${total}`,
    orderAnimTitle: 'Order Placed Successfully!',
    cartCheckedOutNotice: (total) => `Cart order confirmed (৳${total}).`,
    selectSizeLabel: 'Select Size',
    totalPriceLabel: 'Total Price:',
    shoppingCartTitle: 'Shopping Cart',
    emptyCartText: 'Your cart is currently empty.',
    totalLabel: 'Total:',
    adminLoginTitle: 'Admin Login',
    userLoginTitle: 'Log in',
    signupTitle: 'Sign up',
    emailLabel: 'Email',
    passwordLabel: (isAdminMode) =>
      isAdminMode ? 'Password (Admin Test: admin1234)' : 'Password (Test: 1234)',
    passwordPlaceholder: 'Enter password',
    wrongAdminPass: 'Wrong Admin password! Please enter a valid Admin password (Test: admin1234).',
    wrongUserPass: 'Wrong password! Please enter a valid password (Test: 1234).',
    adminLoginSuccess: 'Logged in as Admin. Click photo icons to replace any image.',
    userLoginSuccess: 'Logged in successfully.',
    signupSuccess: 'Account created and logged in.',
    adminLoginBtn: 'Admin Login',
    createAccountBtn: 'Create Account',
    adminOnlyNotice: 'Only Admin can change photos.',
    adminChangeTitle: 'Admin Photo Change',
    uploadNewPhoto: 'Upload New Photo',
    orPhotoUrl: 'Or Photo URL',
    resetDefaultBtn: 'Reset Default',
    cancelBtn: 'Cancel',
    updatePhotoBtn: 'Update Photo',
    provideFileOrUrl: 'Please upload a photo file or enter a valid photo URL.',
    photoUpdatedNotice: 'Photo updated by Admin.',
    photoResetNotice: 'Photo reset to default.',
    showPassAria: 'Show password',
    hidePassAria: 'Hide password',
    changePhotoTitle: 'Change Photo (Admin Only)',
    editBtn: 'Edit',
    deleteBtn: 'Delete',
    saveOrderBtn: 'Save',
    addressLabel: 'Address',
    orderUpdatedNotice: 'Order updated.',
    orderDeletedNotice: 'Order deleted.',
    pageLabel: 'Page',
    prevPage: 'Prev',
    nextPage: 'Next'
  }
};

function detectInitialLang() {
  try {
    const direct = localStorage.getItem('chitrokona_lang');
    if (direct === 'bn' || direct === 'en') return direct;
    const rawSettings = localStorage.getItem('chitrokona_settings');
    if (rawSettings) {
      const parsed = JSON.parse(rawSettings);
      const val = String(parsed?.language || parsed?.lang || '').toLowerCase();
      if (val.includes('bangla') || val.includes('bengali') || val === 'bn') return 'bn';
      if (val.includes('english') || val === 'en') return 'en';
    }
  } catch {}
  return 'en';
}

function ChitroKonaLogo({ subText }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="h-9 px-2 rounded-lg bg-[#f8fafc] border border-amber-400/70 flex items-center justify-center shadow-xs overflow-hidden">
        <svg className="w-7 h-7" viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 24V12H24M96 12H108V24M12 56V68H24M96 68H108V56" stroke="#0c261b" strokeWidth="4.5" strokeLinecap="square" />
          <path d="M12 24V12H24M96 12H108V24M12 56V68H24M96 68H108V56" stroke="#d4a024" strokeWidth="1.5" strokeLinecap="square" />
          <circle cx="60" cy="40" r="24" fill="#0c261b" stroke="#d4a024" strokeWidth="2.5" />
          <circle cx="60" cy="40" r="9" fill="#f8fafc" />
          <path d="M84 52c8-2 16-9 22-18-3 8-9 15-17 19l5 6-10-1z" fill="#0c261b" stroke="#d4a024" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="leading-tight text-left">
        <div className="font-extrabold text-sm sm:text-base tracking-wide text-white">CHITROKONA</div>
        <div className="hidden sm:block text-[9px] font-bold uppercase tracking-wider text-amber-300/90">
          {subText}
        </div>
      </div>
    </div>
  );
}

function AdminShieldIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function PhotoReplaceIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="M21 15l-5-5L5 21" />
    </svg>
  );
}

function EyeIcon({ open = false, className = 'w-4 h-4' }) {
  if (open) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a21.77 21.77 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a21.85 21.85 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );
}

export default function App() {
  const [lang, setLang] = useState(detectInitialLang);
  const t = I18N[lang] || I18N.en;

  const [photoOverrides, setPhotoOverrides] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('chitrokona_admin_photo_overrides')) || {};
    } catch {
      return {};
    }
  });

  const [basePhotos, setBasePhotos] = useState(INITIAL_PHOTOS);
  const [viewMode, setViewMode] = useState('store');
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('chitrokona_orders')) || [];
    } catch {
      return [];
    }
  });
  const [showCart, setShowCart] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);

  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [modalSize, setModalSize] = useState(PHOTO_SIZES[0].label);
  const [modalQty, setModalQty] = useState(1);

  const [customTitle, setCustomTitle] = useState('');
  const [customSize, setCustomSize] = useState(PHOTO_SIZES[0].label);
  const [customQty, setCustomQty] = useState(1);
  const [customImage, setCustomImage] = useState('');
  const [bulkText, setBulkText] = useState('');
  const [notice, setNotice] = useState('');
  const [orderAnimation, setOrderAnimation] = useState(null);

  const [editingOrderId, setEditingOrderId] = useState(null);
  const [editOrderSize, setEditOrderSize] = useState(PHOTO_SIZES[0].label);
  const [editOrderQty, setEditOrderQty] = useState(1);
  const [editOrderAddress, setEditOrderAddress] = useState('');

  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('chitrokona_user')) || null; } catch { return null; }
  });
  const isAdmin = Boolean(user && (user.role === 'Admin' || user.email === 'admin@chitrokona.bd'));

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [authEmail, setAuthEmail] = useState('shamim@chitrokona.bd');
  const [authPassword, setAuthPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');

  const [editingPhotoId, setEditingPhotoId] = useState(null);
  const [editPhotoUrl, setEditPhotoUrl] = useState('');
  const [editPhotoPreview, setEditPhotoPreview] = useState('');

  const [showGPT, setShowGPT] = useState(false);
  const [showSet, setShowSet] = useState(false);
  const [showDash, setShowDash] = useState(false);
  const [showFounderModal, setShowFounderModal] = useState(false);
  const [showOrdersModal, setShowOrdersModal] = useState(false);

  useEffect(() => {
    localStorage.setItem('chitrokona_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('chitrokona_orders', JSON.stringify(orders));
    } catch {}
  }, [orders]);

  useEffect(() => {
    if (!orderAnimation) return;
    const timer = setTimeout(() => setOrderAnimation(null), 3200);
    return () => clearTimeout(timer);
  }, [orderAnimation]);

  useEffect(() => {
    setCurrentPage(1);
  }, [cat, q, viewMode]);

  useEffect(() => {
    const syncLangFromStorage = () => {
      const next = detectInitialLang();
      setLang((prev) => (prev === next ? prev : next));
    };
    window.addEventListener('storage', syncLangFromStorage);
    window.addEventListener('chitrokona-lang-change', syncLangFromStorage);
    const interval = setInterval(syncLangFromStorage, 500);
    return () => {
      window.removeEventListener('storage', syncLangFromStorage);
      window.removeEventListener('chitrokona-lang-change', syncLangFromStorage);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem('chitrokona_admin_photo_overrides', JSON.stringify(photoOverrides));
  }, [photoOverrides]);

  useEffect(() => {
    fetch('http://localhost:5001/api/products')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const list = Array.isArray(data) ? data : data?.products;
        if (Array.isArray(list) && list.length > 0) {
          const seen = new Set();
          const merged = [...list, ...INITIAL_PHOTOS].filter((item) => {
            const key = `${(item.name || '').toLowerCase()}|${item.image || ''}`;
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
          });
          setBasePhotos(merged);
        }
      })
      .catch(() => {});
  }, []);

  const photos = basePhotos.map((p) => ({
    ...p,
    image: photoOverrides[p._id] || p.image
  }));

  const activeHeroImage =
    photoOverrides['hero_banner'] && !String(photoOverrides['hero_banner']).startsWith('data:image/jpeg')
      ? photoOverrides['hero_banner']
      : heroImg;

  const resetHome = () => {
    setViewMode('store');
    setCat('All');
    setQ('');
    setCurrentPage(1);
    setShowMoreMenu(false);
    setSelectedPhoto(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getSizePrice = (sizeLabel, basePrice = 75) => {
    const found = PHOTO_SIZES.find((s) => s.label === sizeLabel);
    return found ? found.price : basePrice;
  };

  const triggerOrderAnimation = (title, meta, total) => {
    setOrderAnimation({ id: Date.now(), title, meta, total });
  };

  const addToCart = (item, openDrawer = false) => {
    const qty = Math.max(1, Number(item.qty) || 1);
    const unitPrice = Number(item.price) || 75;
    const entry = {
      cartId: 'c-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      name: item.name,
      category: item.category || 'Custom Photo',
      size: item.size || PHOTO_SIZES[0].label,
      finish: item.finish || 'Standard Print',
      price: unitPrice,
      qty,
      image: item.image || activeHeroImage
    };
    setCart((prev) => [...prev, entry]);
    setNotice(t.addedToCartNotice(entry.name, entry.size));
    if (openDrawer) setShowCart(true);
  };

  const placeOrderNow = (item) => {
    const qty = Math.max(1, Number(item.qty) || 1);
    const size = item.size || PHOTO_SIZES[0].label;
    const unitPrice = getSizePrice(size, Number(item.price) || 75);
    const total = unitPrice * qty;
    const newOrder = {
      _id: 'ord-' + Date.now(),
      itemName: item.name,
      size,
      qty,
      unitPrice,
      address: user?.address || 'Dhaka Delivery',
      totalAmount: total,
      status: 'Order Placed'
    };
    setOrders((prev) => [newOrder, ...prev]);
    setSelectedPhoto(null);
    setNotice(t.orderPlacedNotice(item.name, size, total));
    triggerOrderAnimation(item.name, `${size} × ${qty}`, total);
  };

  const checkoutCart = () => {
    if (!cart.length) return;
    const total = cart.reduce((sum, it) => sum + it.price * it.qty, 0);
    const summary = cart.map((it) => `${it.name} [${it.size} x${it.qty}]`).join(', ');
    const firstItem = cart[0];
    setOrders((prev) => [
      {
        _id: 'ord-' + Date.now(),
        itemName: summary,
        size: firstItem?.size || PHOTO_SIZES[0].label,
        qty: cart.reduce((s, x) => s + x.qty, 0),
        unitPrice: Math.round(total / Math.max(1, cart.reduce((s, x) => s + x.qty, 0))),
        address: user?.address || 'Dhaka Delivery',
        totalAmount: total,
        status: 'Order Placed'
      },
      ...prev
    ]);
    setCart([]);
    setShowCart(false);
    setNotice(t.cartCheckedOutNotice(total));
    triggerOrderAnimation(summary, `${cart.length} item(s)`, total);
  };

  const startEditOrder = (ord) => {
    setEditingOrderId(ord._id);
    setEditOrderSize(ord.size || PHOTO_SIZES[0].label);
    setEditOrderQty(Math.max(1, Number(ord.qty) || 1));
    setEditOrderAddress(ord.address || 'Dhaka Delivery');
  };

  const saveEditOrder = (ordId) => {
    const nextQty = Math.max(1, Number(editOrderQty) || 1);
    const nextUnit = getSizePrice(editOrderSize, 75);
    const nextTotal = nextUnit * nextQty;
    setOrders((prev) =>
      prev.map((o) =>
        o._id === ordId
          ? {
              ...o,
              size: editOrderSize,
              qty: nextQty,
              unitPrice: nextUnit,
              address: editOrderAddress.trim() || 'Dhaka Delivery',
              totalAmount: nextTotal,
              status: 'Updated'
            }
          : o
      )
    );
    setEditingOrderId(null);
    setNotice(t.orderUpdatedNotice);
  };

  const deleteOrderById = (ordId) => {
    setOrders((prev) => prev.filter((o) => o._id !== ordId));
    if (editingOrderId === ordId) setEditingOrderId(null);
    setNotice(t.orderDeletedNotice);
  };

  const handleCustomFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setCustomImage(reader.result);
      if (!customTitle.trim()) {
        setCustomTitle(file.name.replace(/\.[^/.]+$/, ''));
      }
    };
    reader.readAsDataURL(file);
  };

  const createCustomPhotoItem = (e) => {
    e.preventDefault();
    if (!customImage) {
      setNotice(t.selectCustomFirst);
      return;
    }
    const title = customTitle.trim() || t.customUploadedDefault;
    const created = {
      _id: 'custom-' + Date.now(),
      name: title,
      category: 'Custom Photo',
      price: getSizePrice(customSize, 75),
      finish: 'Standard Print',
      size: customSize,
      image: customImage,
      description: `Custom uploaded photo configured in ${customSize}.`
    };
    setBasePhotos((prev) => [created, ...prev]);
    addToCart({ ...created, qty: customQty }, false);
    setCustomTitle('');
    setCustomImage('');
    setCustomQty(1);
    setViewMode('store');
  };

  const openAuthFor = (mode) => {
    setAuthMode(mode);
    setAuthError('');
    setAuthPassword('');
    setShowPassword(false);
    setAuthEmail(mode === 'admin' ? 'admin@chitrokona.bd' : 'shamim@chitrokona.bd');
    setShowAuthModal(true);
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (authMode === 'admin') {
      if (authPassword !== 'admin1234') {
        setAuthError(t.wrongAdminPass);
        return;
      }
      setAuthError('');
      const adminUser = {
        name: 'Admin',
        email: authEmail.trim() || 'admin@chitrokona.bd',
        role: 'Admin',
        address: 'Dhaka Print Hub'
      };
      localStorage.setItem('chitrokona_user', JSON.stringify(adminUser));
      setUser(adminUser);
      setAuthPassword('');
      setShowAuthModal(false);
      setNotice(t.adminLoginSuccess);
      return;
    }

    if (authPassword !== '1234') {
      setAuthError(t.wrongUserPass);
      return;
    }
    setAuthError('');
    const derivedName = (authEmail.split('@')[0] || 'Shamim').replace(/[._-]/g, ' ');
    const formattedName = derivedName.charAt(0).toUpperCase() + derivedName.slice(1);
    const loggedIn = {
      name: formattedName,
      email: authEmail.trim() || 'shamim@chitrokona.bd',
      role: 'Customer',
      address: 'Dhaka'
    };
    localStorage.setItem('chitrokona_user', JSON.stringify(loggedIn));
    setUser(loggedIn);
    setAuthPassword('');
    setShowAuthModal(false);
    setNotice(authMode === 'signup' ? t.signupSuccess : t.userLoginSuccess);
  };

  const startAdminPhotoEdit = (photoId, currentSrc) => {
    if (!isAdmin) {
      setNotice(t.adminOnlyNotice);
      return;
    }
    setEditingPhotoId(photoId);
    setEditPhotoUrl(currentSrc.startsWith('data:') ? '' : currentSrc);
    setEditPhotoPreview(currentSrc);
  };

  const handleAdminReplaceFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setEditPhotoPreview(reader.result);
      setEditPhotoUrl('');
    };
    reader.readAsDataURL(file);
  };

  const saveAdminPhotoChange = (e) => {
    e.preventDefault();
    if (!isAdmin || !editingPhotoId) return;
    const nextUrl = (editPhotoPreview || editPhotoUrl || '').trim();
    if (!nextUrl) {
      setNotice(t.provideFileOrUrl);
      return;
    }
    setPhotoOverrides((prev) => ({
      ...prev,
      [editingPhotoId]: nextUrl
    }));
    if (selectedPhoto && selectedPhoto._id === editingPhotoId) {
      setSelectedPhoto((prev) => (prev ? { ...prev, image: nextUrl } : null));
    }
    setEditingPhotoId(null);
    setEditPhotoUrl('');
    setEditPhotoPreview('');
    setNotice(t.photoUpdatedNotice);
  };

  const resetSingleAdminPhoto = () => {
    if (!isAdmin || !editingPhotoId) return;
    setPhotoOverrides((prev) => {
      const copy = { ...prev };
      delete copy[editingPhotoId];
      return copy;
    });
    setEditingPhotoId(null);
    setEditPhotoUrl('');
    setEditPhotoPreview('');
    setNotice(t.photoResetNotice);
  };

  const categories = ['All', 'University', 'Sundarbans', 'Country Stickers', 'Natural Stickers', 'Custom Photo', 'Anime', 'Islamic', 'Aesthetic', 'Bike & Car', 'Programming', 'Funny'];

  const filteredPhotos = photos.filter(
    (x) =>
      (cat === 'All' || x.category === cat) &&
      (!q.trim() ||
        (x.name || '').toLowerCase().includes(q.toLowerCase()) ||
        (x.category || '').toLowerCase().includes(q.toLowerCase()))
  );

  const totalPages = Math.max(1, Math.ceil(filteredPhotos.length / ITEMS_PER_PAGE));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const paginatedPhotos = filteredPhotos.slice(
    (safeCurrentPage - 1) * ITEMS_PER_PAGE,
    safeCurrentPage * ITEMS_PER_PAGE
  );

  const goToPage = (pageNum) => {
    const safePage = Math.max(1, Math.min(totalPages, pageNum));
    setCurrentPage(safePage);
    window.scrollTo({ top: 340, behavior: 'smooth' });
  };

  const getVisiblePageNumbers = () => {
    const pages = [];
    const windowSize = 2;
    for (let p = 1; p <= totalPages; p++) {
      if (p === 1 || p === totalPages || (p >= safeCurrentPage - windowSize && p <= safeCurrentPage + windowSize)) {
        pages.push(p);
      } else if (pages[pages.length - 1] !== '...') {
        pages.push('...');
      }
    }
    return pages;
  };

  const totalCartCount = cart.reduce((sum, it) => sum + it.qty, 0);
  const totalCartAmount = cart.reduce((sum, it) => sum + it.price * it.qty, 0);

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <style>{`
        @keyframes orderPopIn {
          0% { opacity: 0; transform: translateY(-16px) scale(0.94); }
          60% { opacity: 1; transform: translateY(2px) scale(1.02); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-order-pop {
          animation: orderPopIn 0.38s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      {orderAnimation && (
        <div
          key={orderAnimation.id}
          className="fixed top-16 right-4 sm:right-6 z-50 max-w-sm w-full animate-order-pop pointer-events-auto"
        >
          <div className="rounded-2xl bg-[#0b192c] text-white border border-emerald-400/50 shadow-2xl p-4 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#12a150] text-white flex items-center justify-center shrink-0 animate-bounce shadow-md">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-extrabold text-emerald-300 tracking-wide">
                {t.orderAnimTitle}
              </div>
              <div className="text-xs font-bold text-white truncate mt-0.5">
                {orderAnimation.title}
              </div>
              <div className="text-[11px] text-slate-300 mt-0.5">
                {orderAnimation.meta} • <span className="font-extrabold text-emerald-300">৳{orderAnimation.total}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOrderAnimation(null)}
              className="text-slate-400 hover:text-white text-xs font-bold cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-30 bg-[#0b192c] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <button onClick={resetHome} className="cursor-pointer shrink-0">
              <ChitroKonaLogo subText={t.brandSub} />
            </button>

            <nav className="hidden md:flex items-center gap-5 text-xs font-medium text-slate-200 relative">
              <button
                onClick={() => { setViewMode('store'); setCat('All'); }}
                className="hover:text-white transition cursor-pointer"
              >
                {t.prints}
              </button>
              <button
                onClick={() => setViewMode('custom')}
                className="hover:text-white transition cursor-pointer"
              >
                {t.customSize}
              </button>
              <button
                onClick={() => { setViewMode('store'); setCat('Country Stickers'); }}
                className="hover:text-white transition cursor-pointer"
              >
                {t.stickers}
              </button>
              <button
                onClick={() => setShowGPT(true)}
                className="hover:text-white transition cursor-pointer"
              >
                {t.gpt}
              </button>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowMoreMenu((prev) => !prev)}
                  className="hover:text-white transition cursor-pointer"
                >
                  {t.more}
                </button>
                {showMoreMenu && (
                  <div className="absolute left-0 mt-2 w-44 rounded-xl bg-white text-slate-900 shadow-xl border border-slate-200 py-1.5 z-40 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => { setShowCart(true); setShowMoreMenu(false); }}
                      className="w-full text-left px-3.5 py-2 hover:bg-slate-100 cursor-pointer"
                    >
                      {t.cart} ({totalCartCount})
                    </button>
                    <button
                      type="button"
                      onClick={() => { setShowSet(true); setShowMoreMenu(false); }}
                      className="w-full text-left px-3.5 py-2 hover:bg-slate-100 cursor-pointer"
                    >
                      {t.settings}
                    </button>
                    {user && (
                      <button
                        type="button"
                        onClick={() => { setShowDash(true); setShowMoreMenu(false); }}
                        className="w-full text-left px-3.5 py-2 hover:bg-slate-100 cursor-pointer"
                      >
                        {t.dashboard}
                      </button>
                    )}
                  </div>
                )}
              </div>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'en' ? 'bn' : 'en'))}
              className="px-2.5 py-1.5 rounded-md text-xs font-bold bg-white/10 hover:bg-white/15 text-amber-200 border border-white/15 transition cursor-pointer"
            >
              {lang === 'en' ? 'বাংলা' : 'English'}
            </button>

            <button
              type="button"
              onClick={() => setShowOrdersModal(true)}
              className="px-2.5 py-1.5 rounded-md text-xs font-bold bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-400/30 transition cursor-pointer"
            >
              {lang === 'bn' ? `অর্ডার (${orders.length})` : `Orders (${orders.length})`}
            </button>

            <button
              onClick={() => openAuthFor('admin')}
              title={t.admin}
              className={`px-2.5 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1 cursor-pointer border ${
                isAdmin
                  ? 'bg-[#12a150] text-white border-emerald-400'
                  : 'bg-transparent hover:bg-white/10 text-slate-200 border-white/20'
              }`}
            >
              <AdminShieldIcon className="w-3.5 h-3.5" />
              <span>{t.admin}</span>
            </button>

            {user ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowDash(true)}
                  className="px-3 py-1.5 rounded-md text-xs font-extrabold bg-[#12a150] hover:bg-emerald-600 text-white transition cursor-pointer"
                >
                  {user.name}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    localStorage.removeItem('chitrokona_user');
                    setUser(null);
                  }}
                  className="px-2.5 py-1.5 rounded-md text-xs font-semibold text-slate-200 hover:bg-white/10 border border-white/20 transition cursor-pointer"
                >
                  {lang === 'bn' ? 'লগ আউট' : 'Logout'}
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => openAuthFor('login')}
                  className="px-3 py-1.5 rounded-md text-xs font-semibold text-white hover:bg-white/10 transition cursor-pointer"
                >
                  {t.login}
                </button>

                <button
                  onClick={() => openAuthFor('signup')}
                  className="px-3.5 py-1.5 rounded-md text-xs font-bold text-white border border-white/70 hover:bg-white hover:text-[#0b192c] transition cursor-pointer"
                >
                  {t.signup}
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <div className="bg-[#f4f7fb] border-b border-slate-200/80 py-7 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0b192c] tracking-tight">
            {t.heroTitle}
          </h1>

          <div className="max-w-3xl mx-auto bg-white rounded-lg border border-slate-300 flex items-center overflow-hidden">
            <button
              type="button"
              onClick={() => setViewMode(viewMode === 'store' ? 'custom' : 'store')}
              className="px-3.5 py-3 text-xs font-bold text-slate-700 bg-slate-50 border-r border-slate-200 hover:bg-slate-100 cursor-pointer shrink-0"
            >
              {viewMode === 'store' ? `${t.prints} ▾` : `${t.customSize} ▾`}
            </button>
            <input
              type="text"
              value={q}
              onChange={(e) => { setViewMode('store'); setQ(e.target.value); }}
              placeholder={t.searchPlaceholder}
              className="flex-1 px-4 py-3 text-xs sm:text-sm text-slate-900 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setViewMode('store')}
              className="px-5 py-3 bg-[#12a150] hover:bg-emerald-600 text-white text-xs font-extrabold cursor-pointer shrink-0"
            >
              {t.searchBtn}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] text-slate-600">
            <span className="font-bold text-slate-800">{t.quickSizes}</span>
            <button onClick={() => setViewMode('custom')} className="underline hover:text-[#12a150] cursor-pointer">
              {t.originalSize}
            </button>
            <span>•</span>
            <button onClick={() => { setViewMode('store'); setCat('Country Stickers'); }} className="underline hover:text-[#12a150] cursor-pointer">
              Country Stickers
            </button>
            <span>•</span>
            <button onClick={() => { setViewMode('store'); setCat('Natural Stickers'); }} className="underline hover:text-[#12a150] cursor-pointer">
              Natural Stickers (200)
            </button>
          </div>
        </div>
      </div>

      {notice && (
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 flex items-center justify-between text-xs font-bold text-emerald-950">
            <span>{notice}</span>
            <button onClick={() => setNotice('')} className="text-emerald-700 cursor-pointer">✕</button>
          </div>
        </div>
      )}

      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="rounded-xl bg-[#eef6ff] border border-sky-100 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-xl space-y-2.5">
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded bg-[#12a150]/15 text-[#0d7a3c]">
              {t.studioBadge}
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0b192c]">
              {t.bannerTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {t.bannerDesc}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => setViewMode('custom')}
                className="px-4 py-2.5 rounded-lg bg-[#12a150] hover:bg-emerald-600 text-white font-extrabold text-xs transition cursor-pointer"
              >
                {t.uploadCustomBtn}
              </button>
              <button
                onClick={() => setShowGPT(true)}
                className="px-4 py-2.5 rounded-lg bg-white hover:bg-slate-50 text-[#0b192c] border border-slate-300 font-bold text-xs transition cursor-pointer"
              >
                {t.gpt}
              </button>
              <button
                type="button"
                onClick={() => setShowFounderModal(true)}
                className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full bg-white hover:bg-slate-50 border border-sky-200 shadow-2xs transition cursor-pointer"
              >
                <img
                  src={ownerBikeImg}
                  alt="Shamim"
                  className="w-7 h-7 rounded-full object-cover object-top border border-slate-300"
                />
                <span className="text-[11px] font-bold text-[#0b192c]">Shamim • Founder</span>
              </button>
            </div>
          </div>

          <div className="relative w-full sm:w-72 shrink-0">
            <img
              src={activeHeroImage}
              alt="ChitroKona Banner"
              className="w-full h-48 object-contain rounded-lg border border-slate-200 bg-white p-2"
            />
            {isAdmin && (
              <button
                type="button"
                onClick={() => startAdminPhotoEdit('hero_banner', activeHeroImage)}
                title={t.changePhotoTitle}
                className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-[#0b192c]/90 hover:bg-[#12a150] text-white flex items-center justify-center shadow cursor-pointer"
              >
                <PhotoReplaceIcon className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-7 flex-1">
        {viewMode === 'store' ? (
          <>
            <div className="flex items-center justify-between gap-3 mb-5 overflow-x-auto pb-1">
              <div className="flex items-center gap-2">
                {categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCat(c)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                      cat === c
                        ? 'bg-[#0b192c] text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                {filteredPhotos.length} {t.itemsCount} • {t.pageLabel} {safeCurrentPage}/{totalPages}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedPhotos.map((it) => (
                <article
                  key={it._id}
                  onClick={() => {
                    setSelectedPhoto(it);
                    setModalSize(PHOTO_SIZES[0].label);
                    setModalQty(1);
                  }}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-slate-300 hover:shadow-md transition flex flex-col cursor-pointer"
                >
                  <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                    <img
                      src={it.image}
                      alt={it.name}
                      className="w-full h-full object-cover hover:scale-[1.02] transition duration-300"
                    />
                    {isAdmin && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          startAdminPhotoEdit(it._id, it.image);
                        }}
                        title={t.changePhotoTitle}
                        className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-[#0b192c]/90 hover:bg-[#12a150] text-white flex items-center justify-center shadow cursor-pointer"
                      >
                        <PhotoReplaceIcon className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-bold text-[#12a150] uppercase tracking-wide">
                        {it.category} • {it.size}
                      </div>
                      <h3 className="font-bold text-sm text-[#0b192c] mt-0.5">{it.name}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">{it.finish}</p>
                    </div>

                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100"
                    >
                      <span className="font-extrabold text-sm text-[#0b192c]">৳{it.price}</span>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => addToCart({ ...it, qty: 1 }, false)}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold cursor-pointer"
                        >
                          {t.addToCart}
                        </button>
                        <button
                          onClick={() => placeOrderNow({ ...it, qty: 1 })}
                          className="px-3 py-1.5 rounded-lg bg-[#12a150] hover:bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                        >
                          {t.orderNow}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filteredPhotos.length > 0 && (
              <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-center gap-1.5">
                <button
                  type="button"
                  disabled={safeCurrentPage <= 1 || totalPages <= 1}
                  onClick={() => goToPage(safeCurrentPage - 1)}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-700 disabled:opacity-40 hover:bg-slate-100 cursor-pointer"
                >
                  {t.prevPage}
                </button>

                {getVisiblePageNumbers().map((p, idx) =>
                  p === '...' ? (
                    <span key={`dots-${idx}`} className="px-2 py-1.5 text-xs font-bold text-slate-400">
                      ...
                    </span>
                  ) : (
                    <button
                      key={p}
                      type="button"
                      onClick={() => goToPage(p)}
                      className={`min-w-[34px] px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition cursor-pointer ${
                        safeCurrentPage === p
                          ? 'bg-[#12a150] text-white shadow-xs'
                          : 'bg-white text-slate-800 border border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      {p}
                    </button>
                  )
                )}

                <button
                  type="button"
                  disabled={safeCurrentPage >= totalPages || totalPages <= 1}
                  onClick={() => goToPage(safeCurrentPage + 1)}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-700 disabled:opacity-40 hover:bg-slate-100 cursor-pointer"
                >
                  {t.nextPage}
                </button>
              </div>
            )}
          </>
        ) : (
          <form onSubmit={createCustomPhotoItem} className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-extrabold text-[#0b192c]">{t.customFormTitle}</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {t.customFormDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewMode('store')}
                className="px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800 cursor-pointer shrink-0"
              >
                {t.backToStore}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">{t.customPhotoUpload}</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleCustomFile}
                    className="block w-full text-xs text-slate-700 file:mr-3 file:py-2 file:px-3.5 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-emerald-50 file:text-[#0d7a3c] hover:file:bg-emerald-100 cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">{t.photoTitleLabel}</label>
                  <input
                    type="text"
                    value={customTitle}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    placeholder={t.photoTitlePlaceholder}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">{t.photoSizeLabel}</label>
                    <select
                      value={customSize}
                      onChange={(e) => setCustomSize(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold bg-white"
                    >
                      {PHOTO_SIZES.map((sz) => (
                        <option key={sz.id} value={sz.label}>
                          {sz.label} — ৳{sz.price}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">{t.qtyLabel}</label>
                    <input
                      type="number"
                      min="1"
                      value={customQty}
                      onChange={(e) => setCustomQty(Math.max(1, Number(e.target.value) || 1))}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 flex flex-col items-center justify-center min-h-[220px]">
                {customImage ? (
                  <img src={customImage} alt="Custom Preview" className="max-h-52 rounded-lg object-contain" />
                ) : (
                  <div className="text-center text-xs text-slate-500">
                    {t.previewEmpty}
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
              >
                {t.addToCart} (৳{getSizePrice(customSize) * customQty})
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!customImage) {
                    setNotice(t.selectCustomFirst);
                    return;
                  }
                  placeOrderNow({
                    name: customTitle.trim() || t.customUploadedDefault,
                    size: customSize,
                    price: getSizePrice(customSize),
                    qty: customQty,
                    image: customImage
                  });
                }}
                className="px-5 py-2.5 rounded-lg bg-[#12a150] hover:bg-emerald-600 text-white text-xs font-bold cursor-pointer"
              >
                {t.orderNow}
              </button>
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-2">
              <label className="block text-xs font-bold text-slate-700">{t.printNoteLabel}</label>
              <textarea
                rows={2}
                value={bulkText}
                onChange={(e) => setBulkText(e.target.value)}
                placeholder={t.printNotePlaceholder}
                className="w-full rounded-lg border border-slate-300 p-3 text-xs"
              />
            </div>
          </form>
        )}
      </main>

      <footer className="mt-14 bg-[#0b192c] text-slate-300 text-xs border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-wrap items-center justify-between gap-4">
          <ChitroKonaLogo subText={t.brandSub} />
          <div className="flex flex-wrap items-center gap-4 text-[11px]">
            <button onClick={() => setShowCart(true)} className="hover:text-white cursor-pointer">{t.cart} ({totalCartCount})</button>
            <button onClick={() => setShowSet(true)} className="hover:text-white cursor-pointer">{t.settings}</button>
            <button onClick={() => setShowGPT(true)} className="hover:text-white cursor-pointer">{t.gpt}</button>
            {user && <button onClick={() => setShowDash(true)} className="hover:text-white cursor-pointer">{t.dashboard}</button>}
          </div>
        </div>
      </footer>

      {selectedPhoto && (
        <div
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-200 grid grid-cols-1 md:grid-cols-2"
          >
            <div className="relative bg-slate-100 flex items-center justify-center p-4">
              <img src={selectedPhoto.image} alt={selectedPhoto.name} className="max-h-80 w-full object-contain rounded-lg" />
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => startAdminPhotoEdit(selectedPhoto._id, selectedPhoto.image)}
                  title={t.changePhotoTitle}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#0b192c]/90 hover:bg-[#12a150] text-white flex items-center justify-center shadow cursor-pointer"
                >
                  <PhotoReplaceIcon className="w-4 h-4" />
                </button>
              )}
            </div>
            <div className="p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-bold text-[#12a150] uppercase">{selectedPhoto.category}</div>
                    <h3 className="text-lg font-extrabold text-[#0b192c]">{selectedPhoto.name}</h3>
                  </div>
                  <button
                    onClick={() => setSelectedPhoto(null)}
                    className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-xs font-bold cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {selectedPhoto.description}
                </p>

                <div className="pt-2 space-y-2.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">{t.selectSizeLabel}</label>
                    <select
                      value={modalSize}
                      onChange={(e) => setModalSize(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold bg-white"
                    >
                      {PHOTO_SIZES.map((sz) => (
                        <option key={sz.id} value={sz.label}>
                          {sz.label} — ৳{sz.price}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">{t.qtyLabel}</label>
                    <input
                      type="number"
                      min="1"
                      value={modalQty}
                      onChange={(e) => setModalQty(Math.max(1, Number(e.target.value) || 1))}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-2.5">
                <div className="flex items-center justify-between text-sm font-extrabold">
                  <span>{t.totalPriceLabel}</span>
                  <span className="text-[#0d7a3c]">৳{getSizePrice(modalSize, selectedPhoto.price) * modalQty}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      addToCart(
                        {
                          ...selectedPhoto,
                          size: modalSize,
                          price: getSizePrice(modalSize, selectedPhoto.price),
                          qty: modalQty
                        },
                        false
                      );
                      setSelectedPhoto(null);
                    }}
                    className="flex-1 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold cursor-pointer"
                  >
                    {t.addToCart}
                  </button>
                  <button
                    onClick={() =>
                      placeOrderNow({
                        ...selectedPhoto,
                        size: modalSize,
                        price: getSizePrice(modalSize, selectedPhoto.price),
                        qty: modalQty
                      })
                    }
                    className="flex-1 py-2.5 rounded-lg bg-[#12a150] hover:bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                  >
                    {t.orderNow}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {isAdmin && editingPhotoId && (
        <div
          onClick={() => setEditingPhotoId(null)}
          className="fixed inset-0 z-50 bg-slate-950/75 flex items-center justify-center p-4"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={saveAdminPhotoChange}
            className="w-full max-w-md bg-white rounded-xl shadow-2xl p-6 border border-slate-200 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-[#0b192c] flex items-center gap-2">
                <PhotoReplaceIcon className="w-4 h-4 text-[#12a150]" />
                <span>{t.adminChangeTitle}</span>
              </h3>
              <button
                type="button"
                onClick={() => setEditingPhotoId(null)}
                className="text-xs font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">{t.uploadNewPhoto}</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleAdminReplaceFile}
                className="block w-full text-xs text-slate-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-emerald-50 file:text-[#0d7a3c] cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">{t.orPhotoUrl}</label>
              <input
                type="text"
                value={editPhotoUrl}
                onChange={(e) => {
                  setEditPhotoUrl(e.target.value);
                  if (e.target.value.trim()) setEditPhotoPreview(e.target.value.trim());
                }}
                placeholder="https://..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
            </div>

            {editPhotoPreview && (
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 flex justify-center">
                <img src={editPhotoPreview} alt="New Preview" className="max-h-40 rounded-lg object-contain" />
              </div>
            )}

            <div className="flex items-center justify-between gap-2 pt-2">
              {photoOverrides[editingPhotoId] ? (
                <button
                  type="button"
                  onClick={resetSingleAdminPhoto}
                  className="px-3 py-2 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold cursor-pointer"
                >
                  {t.resetDefaultBtn}
                </button>
              ) : (
                <span />
              )}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditingPhotoId(null)}
                  className="px-4 py-2 rounded-lg bg-slate-100 text-xs font-bold cursor-pointer"
                >
                  {t.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#12a150] hover:bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                >
                  {t.updatePhotoBtn}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {showCart && (
        <div
          onClick={() => setShowCart(false)}
          className="fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-200"
          >
            <div className="px-5 py-4 bg-[#0b192c] text-white flex items-center justify-between">
              <h3 className="font-extrabold text-sm">{t.shoppingCartTitle} ({totalCartCount})</h3>
              <button onClick={() => setShowCart(false)} className="text-xs font-bold cursor-pointer">✕</button>
            </div>
            <div className="p-5 max-h-80 overflow-y-auto space-y-3">
              {cart.length === 0 ? (
                <div className="text-center py-8 text-xs text-slate-500">{t.emptyCartText}</div>
              ) : (
                cart.map((it) => (
                  <div key={it.cartId} className="flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-200">
                    <div className="flex items-center gap-3 min-w-0">
                      <img src={it.image} alt={it.name} className="w-12 h-12 rounded-lg object-cover shrink-0" />
                      <div className="min-w-0">
                        <div className="font-bold text-xs text-slate-900 truncate">{it.name}</div>
                        <div className="text-[11px] text-slate-500">{it.size} • {t.qtyLabel}: {it.qty}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-extrabold text-xs">৳{it.price * it.qty}</span>
                      <button
                        onClick={() => setCart((prev) => prev.filter((x) => x.cartId !== it.cartId))}
                        className="text-rose-600 text-xs font-bold cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="px-5 py-4 border-t border-slate-100 flex items-center justify-between bg-slate-50">
                <div className="font-extrabold text-sm">{t.totalLabel} ৳{totalCartAmount}</div>
                <button
                  onClick={checkoutCart}
                  className="px-5 py-2.5 rounded-lg bg-[#12a150] hover:bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                >
                  {t.orderNow}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {showOrdersModal && (
        <div
          onClick={() => { setShowOrdersModal(false); setEditingOrderId(null); }}
          className="fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-200"
          >
            <div className="px-5 py-4 bg-[#0b192c] text-white flex items-center justify-between">
              <h3 className="font-extrabold text-sm">
                {lang === 'bn' ? `আমার অর্ডারসমূহ (${orders.length})` : `My Orders (${orders.length})`}
              </h3>
              <button
                type="button"
                onClick={() => { setShowOrdersModal(false); setEditingOrderId(null); }}
                className="text-xs font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="p-5 max-h-80 overflow-y-auto space-y-3">
              {orders.length === 0 ? (
                <div className="text-center py-8 text-xs text-slate-500">
                  {lang === 'bn' ? 'এখনো কোনো অর্ডার করা হয়নি।' : 'No orders placed yet.'}
                </div>
              ) : (
                orders.map((ord) => {
                  const isEditing = editingOrderId === ord._id;
                  return (
                    <div
                      key={ord._id}
                      className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-[#0b192c] truncate">{ord.itemName}</div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            {ord.size || PHOTO_SIZES[0].label} • {t.qtyLabel}: {ord.qty || 1} • {ord.address}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-xs font-extrabold text-[#0d7a3c]">৳{ord.totalAmount}</div>
                          <div className="text-[10px] font-bold text-emerald-700">{ord.status}</div>
                        </div>
                      </div>

                      {isEditing ? (
                        <div className="pt-2 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-2">
                          <select
                            value={editOrderSize}
                            onChange={(e) => setEditOrderSize(e.target.value)}
                            className="rounded-lg border border-slate-300 px-2 py-1.5 text-[11px] bg-white"
                          >
                            {PHOTO_SIZES.map((sz) => (
                              <option key={sz.id} value={sz.label}>
                                {sz.label} (৳{sz.price})
                              </option>
                            ))}
                          </select>
                          <input
                            type="number"
                            min="1"
                            value={editOrderQty}
                            onChange={(e) => setEditOrderQty(Math.max(1, Number(e.target.value) || 1))}
                            className="rounded-lg border border-slate-300 px-2 py-1.5 text-[11px] bg-white"
                          />
                          <input
                            type="text"
                            value={editOrderAddress}
                            onChange={(e) => setEditOrderAddress(e.target.value)}
                            placeholder={t.addressLabel}
                            className="rounded-lg border border-slate-300 px-2 py-1.5 text-[11px] bg-white"
                          />
                          <div className="sm:col-span-3 flex justify-end gap-1.5 pt-1">
                            <button
                              type="button"
                              onClick={() => setEditingOrderId(null)}
                              className="px-2.5 py-1 rounded-md bg-slate-200 text-slate-800 text-[11px] font-bold cursor-pointer"
                            >
                              {t.cancelBtn}
                            </button>
                            <button
                              type="button"
                              onClick={() => saveEditOrder(ord._id)}
                              className="px-3 py-1 rounded-md bg-[#12a150] text-white text-[11px] font-bold cursor-pointer"
                            >
                              {t.saveOrderBtn}
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-end gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => startEditOrder(ord)}
                            className="px-2.5 py-1 rounded-md bg-slate-200 hover:bg-slate-300 text-slate-900 text-[11px] font-bold cursor-pointer"
                          >
                            {t.editBtn}
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteOrderById(ord._id)}
                            className="px-2.5 py-1 rounded-md bg-rose-100 hover:bg-rose-200 text-rose-700 text-[11px] font-bold cursor-pointer"
                          >
                            {t.deleteBtn}
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
            <div className="px-5 py-3.5 border-t border-slate-100 flex justify-end bg-white">
              <button
                type="button"
                onClick={() => { setShowOrdersModal(false); setEditingOrderId(null); }}
                className="px-4 py-2 rounded-lg bg-[#0b192c] text-white text-xs font-bold cursor-pointer"
              >
                {t.cancelBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {showFounderModal && (
        <div
          onClick={() => setShowFounderModal(false)}
          className="fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-200"
          >
            <div className="px-5 py-4 bg-[#0b192c] text-white flex items-center justify-between">
              <h3 className="font-extrabold text-sm">
                {lang === 'bn' ? 'ফাউন্ডার ও স্টুডিও প্রোফাইল' : 'Founder & Studio Profile'}
              </h3>
              <button
                type="button"
                onClick={() => setShowFounderModal(false)}
                className="text-xs font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-4">
                <img
                  src={ownerBikeImg}
                  alt="Shamim"
                  className="w-20 h-20 rounded-xl object-cover object-top border border-slate-200 shadow-xs shrink-0"
                />
                <div className="space-y-1">
                  <div className="text-base font-extrabold text-[#0b192c]">Shamim</div>
                  <div className="text-xs font-bold text-[#12a150]">
                    {lang === 'bn' ? 'ফাউন্ডার • চিত্রকোনা স্টুডিও' : 'Founder • ChitroKona Studio'}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {lang === 'bn'
                      ? 'কাস্টম ফটো প্রিন্ট, অরিজিনাল সাইজ ও ওয়াটারপ্রুফ স্টিকার স্টুডিও।'
                      : 'Custom photo prints, original sizes & waterproof sticker studio.'}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => { setShowFounderModal(false); setViewMode('custom'); }}
                  className="px-4 py-2 rounded-lg bg-[#12a150] hover:bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                >
                  {t.uploadCustomBtn}
                </button>
                <button
                  type="button"
                  onClick={() => setShowFounderModal(false)}
                  className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer"
                >
                  {t.cancelBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showAuthModal && (
        <div
          onClick={() => setShowAuthModal(false)}
          className="fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-4"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleAuthSubmit}
            className="w-full max-w-sm bg-white rounded-xl shadow-2xl p-6 border border-slate-200 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-base text-[#0b192c] flex items-center gap-2">
                {authMode === 'admin' && <AdminShieldIcon className="w-4 h-4 text-[#12a150]" />}
                <span>
                  {authMode === 'admin' ? t.adminLoginTitle : authMode === 'signup' ? t.signupTitle : t.userLoginTitle}
                </span>
              </h3>
              <button type="button" onClick={() => setShowAuthModal(false)} className="text-xs font-bold cursor-pointer">✕</button>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">{t.emailLabel}</label>
              <input
                type="email"
                required
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t.passwordLabel(authMode === 'admin')}
              </label>
              <div className="relative flex items-center">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={authPassword}
                  onChange={(e) => {
                    setAuthPassword(e.target.value);
                    if (authError) setAuthError('');
                  }}
                  placeholder={t.passwordPlaceholder}
                  className="w-full rounded-lg border border-slate-300 pl-3.5 pr-10 py-2 text-xs"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? t.hidePassAria : t.showPassAria}
                  title={showPassword ? t.hidePassAria : t.showPassAria}
                  className="absolute right-2.5 text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  <EyeIcon open={showPassword} className="w-4 h-4" />
                </button>
              </div>
            </div>
            {authError && (
              <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
                {authError}
              </div>
            )}
            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-[#12a150] hover:bg-emerald-600 text-white text-xs font-bold cursor-pointer"
            >
              {authMode === 'admin' ? t.adminLoginBtn : authMode === 'signup' ? t.createAccountBtn : t.login}
            </button>
          </form>
        </div>
      )}

      <ChatGPTStudioModal
        isOpen={showGPT}
        onClose={() => setShowGPT(false)}
        user={user}
        onAddToCart={(it) => addToCart(it, true)}
      />

      <SettingsModal
        isOpen={showSet}
        onClose={() => setShowSet(false)}
        user={user}
        onOpenDashboard={() => setShowDash(true)}
        onOpenChatGPT={() => setShowGPT(true)}
      />

      <UserDashboardModal
        isOpen={showDash}
        onClose={() => setShowDash(false)}
        user={user}
        orders={orders}
        onUpdateOrder={(ordId, patch) =>
          setOrders((prev) => prev.map((o) => (o._id === ordId ? { ...o, ...patch, status: 'Updated' } : o)))
        }
        onDeleteOrder={(ordId) => setOrders((prev) => prev.filter((o) => o._id !== ordId))}
        onOpenChatGPT={() => setShowGPT(true)}
        onOpenSettings={() => setShowSet(true)}
        onLogout={() => {
          localStorage.removeItem('chitrokona_user');
          setUser(null);
        }}
      />
    </div>
  );
}

