import { ArrowDown, ArrowRight, Images, ScanLine, Sparkles, Sticker } from 'lucide-react';
import studioPhoto from '../assets/about-studio.webp';

const content = {
  en: {
    title: "About ChitroKona",
    tagline: "Every Picture Has a Story",
    intro: "At ChitroKona, we believe that every picture captures a moment, expresses an emotion, and tells a unique story. Our mission is to bring those stories to life through personalized photo prints, creative stickers, and meaningful designs.",
    inspiration: "Inspired by nature, culture, heritage, and everyday life, ChitroKona offers a thoughtfully curated collection of designs that allow you to express your individuality and personalize your surroundings.",
    offersTitle: "What We Offer",
    offers: [
      [
        "Photo Prints",
        "Transform your favorite memories into beautiful physical prints."
      ],
      [
        "Custom Size Printing",
        "Upload your own images and choose your preferred print size."
      ],
      [
        "Creative Stickers",
        "Explore unique designs inspired by nature, culture, and artistic creativity."
      ],
      [
        "Personalized Creations",
        "Bring your own ideas to life with customized photo printing."
      ]
    ],
    missionTitle: "Our Mission",
    mission: "Our mission is to make creative expression accessible, affordable, and meaningful through a simple and convenient online shopping experience.",
    visionTitle: "Our Vision",
    vision: "We aspire to become a trusted destination for personalized printing and creative products, connecting people with art, memories, and self-expression.",
    closing: "Whether you are decorating your space, preserving a special memory, or creating a thoughtful gift, ChitroKona is here to turn your imagination into something tangible.",
    signoff: "Your Memories. Your Creativity. Your ChitroKona.",
    browse: "Browse products"
  },
  bn: {
    title: "চিত্রকোনা সম্পর্কে",
    tagline: "প্রতিটি ছবিতে একটি গল্প",
    intro: "চিত্রকোনায় আমরা বিশ্বাস করি, প্রতিটি ছবি একটি মুহূর্ত ধরে রাখে, একটি অনুভূতি প্রকাশ করে এবং নিজস্ব গল্প বলে। ব্যক্তিগত ফটো প্রিন্ট, সৃজনশীল স্টিকার ও অর্থবহ ডিজাইনের মাধ্যমে আমরা সেই গল্পগুলোকে জীবন্ত করে তুলতে চাই।",
    inspiration: "প্রকৃতি, সংস্কৃতি, ঐতিহ্য ও দৈনন্দিন জীবন থেকে অনুপ্রাণিত চিত্রকোনার বাছাই করা ডিজাইন দিয়ে নিজের স্বকীয়তা প্রকাশ করুন এবং চারপাশকে নিজের মতো সাজান।",
    offersTitle: "আমরা যা অফার করি",
    offers: [
      [
        "ফটো প্রিন্ট",
        "প্রিয় স্মৃতিগুলোকে সুন্দর প্রিন্টে রূপ দিন।"
      ],
      [
        "পছন্দের সাইজে প্রিন্ট",
        "নিজের ছবি আপলোড করে পছন্দের প্রিন্ট সাইজ বেছে নিন।"
      ],
      [
        "সৃজনশীল স্টিকার",
        "প্রকৃতি, সংস্কৃতি ও শিল্প থেকে অনুপ্রাণিত ডিজাইন খুঁজে নিন।"
      ],
      [
        "ব্যক্তিগত ডিজাইন",
        "কাস্টম ফটো প্রিন্টে নিজের ভাবনাকে বাস্তব রূপ দিন।"
      ]
    ],
    missionTitle: "আমাদের লক্ষ্য",
    mission: "সহজ ও সুবিধাজনক অনলাইন কেনাকাটার মাধ্যমে সৃজনশীল প্রকাশকে সবার নাগালে, সাশ্রয়ী ও অর্থবহ করে তোলাই আমাদের লক্ষ্য।",
    visionTitle: "আমাদের স্বপ্ন",
    vision: "ব্যক্তিগত প্রিন্ট ও সৃজনশীল পণ্যের একটি বিশ্বস্ত জায়গা হতে চাই, যেখানে মানুষ শিল্প, স্মৃতি ও আত্মপ্রকাশের সঙ্গে সংযোগ খুঁজে পাবে।",
    closing: "নিজের জায়গা সাজাতে, বিশেষ স্মৃতি ধরে রাখতে বা প্রিয়জনের জন্য উপহার তৈরি করতে চিত্রকোনা আপনার কল্পনাকে বাস্তব রূপ দিতে পাশে আছে।",
    signoff: "আপনার স্মৃতি। আপনার সৃজনশীলতা। আপনার চিত্রকোনা।",
    browse: "পণ্য দেখুন"
  },
};

const offerIcons = [Images, ScanLine, Sticker, Sparkles];
const shell = 'mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12';
const titleStyle = 'text-3xl font-extrabold tracking-tight text-[#0b192c] sm:text-4xl';

export default function AboutPage({ lang, onShop }) {
  const t = content[lang] || content.en;
  const sections = [
    ['offers', t.offersTitle],
    ['mission', t.missionTitle],
    ['vision', t.visionTitle],
  ];

  function jumpToSection(event, id) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    document.getElementById(id)?.focus({ preventScroll: true });
    document.getElementById(id)?.scrollIntoView();
  }

  return (
    <main className="flex-1 bg-white text-[#0b192c]">
      <section className="border-b border-slate-200/80 bg-[#f4f7fb] text-[#0b192c]" aria-labelledby="about-title">
        <div className={shell + ' grid items-center gap-8 py-10 md:grid-cols-[1fr_1.04fr] md:gap-10 md:py-17 lg:gap-14 lg:py-20'}>
          <div className="min-w-0">
            <h1 id="about-title" className="inline-flex border-l-2 border-emerald-600 pl-3 text-sm font-semibold text-emerald-800">
              {t.title}
            </h1>
            <h2 className="mt-5 max-w-xl text-4xl font-extrabold leading-[1.07] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
              {t.tagline}
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-700 sm:text-lg">{t.intro}</p>
          </div>
          <div className="overflow-hidden rounded-[1.35rem] border border-slate-200 bg-white shadow-sm">
            <img src={studioPhoto} alt={lang === 'bn' ? 'স্টুডিওর কাজের টেবিলে সাজানো ফটো প্রিন্ট ও স্টিকার' : 'Photo prints and stickers arranged on a studio worktable'}
              fetchPriority="high" width="1440" height="960"
              className="aspect-[3/2] w-full object-cover" />
          </div>
        </div>
      </section>

      <nav aria-label={lang === 'bn' ? 'এই পেজের অংশ' : 'On this page'} className="border-b border-slate-200 bg-[#faf9f5]">
        <div className={shell + ' flex flex-wrap gap-x-7 gap-y-1 py-2.5'}>
          {sections.map(([id, label]) => (
            <a key={id} href={'#' + id} onClick={event => jumpToSection(event, id)}
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-emerald-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700">
              {label}<ArrowDown aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </nav>

      <section id="offers" tabIndex={-1} className={shell + ' scroll-mt-32 py-11 sm:py-15 lg:py-18'} aria-labelledby="offers-heading">
        <div className="grid items-end gap-3 lg:grid-cols-[0.85fr_1.15fr] lg:gap-9">
          <h2 id="offers-heading" className={titleStyle}>{t.offersTitle}</h2>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">{t.inspiration}</p>
        </div>
        <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:mt-9 lg:grid-cols-4">
          {t.offers.map(([name, description], index) => {
            const Icon = offerIcons[index];
            return (
              <li key={name} className="rounded-2xl border border-slate-200 bg-[#faf9f5] p-5 sm:p-6">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#e4eee7] text-emerald-900">
                  <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.7} />
                </div>
                <h3 className="mt-4 font-bold leading-snug">{name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="border-y border-[#dce8de] bg-[#edf4ee]">
        <div className={shell + ' grid gap-8 py-10 sm:py-14 md:grid-cols-2 md:gap-12'}>
          <section id="mission" tabIndex={-1} className="scroll-mt-32 border-l-2 border-emerald-700 pl-5 sm:pl-6">
            <h2 className={titleStyle}>{t.missionTitle}</h2>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-slate-700">{t.mission}</p>
          </section>
          <section id="vision" tabIndex={-1} className="scroll-mt-32 border-l-2 border-emerald-700 pl-5 sm:pl-6">
            <h2 className={titleStyle}>{t.visionTitle}</h2>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-slate-700">{t.vision}</p>
          </section>
        </div>
      </div>

      <section className={shell + ' py-10 sm:py-14'} aria-labelledby="about-signoff">
        <div className="flex flex-col justify-between gap-6 rounded-2xl bg-[#f8f6ed] p-6 sm:p-9 lg:flex-row lg:items-center">
          <div>
            <h2 id="about-signoff" className="max-w-2xl text-2xl font-extrabold tracking-tight text-[#0b192c] sm:text-3xl">{t.signoff}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base">{t.closing}</p>
          </div>
          <a href="/#/" onClick={onShop}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-lg bg-emerald-800 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800 lg:self-center">
            {t.browse}<ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </section>
    </main>
  );
}
