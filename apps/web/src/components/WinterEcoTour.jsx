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
import { Tilt3DCard } from './Tilt3DCard';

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
        {/* 1. 3D Explorer Diorama Stage (Exact Tactile 3D Isometric Miniature Layout) */}
        <div className="relative rounded-[32px] sm:rounded-[40px] overflow-hidden bg-gradient-to-b from-[#F6E9D3] via-[#F2E3C9] to-[#F3ECE1] border border-white/90 border-b-[6px] border-b-[#D5C2A3] shadow-[inset_0_2px_0_rgba(255,255,255,0.95),0_28px_60px_-16px_rgba(45,33,20,0.22)] mb-12 p-4 sm:p-7 lg:p-9">
          {/* Top Row: Greeting + 3D Ticket Pass (Left) & 3D Olive Weather Widget (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start mb-6">
            {/* Left 8 cols: Explorer Greeting + 3D ISLAND PASS Ticket */}
            <div className="lg:col-span-8 space-y-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.22em] text-campfire">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>HELLO, EXPLORER 👋 • READY FOR YOUR NEXT ISLAND ADVENTURE?</span>
                </div>
                <h1 className="font-serif text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-nature-950 leading-tight mt-1">
                  {WINTER_ECO_TOUR.title} 🏕️✨
                </h1>
                <p className="text-xs sm:text-sm text-stone-600 font-medium mt-1">
                  {WINTER_ECO_TOUR.en_title} &bull; {WINTER_ECO_TOUR.duration}
                </p>
              </div>

              {/* 3D Tactile Ticket-Style ISLAND PASS */}
              <Tilt3DCard
                maxTilt={4}
                className="card-3d-widget rounded-[24px] overflow-hidden flex items-stretch max-w-lg"
              >
                <div className="p-4 sm:p-5 flex-1">
                  <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-campfire">
                    ISLAND PASS
                  </div>
                  <div className="font-serif font-extrabold text-xl sm:text-2xl text-nature-950 leading-tight mt-0.5">
                    Char Hare &amp; Shonar Char
                  </div>
                  <div className="text-xs text-stone-500 font-semibold">
                    Rangabali, Patuakhali • Bangladesh
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-sand-300/70 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-bold text-stone-700">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-campfire" />
                      2D/1N • 3N/2D
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Tent className="w-3.5 h-3.5 text-olive-700" />
                      Beach Camp
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <UserCheck className="w-3.5 h-3.5 text-olive-700" />
                      Guide Included
                    </span>
                  </div>
                </div>
                {/* Golden Terracotta Ticket Stub with Barcode */}
                <div className="w-28 sm:w-32 bg-gradient-to-b from-[#E5A94C] via-[#C97837] to-[#8C451C] text-white p-3.5 flex flex-col items-center justify-between text-center border-l-2 border-dashed border-[#FAF5EC] shrink-0">
                  <span className="text-[9px] font-black uppercase tracking-[0.18em] text-white/90">
                    ALL-INCLUSIVE
                  </span>
                  <div>
                    <div className="text-xl sm:text-2xl font-black leading-none drop-shadow-sm">
                      {formattedPrice}
                    </div>
                    <div className="text-[10px] font-semibold text-white/90 mt-0.5">/ person</div>
                  </div>
                  <div className="w-full h-4 flex items-center justify-center gap-[2px] opacity-85" aria-hidden="true">
                    <span className="w-[2px] h-full bg-[#2A170B]" />
                    <span className="w-[1px] h-full bg-[#2A170B]" />
                    <span className="w-[3px] h-full bg-[#2A170B]" />
                    <span className="w-[1px] h-full bg-[#2A170B]" />
                    <span className="w-[2px] h-full bg-[#2A170B]" />
                    <span className="w-[2px] h-full bg-[#2A170B]" />
                    <span className="w-[1px] h-full bg-[#2A170B]" />
                    <span className="w-[3px] h-full bg-[#2A170B]" />
                    <span className="w-[1px] h-full bg-[#2A170B]" />
                    <span className="w-[2px] h-full bg-[#2A170B]" />
                  </div>
                </div>
              </Tilt3DCard>
            </div>

            {/* Right 4 cols: 3D Embossed Olive-Moss Weather Widget */}
            <Tilt3DCard
              maxTilt={5}
              className="lg:col-span-4 card-3d-olive rounded-[26px] p-4 sm:p-5 text-sand-50"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-campfire-sunset/20 border border-campfire-sunset/40 flex items-center justify-center text-campfire-sunset shadow-inner">
                    <Sun className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-black leading-none text-white">24°C</div>
                    <div className="text-xs text-sand-200 font-semibold mt-0.5">
                      Sunny • Calm Winter Sea
                    </div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-campfire-sunset/20 text-campfire-sunset text-[10px] font-extrabold uppercase tracking-wider border border-campfire-sunset/30">
                  Nov–Mar
                </span>
              </div>
              <div className="mt-4 pt-3 border-t border-white/15 grid grid-cols-4 gap-2 text-center text-[11px]">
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
                    <Moon className="w-3 h-3 text-campfire-sunset" />
                    19°
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </div>

          {/* Center 3D Isometric Miniature Diorama + Right Floating 3D Map & Top Experiences */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left 8 cols: 3D Isometric Miniature Char Hare Island Diorama */}
            <div className="lg:col-span-8 relative">
              <Tilt3DCard
                maxTilt={3.5}
                glare={false}
                className="relative rounded-[30px] overflow-hidden shadow-[0_30px_60px_-20px_rgba(68,46,20,0.35)] border border-white/70 bg-[#F2E2C4]"
              >
                <img
                  src="/images/char-hare-3d-diorama.jpg"
                  alt="3D Isometric Miniature Diorama of Char Hare Island — Tents, Campfire, Hanging Bridge, Trawler & Red Crabs"
                  className="w-full h-auto object-cover block"
                />

                {/* Floating 3D Best Time to Visit Badge on Bottom-Left Rim */}
                <div className="hidden sm:block absolute bottom-4 left-4 card-3d-widget rounded-2xl p-3.5 max-w-[230px] animate-float-slow">
                  <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-campfire">
                    Best Time to Visit
                  </div>
                  <div className="font-serif font-extrabold text-base text-nature-950 mt-0.5">
                    November – March
                  </div>
                  <p className="text-[11px] text-stone-700 mt-0.5 leading-snug">
                    Calm winter sea, red crabs &amp; starry beach camping.
                  </p>
                </div>
              </Tilt3DCard>

              {/* Route Trail 3D Pills Below Diorama */}
              <div className="mt-4 flex flex-wrap items-center gap-1.5 sm:gap-2">
                {WINTER_ECO_TOUR.route_stops.map((stop, idx) => (
                  <React.Fragment key={stop}>
                    <span className="px-3 py-1.5 rounded-full btn-3d-ivory text-nature-950 text-[11px] sm:text-xs font-extrabold">
                      {stop}
                    </span>
                    {idx < WINTER_ECO_TOUR.route_stops.length - 1 && (
                      <span className="text-campfire font-black text-xs">&rarr;</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Right 4 cols: Stacked 3D Floating Map Card + 3D Top Experiences Card */}
            <div className="lg:col-span-4 space-y-5">
              {/* 3D Miniature Char Hare Route Map Card */}
              <Tilt3DCard
                maxTilt={5}
                className="card-3d-widget rounded-[26px] p-3.5 sm:p-4"
              >
                <div className="flex items-center justify-between px-1 mb-2.5">
                  <span className="font-serif font-extrabold text-sm sm:text-base text-nature-950 flex items-center gap-1.5">
                    <MapIcon className="w-4 h-4 text-campfire" />
                    <span>Char Hare Island</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setMapModalOpen(true)}
                    className="text-[11px] font-extrabold text-campfire hover:underline"
                  >
                    Zoom
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setMapModalOpen(true)}
                  className="group relative block w-full aspect-[4/3] rounded-2xl overflow-hidden border border-sand-300 bg-[#B6CEC4] shadow-inner"
                >
                  <img
                    src="/images/char-hare-3d-map.jpg"
                    alt="3D Miniature Route Map of Char Hare Island"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-2.5 right-2.5 px-3.5 py-1.5 rounded-full btn-3d-ivory text-nature-950 text-[11px] font-extrabold flex items-center gap-1">
                    <span>Explore Map</span>
                    <Navigation className="w-3 h-3 text-campfire" />
                  </span>
                </button>
              </Tilt3DCard>

              {/* 3D Top Experiences Mini-List Card (Exact Reference Style) */}
              <Tilt3DCard
                maxTilt={5}
                className="card-3d-widget rounded-[26px] p-4"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-serif font-extrabold text-sm sm:text-base text-nature-950">
                    Top Experiences
                  </h3>
                  <a
                    href="#regional-guide"
                    className="text-[11px] font-bold text-campfire hover:underline"
                  >
                    View all
                  </a>
                </div>
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3 p-2 rounded-2xl bg-white/80 border border-sand-200 shadow-sm">
                    <img
                      src="/images/real/char-hare-5.jpg"
                      alt="Hanging Bridge Trail"
                      className="w-12 h-12 rounded-xl object-cover shrink-0 shadow-sm"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-extrabold text-nature-950 truncate">
                        Hanging Bridge Trail
                      </div>
                      <div className="text-[11px] text-stone-500">Mangrove Forest • 1–2 hrs</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-2 rounded-2xl bg-white/80 border border-sand-200 shadow-sm">
                    <img
                      src="/images/real/char-hare-7.jpg"
                      alt="Beach Camping & BBQ"
                      className="w-12 h-12 rounded-xl object-cover shrink-0 shadow-sm"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-extrabold text-nature-950 truncate">
                        Beach Tent &amp; BBQ
                      </div>
                      <div className="text-[11px] text-stone-500">Sunset &amp; Campfire • Overnight</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-2 rounded-2xl bg-white/80 border border-sand-200 shadow-sm">
                    <img
                      src="/images/real/char-hare-3.jpg"
                      alt="Mini Sundarbans Boating"
                      className="w-12 h-12 rounded-xl object-cover shrink-0 shadow-sm"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-extrabold text-nature-950 truncate">
                        Mini Sundarbans Cruise
                      </div>
                      <div className="text-[11px] text-stone-500">Shonar Char Deer • 3–4 hrs</div>
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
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

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {/* Package 1: ৳2,500 Char Montaz to Char Montaz (2D/1N) — 3D Tactile Card */}
            <Tilt3DCard
              maxTilt={5}
              className="card-3d rounded-[28px] p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-nature-100 text-nature-900 text-[10px] font-extrabold uppercase tracking-[0.14em] border border-nature-200">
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
              <div className="mt-6 pt-4 border-t border-sand-200 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('book_tour_click', { source: 'package_2500_card', value: 2500, currency: 'BDT' });
                    onBookTour();
                  }}
                  className="w-full py-3 px-4 btn-3d-terracotta text-white rounded-full font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5"
                >
                  <Flame className="w-4 h-4 fill-white" />
                  <span>Book Online ({formattedPrice})</span>
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 px-4 btn-3d-ivory text-emerald-950 rounded-full font-extrabold text-xs flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4 fill-[#25D366] text-[#25D366]" />
                  <span>WhatsApp Query (+8801713880032)</span>
                </a>
              </div>
            </Tilt3DCard>

            {/* Package 2: ৳6,200 Dhaka – Char Montaz – Char Hare – Dhaka (3N/2D Launch Cabin) — 3D Olive Featured Card */}
            <Tilt3DCard
              maxTilt={5}
              className="card-3d-olive text-white rounded-[28px] p-5 sm:p-6 flex flex-col justify-between ring-2 ring-campfire/70"
            >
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
              <div className="mt-6 pt-4 border-t border-white/15 space-y-2.5">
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
                  className="w-full py-3.5 px-4 btn-3d-whatsapp text-emerald-950 rounded-full font-black text-xs sm:text-sm flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 fill-emerald-950" />
                  <span>Book on WhatsApp ({formattedDhakaPrice})</span>
                </a>
                <p className="text-center text-[11px] text-sand-200/80">
                  ঢাকা ↔ চরমোন্তাজ লঞ্চ কেবিন, ডিনার ও সকালের নাস্তা সহ
                </p>
              </div>
            </Tilt3DCard>

            {/* Package 3: 16 December Victory Day Special (3D/2N — 7 Meals) — 3D Tactile Card */}
            <Tilt3DCard
              maxTilt={5}
              className="card-3d rounded-[28px] p-5 sm:p-6 flex flex-col justify-between relative ring-2 ring-olive-700/40"
            >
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

              <div className="mt-6 pt-4 border-t border-sand-200 space-y-2.5">
                <a
                  href={whatsappVictoryUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() =>
                    trackEvent('book_16dec_package_whatsapp_click', {
                      package: 'victory_day_16dec_3d2n',
                    })
                  }
                  className="w-full py-3 px-4 btn-3d-whatsapp text-emerald-950 rounded-full font-black text-xs sm:text-sm flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4 fill-emerald-950" />
                  <span>Book 16 Dec Batch on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setShowVictoryDetails((v) => !v)}
                  className="w-full py-2.5 px-3 btn-3d-ivory text-nature-950 rounded-full font-bold text-xs flex items-center justify-center gap-1.5"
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
            </Tilt3DCard>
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

            {/* Right 4 cols: Interactive 3D Char Hare Island Map Card */}
            <Tilt3DCard
              maxTilt={5}
              className="lg:col-span-4 card-3d rounded-[28px] p-4 sm:p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-campfire block">
                      3D ISLAND ROUTE MAP
                    </span>
                    <h3 className="font-serif text-lg font-extrabold text-nature-950">
                      Char Hare 3D Map
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMapModalOpen(true)}
                    className="p-2 rounded-full btn-3d-ivory text-nature-950"
                    title="Open full-resolution map"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setMapModalOpen(true)}
                  className="block w-full rounded-2xl overflow-hidden border border-sand-300 bg-[#B6CEC4] shadow-inner group relative"
                >
                  <img
                    src="/images/char-hare-3d-map.jpg"
                    alt="3D Miniature Route Map of Char Hare Island"
                    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute bottom-2.5 right-2.5 px-3.5 py-1.5 rounded-full btn-3d-ivory text-nature-950 text-[10px] font-extrabold">
                    Explore Map &rarr;
                  </span>
                </button>
              </div>

              <div className="mt-4 pt-3 border-t border-sand-200 text-xs text-stone-600 flex items-center justify-between gap-2">
                <span>চর হেয়ার দ্বীপের ৩ডি রুট ও টপোগ্রাফিক ম্যাপ</span>
                <button
                  type="button"
                  onClick={() => setMapModalOpen(true)}
                  className="font-extrabold text-campfire hover:text-campfire-hover whitespace-nowrap"
                >
                  Official Map &rarr;
                </button>
              </div>
            </Tilt3DCard>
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {/* BEFORE: Dhaka City Chaos — 3D Tactile Card */}
            <Tilt3DCard
              maxTilt={4}
              className="bg-gradient-to-b from-[#FFFBF5] to-[#F7ECE0] rounded-[28px] p-5 sm:p-6 border border-white/85 border-b-[6px] border-b-[#DFC2A7] shadow-[inset_0_2px_0_rgba(255,255,255,0.95),0_22px_40px_-14px_rgba(45,33,20,0.2)]"
            >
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
            </Tilt3DCard>

            {/* AFTER: Char Hare Island Calm — 3D Tactile Card */}
            <Tilt3DCard
              maxTilt={4}
              className="bg-gradient-to-b from-[#F5FBF6] to-[#E6F1E9] rounded-[28px] p-5 sm:p-6 border border-white/85 border-b-[6px] border-b-[#B5CBB9] shadow-[inset_0_2px_0_rgba(255,255,255,0.95),0_22px_40px_-14px_rgba(31,43,34,0.2)]"
            >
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
            </Tilt3DCard>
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
