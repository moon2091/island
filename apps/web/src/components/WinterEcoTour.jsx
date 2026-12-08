import React, { useState } from 'react';
import {
  MapPin,
  Utensils,
  Backpack,
  Sun,
  Moon,
  Waves,
  CheckCircle2,
  MessageCircle,
  PhoneCall,
  Flame,
  Sparkles,
  Compass,
  Navigation,
  ShieldAlert,
  UserCheck,
  ChevronDown,
  ChevronUp,
  Calendar,
  AlertCircle,
  Zap,
  Clock,
  Tent,
  Map as MapIcon,
  Maximize2,
  X,
  Camera,
} from 'lucide-react';
import {
  WINTER_ECO_TOUR,
  DHAKA_WEEKEND_PACKAGE,
  VICTORY_DAY_PACKAGE,
} from '../data/seedCampsites';
import { trackEvent } from '../utils/analytics';

export function WinterEcoTour({ currency = 'BDT', onBookTour }) {
  const [showVictoryDetails, setShowVictoryDetails] = useState(false);
  const [mapModalOpen, setMapModalOpen] = useState(false);

  const realGallery = [
    {
      src: '/images/real/char-hare-beach-clean.jpg',
      title: 'Char Hare Sandbar & Trawlers',
      bn: 'চর হেয়ারের নির্জন বালুচর ও ট্রলার ঘাট',
      tag: 'Beachfront',
    },
    {
      src: '/images/real/char-hare-5.jpg',
      title: 'Mangrove Hanging Bridge',
      bn: 'বনের ভেতর রোমাঞ্চকর ঝুলন্ত ব্রিজ ট্রেইল',
      tag: 'Forest Trail',
    },
    {
      src: '/images/real/char-hare-7.jpg',
      title: 'Sunset Beach Tents',
      bn: 'সূর্যাস্তের আলোয় বিচ ক্যাম্পিং তাঁবু',
      tag: 'Camping',
    },
    {
      src: '/images/real/char-hare-6.jpg',
      title: 'Shaded Coastal Camp',
      bn: 'ঝাউবনের ছায়ায় নিরাপদ ক্যাম্পসাইট',
      tag: 'Eco Camp',
    },
    {
      src: '/images/real/char-hare-3.jpg',
      title: 'Mangrove Canal Kayaking',
      bn: 'সবুজ ম্যানগ্রোভ খালে শান্ত নৌকা ভ্রমণ',
      tag: 'Mini Sundarbans',
    },
    {
      src: '/images/real/char-hare-1.jpg',
      title: 'Aerial View of Char Hare',
      bn: 'আকাশ থেকে চর হেয়ারের মোহনা ও জঙ্গল',
      tag: 'Aerial View',
    },
  ];

  const formattedPrice =
    currency === 'USD'
      ? `$${Math.round(WINTER_ECO_TOUR.price / 118)}`
      : `৳${WINTER_ECO_TOUR.price.toLocaleString()}`;

  const formattedDhakaPrice =
    currency === 'USD'
      ? `$${Math.round(DHAKA_WEEKEND_PACKAGE.price / 118)}`
      : `৳${DHAKA_WEEKEND_PACKAGE.price.toLocaleString()}`;

  const whatsappUrl = `https://wa.me/8801713880032?text=${encodeURIComponent(
    `Hello Island Camping BD, I want to book the Winter Special Eco-Tour (Char Montaz - Shonar Char - Char Hare, ৳2,500/person All-Inclusive). Please share available dates!`
  )}`;

  const whatsappDhakaUrl = `https://wa.me/8801713880032?text=${encodeURIComponent(
    `আসসালামু আলাইকুম Island Camping BD! আমি ঢাকা – চরমোন্তাজ – চর হেয়ার – ঢাকা (৩ রাত ২ দিন, লঞ্চ কেবিন, লঞ্চে ডিনার-নাস্তা ও সব খাবার সহ — ৬,২০০ টাকা) উইকএন্ড প্যাকেজটি বুক করতে চাই। বৃহস্পতিবার সন্ধ্যা ৬:০০ টার পরবর্তী ট্যুরের তারিখ ও বিস্তারিত জানাবেন প্লিজ।`
  )}`;

  const whatsappVictoryUrl = `https://wa.me/8801713880032?text=${encodeURIComponent(
    `আসসালামু আলাইকুম Island Camping BD! আমি ১৬ই ডিসেম্বর বিজয় দিবস স্পেশাল (৩ দিন ২ রাত — সোনারচর ও চর হেয়ার, ৭ বেলা খাবার ও ঝুলন্ত ব্রিজ/ফানুস/BBQ) প্যাকেজটি বুক করতে চাই। প্যাকেজ ফি ও আসন সংখ্যা জানাবেন প্লিজ।`
  )}`;

  return (
    <section
      id="winter-eco-tour"
      className="py-8 sm:py-14 bg-sand-100 border-b border-sand-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 1. Explorer Hero Canvas (Tactile Safari Pass + Olive Weather Widget + Editorial Serif) */}
        <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-float border border-sand-300 mb-10 sm:mb-12 bg-olive-900 min-h-[420px] sm:min-h-[480px] flex flex-col justify-between p-5 sm:p-8 lg:p-10">
          {/* Background Image & Warm Coastal Vignette (Real Char Hare Beach & Trawlers) */}
          <img
            src="/images/real/char-hare-beach-clean.jpg"
            alt={WINTER_ECO_TOUR.en_title}
            className="absolute inset-0 w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1D2419] via-[#1D2419]/60 to-[#1D2419]/30" />

          {/* Top Floating Widgets Row (Ticket Pass + Olive Weather Widget) */}
          <div className="relative z-10 flex flex-col lg:flex-row items-stretch lg:items-start justify-between gap-4">
            {/* Left: Ticket-Style ISLAND PASS */}
            <div className="glass-ivory rounded-2xl shadow-glass overflow-hidden flex items-stretch max-w-md">
              <div className="p-3.5 sm:p-4 flex-1">
                <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-campfire">
                  <Sparkles className="w-3 h-3 shrink-0" />
                  <span>ISLAND CAMPING PASS</span>
                </div>
                <div className="font-serif font-extrabold text-lg sm:text-xl text-nature-950 leading-tight mt-0.5">
                  Char Hare &amp; Shonar Char
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-bold text-stone-700">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-campfire" />
                    2D/1N • 3N/2D
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Tent className="w-3 h-3 text-olive-700" />
                    Beach Camp
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <UserCheck className="w-3 h-3 text-olive-700" />
                    Guide Included
                  </span>
                </div>
              </div>
              {/* Golden Terracotta Ticket Stub */}
              <div className="w-24 sm:w-28 bg-gradient-to-b from-campfire-sunset to-campfire text-white p-3 flex flex-col items-center justify-between text-center border-l border-dashed border-sand-400/70 shrink-0">
                <span className="text-[9px] font-black uppercase tracking-[0.16em] text-white/90">
                  FROM
                </span>
                <div>
                  <div className="text-lg sm:text-xl font-black leading-none">{formattedPrice}</div>
                  <div className="text-[10px] font-semibold text-white/90 mt-0.5">/ person</div>
                </div>
                {/* Decorative Ticket Barcode */}
                <div className="w-full h-3.5 flex items-center justify-center gap-[2px] opacity-80" aria-hidden="true">
                  <span className="w-[2px] h-full bg-olive-900/80" />
                  <span className="w-[1px] h-full bg-olive-900/80" />
                  <span className="w-[3px] h-full bg-olive-900/80" />
                  <span className="w-[1px] h-full bg-olive-900/80" />
                  <span className="w-[2px] h-full bg-olive-900/80" />
                  <span className="w-[2px] h-full bg-olive-900/80" />
                  <span className="w-[1px] h-full bg-olive-900/80" />
                  <span className="w-[3px] h-full bg-olive-900/80" />
                  <span className="w-[1px] h-full bg-olive-900/80" />
                  <span className="w-[2px] h-full bg-olive-900/80" />
                </div>
              </div>
            </div>

            {/* Right: Olive-Moss Island Weather & Tide Widget */}
            <div className="glass-olive rounded-2xl p-3.5 sm:p-4 text-sand-50 shadow-glass sm:min-w-[270px]">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-campfire-sunset/20 border border-campfire-sunset/40 flex items-center justify-center text-campfire-sunset">
                    <Sun className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xl font-black leading-none text-white">24°C</div>
                    <div className="text-[11px] text-sand-200 font-semibold mt-0.5">
                      Clear • Calm Sea
                    </div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-campfire-sunset/20 text-campfire-sunset text-[10px] font-extrabold uppercase tracking-wider">
                  Peak Season
                </span>
              </div>
              <div className="mt-3 pt-2.5 border-t border-white/15 grid grid-cols-4 gap-2 text-center text-[10px]">
                <div>
                  <div className="text-sand-300">Dawn</div>
                  <div className="font-extrabold text-white mt-0.5">20°</div>
                </div>
                <div>
                  <div className="text-sand-300">Noon</div>
                  <div className="font-extrabold text-white mt-0.5">26°</div>
                </div>
                <div>
                  <div className="text-sand-300">Sunset</div>
                  <div className="font-extrabold text-campfire-sunset mt-0.5">23°</div>
                </div>
                <div>
                  <div className="text-sand-300">Camp</div>
                  <div className="font-extrabold text-white mt-0.5 flex items-center justify-center gap-0.5">
                    <Moon className="w-2.5 h-2.5 text-campfire-sunset" />
                    19°
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Editorial Headline, Route Trail & Best Time Card */}
          <div className="relative z-10 mt-8 sm:mt-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.22em] text-campfire-sunset mb-2">
                <Waves className="w-3.5 h-3.5" />
                <span>SOUTHERN BAY OF BENGAL • ECO-LUXURY ISLAND EXPEDITION</span>
              </span>
              <h1 className="font-serif text-2xl sm:text-4xl md:text-[42px] font-extrabold text-white leading-snug sm:leading-[1.15] drop-shadow-md">
                {WINTER_ECO_TOUR.title} 🏕️✨
              </h1>
              <p className="text-xs sm:text-sm text-sand-200 mt-2 font-medium">
                {WINTER_ECO_TOUR.en_title} &bull; {WINTER_ECO_TOUR.duration}
              </p>

              {/* Route Trail Pills */}
              <div className="mt-4 flex flex-wrap items-center gap-1.5 sm:gap-2">
                {WINTER_ECO_TOUR.route_stops.map((stop, idx) => (
                  <React.Fragment key={stop}>
                    <span className="px-3 py-1 rounded-full bg-sand-50/15 backdrop-blur-md border border-sand-50/25 text-white text-[11px] sm:text-xs font-bold">
                      {stop}
                    </span>
                    {idx < WINTER_ECO_TOUR.route_stops.length - 1 && (
                      <span className="text-campfire-sunset font-bold text-xs">
                        &rarr;
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Best Time to Visit + Floating Char Hare Map Mini Card (Reference 3 Safari UI) */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 w-full lg:w-[270px]">
              {/* Interactive Mini Map Card */}
              <button
                type="button"
                onClick={() => setMapModalOpen(true)}
                className="group glass-ivory rounded-2xl p-2.5 text-left shadow-glass hover:scale-[1.02] transition-transform"
              >
                <div className="flex items-center justify-between px-1 mb-1.5">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-nature-950 flex items-center gap-1">
                    <MapIcon className="w-3 h-3 text-campfire" />
                    <span>Char Hare Map</span>
                  </span>
                  <span className="text-[10px] font-bold text-campfire flex items-center gap-0.5">
                    <span>Zoom</span>
                    <Maximize2 className="w-2.5 h-2.5" />
                  </span>
                </div>
                <div className="relative h-24 w-full rounded-xl overflow-hidden bg-white border border-sand-300">
                  <img
                    src="/images/real/char-hare-map.png"
                    alt="Official Char Hare Island Map"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-1.5 right-1.5 px-2.5 py-0.5 rounded-full bg-sand-50/95 text-nature-950 text-[10px] font-extrabold shadow-sm border border-sand-300">
                    Explore Map &rarr;
                  </span>
                </div>
              </button>

              {/* Best Time to Visit Mini Frosted Card */}
              <div className="glass-ivory rounded-2xl p-3.5 shadow-glass">
                <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-campfire">
                  Best Time to Visit
                </div>
                <div className="font-serif font-extrabold text-base text-nature-950 mt-0.5">
                  November – March
                </div>
                <p className="text-[11px] text-stone-700 mt-1 leading-snug">
                  Calm winter tides, millions of red crabs on Char Hare &amp; starry beach campfires.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Three Official Packages Showcase Grid */}
        <div className="mb-12 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-campfire">
                Choose Your Adventure • আমাদের ৩টি অফিসিয়াল প্যাকেজ
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-nature-950 mt-1">
                সকল ট্যুর প্যাকেজ এক নজরে (All 3 Tour Packages)
              </h2>
            </div>
            <span className="text-xs text-stone-600 font-semibold">
              সরাসরি WhatsApp-এ কথা বলে বুকিং কনফার্ম করুন (+8801713880032)
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {/* Package 1: ৳2,500 Char Montaz to Char Montaz (2D/1N) */}
            <div className="bg-sand-50 rounded-[26px] p-5 sm:p-6 border border-sand-300 hover:border-campfire/60 shadow-card hover:shadow-float transition-all flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-nature-100 text-nature-900 text-[10px] font-extrabold uppercase tracking-[0.14em]">
                    Package 1 &bull; চরমোন্তাজ থেকে
                  </span>
                  <span className="text-xs font-bold text-stone-500">২ দিন ১ রাত</span>
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-extrabold text-nature-950 leading-snug">
                  চরমোন্তাজ – সোনারচর – চর হেয়ার ইকো-ট্যুর
                </h3>
                <div className="mt-2.5 flex items-baseline gap-1.5">
                  <span className="text-3xl font-black text-nature-950">{formattedPrice}</span>
                  <span className="text-xs font-semibold text-stone-500">/ প্রতি জন</span>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {WINTER_ECO_TOUR.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2 text-xs text-stone-700 font-medium leading-snug">
                      <CheckCircle2 className="w-4 h-4 text-olive-700 shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-sand-200 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('book_tour_click', { source: 'package_2500_card', value: 2500, currency: 'BDT' });
                    onBookTour();
                  }}
                  className="w-full py-3 px-4 bg-campfire hover:bg-campfire-hover text-white rounded-full font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-md transition-transform active:scale-95"
                >
                  <Flame className="w-4 h-4 fill-white" />
                  <span>Book Online ({formattedPrice})</span>
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 px-4 bg-[#25D366]/15 hover:bg-[#25D366]/25 text-emerald-950 border border-emerald-300 rounded-full font-extrabold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 fill-[#25D366] text-[#25D366]" />
                  <span>WhatsApp Query (+8801713880032)</span>
                </a>
              </div>
            </div>

            {/* Package 2: ৳6,200 Dhaka – Char Montaz – Char Hare – Dhaka (3N/2D Launch Cabin) */}
            <div className="bg-gradient-to-br from-olive-900 via-nature-900 to-olive-800 text-white rounded-[26px] p-5 sm:p-6 border-2 border-campfire shadow-float flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-campfire text-white text-[10px] font-extrabold uppercase tracking-[0.14em] shadow-sm">
                    Package 2 &bull; ঢাকা লঞ্চ কেবিন সহ
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-sand-100 text-[11px] font-bold">
                    ৩ রাত ২ দিন
                  </span>
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-extrabold text-white leading-snug">
                  {DHAKA_WEEKEND_PACKAGE.title}
                </h3>
                <p className="text-[11px] text-campfire-sunset mt-1.5 font-semibold leading-snug">
                  🚤 বৃহঃ সন্ধ্যা ৬:০০ টা ঢাকা সদরঘাট &rarr; রবিবার সকাল ঢাকায় ফেরা
                </p>
                <div className="mt-2.5 flex items-baseline gap-1.5">
                  <span className="text-3xl font-black text-campfire-sunset">{formattedDhakaPrice}</span>
                  <span className="text-xs font-semibold text-sand-200">/ প্রতি জন</span>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {DHAKA_WEEKEND_PACKAGE.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2 text-xs text-sand-100 font-medium leading-snug">
                      <CheckCircle2 className="w-4 h-4 text-[#5CE68B] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-white/15 space-y-2">
                <a
                  href={whatsappDhakaUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() =>
                    trackEvent('book_dhaka_6200_whatsapp_click', {
                      package: 'dhaka_char_hare_3n2d_cabin',
                      value: 6200,
                      currency: 'BDT',
                    })
                  }
                  className="w-full py-3.5 px-4 bg-[#25D366] hover:bg-[#20ba59] text-emerald-950 rounded-full font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95"
                >
                  <MessageCircle className="w-4 h-4 fill-emerald-950" />
                  <span>Book on WhatsApp ({formattedDhakaPrice})</span>
                </a>
                <p className="text-center text-[11px] text-sand-200/80">
                  ঢাকা ↔ চরমোন্তাজ লঞ্চ কেবিন, ডিনার ও সকালের নাস্তা সহ
                </p>
              </div>
            </div>

            {/* Package 3: 16 December Victory Day Special (3D/2N — 7 Meals) */}
            <div className="bg-sand-50 rounded-[26px] p-5 sm:p-6 border-2 border-olive-700 shadow-card hover:shadow-float transition-all flex flex-col justify-between relative">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-olive-800 text-white text-[10px] font-extrabold uppercase tracking-[0.14em]">
                    🇧🇩 ১৬ই ডিসেম্বর স্পেশাল
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-terracotta-100 text-terracotta-900 text-[11px] font-extrabold">
                    ৩ দিন ২ রাত
                  </span>
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-extrabold text-nature-950 leading-snug">
                  {VICTORY_DAY_PACKAGE.title}
                </h3>
                <p className="text-[11px] text-olive-700 mt-1 font-bold">
                  ৭ বেলার রাজকীয় খাবার • ঝুলন্ত ব্রিজ • ফানুস • মিনি সুন্দরবন • টাইগার দ্বীপ
                </p>
                <ul className="mt-4 space-y-2.5">
                  {VICTORY_DAY_PACKAGE.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2 text-xs text-stone-700 font-medium leading-snug">
                      <CheckCircle2 className="w-4 h-4 text-olive-700 shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-sand-200 space-y-2">
                <a
                  href={whatsappVictoryUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() =>
                    trackEvent('book_16dec_package_whatsapp_click', {
                      package: 'victory_day_16dec_3d2n',
                    })
                  }
                  className="w-full py-3 px-4 bg-[#25D366] hover:bg-[#20ba59] text-emerald-950 rounded-full font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-md transition-transform active:scale-95"
                >
                  <MessageCircle className="w-4 h-4 fill-emerald-950" />
                  <span>Book 16 Dec Batch on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setShowVictoryDetails((v) => !v)}
                  className="w-full py-2.5 px-3 bg-sand-100 hover:bg-sand-200 text-nature-950 border border-sand-300 rounded-full font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>
                    {showVictoryDetails
                      ? '১৬ই ডিসেম্বরের বিস্তারিত লুকান'
                      : '৩ দিন ২ রাতের সম্পূর্ণ সূচি ও ৭ বেলার মেনু দেখুন'}
                  </span>
                  {showVictoryDetails ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Expandable Full 16 December (3D/2N) Itinerary & 7-Meal Menu Drawer */}
          {showVictoryDetails && (
            <div className="bg-sand-50 rounded-[28px] p-5 sm:p-8 border-2 border-olive-700 shadow-float space-y-6 animate-in fade-in duration-200">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sand-200 pb-4">
                <div>
                  <span className="text-xs font-extrabold text-olive-700 uppercase tracking-wider">
                    🇧🇩 ১৬ই ডিসেম্বর বিজয় দিবস স্পেশাল — সম্পূর্ণ বিস্তারিত
                  </span>
                  <h3 className="font-serif text-lg sm:text-2xl font-extrabold text-nature-950 mt-0.5">
                    সোনারচর ও চর হেয়ার (৩ দিন ২ রাত) অ্যাডভেঞ্চার ও বিচ ক্যাম্পিং ট্যুর
                  </h3>
                  <p className="text-xs text-stone-600 mt-1">{VICTORY_DAY_PACKAGE.route_summary}</p>
                </div>
                <a
                  href={whatsappVictoryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 bg-[#25D366] hover:bg-[#20ba59] text-emerald-950 rounded-full font-black text-xs flex items-center gap-1.5 shadow-sm shrink-0"
                >
                  <MessageCircle className="w-4 h-4 fill-emerald-950" />
                  <span>সিট বুক করুন (WhatsApp)</span>
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {VICTORY_DAY_PACKAGE.days.map((d) => (
                  <div
                    key={d.day}
                    className="bg-sand-100/80 rounded-2xl p-4 border border-sand-300 space-y-2.5"
                  >
                    <h4 className="font-extrabold text-sm text-nature-950 border-b border-sand-300/70 pb-2">
                      {d.day}
                    </h4>
                    <ul className="space-y-2">
                      {d.points.map((pt) => (
                        <li key={pt} className="text-xs text-stone-700 leading-relaxed flex items-start gap-1.5">
                          <span className="text-campfire font-bold">•</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="bg-nature-100/70 rounded-2xl p-4 sm:p-5 border border-nature-200 space-y-2">
                <h4 className="font-extrabold text-sm text-nature-950 flex items-center gap-1.5">
                  <Utensils className="w-4 h-4 text-campfire" />
                  <span>🍽️ ৭ বেলার রাজকীয় খাবারের মেনু</span>
                </h4>
                <ul className="space-y-1.5">
                  {VICTORY_DAY_PACKAGE.seven_meals.map((m) => (
                    <li key={m} className="text-xs sm:text-sm text-nature-950 leading-relaxed">
                      • {m}
                    </li>
                  ))}
                </ul>
                <p className="text-[11px] text-stone-600 pt-2 border-t border-nature-200">
                  📌 দ্রষ্টব্য: আবহাওয়া ও জোয়ার-ভাটার ওপর ভিত্তি করে সময়সূচিতে সামান্য পরিবর্তন হতে পারে। দ্বীপের পরিবেশ রক্ষায় নীরব ও ইকো-ট্যুরিজম নিয়মাবলি মেনে চলা সবার জন্য বাধ্যতামূলক।
                </p>
              </div>
            </div>
          )}
        </div>

        {/* 2.5 Authentic Char Hare Photo Gallery & Island Map Showcase */}
        <div className="mb-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.2em] text-campfire">
                <Camera className="w-3.5 h-3.5" />
                <span>REAL PHOTOGRAPHY &amp; ISLAND MAP • চর হেয়ারের বাস্তব ছবি ও ম্যাপ</span>
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-nature-950 mt-1">
                Real Views of Char Hare Island &amp; Official Map
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setMapModalOpen(true)}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-olive-800 hover:bg-olive-900 text-white text-xs font-bold shadow-sm transition-colors"
            >
              <MapIcon className="w-3.5 h-3.5 text-campfire-sunset" />
              <span>View Full Char Hare Map</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left 8 cols: 6 Real Char Hare Photos Grid */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              {realGallery.map((photo) => (
                <div
                  key={photo.src}
                  className="group relative rounded-[22px] overflow-hidden bg-olive-900 border border-sand-300 shadow-card aspect-[4/3]"
                >
                  <img
                    src={photo.src}
                    alt={`${photo.title} — ${photo.bn}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1D2419]/85 via-transparent to-transparent" />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-sand-50/90 backdrop-blur-sm text-nature-950 text-[10px] font-extrabold">
                    {photo.tag}
                  </span>
                  <div className="absolute bottom-2.5 left-3 right-3">
                    <div className="text-xs font-extrabold text-white leading-tight drop-shadow">
                      {photo.title}
                    </div>
                    <div className="text-[10px] text-sand-200 leading-tight mt-0.5 line-clamp-1">
                      {photo.bn}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right 4 cols: Interactive Char Hare Island Map Card */}
            <div className="lg:col-span-4 bg-sand-50 rounded-[26px] p-4 sm:p-5 border border-sand-300 shadow-card flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-campfire block">
                      ISLAND TOPOGRAPHY
                    </span>
                    <h3 className="font-serif text-lg font-extrabold text-nature-950">
                      Char Hare Official Map
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMapModalOpen(true)}
                    className="p-2 rounded-full bg-sand-200 hover:bg-campfire hover:text-white text-nature-950 transition-colors"
                    title="Open full-resolution map"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setMapModalOpen(true)}
                  className="block w-full rounded-2xl overflow-hidden border border-sand-300 bg-white shadow-inner group relative"
                >
                  <img
                    src="/images/real/char-hare-map.png"
                    alt="Char Hare Island Official Mouza Map"
                    className="w-full h-52 sm:h-56 object-contain bg-white group-hover:scale-105 transition-transform duration-500 p-1"
                    loading="lazy"
                  />
                  <span className="absolute bottom-2.5 right-2.5 px-3 py-1 rounded-full bg-olive-800/90 text-white text-[10px] font-bold shadow-md">
                    Tap to Enlarge
                  </span>
                </button>
              </div>

              <div className="mt-4 pt-3 border-t border-sand-200 text-xs text-stone-600 flex items-center justify-between gap-2">
                <span>চর হেয়ার দ্বীপের সীমানা ও ভৌগোলিক মানচিত্র</span>
                <button
                  type="button"
                  onClick={() => setMapModalOpen(true)}
                  className="font-extrabold text-campfire hover:text-campfire-hover whitespace-nowrap"
                >
                  Open Map &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Before / After Escape Contrast Strip (City Burnout vs. Island Peace) */}
        <div className="mb-12">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.22em] text-campfire">
              WEEKEND RESET • শহর থেকে নির্জন দ্বীপে
            </span>
            <h2 className="font-serif text-xl sm:text-3xl font-extrabold text-nature-950 mt-1">
              Trade City Traffic for Starry Sea Breezes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* BEFORE: Dhaka City Chaos */}
            <div className="bg-[#FDF8F2] rounded-[28px] p-5 sm:p-6 border border-terracotta-200/80 shadow-card">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-serif text-xl font-extrabold text-nature-950">Before</h3>
                  <p className="text-xs text-stone-500 font-medium">Unfocused &amp; City Burnout</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-terracotta-100 text-terracotta-900 text-[11px] font-bold">
                  Thursday 5 PM
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-white border border-terracotta-200/60 flex items-center gap-3 mb-4 shadow-sm">
                <div className="w-9 h-9 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-extrabold text-nature-950">
                    High Stress &amp; Screen Fatigue
                  </div>
                  <div className="text-[11px] text-stone-500">
                    যানজট, কোলাহল আর সপ্তাহজুড়ে কাজের ক্লান্তি
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/80 border border-sand-200 text-xs">
                  <span className="flex items-center gap-2 font-semibold text-stone-700">
                    <Clock className="w-4 h-4 text-campfire" />
                    Daily Traffic &amp; Noise
                  </span>
                  <span className="font-extrabold text-rose-700">3h 40m</span>
                </div>
                <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/80 border border-sand-200 text-xs">
                  <span className="flex items-center gap-2 font-semibold text-stone-700">
                    <Zap className="w-4 h-4 text-amber-600" />
                    Energy Level
                  </span>
                  <span className="font-extrabold text-stone-700">35%</span>
                </div>
              </div>
            </div>

            {/* AFTER: Char Hare Island Calm */}
            <div className="bg-[#F0F7F2] rounded-[28px] p-5 sm:p-6 border border-nature-200 shadow-card">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-serif text-xl font-extrabold text-nature-950">After</h3>
                  <p className="text-xs text-olive-700 font-medium">Char Hare &amp; Shonar Char Reset</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-nature-100 text-nature-900 text-[11px] font-bold">
                  Island Weekend
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-white border border-nature-200 flex items-center gap-3 mb-4 shadow-sm">
                <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-extrabold text-nature-950">
                    Deep Coastal Peace &amp; Refreshed Mind
                  </div>
                  <div className="text-[11px] text-olive-700">
                    লাল কাঁকড়ার সৈকত, সাগরের ঢেউ, BBQ আর তারার নিচে তাঁবু
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/85 border border-nature-200/80 text-xs">
                  <span className="flex items-center gap-2 font-semibold text-stone-700">
                    <Waves className="w-4 h-4 text-nature-800" />
                    Pure Beach &amp; Mangrove Time
                  </span>
                  <span className="font-extrabold text-nature-900">100% Off-Grid</span>
                </div>
                <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/85 border border-nature-200/80 text-xs">
                  <span className="flex items-center gap-2 font-semibold text-stone-700">
                    <Zap className="w-4 h-4 text-emerald-600" />
                    Energy Level
                  </span>
                  <span className="font-extrabold text-emerald-700">96%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left Column (2 spans): Itinerary + Royal Menu */}
          <div className="lg:col-span-2 space-y-8">
            {/* 1. Itinerary Timeline */}
            <div className="bg-sand-50 rounded-[28px] p-5 sm:p-8 border border-sand-300 shadow-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-2xl bg-nature-100 text-olive-800 flex items-center justify-center shrink-0">
                  <Navigation className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-extrabold text-nature-950">
                    🗺️ ভ্রমণসূচি (2-Day Adventure Itinerary)
                  </h3>
                  <p className="text-xs text-stone-500">
                    চরমোন্তাজ লঞ্চঘাট থেকে শুরু হয়ে সোনারচর ও চর হেয়ার ঘুরে পরদিন সকাল ১১:০০ টায় প্রত্যাবর্তন
                  </p>
                </div>
              </div>

              <div className="relative pl-6 sm:pl-8 space-y-5 before:content-[''] before:absolute before:left-[11px] sm:before:left-[15px] before:top-2 before:bottom-2 before:w-0.5 before:bg-sand-300">
                {WINTER_ECO_TOUR.itinerary.map((item) => (
                  <div key={item.step} className="relative">
                    {/* Timeline Node */}
                    <div className="absolute -left-6 sm:-left-8 top-0.5 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-olive-800 text-white text-[11px] sm:text-xs font-extrabold flex items-center justify-center ring-4 ring-sand-50 shadow-sm">
                      {item.step}
                    </div>

                    <div className="bg-white/80 hover:bg-white transition-colors rounded-2xl p-4 border border-sand-200">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="px-2.5 py-0.5 rounded-full bg-terracotta-100 text-terracotta-900 text-[10px] font-extrabold uppercase tracking-wider">
                          {item.day}
                        </span>
                        <h4 className="font-extrabold text-sm sm:text-base text-nature-950">
                          {item.title}
                        </h4>
                      </div>
                      <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Royal 5-Stage Meal Plan */}
            <div className="bg-sand-50 rounded-[28px] p-5 sm:p-8 border border-sand-300 shadow-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-2xl bg-terracotta-100 text-campfire flex items-center justify-center shrink-0">
                  <Utensils className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-extrabold text-nature-950">
                    🍽️ রাজকীয় খাবারের মেনু (All 5 Meals Included)
                  </h3>
                  <p className="text-xs text-stone-500">
                    ১টি স্ন্যাকস, ১টি প্রিমিয়াম বারবিকিউ, ২টি প্রধান খাবার ও ১টি রাজকীয় নাস্তা — সব প্যাকেজের অন্তর্ভুক্ত
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WINTER_ECO_TOUR.royal_menu.map((course, index) => (
                  <div
                    key={course.slot}
                    className={`rounded-2xl p-4 border ${
                      index === 1
                        ? 'sm:col-span-2 bg-gradient-to-br from-nature-100/70 to-sand-50 border-nature-200'
                        : 'bg-white/80 border-sand-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-extrabold text-sm text-nature-950">
                        {course.slot}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 bg-sand-50 px-2.5 py-0.5 rounded-full border border-sand-300">
                        {course.en_slot}
                      </span>
                    </div>
                    <ul className="space-y-1.5">
                      {course.items.map((food) => (
                        <li
                          key={food}
                          className="text-xs sm:text-sm text-stone-700 flex items-start gap-2"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-olive-700 shrink-0 mt-0.5" />
                          <span>{food}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (1 span, sticky): Pricing, Inclusions, Packing Notice & Contacts */}
          <div className="lg:col-span-1 space-y-6 lg:sticky lg:top-32">
            {/* Pricing & Booking Card */}
            <div className="bg-sand-50 rounded-[28px] overflow-hidden border-2 border-olive-800 shadow-float">
              {/* Visual Creative Poster Strip (Real Char Hare Beach Tents) */}
              <div className="relative h-44 w-full overflow-hidden bg-olive-900">
                <img
                  src="/images/real/char-hare-7.jpg"
                  alt="Shonar Char & Char Hare Winter Eco-Tour Real Beach Tents"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-nature-950/90 via-nature-950/30 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-campfire-sunset block">
                      💰 অল-ইনক্লুসিভ প্যাকেজ মূল্য
                    </span>
                    <div className="text-2xl sm:text-3xl font-black text-white leading-tight">
                      {formattedPrice}
                      <span className="text-xs font-semibold text-sand-200 ml-1">
                        / প্রতি জন
                      </span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500 text-emerald-950 text-[10px] font-black uppercase">
                    Trawler + 5 Meals
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                {/* Inclusions */}
                <div>
                  <h4 className="text-xs font-extrabold text-stone-500 uppercase tracking-wider mb-3">
                    প্যাকেজে যা যা থাকছে (What&apos;s Included)
                  </h4>
                  <ul className="space-y-2.5">
                    {WINTER_ECO_TOUR.inclusions.map((inc) => (
                      <li
                        key={inc}
                        className="flex items-start gap-2 text-xs sm:text-sm text-stone-800 font-medium leading-snug"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Primary Book Button */}
                <button
                  onClick={() => {
                    trackEvent('book_tour_click', { source: 'winter_ecotour_card', value: 2500, currency: 'BDT' });
                    onBookTour();
                  }}
                  className="w-full py-3.5 bg-campfire hover:bg-campfire-hover text-white rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-98"
                >
                  <Flame className="w-4 h-4 fill-white" />
                  <span>Book Winter Eco-Tour ({formattedPrice})</span>
                </button>

                {/* Dual Official Contacts */}
                <div className="pt-4 border-t border-sand-200 space-y-3">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-stone-500">
                    📞 বুকিং ও যেকোনো তথ্যের জন্য যোগাযোগ
                  </div>

                  {/* 1. WhatsApp Business */}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full p-3 rounded-2xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-emerald-300 flex items-center justify-between gap-2 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-[#25D366] text-emerald-950 flex items-center justify-center shrink-0">
                        <MessageCircle className="w-5 h-5 fill-emerald-950" />
                      </div>
                      <div>
                        <div className="text-[11px] font-bold text-emerald-900">
                          WhatsApp Business (Booking &amp; Queries)
                        </div>
                        <div className="text-sm font-black text-emerald-950">
                          +8801713880032
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-extrabold uppercase bg-[#25D366] text-emerald-950 px-2 py-1 rounded-lg shrink-0">
                      Chat
                    </span>
                  </a>

                  {/* 2. Local Guide Aiub Khan */}
                  <a
                    href="tel:+8801719368178"
                    className="w-full p-3 rounded-2xl bg-sand-100 hover:bg-sand-200 border border-sand-300 flex items-center justify-between gap-2 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-nature-900 text-white flex items-center justify-center shrink-0">
                        <UserCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-[11px] font-bold text-stone-600">
                          Local Guide Aiub Khan (Any Queries)
                        </div>
                        <div className="text-sm font-black text-nature-950">
                          01719368178
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-extrabold uppercase bg-nature-900 text-white px-2 py-1 rounded-lg flex items-center gap-1 shrink-0">
                      <PhoneCall className="w-3 h-3" />
                      Call
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* Packing & Off-Grid Solar Power Advisory */}
            <div className="bg-amber-50 rounded-3xl p-5 border border-amber-200 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-amber-950 font-extrabold text-sm">
                <Backpack className="w-5 h-5 text-amber-700 shrink-0" />
                <span>🎒 সাথে কী কী নিয়ে আসবেন (জরুরি)</span>
              </div>

              <div className="p-3 rounded-xl bg-white/80 border border-amber-200/80 flex items-start gap-2.5 text-xs text-amber-950 font-semibold leading-relaxed">
                <Sun className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>{WINTER_ECO_TOUR.packing_notice}</span>
              </div>

              <ul className="space-y-1.5">
                {WINTER_ECO_TOUR.packing_items.map((item) => (
                  <li
                    key={item}
                    className="text-xs text-amber-950 flex items-center gap-2 font-medium"
                  >
                    <ShieldAlert className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Resolution Char Hare Map Lightbox Modal */}
      {mapModalOpen && (
        <div
          onClick={() => setMapModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-sand-50 rounded-[28px] max-w-5xl w-full max-h-[90vh] overflow-y-auto p-4 sm:p-6 shadow-2xl border border-sand-300 relative animate-in fade-in zoom-in-95 duration-200"
          >
            <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-sand-200">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-campfire block">
                  OFFICIAL ISLAND MAP
                </span>
                <h3 className="font-serif text-lg sm:text-xl font-extrabold text-nature-950">
                  Char Hare (চর হেয়ার) Topographic &amp; Boundary Map
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setMapModalOpen(false)}
                className="p-2 rounded-full bg-sand-200 hover:bg-sand-300 text-nature-950 transition-colors"
                aria-label="Close map"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="rounded-2xl overflow-hidden bg-white border border-sand-300">
              <img
                src="/images/real/char-hare-map.png"
                alt="Full Resolution Char Hare Map"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
