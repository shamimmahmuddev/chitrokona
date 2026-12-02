import React, { useState, useEffect, useRef } from 'react';
import API from './api';
import CommercePages, { CartPreview } from './components/CommercePages';
import PasswordReset from './components/PasswordReset';
import ProductPage from './components/ProductPage';
import FramesPage from './components/FramesPage';
import FrameConfigurator from './components/FrameConfigurator';
import AdminDashboard from './components/AdminDashboard';
import AboutPage from './components/AboutPage';
import ReportForm from './components/ReportForm';
import heroImg from './assets/hero.png';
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

const ITEMS_PER_PAGE = 9;

const I18N = {
  bn: {
    brandSub: 'প্রতিটি ছবিতে একটি গল্প',
    prints: 'প্রিন্টস',
    customSize: 'কাস্টম সাইজ',
    stickers: 'স্টিকারস',
    gpt: 'চিত্রকোনা GPT',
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
    passwordLabel: 'পাসওয়ার্ড',
    passwordPlaceholder: 'পাসওয়ার্ড লিখুন',
    adminLoginSuccess: 'অ্যাডমিন হিসেবে লগইন সম্পন্ন হয়েছে।',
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
    passwordLabel: 'Password',
    passwordPlaceholder: 'Enter password',
    adminLoginSuccess: 'Logged in as admin.',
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

function toDisplayOrder(order) {
  const qty = order.items.reduce((sum, item) => sum + item.quantity, 0);
  return {
    _id: order._id,
    itemName: order.items.map(item => item.title).join(', '),
    size: order.items[0].size,
    qty,
    address: order.customerInfo.address,
    totalAmount: order.totalAmount,
    status: order.orderStatus,
    persisted: true,
  };
}

const headerNavItem = 'relative inline-flex min-h-9 cursor-pointer items-center rounded-md px-2.5 py-2 font-semibold motion-safe:transition-colors hover:bg-white/10 hover:text-emerald-200 focus-visible:outline-2 focus-visible:outline-emerald-300 aria-current:text-emerald-200 after:pointer-events-none after:absolute after:inset-x-2.5 after:bottom-0.5 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-emerald-300 motion-safe:after:transition-transform hover:after:scale-x-100 focus-visible:after:scale-x-100 aria-current:after:scale-x-100';

const commercePages = new Set(['cart', 'checkout', 'order-confirmation']);
const readCommercePage = () => {
  const page = window.location.hash.slice(2);
  return page === 'order-info' ? 'checkout' : page;
};

const readFramesPage = () => /^\/frame\/?$/.test(window.location.pathname);
const readCustomSizePage = () => /^\/custom-size\/?$/.test(window.location.pathname);
const readAboutPage = () => /^\/about\/?$/.test(window.location.pathname);
const readAdminPage = () => /^\/admin\/?$/.test(window.location.pathname);

function readCategorySlug() {
  const encoded = /^\/category\/([^/]+)\/?$/.exec(window.location.pathname)?.[1];
  if (!encoded) return null;
  try {
    return decodeURIComponent(encoded);
  } catch {
    return encoded;
  }
}

function readProductSlug() {
  const match = /^\/product\/([^/]+)\/?$/.exec(window.location.pathname);
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
}

function searchWords(value) {
  return String(value ?? '').normalize('NFKC').toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) ?? [];
}

function searchProducts(products, query) {
  const terms = searchWords(query);
  if (!terms.length) return products;
  const phrase = terms.join(' ');

  return products.flatMap(product => {
    const fields = [
      [searchWords(product.name), 12],
      [searchWords(product.category), 8],
      [searchWords(product.description), 4],
      [searchWords([product.finish, product.size].join(' ')), 4],
    ];
    let score = 0;
    for (const term of new Set(terms)) {
      const match = Math.max(...fields.map(([words, weight]) => {
        if (words.includes(term)) return weight;
        return term.length >= 3 && words.some(word =>
          word.startsWith(term) || term === word + 's'
        ) ? weight / 2 : 0;
      }));
      if (!match) return [];
      score += match;
    }
    if (fields[0][0].join(' ') === phrase) score += 100;
    else if (fields[0][0].join(' ').includes(phrase)) score += 20;
    return [{ product, score }];
  }).sort((a, b) => b.score - a.score).map(({ product }) => product);
}

function productSlug(name) {
  return name.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '');
}

function readSession(key, fallback) {
  try {
    return JSON.parse(sessionStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function mergeCartItem(cart, item) {
  const existing = cart.find(line => {
    if (line.size !== item.size || line.finish !== item.finish) return false;
    if (JSON.stringify(line.configuration) !== JSON.stringify(item.configuration)) return false;
    if (line.productId && item.productId) return line.productId === item.productId;
    return line.name === item.name && line.category === item.category && line.image === item.image;
  });

  if (!existing) return [...cart, item];
  const merged = {
    ...existing,
    productId: existing.productId ?? item.productId,
    qty: Math.min(999, existing.qty + item.qty),
  };
  return [...cart.filter(line => line !== existing), merged];
}

export default function App() {
  const [lang, setLang] = useState(detectInitialLang);
  const t = I18N[lang] || I18N.en;
  const signupPasswordHint = lang === 'bn'
    ? 'কমপক্ষে ৬ অক্ষর, একটি বড় হাতের ইংরেজি অক্ষর (A–Z) ও একটি সংখ্যা (0–9) দিন।'
    : 'Use at least 6 characters, one uppercase letter (A–Z), and one number (0–9).';

  const [photoOverrides, setPhotoOverrides] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('chitrokona_admin_photo_overrides')) || {};
    } catch {
      return {};
    }
  });

  const [basePhotos, setBasePhotos] = useState([]);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [catalogError, setCatalogError] = useState(false);
  const [isFramesPage, setIsFramesPage] = useState(readFramesPage);
  const [frameCatalog, setFrameCatalog] = useState(null);
  const [frameCatalogError, setFrameCatalogError] = useState(false);
  const [isCustomSizePage, setIsCustomSizePage] = useState(readCustomSizePage);
  const [activeCategorySlug, setActiveCategorySlug] = useState(readCategorySlug);
  const [q, setQ] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [cart, setCart] = useState(() => readSession('chitrokona_cart', []).reduce(mergeCartItem, []));
  const [isAboutPage, setIsAboutPage] = useState(readAboutPage);
  const [isAdminPage, setIsAdminPage] = useState(readAdminPage);
  const [activeProductSlug, setActiveProductSlug] = useState(readProductSlug);
  const [commercePage, setCommercePage] = useState(readCommercePage);
  const [showCartPreview, setShowCartPreview] = useState(false);
  const [receipt, setReceipt] = useState(() => readSession('chitrokona_receipt', null));
  const [legacyOrders, setOrders] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('chitrokona_orders')) || [];
    } catch {
      return [];
    }
  });
  const [sqlOrders, setSqlOrders] = useState([]);
  const orders = [...sqlOrders, ...legacyOrders];
  const [checkout, setCheckout] = useState(() => readSession('chitrokona_checkout', null));
  const [delivery, setDelivery] = useState({ name: '', phone: '', email: '', address: '', city: '' });
  const [checkoutPending, setCheckoutPending] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');
  const placingOrder = useRef(false);


  const [customTitle, setCustomTitle] = useState('');
  const [customImage, setCustomImage] = useState('');
  const [customFileName, setCustomFileName] = useState('');
  const customFileInput = useRef(null);
  const [bulkText, setBulkText] = useState('');
  const [notice, setNotice] = useState('');

  const [editingOrderId, setEditingOrderId] = useState(null);
  const [editOrderSize, setEditOrderSize] = useState(PHOTO_SIZES[0].label);
  const [editOrderQty, setEditOrderQty] = useState(1);
  const [editOrderAddress, setEditOrderAddress] = useState('');

  const [user, setUser] = useState(() => {
    try { return localStorage.getItem('chitrokona_token') ? JSON.parse(localStorage.getItem('chitrokona_user')) : null; } catch { return null; }
  });
  const isAdmin = user?.role === 'admin';
  const [showOrdersModal, setShowOrdersModal] = useState(false);
  const [showReport, setShowReport] = useState(false);

  useEffect(() => {
    if (!user?.id) return;
    const controller = new AbortController();
    API.get('/orders/my-orders', { signal: controller.signal })
      .then(({ data }) => {
        setSqlOrders(previous => {
          const history = data.orders.map(toDisplayOrder);
          const ids = new Set(history.map(order => order._id));
          return [...previous.filter(order => !ids.has(order._id)), ...history];
        });
      })
      .catch(error => {
        if (!controller.signal.aborted) {
          setNotice(error.response?.data?.message || (lang === 'bn' ? 'অর্ডার তালিকা লোড করা যায়নি।' : 'Could not load order history.'));
        }
      });
    return () => controller.abort();
  }, [user?.id, lang, showOrdersModal]);

  const [showPasswordReset, setShowPasswordReset] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(() => new URLSearchParams(window.location.search).has('login'));
  const [authMode, setAuthMode] = useState('login');
  const [authEmail, setAuthEmail] = useState('');
  const [authName, setAuthName] = useState('');
  const [authPhone, setAuthPhone] = useState('');
  const [authPending, setAuthPending] = useState(false);
  const [authPassword, setAuthPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [showCustomerLogin, setShowCustomerLogin] = useState(false);

  const [editingPhotoId, setEditingPhotoId] = useState(null);
  const [editPhotoUrl, setEditPhotoUrl] = useState('');
  const [editPhotoPreview, setEditPhotoPreview] = useState('');

  const [showGPT, setShowGPT] = useState(false);
  const [showSet, setShowSet] = useState(false);
  const [showDash, setShowDash] = useState(false);

  useEffect(() => {
    localStorage.setItem('chitrokona_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('chitrokona_orders', JSON.stringify(legacyOrders));
    } catch {}
  }, [legacyOrders]);

  useEffect(() => {
    const syncRoute = () => {
      if ((readProductSlug() || readCategorySlug() || readAdminPage() || readAboutPage() || readCustomSizePage() || readFramesPage()) && window.location.hash.startsWith('#/')) {
        window.history.replaceState(null, '', '/' + window.location.hash);
      }
      setActiveProductSlug(readProductSlug());
      setActiveCategorySlug(readCategorySlug());
      setIsAdminPage(readAdminPage());
      setIsAboutPage(readAboutPage());
      setIsCustomSizePage(readCustomSizePage());
      setIsFramesPage(readFramesPage());
      setCommercePage(readCommercePage());
      setShowCartPreview(false);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);
  useEffect(() => {
    try {
      sessionStorage.setItem('chitrokona_cart', JSON.stringify(cart));
      sessionStorage.setItem('chitrokona_checkout', JSON.stringify(checkout));
      sessionStorage.setItem('chitrokona_receipt', JSON.stringify(receipt));
    } catch {
      // Browsers can deny storage or run out of space for custom images.
    }
  }, [cart, checkout, receipt]);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategorySlug, q, isCustomSizePage]);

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
    if (!isFramesPage && !isCustomSizePage && !activeProductSlug) return;
    const controller = new AbortController();
    API.get('/frames', { signal: controller.signal })
      .then(({ data }) => {
        if (!controller.signal.aborted) {
          setFrameCatalog(data);
          setFrameCatalogError(false);
        }
      })
      .catch(() => { if (!controller.signal.aborted) setFrameCatalogError(true); });
    return () => controller.abort();
  }, [isFramesPage, isCustomSizePage, activeProductSlug]);

  useEffect(() => {
    API.get('/stickers')
      .then(({ data }) => {
        setBasePhotos(data.stickers.map(({ title, image, ...sticker }) => ({
          ...sticker,
          _id: sticker._id.trim(),
          name: title,
          image: image.url,
        })));
      })
      .catch(() => setCatalogError(true))
      .finally(() => setCatalogLoading(false));
  }, []);


  const slugCounts = new Map();
  for (const product of basePhotos) {
    const slug = productSlug(product.name);
    slugCounts.set(slug, (slugCounts.get(slug) || 0) + 1);
  }
  const photos = basePhotos.map(product => {
    const slug = productSlug(product.name);
    return {
      ...product,
      slug: slug && slugCounts.get(slug) === 1 ? slug : `${slug || 'print'}--${product._id}`,
      image: photoOverrides[product._id] || product.image,
    };
  });
  const activeProduct = photos.find(product => product.slug === activeProductSlug);

  function openProduct(event, slug) {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    window.history.pushState(null, '', '/product/' + encodeURIComponent(slug));
    setActiveProductSlug(slug);
    setIsCustomSizePage(false);
    setIsFramesPage(false);
    setActiveCategorySlug(null);
    setShowCartPreview(false);
    window.scrollTo(0, 0);
  }

  function returnToStore() {
    if (!activeProductSlug && !activeCategorySlug && !isAdminPage && !isAboutPage && !isCustomSizePage && !isFramesPage) return;
    window.history.pushState(null, '', '/#/');
    setIsAdminPage(false);
    setIsAboutPage(false);
    setIsCustomSizePage(false);
    setIsFramesPage(false);
    setActiveProductSlug(null);
    setActiveCategorySlug(null);
    setShowCartPreview(false);
    window.scrollTo(0, 0);
  }
  const activeHeroImage =
    photoOverrides['hero_banner'] && !String(photoOverrides['hero_banner']).startsWith('data:image/jpeg')
      ? photoOverrides['hero_banner']
      : heroImg;

  function openCategory(category) {
    if (!category) return;
    const slug = productSlug(category);
    if (slug !== activeCategorySlug) window.history.pushState(null, '', '/category/' + encodeURIComponent(slug));
    setActiveCategorySlug(slug);
    setActiveProductSlug(null);
    setIsAdminPage(false);
    setIsAboutPage(false);
    setIsCustomSizePage(false);
    setIsFramesPage(false);
    setShowCartPreview(false);
    setQ('');
    setCurrentPage(1);
    window.scrollTo(0, 0);
  }

  function openCustomSize(event) {
    if (event?.currentTarget.tagName === 'A') {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
    }
    if (isCustomSizePage) return;
    window.history.pushState(null, '', '/custom-size');
    setIsCustomSizePage(true);
    setIsFramesPage(false);
    setIsAboutPage(false);
    setIsAdminPage(false);
    setActiveProductSlug(null);
    setActiveCategorySlug(null);
    setShowCartPreview(false);
    window.scrollTo(0, 0);
  }

  function openFrames(event) {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (isFramesPage) return;
    window.history.pushState(null, '', '/frame');
    setIsFramesPage(true);
    setIsAboutPage(false);
    setIsAdminPage(false);
    setIsCustomSizePage(false);
    setActiveProductSlug(null);
    setActiveCategorySlug(null);
    setShowCartPreview(false);
    window.scrollTo(0, 0);
  }

  function openAbout(event) {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (isAboutPage) return;
    window.history.pushState(null, '', '/about');
    setIsAboutPage(true);
    setIsCustomSizePage(false);
    setIsFramesPage(false);
    setIsAdminPage(false);
    setActiveProductSlug(null);
    setActiveCategorySlug(null);
    setShowCartPreview(false);
    window.scrollTo(0, 0);
  }

  function goToAdmin() {
    if (isAdminPage) return;
    window.history.pushState(null, '', '/admin');
    setIsAdminPage(true);
    setIsAboutPage(false);
    setIsCustomSizePage(false);
    setIsFramesPage(false);
    setActiveProductSlug(null);
    setActiveCategorySlug(null);
    setShowCartPreview(false);
    window.scrollTo(0, 0);
  }

  const resetHome = () => {
    returnToStore();
    setQ('');
    setCurrentPage(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getSizePrice = (sizeLabel, basePrice = 75) => {
    const found = PHOTO_SIZES.find((s) => s.label === sizeLabel);
    return found ? found.price : basePrice;
  };

  const addToCart = (item) => {
    const entry = {
      cartId: crypto.randomUUID(),
      productId: item._id,
      configuration: item.configuration,
      name: item.name,
      category: item.category || 'Custom Photo',
      size: item.size || PHOTO_SIZES[0].label,
      finish: item.finish || 'Standard Print',
      price: Number(item.price ?? 75),
      qty: Math.min(999, Math.max(1, Math.trunc(Number(item.qty) || 1))),
      image: item.image || activeHeroImage,
    };
    setCart(previous => mergeCartItem(previous, entry));
    setShowCartPreview(true);
  };

  const changeCartQuantity = (cartId, quantity) => {
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 999) return;
    setCart(previous => previous.map(item => item.cartId === cartId ? { ...item, qty: quantity } : item));
  };

  const removeCartItem = cartId => setCart(previous => previous.filter(item => item.cartId !== cartId));

  const openCheckout = (items, fromCart) => {
    if (placingOrder.current) return;
    setDelivery({
      name: user?.name || '',
      phone: user?.phone || '',
      email: user?.email || '',
      address: user?.address?.street || '',
      city: user?.address?.city || '',
    });
    setCheckoutError('');
    setCheckout({ items, fromCart });
    window.location.hash = '/checkout';
  };

  const placeOrderNow = (item) => {
    const size = item.size || PHOTO_SIZES[0].label;
    openCheckout([{ ...item, size, qty: Math.min(999, Math.max(1, Math.trunc(Number(item.qty) || 1))), price: Number(item.price ?? getSizePrice(size)) }], false);
  };

  const checkoutCart = () => {
    if (cart.length) openCheckout(cart, true);
  };

  const submitCheckout = async (event) => {
    event.preventDefault();
    if (placingOrder.current || !checkout?.items.length) return;
    if (['name', 'phone', 'address', 'city'].some(field => !delivery[field].trim())) {
      setCheckoutError(lang === 'bn' ? 'ডেলিভারির সব তথ্য দিন।' : 'Complete all delivery fields.');
      return;
    }
    const paymentFields = new FormData(event.currentTarget);
    const method = paymentFields.get('paymentMethod') || 'COD';
    const paymentInfo = method === 'COD' ? { method } : {
      method,
      isDemo: true,
      transactionId: method === 'Card' ? 'DEMO-CARD' : paymentFields.get('transactionId'),
    };
    placingOrder.current = true;
    setCheckoutPending(true);
    setCheckoutError('');
    try {
      const items = await Promise.all(checkout.items.map(async (item) => {
        let image = item.image || activeHeroImage;
        if (image.startsWith('data:')) {
          const upload = new FormData();
          upload.append('image', await (await fetch(image)).blob(), 'custom-photo.jpg');
          const { data } = await API.post('/orders/upload-custom', upload);
          image = new URL(data.url.replaceAll('\\', '/'), new URL(API.defaults.baseURL, window.location.origin).origin).href;
        }
        return {
          title: item.name, image, price: Number(item.price), quantity: Math.max(1, Number(item.qty) || 1),
          size: item.size, finish: item.finish, isCustom: item.category === 'Custom Photo', configuration: item.configuration,
        };
      }));
      const { data } = await API.post('/orders', {
        customerInfo: { ...Object.fromEntries(Object.entries(delivery).map(([key, value]) => [key, value.trim()])) },
        paymentInfo,
        orderType: items.some(item => item.isCustom) ? 'Custom' : 'Retail',
        items,
      });
      const saved = toDisplayOrder(data.order);
      setSqlOrders(previous => previous.some(item => item._id === saved._id) ? previous : [saved, ...previous]);
      if (checkout.fromCart) {
        const checkedOut = new Set(checkout.items.map(item => item.cartId));
        setCart(previous => previous.filter(item => !checkedOut.has(item.cartId)));
      }
      const { _id, items: orderedItems, orderStatus, subtotal, deliveryCharge, totalAmount, paymentInfo: savedPayment } = data.order;
      setReceipt({ _id, items: orderedItems, orderStatus, subtotal, deliveryCharge, totalAmount, paymentInfo: { method: savedPayment?.method, isDemo: savedPayment?.isDemo } });
      setCheckout(null);
      setDelivery({ name: '', phone: '', email: '', address: '', city: '' });
      window.location.replace('#/order-confirmation');
     } catch (error) {
      setCheckoutError(error.response?.data?.message || (lang === 'bn' ? 'অর্ডার সেভ করা যায়নি।' : 'Could not save the order.'));
    } finally {
      placingOrder.current = false;
      setCheckoutPending(false);
    }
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
    setCustomFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      setCustomImage(reader.result);
      if (!customTitle.trim()) {
        setCustomTitle(file.name.replace(/\.[^/.]+$/, ''));
      }
    };
    reader.readAsDataURL(file);
  };

  const openAuthFor = (mode) => {
    setAuthMode(mode);
    setShowCustomerLogin(false);
    setAuthError('');
    setAuthPassword('');
    setShowPassword(false);
    setAuthEmail('');
    setShowAuthModal(true);
  };

  const logout = () => {
    localStorage.removeItem('chitrokona_token');
    localStorage.removeItem('chitrokona_user');
    setUser(null);
    setSqlOrders([]);
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    if (authPending) return;
    setAuthPending(true);
    setShowCustomerLogin(false);
    setAuthError('');
    try {
      const signup = authMode === 'signup';
      if (signup && (authPassword.length < 6 || !/[A-Z]/.test(authPassword) || !/[0-9]/.test(authPassword))) {
        setAuthError(signupPasswordHint);
        return;
      }
      const { data } = await API.post(signup ? '/auth/register' : '/auth/login', {
        email: authEmail.trim(),
        password: authPassword,
        ...(signup ? {
          name: authName.trim(),
          phone: authPhone.trim(),
        } : {}),
      });
      if (authMode === 'admin' && data.user.role !== 'admin') {
        setShowCustomerLogin(true);
        setAuthError(lang === 'bn'
          ? 'পাসওয়ার্ড ঠিক আছে। এই অ্যাকাউন্ট দিয়ে সাধারণ লগইন করুন।'
          : 'Your password is correct. Use the regular login for this account.');
        return;
      }
      setSqlOrders([]);
      localStorage.setItem('chitrokona_token', data.token);
      localStorage.setItem('chitrokona_user', JSON.stringify(data.user));
      setUser(data.user);
      if (data.user.role === 'admin') goToAdmin();
      setAuthPassword('');
      setShowAuthModal(false);
      setNotice(signup ? t.signupSuccess : data.user.role === 'admin' ? t.adminLoginSuccess : t.userLoginSuccess);
    } catch (error) {
      setAuthError(error.response?.data?.message || (lang === 'bn' ? 'সার্ভারে সংযোগ হয়নি।' : 'Could not reach the server.'));
    } finally {
      setAuthPending(false);
    }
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

  const categories = [...new Set([
    'All', 'University', 'Sundarbans', 'Country Stickers', 'Natural Stickers', 'Custom Photo',
    'Anime', 'Islamic', 'Aesthetic', 'Bike & Car', 'Programming', 'Funny',
    ...photos.map(item => item.category).filter(Boolean),
  ])];
  const activeCategory = categories.find(category => productSlug(category) === activeCategorySlug);

  const filteredPhotos = activeCategorySlug
    ? photos.filter(product => activeCategory === 'All' || product.category === activeCategory)
    : searchProducts(photos, q);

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

  const isStorePage = !isAboutPage && !isAdminPage && !activeCategorySlug && !activeProductSlug && !isCustomSizePage && !isFramesPage;
  const totalCartCount = cart.reduce((sum, it) => sum + it.qty, 0);
  if (commercePages.has(commercePage)) {
    return <CommercePages
      page={commercePage} lang={lang} cart={cart} checkout={checkout} delivery={delivery}
      receipt={receipt} pending={checkoutPending} error={checkoutError} setQuantity={changeCartQuantity}
      removeItem={removeCartItem} beginCheckout={checkoutCart}
      changeDelivery={(field, value) => setDelivery(previous => ({ ...previous, [field]: value }))}
      submitOrder={submitCheckout}
    />;
  }


  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      {showCartPreview && <CartPreview items={cart} count={totalCartCount} lang={lang} close={() => setShowCartPreview(false)} />}
      <header className="sticky top-0 z-30 bg-[#0b192c] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-2 sm:px-6 lg:px-8 flex min-h-14 flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-2">
            <button onClick={resetHome} className="cursor-pointer shrink-0">
              <ChitroKonaLogo subText={t.brandSub} />
            </button>

            <nav className="relative flex flex-wrap items-center gap-x-1 gap-y-1 text-xs font-medium text-slate-200 sm:gap-x-2">
              <button
                type="button"
                onClick={resetHome}
                aria-current={isStorePage ? 'page' : undefined}
                className={headerNavItem}
              >
                {t.prints}
              </button>
              <a href="/custom-size" onClick={openCustomSize}
                aria-current={isCustomSizePage ? 'page' : undefined} className={headerNavItem}>
                {t.customSize}
              </a>
              <button
                type="button"
                onClick={() => openCategory('Country Stickers')}
                aria-current={activeCategory === 'Country Stickers' ? 'page' : undefined}
                className={headerNavItem}
              >
                {t.stickers}
              </button>
              <a href="/frame" onClick={openFrames} aria-current={isFramesPage ? 'page' : undefined} className={headerNavItem}>
                {lang === 'bn' ? 'ফ্রেম' : 'Frames'}
              </a>
              <a href="/about" onClick={openAbout} aria-current={isAboutPage ? 'page' : undefined}
                className={headerNavItem}>
                {lang === 'bn' ? 'পরিচিতি' : 'About'}
              </a>
              <select aria-label={lang === 'bn' ? 'স্টিকার ক্যাটাগরি' : 'Sticker category'}
                value={activeCategory || ''}
                onChange={event => openCategory(event.target.value)}
                className="min-h-9 max-w-40 cursor-pointer rounded-md border border-white/20 bg-[#0b192c] px-2 text-xs font-semibold text-slate-100 hover:border-emerald-300 focus-visible:outline-2 focus-visible:outline-emerald-200">
                <option value="" disabled>{lang === 'bn' ? 'ক্যাটাগরি' : 'Categories'}</option>
                {categories.map(category => <option key={category} value={category}>{category}</option>)}
              </select>
            </nav>
          </div>

          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'en' ? 'bn' : 'en'))}
              className="px-2.5 py-1.5 rounded-md text-xs font-bold bg-white/10 hover:bg-white/15 text-amber-200 border border-white/15 transition cursor-pointer"
            >
              {lang === 'en' ? 'বাংলা' : 'English'}
            </button>

            <a href="#/cart" aria-label={`${t.cart} (${totalCartCount})`}
              className="flex items-center gap-1 rounded-md border border-white/15 px-2 py-1.5 text-xs font-bold hover:bg-white/15">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <path d="M3 4h2l2.5 11h11l2-8H6M9 20h.01M17 20h.01" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="hidden sm:inline">{t.cart}</span>
              <span>{totalCartCount}</span>
            </a>

            <button
              type="button"
              onClick={() => setShowOrdersModal(true)}
              className="px-2.5 py-1.5 rounded-md text-xs font-bold bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-400/30 transition cursor-pointer"
            >
              {lang === 'bn' ? `অর্ডার (${orders.length})` : `Orders (${orders.length})`}
            </button>

            <button
              onClick={() => isAdmin ? goToAdmin() : openAuthFor('admin')}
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
                    logout();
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

      {isFramesPage ? (
        <FramesPage catalog={frameCatalog} catalogError={frameCatalogError} lang={lang} labels={t}
          sizes={PHOTO_SIZES} getSizePrice={getSizePrice} addToCart={addToCart} orderNow={placeOrderNow} />
      ) : isAboutPage ? (
        <AboutPage lang={lang} onShop={event => {
          if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          resetHome();
        }} />
      ) : isAdminPage ? (
        <AdminDashboard
          isAdmin={isAdmin} lang={lang} onLogin={() => openAuthFor('admin')}
          onBack={event => {
            if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            returnToStore();
          }}
          onConfirmed={order => setSqlOrders(previous => previous.map(item =>
            item._id === order._id ? { ...item, status: order.orderStatus } : item
          ))}
        />
      ) : activeProductSlug ? (
        <ProductPage
          key={activeProduct?.slug || activeProductSlug + '-loading'}
          item={activeProduct} catalog={frameCatalog} loading={catalogLoading} failed={catalogError} lang={lang} t={t}
          sizes={PHOTO_SIZES} getSizePrice={getSizePrice}
          goBack={event => {
            if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            returnToStore();
          }}
          addToCart={addToCart} orderNow={placeOrderNow} user={user} onLogin={() => openAuthFor('login')}
          editPhoto={isAdmin && activeProduct ? () => startAdminPhotoEdit(activeProduct._id, activeProduct.image) : null}
        />
      ) : (
        <>
      {!activeCategorySlug && (<>
      {!isCustomSizePage && (
      <div className="bg-[#f4f7fb] border-b border-slate-200/80 py-7 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0b192c] tracking-tight">
            {t.heroTitle}
          </h1>

          <form role="search" onSubmit={event => {
            event.preventDefault();
            document.getElementById('catalog-results')?.scrollIntoView({ block: 'start' });
          }} className="max-w-3xl mx-auto bg-white rounded-lg border border-slate-300 flex items-center overflow-hidden">
            <div className="relative shrink-0 self-stretch border-r border-slate-200 bg-slate-50">
              <select
                aria-label={lang === 'bn' ? 'প্রিন্টের ধরন' : 'Print type'}
                value="store"
                onChange={event => { if (event.target.value === 'custom') openCustomSize(); }}
                className="h-full cursor-pointer appearance-none rounded-l-lg bg-transparent py-3 pl-3 pr-7 text-xs font-bold text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-600 sm:pl-3.5"
              >
                <option value="store">{t.prints}</option>
                <option value="custom">{t.customSize}</option>
              </select>
              <span aria-hidden="true" className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-600">▾</span>
            </div>
            <input
              type="search"
              aria-label={t.searchPlaceholder}
              value={q}
              onChange={event => {
                setQ(event.target.value);
                setCurrentPage(1);
              }}
              placeholder={t.searchPlaceholder}
              className="min-w-0 flex-1 px-3 py-3 text-xs text-slate-900 focus:outline-none sm:px-4 sm:text-sm"
            />
            <button
              type="submit"
              className="px-5 py-3 bg-[#12a150] hover:bg-emerald-600 text-white text-xs font-extrabold cursor-pointer shrink-0"
            >
              {t.searchBtn}
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] text-slate-600">
            <span className="font-bold text-slate-800">{t.quickSizes}</span>
            <button onClick={openCustomSize} className="underline hover:text-[#12a150] cursor-pointer">
              {t.originalSize}
            </button>
            <span>•</span>
            <button onClick={() => openCategory('Country Stickers')} className="underline hover:text-[#12a150] cursor-pointer">
              Country Stickers
            </button>
            <span>•</span>
            <button onClick={() => openCategory('Natural Stickers')} className="underline hover:text-[#12a150] cursor-pointer">
              Natural Stickers (200)
            </button>
          </div>
        </div>
      </div>

      )}

      {notice && (
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 flex items-center justify-between text-xs font-bold text-emerald-950">
            <span>{notice}</span>
            <button onClick={() => setNotice('')} className="text-emerald-700 cursor-pointer">✕</button>
          </div>
        </div>
      )}

      {!isCustomSizePage && (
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
                onClick={openCustomSize}
                className="px-4 py-2.5 rounded-lg bg-[#12a150] hover:bg-emerald-600 text-white font-extrabold text-xs transition cursor-pointer"
              >
                {t.uploadCustomBtn}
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
                className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-[#0b192c]/90 hover:bg-[#12a150] text-white flex items-center justify-center shadow cursor-pointer"
              >
                <PhotoReplaceIcon className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
      )}

      </>)}

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-7 flex-1">
        {!isCustomSizePage ? (
          <>
            <div id="catalog-results" className="mb-5 flex scroll-mt-24 flex-wrap items-center justify-between gap-2">
              {activeCategorySlug && (
                <h1 className="text-3xl font-extrabold text-[#0b192c]">
                  {activeCategory === 'All' ? (lang === 'bn' ? 'সব ক্যাটাগরি' : 'All categories')
                    : activeCategory || (catalogLoading ? (lang === 'bn' ? 'ক্যাটাগরি লোড হচ্ছে…' : 'Loading category…')
                      : (lang === 'bn' ? 'ক্যাটাগরি পাওয়া যায়নি' : 'Category not found'))}
                </h1>
              )}
              <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                {catalogError
                  ? (lang === 'bn' ? 'স্টিকার তালিকা লোড করা যায়নি।' : 'Could not load the sticker catalog.')
                  : <>{filteredPhotos.length} {t.itemsCount} • {t.pageLabel} {safeCurrentPage}/{totalPages}</>}</span>
            </div>

            {(activeCategorySlug || q.trim()) && !catalogLoading && !catalogError && filteredPhotos.length === 0 && (
              <p className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600">
                {activeCategorySlug
                  ? (lang === 'bn' ? 'এই ক্যাটাগরিতে এখন কোনো পণ্য নেই।' : 'There are no products in this category yet.')
                  : (lang === 'bn' ? 'এই সার্চে কোনো পণ্য পাওয়া যায়নি।' : 'No products match your search.')}
              </p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedPhotos.map((it) => (
                <article
                  key={it._id}
                  className="relative flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-slate-300 hover:shadow-md"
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
                        className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-[#0b192c]/90 hover:bg-[#12a150] text-white flex items-center justify-center shadow cursor-pointer"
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
                      <h3 className="mt-0.5 text-sm font-bold text-[#0b192c]">
                        <a href={`/product/${encodeURIComponent(it.slug)}`} onClick={event => openProduct(event, it.slug)}
                          className="after:absolute after:inset-0 hover:underline focus-visible:underline">
                          {it.name}
                        </a>
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">{it.finish}</p>
                    </div>

                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="relative z-10 flex items-center justify-between gap-2 border-t border-slate-100 pt-3"
                    >
                      <span className="font-extrabold text-sm text-[#0b192c]">৳{it.price}</span>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => addToCart({ ...it, qty: 1 })}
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
          <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-7">
            <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
              <div>
                <h1 className="text-2xl font-extrabold text-[#0b192c] sm:text-3xl">{t.customFormTitle}</h1>
                <p className="mt-1 text-sm text-slate-600">{t.customFormDesc}</p>
              </div>
              <button type="button" onClick={resetHome} className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-semibold hover:bg-slate-200">
                {t.backToStore}
              </button>
            </div>
            <FrameConfigurator
              item={{ name: customTitle.trim() || t.customUploadedDefault, category: 'Custom Photo', price: getSizePrice(PHOTO_SIZES[0].label),
                image: customImage, previewAlt: 'Custom Preview', note: bulkText, finish: 'Standard Print' }}
              catalog={frameCatalog} lang={lang} labels={t} sizes={PHOTO_SIZES} getSizePrice={getSizePrice}
              addToCart={addToCart} orderNow={placeOrderNow} requiresUpload>
              <div className="mt-4 space-y-3">
                <div>
                  <p className="mb-1 text-sm font-semibold">{t.customPhotoUpload}</p>
                  <div className="flex min-w-0 items-center gap-3">
                    <input ref={customFileInput} type="file" accept="image/*" onChange={handleCustomFile} hidden />
                    <button type="button" onClick={() => customFileInput.current?.click()} aria-describedby="custom-photo-filename"
                      className="shrink-0 cursor-pointer rounded-lg bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-800 transition-colors hover:bg-emerald-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">
                      {lang === 'bn' ? 'ফাইল বেছে নিন' : 'Choose File'}
                    </button>
                    <span id="custom-photo-filename" className="min-w-0 truncate text-xs text-slate-600" aria-live="polite" title={customFileName || undefined}>
                      {customFileName || (lang === 'bn' ? 'কোনো ফাইল বাছাই করা হয়নি' : 'No file chosen')}
                    </span>
                  </div>
                </div>
                <label className="block text-sm font-semibold">{t.photoTitleLabel}
                  <input type="text" value={customTitle} onChange={event => setCustomTitle(event.target.value)}
                    placeholder={t.photoTitlePlaceholder} className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </label>
                <label className="block text-sm font-semibold">{t.printNoteLabel}
                  <textarea rows={2} maxLength={500} value={bulkText} onChange={event => setBulkText(event.target.value)}
                    placeholder={t.printNotePlaceholder} className="mt-1 block w-full resize-y rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </label>
              </div>
            </FrameConfigurator>
          </section>
        )}
      </main>
        </>
      )}

      <footer className="mt-14 bg-[#0b192c] text-slate-300 text-xs border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-wrap items-center justify-between gap-4">
          <ChitroKonaLogo subText={t.brandSub} />
          <div className="flex flex-wrap items-center gap-4 text-[11px]">
            <button onClick={() => window.location.hash = '/cart'} className="hover:text-white cursor-pointer">{t.cart} ({totalCartCount})</button>
            <button onClick={() => setShowSet(true)} className="hover:text-white cursor-pointer">{t.settings}</button>
            <button onClick={() => setShowGPT(true)} className="hover:text-white cursor-pointer">{t.gpt}</button>
            <button type="button" onClick={() => setShowReport(true)} className="hover:text-white cursor-pointer">
              {lang === 'bn' ? 'সমস্যা জানান' : 'Report an issue'}
            </button>
            {user && <button onClick={() => setShowDash(true)} className="hover:text-white cursor-pointer">{t.dashboard}</button>}
          </div>
        </div>
      </footer>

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
                      ) : !ord.persisted && (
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

      {showReport && (
        <ReportForm lang={lang} user={user} onClose={() => setShowReport(false)} onLogin={() => {
          setShowReport(false);
          openAuthFor('login');
        }} />
      )}

      {showPasswordReset && (
        <PasswordReset lang={lang} close={() => setShowPasswordReset(false)} />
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
                onChange={(e) => {
                  setAuthEmail(e.target.value);
                  setAuthError('');
                  setShowCustomerLogin(false);
                }}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t.passwordLabel}
              </label>
              <div className="relative flex items-center">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={authPassword}
                  onChange={(e) => {
                    setAuthPassword(e.target.value);
                    if (authError) setAuthError('');
                    setShowCustomerLogin(false);
                  }}
                  minLength={authMode === 'signup' ? 6 : undefined}
                  aria-describedby={authMode === 'signup' ? 'signup-password-hint' : undefined}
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
            {authMode === 'signup' && (
              <p id="signup-password-hint" className="text-xs text-slate-600">{signupPasswordHint}</p>
            )}
            {authMode === 'signup' && (
              <>
                <label className="block text-xs font-bold">
                  {lang === 'bn' ? 'নাম' : 'Name'}
                  <input required value={authName} onChange={e => setAuthName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-xs" />
                </label>
                <label className="block text-xs font-bold">
                  {lang === 'bn' ? 'ফোন' : 'Phone'}
                  <input required type="tel" value={authPhone} onChange={e => setAuthPhone(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-xs" />
                </label>
              </>
            )}
            {authMode !== 'signup' && (
              <button type="button" disabled={authPending} className="text-sm font-semibold text-emerald-700 underline"
                onClick={() => {
                  setShowAuthModal(false);
                  setShowPasswordReset(true);
                }}>
                {lang === 'bn' ? 'পাসওয়ার্ড ভুলে গেছ?' : 'Forgot password?'}
              </button>
            )}
            {authError && (
              <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
                {authError}
                {showCustomerLogin && (
                  <button type="button" className="mt-2 block text-sm font-semibold text-emerald-800 underline"
                    onClick={() => {
                      setAuthMode('login');
                      setAuthError('');
                      setShowCustomerLogin(false);
                    }}>
                    {lang === 'bn' ? 'সাধারণ লগইনে যান' : 'Switch to regular login'}
                  </button>
                )}
              </div>
            )}
            <button
              type="submit"
              disabled={authPending}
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
        onAddToCart={(it) => addToCart(it)}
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
        onLogout={logout}
      />
    </div>
  );
}

