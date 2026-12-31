import React, { useState, useRef } from 'react';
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
  ChevronLeft,
  ChevronRight,
  Calendar,
  Tent,
  Map as MapIcon,
  Maximize2,
  X,
  Camera,
  Home,
  Users,
  Play,
  ExternalLink,
} from 'lucide-react';
import {
  WINTER_ECO_TOUR,
  DHAKA_ALL_INCLUSIVE_PACKAGE,
  DHAKA_CABIN_PACKAGE,
  DHAKA_DECK_PACKAGE,
  WOODEN_COTTAGE_ADDON,
} from '../data/seedCampsites';
import { trackEvent } from '../utils/analytics';
import { Tilt3DCard } from './Tilt3DCard';
import { SITE_CONFIG } from '../config/siteConfig';
import { useCharHareWeather } from '../hooks/useCharHareWeather';

export function WinterEcoTour({ currency = 'BDT', onBookTour }) {
  const [mapModalOpen, setMapModalOpen] = useState(false);
  const [cottageVideoOpen, setCottageVideoOpen] = useState(false);
  const [cottageSlide, setCottageSlide] = useState(0);
  const [porjotonAutoplay, setPorjotonAutoplay] = useState(false);
  const menuCarouselRef = useRef(null);
  const liveWeather = useCharHareWeather();

  // Auto-play Porjoton Booth YouTube video after user has been on the site for 5 seconds
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setPorjotonAutoplay(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const COTTAGE_VIDEO_URL = 'https://www.facebook.com/reel/1495811315986619/';
  const COTTAGE_VIDEO_EMBED = `https://www.facebook.com/plugins/video.php?height=560&href=${encodeURIComponent(
    COTTAGE_VIDEO_URL
  )}&show_text=false&width=315&t=0&autoplay=true`;

  const cottageSlides = [
    {
      src: '/images/real/cottage-exterior.jpg',
      label: 'বাইরের দৃশ্য • Exterior View',
      type: 'image',
    },
    {
      src: '/images/real/cottage-interior.jpg',
      label: 'ভেতরের রুম • Interior Room',
      type: 'image',
    },
    {
      src: '/images/real/cottage-exterior.jpg',
      label: 'ভিডিও ট্যুর • Video Tour',
      type: 'video',
    },
  ];

  const scrollMenuCarousel = (direction) => {
    const el = menuCarouselRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 255, behavior: 'smooth' });
  };

  const mealVisuals = [
    {
      image: '/images/menu/meal-1.jpg',
      badge: 'MEAL 01 • SNACKS',
      pill: 'Trawler Snacks',
      pillClass: 'bg-campfire text-white',
      borderClass: 'border-b-[#D5B594]',
    },
    {
      image: '/images/menu/meal-2.jpg',
      badge: 'MEAL 02 • LUNCH',
      pill: 'Royal Feast',
      pillClass: 'bg-olive-800 text-white',
      borderClass: 'border-b-[#AFC3AE]',
    },
    {
      image: '/images/menu/meal-3.jpg',
      badge: 'MEAL 03 • BBQ',
      pill: 'Beach BBQ Night',
      pillClass: 'bg-campfire text-white',
      borderClass: 'border-b-[#D49F82]',
    },
    {
      image: '/images/menu/meal-4.jpg?v=2',
      badge: 'MEAL 04 • DINNER',
      pill: 'Fish Curry & Rice',
      pillClass: 'bg-sand-50 text-nature-950',
      borderClass: 'border-b-[#A5BEB9]',
    },
    {
      image: '/images/menu/meal-5.jpg',
      badge: 'MEAL 05 • BREAKFAST',
      pill: 'Hilsa Khichuri',
      pillClass: 'bg-campfire-sunset text-nature-950',
      borderClass: 'border-b-[#D7BE8E]',
    },
  ];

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

  const formatMoney = (bdt) =>
    currency === 'USD' ? `$${Math.round(bdt / 118)}` : `৳${bdt.toLocaleString()}`;

  const formattedPrice = formatMoney(WINTER_ECO_TOUR.price);
  const formattedAllInclusivePrice = formatMoney(DHAKA_ALL_INCLUSIVE_PACKAGE.price);
  const formattedCabinPrice = formatMoney(DHAKA_CABIN_PACKAGE.price);
  const formattedDeckPrice = formatMoney(DHAKA_DECK_PACKAGE.price);
  const formattedCottagePrice = formatMoney(WOODEN_COTTAGE_ADDON.pricePerNight);

  const whatsappAllInclusiveUrl = `https://wa.me/8801713880032?text=${encodeURIComponent(
    `আসসালামু আলাইকুম Island Camping BD! আমি ঢাকা – চরমোন্তাজ – চর হেয়ার – ঢাকা (সবকিছু অন্তর্ভুক্ত — ৬,২০০ টাকা, লঞ্চ কেবিন + লঞ্চ ও দ্বীপের সব খাবার) প্যাকেজটি বুক করতে চাই।`
  )}`;

  const whatsappCharMontazUrl = `https://wa.me/8801713880032?text=${encodeURIComponent(
    `আসসালামু আলাইকুম Island Camping BD! আমি চরমোন্তাজ – সোনারচর – চর হেয়ার (২ দিন ১ রাত — ২,৫০০ টাকা) প্যাকেজটি সম্পর্কে জানতে ও বুক করতে চাই।`
  )}`;

  const whatsappCabinUrl = `https://wa.me/8801713880032?text=${encodeURIComponent(
    `আসসালামু আলাইকুম Island Camping BD! আমি ঢাকা – চরমোন্তাজ – চর হেয়ার – ঢাকা (২ দিন ১ রাত, আপ-ডাউন লঞ্চ কেবিন + দ্বীপের সব খাবার ও তাঁবু — ৪,৯০০ টাকা) প্যাকেজটি বুক করতে চাই।`
  )}`;

  const whatsappDeckUrl = `https://wa.me/8801713880032?text=${encodeURIComponent(
    `আসসালামু আলাইকুম Island Camping BD! আমি ঢাকা – চরমোন্তাজ – চর হেয়ার – ঢাকা (২ দিন ১ রাত, লঞ্চ ডেক + দ্বীপের সব খাবার ও তাঁবু — ৪,০০০ টাকা) প্যাকেজটি বুক করতে চাই।`
  )}`;

  const whatsappCottageUrl = `https://wa.me/8801713880032?text=${encodeURIComponent(
    `আসসালামু আলাইকুম Island Camping BD! আমি চর হেয়ারে কাঠের কটেজ (Wooden Cottage — প্রতি রাত ১,০০০ টাকা, সর্বোচ্চ ৩ জন) যোগ করে ট্যুর বুক করতে চাই।`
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
                  <span>HELLO, EXPLORER 👋 • CHAR HARE • SHONAR CHAR • CHAR MONTAZ</span>
                </div>
                <h1 className="font-serif text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-nature-950 leading-tight mt-1">
                  ঢাকা ও চরমোন্তাজ থেকে সোনারচর ও চর হেয়ার আইল্যান্ড ক্যাম্পিং! 🏕️✨
                </h1>
                <p className="text-xs sm:text-sm text-stone-600 font-semibold mt-1.5 leading-relaxed">
                  সবকিছু অন্তর্ভুক্ত ({formattedAllInclusivePrice}) &bull; ঢাকা লঞ্চ কেবিন ({formattedCabinPrice}) &bull; লঞ্চ ডেক ({formattedDeckPrice}) &bull; চরমোন্তাজ থেকে ({formattedPrice}) &bull; কাঠের কটেজ (+{formattedCottagePrice}/রাত)
                </p>
              </div>

              {/* 3D Tactile Ticket-Style ISLAND PASS */}
              <Tilt3DCard
                maxTilt={4}
                className="card-3d-widget rounded-[24px] overflow-hidden flex items-stretch max-w-lg"
              >
                <div className="p-4 sm:p-5 flex-1">
                  <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-campfire">
                    ISLAND PASS • ALL OFFICIAL PACKAGES
                  </div>
                  <div className="font-serif font-extrabold text-xl sm:text-2xl text-nature-950 leading-tight mt-0.5">
                    Char Hare &amp; Shonar Char
                  </div>
                  <div className="text-xs text-stone-500 font-semibold">
                    Dhaka ⇄ Char Montaz ⇄ Char Hare • Patuakhali
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-sand-300/70 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[11px] font-bold text-stone-700">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-campfire" />
                      ২ দিন ১ রাত (2D/1N)
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Tent className="w-3.5 h-3.5 text-olive-700" />
                      Tent / Cottage
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <UserCheck className="w-3.5 h-3.5 text-olive-700" />
                      Guide Included
                    </span>
                  </div>
                </div>
                {/* Golden Terracotta Ticket Stub with Barcode */}
                <div className="w-28 sm:w-32 bg-gradient-to-b from-[#E5A94C] via-[#C97837] to-[#8C451C] text-white p-3.5 flex flex-col items-center justify-between text-center border-l-2 border-dashed border-[#FAF5EC] shrink-0">
                  <span className="text-[9px] font-black uppercase tracking-[0.16em] text-white/90">
                    STARTS FROM
                  </span>
                  <div>
                    <div className="text-xl sm:text-2xl font-black leading-none drop-shadow-sm">
                      {formattedPrice}
                    </div>
                    <div className="text-[9px] font-bold text-white/90 mt-1">
                      Dhaka: {formattedDeckPrice}–{formattedAllInclusivePrice}
                    </div>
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

            {/* Right 4 cols: Live Real Weather Widget (Open-Meteo, dated) + Compact Emergency Packing Card */}
            <div className="lg:col-span-4 space-y-4">
              {liveWeather && (
                <Tilt3DCard
                  maxTilt={5}
                  className="card-3d-olive rounded-[26px] p-4 sm:p-5 text-sand-50"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-campfire-sunset/20 border border-campfire-sunset/40 flex items-center justify-center text-campfire-sunset shadow-inner">
                        <Sun className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-2xl sm:text-3xl font-black leading-none text-white">
                          {liveWeather.temp}°C
                        </div>
                        <div className="text-xs text-sand-200 font-semibold mt-0.5">
                          {liveWeather.label} &bull; Char Hare Live
                        </div>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-campfire-sunset/20 text-campfire-sunset text-[10px] font-extrabold uppercase tracking-wider border border-campfire-sunset/30">
                      {liveWeather.dateLabel}
                    </span>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/15 grid grid-cols-4 gap-2 text-center text-[11px]">
                    <div>
                      <div className="text-sand-300">Dawn</div>
                      <div className="font-extrabold text-white mt-0.5">
                        {liveWeather.dawn != null ? `${liveWeather.dawn}°` : '—'}
                      </div>
                    </div>
                    <div>
                      <div className="text-sand-300">Noon</div>
                      <div className="font-extrabold text-white mt-0.5">
                        {liveWeather.noon != null ? `${liveWeather.noon}°` : '—'}
                      </div>
                    </div>
                    <div>
                      <div className="text-sand-300">Sunset</div>
                      <div className="font-extrabold text-campfire-sunset mt-0.5">
                        {liveWeather.sunset != null ? `${liveWeather.sunset}°` : '—'}
                      </div>
                    </div>
                    <div>
                      <div className="text-sand-300">Night</div>
                      <div className="font-extrabold text-white mt-0.5 flex items-center justify-center gap-0.5">
                        <Moon className="w-3 h-3 text-campfire-sunset" />
                        {liveWeather.camp != null ? `${liveWeather.camp}°` : '—'}
                      </div>
                    </div>
                  </div>
                </Tilt3DCard>
              )}

              {/* Emergency / Essential Packing Advisory Card (Top-Right Hero Slot) */}
              <Tilt3DCard
                maxTilt={4}
                className="bg-gradient-to-b from-[#FFF8EE] to-[#FAEBD6] rounded-[24px] p-3.5 sm:p-4 border border-white/85 border-b-[5px] border-b-[#DEC099] shadow-[inset_0_2px_0_rgba(255,255,255,0.95),0_18px_36px_-12px_rgba(120,62,24,0.22)] space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-terracotta-900 font-extrabold text-xs">
                    <Backpack className="w-4 h-4 text-campfire shrink-0" />
                    <span>🎒 সাথে কী কী নিয়ে আসবেন (জরুরি)</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-campfire/15 text-campfire text-[9px] font-black uppercase tracking-wider shrink-0">
                    Essential
                  </span>
                </div>

                <div className="px-2.5 py-1.5 rounded-xl bg-white/80 border border-terracotta-200/70 flex items-start gap-1.5 text-[11px] text-amber-950 font-semibold leading-snug">
                  <Sun className="w-3.5 h-3.5 text-campfire shrink-0 mt-0.5" />
                  <span>{WINTER_ECO_TOUR.packing_notice}</span>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-x-2 gap-y-1">
                  {WINTER_ECO_TOUR.packing_items.map((item) => (
                    <li
                      key={item}
                      className="text-[11px] text-amber-950 flex items-start gap-1.5 font-medium leading-snug"
                    >
                      <ShieldAlert className="w-3 h-3 text-campfire shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Tilt3DCard>
            </div>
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

        {/* 2. Four Official Evergreen Packages Grid */}
        <div className="mb-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-campfire">
                Official Tour Packages • আমাদের অফিসিয়াল প্যাকেজসমূহ
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-nature-950 mt-1">
                সকল ট্যুর প্যাকেজ এক নজরে (All 4 Tour Packages)
              </h2>
            </div>
            <span className="text-xs text-stone-600 font-semibold">
              যেকোনো সুবিধাজনক সপ্তাহে বুক করুন (+8801713880032)
            </span>
          </div>

          {/* Editable Next Trips / Availability Bar (Managed from src/config/siteConfig.js) */}
          <div className="flex flex-wrap items-center gap-2.5 bg-sand-50 rounded-2xl p-3 sm:p-3.5 border border-sand-300 shadow-sm">
            <span className="px-3 py-1 rounded-full bg-olive-800 text-white text-[10px] font-extrabold uppercase tracking-[0.14em] shrink-0">
              Next Trips
            </span>
            {SITE_CONFIG.upcomingTrips.map((trip) => (
              <div
                key={trip.id}
                className="flex flex-wrap items-center gap-1.5 text-xs bg-white px-3 py-1.5 rounded-xl border border-sand-200"
              >
                <span className="font-bold text-nature-950">{trip.label}</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-extrabold">
                  {trip.status}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
            {/* Package 1 (Flagship All-Inclusive): ৳6,200 Everything Included */}
            <Tilt3DCard
              maxTilt={5}
              className="card-3d-olive text-white rounded-[28px] overflow-hidden flex flex-col justify-between ring-2 ring-campfire"
            >
              <div>
                <div className="relative h-44 w-full overflow-hidden bg-olive-900">
                  <img
                    src="/images/packages/pkg-dhaka-cabin.jpg"
                    alt="সবকিছু অন্তর্ভুক্ত — ঢাকা থেকে চর হেয়ার অল-ইনক্লুসিভ প্যাকেজ"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#232B19] via-[#232B19]/25 to-transparent" />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-campfire text-white text-[10px] font-extrabold uppercase tracking-[0.12em] shadow-md">
                      ⭐ Everything Included
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-black/50 backdrop-blur-sm text-sand-100 text-[11px] font-bold">
                      ২ দিন ১ রাত
                    </span>
                  </div>
                </div>

                <div className="p-5 pb-0">
                  <h3 className="font-serif text-lg font-extrabold text-white leading-snug">
                    {DHAKA_ALL_INCLUSIVE_PACKAGE.title}
                  </h3>
                  <p className="text-[11px] text-campfire-sunset mt-1.5 font-semibold leading-snug">
                    ✨ {DHAKA_ALL_INCLUSIVE_PACKAGE.schedule_note}
                  </p>
                  <div className="mt-3 flex items-baseline gap-1.5">
                    <span className="text-3xl font-black text-campfire-sunset">{formattedAllInclusivePrice}</span>
                    <span className="text-xs font-semibold text-sand-200">/ প্রতি জন</span>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {DHAKA_ALL_INCLUSIVE_PACKAGE.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2 text-xs text-sand-100 font-medium leading-snug">
                        <CheckCircle2 className="w-4 h-4 text-[#5CE68B] shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3.5 px-3 py-2 rounded-xl bg-white/10 border border-white/15 text-[11px] text-sand-100 leading-snug space-y-1">
                    <div>🛏️ <strong>কেবিন সুবিধা:</strong> সিঙ্গেল কেবিন ১ জন, ডাবল কেবিন ২ জন — গ্রুপ অনুযায়ী WhatsApp-এ নিশ্চিত করা হবে।</div>
                    <div className="text-campfire-sunset font-semibold">{DHAKA_ALL_INCLUSIVE_PACKAGE.launch_meal_note}</div>
                  </div>
                </div>
              </div>
              <div className="p-5 pt-4 mt-4 border-t border-white/15 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('book_tour_click', { source: 'package_6200_all_inclusive_card', value: 6200, currency: 'BDT' });
                    onBookTour('dhaka_all_inclusive', false);
                  }}
                  className="w-full py-3 px-4 btn-3d-terracotta text-white rounded-full font-extrabold text-xs sm:text-sm flex items-center justify-center"
                >
                  <span>Book Online ({formattedAllInclusivePrice})</span>
                </button>
                <a
                  href={whatsappAllInclusiveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 px-4 btn-3d-whatsapp text-emerald-950 rounded-full font-black text-xs flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4 fill-emerald-950" />
                  <span>WhatsApp Query (+8801713880032)</span>
                </a>
              </div>
            </Tilt3DCard>

            {/* Package 2: ৳4,900 Dhaka – Char Montaz – Char Hare – Dhaka (Launch Cabin, No Launch Meals) */}
            <Tilt3DCard
              maxTilt={5}
              className="card-3d rounded-[28px] overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* 2D Illustrated Header */}
                <div className="relative h-44 w-full overflow-hidden bg-sand-200">
                  <img
                    src="/images/packages/pkg-dhaka-cabin.jpg"
                    alt="কেবিনসহ লঞ্চ — ঢাকা থেকে চর হেয়ার প্যাকেজ"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#FCF8F1] via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-olive-900 text-white text-[10px] font-extrabold uppercase tracking-[0.12em] shadow-sm">
                      কেবিনসহ লঞ্চ
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-sand-50/90 text-nature-950 text-[11px] font-bold shadow-sm">
                      ২ দিন ১ রাত
                    </span>
                  </div>
                </div>

                <div className="p-5 pb-0">
                  <h3 className="font-serif text-lg font-extrabold text-nature-950 leading-snug">
                    {DHAKA_CABIN_PACKAGE.title}
                  </h3>
                  <p className="text-[11px] text-olive-700 mt-1.5 font-semibold leading-snug">
                    🚤 {DHAKA_CABIN_PACKAGE.schedule_note}
                  </p>
                  <div className="mt-3 flex items-baseline gap-1.5">
                    <span className="text-3xl font-black text-nature-950">{formattedCabinPrice}</span>
                    <span className="text-xs font-semibold text-stone-500">/ প্রতি জন</span>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {DHAKA_CABIN_PACKAGE.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2 text-xs text-stone-700 font-medium leading-snug">
                        <CheckCircle2 className="w-4 h-4 text-olive-700 shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3.5 px-3 py-2 rounded-xl bg-sand-200/70 border border-sand-300 text-[11px] text-stone-700 leading-snug space-y-1">
                    <div>🛏️ <strong>কেবিন সুবিধা:</strong> সিঙ্গেল কেবিন ১ জন, ডাবল কেবিন ২ জন — গ্রুপ অনুযায়ী WhatsApp-এ নিশ্চিত করা হবে।</div>
                    <div className="text-stone-600">{DHAKA_CABIN_PACKAGE.launch_meal_note}</div>
                  </div>
                </div>
              </div>
              <div className="p-5 pt-4 mt-4 border-t border-sand-200 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('book_tour_click', { source: 'package_4900_cabin_card', value: 4900, currency: 'BDT' });
                    onBookTour('dhaka_cabin', false);
                  }}
                  className="w-full py-3 px-4 btn-3d-terracotta text-white rounded-full font-extrabold text-xs sm:text-sm flex items-center justify-center"
                >
                  <span>Book Online ({formattedCabinPrice})</span>
                </button>
                <a
                  href={whatsappCabinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 px-4 btn-3d-ivory text-emerald-950 rounded-full font-extrabold text-xs flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4 fill-[#25D366] text-[#25D366]" />
                  <span>WhatsApp Query (+8801713880032)</span>
                </a>
              </div>
            </Tilt3DCard>

            {/* Package 2: ৳4,000 Dhaka – Char Montaz – Char Hare – Dhaka (Launch Deck) */}
            <Tilt3DCard
              maxTilt={5}
              className="card-3d rounded-[28px] overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* 2D Illustrated Header */}
                <div className="relative h-44 w-full overflow-hidden bg-sand-200">
                  <img
                    src="/images/packages/pkg-dhaka-deck.jpg"
                    alt="কেবিন ছাড়া লঞ্চ ডেক — ঢাকা থেকে চর হেয়ার প্যাকেজ"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#FCF8F1] via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-sand-50/95 text-terracotta-900 text-[10px] font-extrabold uppercase tracking-[0.14em] border border-terracotta-200 shadow-sm">
                      Package 2 &bull; কেবিন ছাড়া লঞ্চ
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-sand-50/90 text-nature-950 text-[11px] font-bold shadow-sm">
                      ২ দিন ১ রাত
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-6 pb-0">
                  <h3 className="font-serif text-lg sm:text-xl font-extrabold text-nature-950 leading-snug">
                    {DHAKA_DECK_PACKAGE.title}
                  </h3>
                  <p className="text-[11px] text-olive-700 mt-1.5 font-semibold leading-snug">
                    🚤 {DHAKA_DECK_PACKAGE.schedule_note}
                  </p>
                  <div className="mt-3 flex items-baseline gap-1.5">
                    <span className="text-3xl font-black text-nature-950">{formattedDeckPrice}</span>
                    <span className="text-xs font-semibold text-stone-500">/ প্রতি জন</span>
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {DHAKA_DECK_PACKAGE.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2 text-xs text-stone-700 font-medium leading-snug">
                        <CheckCircle2 className="w-4 h-4 text-olive-700 shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3.5 px-3 py-2 rounded-xl bg-sand-200/70 border border-sand-300 text-[11px] text-stone-700 leading-snug">
                    {DHAKA_DECK_PACKAGE.launch_meal_note}
                  </div>
                </div>
              </div>
              <div className="p-5 sm:p-6 pt-5 mt-4 border-t border-sand-200 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('book_tour_click', { source: 'package_4000_deck_card', value: 4000, currency: 'BDT' });
                    onBookTour('dhaka_deck', false);
                  }}
                  className="w-full py-3 px-4 btn-3d-terracotta text-white rounded-full font-extrabold text-xs sm:text-sm flex items-center justify-center"
                >
                  <span>Book Online ({formattedDeckPrice})</span>
                </button>
                <a
                  href={whatsappDeckUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 px-4 btn-3d-ivory text-emerald-950 rounded-full font-extrabold text-xs flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4 fill-[#25D366] text-[#25D366]" />
                  <span>WhatsApp Query (+8801713880032)</span>
                </a>
              </div>
            </Tilt3DCard>

            {/* Package 3: ৳2,500 Char Montaz to Char Montaz (2D/1N — Own Transport to Char Montaz) */}
            <Tilt3DCard
              maxTilt={5}
              className="card-3d rounded-[28px] overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* 2D Illustrated Header */}
                <div className="relative h-44 w-full overflow-hidden bg-sand-200">
                  <img
                    src="/images/packages/pkg-char-montaz.jpg"
                    alt="শুধু ঘোরাঘুরি — চরমোন্তাজ থেকে সোনারচর ও চর হেয়ার"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#FCF8F1] via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-sand-50/95 text-nature-900 text-[10px] font-extrabold uppercase tracking-[0.14em] border border-nature-200 shadow-sm">
                      Package 3 &bull; শুধু ঘোরাঘুরি
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-sand-50/90 text-nature-950 text-[11px] font-bold shadow-sm">
                      ২ দিন ১ রাত
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-6 pb-0">
                  <h3 className="font-serif text-lg sm:text-xl font-extrabold text-nature-950 leading-snug">
                    চরমোন্তাজ – সোনারচর – চর হেয়ার ইকো-ট্যুর
                  </h3>
                  <p className="text-[11px] text-stone-600 mt-1.5 font-semibold leading-snug">
                    নিজের উদ্যোগে চরমোন্তাজ লঞ্চঘাটে চলে আসলে ১ রাত ২ দিনের সম্পূর্ণ দ্বীপ প্যাকেজ
                  </p>
                  <div className="mt-3 flex items-baseline gap-1.5">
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
              </div>
              <div className="p-5 sm:p-6 pt-5 mt-4 border-t border-sand-200 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('book_tour_click', { source: 'package_2500_card', value: 2500, currency: 'BDT' });
                    onBookTour('char_montaz', false);
                  }}
                  className="w-full py-3 px-4 btn-3d-terracotta text-white rounded-full font-extrabold text-xs sm:text-sm flex items-center justify-center"
                >
                  <span>Book Online ({formattedPrice})</span>
                </button>
                <a
                  href={whatsappCharMontazUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 px-4 btn-3d-ivory text-emerald-950 rounded-full font-extrabold text-xs flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4 fill-[#25D366] text-[#25D366]" />
                  <span>WhatsApp Query (+8801713880032)</span>
                </a>
              </div>
            </Tilt3DCard>
          </div>
        </div>

        {/* 2.05 Full Clock-Time Journey Timeline (Warm, Clear, Zero Surprises) */}
        <div id="journey-timeline" className="mb-10">
          <div className="card-3d rounded-[30px] p-5 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
              <div>
                <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.2em] text-campfire">
                  FULL JOURNEY TIMELINE • ঘড়ির সময় ধরে পুরো যাত্রা
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-extrabold text-nature-950 mt-0.5">
                  ঢাকা থেকে ঢাকা পুরো যাত্রা, দ্বীপে ১ রাত ক্যাম্পিং
                </h3>
              </div>
              <span className="text-xs font-semibold text-olive-800 bg-olive-100/80 px-3 py-1 rounded-full self-start sm:self-auto">
                কোনো বিভ্রান্তি নেই • স্বচ্ছ সময়সূচি
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {[
                {
                  day: 'Day 0 • বৃহস্পতিবার',
                  time: 'বিকেল ৫:৩০টা',
                  title: 'ঢাকা সদরঘাট থেকে যাত্রা',
                  desc: 'সদরঘাট থেকে চর মোন্তাজগামী লঞ্চ ছাড়ে। কেবিন বা ডেকে আরামদায়ক রাতের নদীভ্রমণ।',
                },
                {
                  day: 'Day 1 • শুক্রবার',
                  time: 'সকাল ~৭:৩০টা',
                  title: 'চর মোন্তাজ → সোনারচর → চর হেয়ার',
                  desc: 'লঞ্চঘাটে নেমে রিজার্ভ ট্রলারে সোনারচর হয়ে চর হেয়ার। সৈকত, BBQ, ক্যাম্পফায়ার ও দ্বীপে ১ রাত ক্যাম্পিং।',
                },
                {
                  day: 'Day 2 • শনিবার',
                  time: 'সকাল ১১:০০টা → বিকেল',
                  title: 'চর মোন্তাজ ও ফিরতি লঞ্চ',
                  desc: 'সূর্যোদয় ও নাস্তা শেষে ট্রলারে চর মোন্তাজ ফেরা এবং বিকেলের লঞ্চে ঢাকার উদ্দেশ্যে যাত্রা।',
                },
                {
                  day: 'Day 3 • রবিবার',
                  time: 'পরদিন সকাল',
                  title: 'নিরাপদে ঢাকা পৌঁছানো',
                  desc: 'সকালে ঢাকা সদরঘাটে অবতরণ—সুন্দর স্মৃতি ও নতুন প্রশান্তি নিয়ে বাড়ি ফেরা।',
                },
              ].map((step, i) => (
                <div
                  key={step.day}
                  className="bg-white/90 rounded-2xl p-4 border border-sand-300/80 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-campfire">
                        {step.day}
                      </span>
                      <span className="w-6 h-6 rounded-full bg-olive-900 text-campfire-sunset text-[11px] font-black flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                    </div>
                    <div className="inline-block px-2.5 py-0.5 rounded-full bg-sand-200/80 text-nature-950 text-[11px] font-extrabold mb-2">
                      ⏰ {step.time}
                    </div>
                    <h4 className="font-extrabold text-sm text-nature-950 leading-snug">
                      {step.title}
                    </h4>
                    <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 2.1 Booking, 50% Advance & Flexible Cancellation Policy (Warm & Transparent) */}
        <div id="booking-policy" className="mb-12">
          <div className="rounded-[30px] bg-gradient-to-br from-[#FBF6EE] via-[#F7EFE2] to-[#EFE4D1] border border-white/90 border-b-[5px] border-b-[#D5BFA0] shadow-[inset_0_2px_0_rgba(255,255,255,0.95),0_20px_42px_-16px_rgba(45,33,20,0.2)] p-5 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.2em] text-campfire">
                  SIMPLE &amp; WORRY-FREE BOOKING • সহজ বুকিং ও নিশ্চিন্ত নীতিমালা
                </span>
                <h3 className="font-serif text-xl sm:text-3xl font-extrabold text-nature-950 mt-1">
                  কত অ্যাডভান্স, কীভাবে দেবেন ও তারিখ পরিবর্তনের সুবিধা
                </h3>
              </div>
              <span className="text-xs font-bold text-emerald-900 bg-emerald-100 border border-emerald-200 px-3.5 py-1.5 rounded-full self-start sm:self-auto">
                কোনো লুকানো খরচ নেই • ১০০% স্বচ্ছ বুকিং
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Step 1: ৳2,000 Advance Token Money + Balance */}
              <div className="bg-white/90 rounded-2xl p-5 border border-sand-300 shadow-sm space-y-2.5">
                <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-campfire">
                  <span className="w-6 h-6 rounded-full bg-campfire text-white flex items-center justify-center text-[11px]">
                    ১
                  </span>
                  <span>৳২,০০০ টোকেন মানিতে সিট নিশ্চিত</span>
                </div>
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                  যেকোনো প্যাকেজে আপনার সিট ও লঞ্চ বুকিং নিশ্চিত করতে মাত্র <strong>৳২,০০০ টাকা (প্রতি জন) টোকেন মানি</strong> অ্যাডভান্স দিলেই হবে:
                </p>
                <ul className="space-y-1.5 text-xs font-bold text-nature-950 bg-sand-50 p-3 rounded-xl border border-sand-200">
                  <li>• বুকিং অ্যাডভান্স (Token Money): <span className="text-campfire">৳২,০০০</span> / জন</li>
                  <li>• সবকিছু অন্তর্ভুক্ত (৳৬,২০০) → বাকি ৳৪,২০০</li>
                  <li>• কেবিন (৳৪,৯০০) / ডেক (৳৪,০০০) / চর মোন্তাজ (৳২,৫০০)</li>
                </ul>
                <p className="text-xs text-stone-600 leading-relaxed">
                  বাকি টাকা চর মোন্তাজে পৌঁছে সরাসরি আইয়ুব খানের হাতে পরিশোধ করবেন।
                </p>
              </div>

              {/* Step 2: bKash Payment */}
              <div className="bg-white/90 rounded-2xl p-5 border border-sand-300 shadow-sm space-y-2.5">
                <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-olive-800">
                  <span className="w-6 h-6 rounded-full bg-olive-800 text-white flex items-center justify-center text-[11px]">
                    ২
                  </span>
                  <span>সহজ bKash পেমেন্ট</span>
                </div>
                <div className="p-3.5 rounded-xl bg-pink-50 border border-pink-200 space-y-1">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-pink-800">
                    bKash (Personal)
                  </div>
                  <div className="text-lg font-black text-nature-950 tracking-wide">
                    01719368178
                  </div>
                  <div className="text-xs font-bold text-stone-700">
                    Aiub Khan (লোকাল গাইড)
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                  পেমেন্ট করার সময় <strong>রেফারেন্সে আপনার Invoice নম্বর</strong> লিখে দিন এবং WhatsApp-এ জানিয়ে দিন—আইয়ুব খান দ্রুত আপনার সিট ও কেবিন কনফার্ম করবেন।
                </p>
              </div>

              {/* Step 3: Warm Cancellation & Weather Policy */}
              <div className="bg-white/90 rounded-2xl p-5 border border-sand-300 shadow-sm space-y-2.5">
                <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-800">
                  <span className="w-6 h-6 rounded-full bg-emerald-700 text-white flex items-center justify-center text-[11px]">
                    ৩
                  </span>
                  <span>নিশ্চিন্ত রিফান্ড ও ডেট পরিবর্তন</span>
                </div>
                <ul className="space-y-2 text-xs text-stone-700 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>৭ দিন আগে বাতিল করলে:</strong> অ্যাডভান্সের <strong>১০০% সম্পূর্ণ রিফান্ড</strong> পাবেন।
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>৭ দিনের মধ্যে হলে:</strong> রিফান্ড না হলেও আপনার সুবিধামতো অন্য তারিখে <strong>১ বার সম্পূর্ণ ফ্রি ডেট পরিবর্তন</strong> করতে পারবেন।
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>আবহাওয়া বা জোয়ার-ভাটার কারণে ট্যুর বাতিল হলে:</strong> আপনি নিজের পছন্দমতো <strong>১০০% সম্পূর্ণ রিফান্ড অথবা ফ্রি ডেট পরিবর্তন</strong> বেছে নিতে পারবেন।
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-sand-300/80 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-stone-700 font-semibold text-center sm:text-left">
                সিঙ্গেল বা ডাবল কেবিন, গ্রুপ বুকিং বা যেকোনো প্রশ্নের জন্য নিশ্চিন্তে মেসেজ করুন—আমরা সবসময় পাশে আছি।
              </p>
              <a
                href={whatsappCabinUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 btn-3d-whatsapp text-emerald-950 rounded-full font-black text-xs flex items-center gap-2 shrink-0"
              >
                <MessageCircle className="w-4 h-4 fill-emerald-950" />
                <span>WhatsApp-এ কথা বলুন (+8801713880032)</span>
              </a>
            </div>
          </div>
        </div>

        {/* 2.2 NEW Prominent Wooden Cottage Add-On Showcase */}
        <div className="mb-12">
          <Tilt3DCard
            maxTilt={3}
            className="rounded-[32px] overflow-hidden bg-gradient-to-br from-[#FFF9F0] via-[#F9EFE0] to-[#F3E2CA] border border-white/90 border-b-[6px] border-b-[#D5B594] shadow-[inset_0_2px_0_rgba(255,255,255,0.95),0_26px_52px_-16px_rgba(74,45,20,0.24)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left Real Photo + Video Tour Slider Column (Exterior + Interior + Video) */}
              <div className="lg:col-span-5 relative min-h-[290px] sm:min-h-[340px] overflow-hidden bg-olive-900 select-none">
                <img
                  src={cottageSlides[cottageSlide].src}
                  alt={`কাঠের কটেজ — ${cottageSlides[cottageSlide].label}`}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
                    cottageSlides[cottageSlide].type === 'video' ? 'brightness-75 scale-105' : ''
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1D2419]/85 via-[#1D2419]/20 to-transparent" />

                {/* Play Overlay when on Video Tour Slide */}
                {cottageSlides[cottageSlide].type === 'video' && (
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent('cottage_video_play_click', { source: 'cottage_slider' });
                      setCottageVideoOpen(true);
                    }}
                    className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 group"
                  >
                    <div className="w-16 h-16 rounded-full btn-3d-terracotta text-white flex items-center justify-center shadow-2xl ring-4 ring-white/35 group-hover:scale-110 transition-transform">
                      <Play className="w-7 h-7 fill-white translate-x-0.5" />
                    </div>
                    <span className="px-4 py-1.5 rounded-full bg-black/65 backdrop-blur-md text-white text-xs font-extrabold shadow-lg">
                      ▶ কাঠের কটেজের বাস্তব ভিডিও দেখুন
                    </span>
                  </button>
                )}

                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-20 pointer-events-none">
                  <span className="px-3.5 py-1 rounded-full bg-campfire text-white text-[10px] font-black uppercase tracking-[0.16em] shadow-md">
                    {WOODEN_COTTAGE_ADDON.badge}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-black/55 backdrop-blur-sm text-white text-[10px] font-bold">
                    {cottageSlides[cottageSlide].label} ({cottageSlide + 1}/{cottageSlides.length})
                  </span>
                </div>

                {/* Left / Right Slider Arrows */}
                <button
                  type="button"
                  onClick={() =>
                    setCottageSlide((prev) => (prev - 1 + cottageSlides.length) % cottageSlides.length)
                  }
                  aria-label="Previous cottage photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full btn-3d-ivory text-nature-950 flex items-center justify-center shadow-lg"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setCottageSlide((prev) => (prev + 1) % cottageSlides.length)}
                  aria-label="Next cottage photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full btn-3d-terracotta text-white flex items-center justify-center shadow-lg"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                {/* Bottom Price, Max Guests & Dot Indicators */}
                <div className="absolute bottom-4 left-4 right-4 z-20 space-y-2.5">
                  <div className="flex items-center justify-center gap-1.5">
                    {cottageSlides.map((slide, idx) => (
                      <button
                        key={slide.label}
                        type="button"
                        onClick={() => setCottageSlide(idx)}
                        aria-label={`View ${slide.label}`}
                        className={`h-2 rounded-full transition-all ${
                          cottageSlide === idx
                            ? 'w-7 bg-campfire-sunset shadow-sm'
                            : 'w-2 bg-white/60 hover:bg-white'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-campfire-sunset block">
                        PRIVATE WOODEN COTTAGE
                      </span>
                      <div className="font-serif text-2xl sm:text-3xl font-black text-white leading-none mt-0.5">
                        +{formattedCottagePrice}
                        <span className="text-xs font-sans font-semibold text-sand-200 ml-1">/ প্রতি কটেজ প্রতি রাত (প্রতি জন নয়)</span>
                      </div>
                    </div>
                    <span className="px-3 py-1.5 rounded-full bg-sand-50/95 text-nature-950 text-[11px] font-extrabold flex items-center gap-1 shadow-md">
                      <Users className="w-3.5 h-3.5 text-campfire" />
                      <span>Max {WOODEN_COTTAGE_ADDON.maxGuests} Guests</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Content Column */}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.2em] text-campfire">
                    <Home className="w-3.5 h-3.5" />
                    <span>OPTIONAL COTTAGE UPGRADE • প্যাকেজের বাইরে অতিরিক্ত সুবিধা</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-nature-950 mt-1 leading-tight">
                    🏡 {WOODEN_COTTAGE_ADDON.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-700 mt-2 leading-relaxed">
                    {WOODEN_COTTAGE_ADDON.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-4">
                    {WOODEN_COTTAGE_ADDON.highlights.map((hl) => (
                      <div
                        key={hl}
                        className="flex items-start gap-2 bg-white/75 rounded-2xl px-3.5 py-2.5 border border-sand-300/70 text-xs text-nature-950 font-semibold leading-snug"
                      >
                        <CheckCircle2 className="w-4 h-4 text-campfire shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-sand-300/80 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent('book_cottage_addon_click', { value: 1000, currency: 'BDT' });
                      onBookTour('dhaka_cabin', true);
                    }}
                    className="px-5 py-3 btn-3d-terracotta text-white rounded-full font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2"
                  >
                    <Home className="w-4 h-4" />
                    <span>Add Wooden Cottage (+{formattedCottagePrice}/night)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent('cottage_video_play_click', { source: 'cottage_cta_button' });
                      setCottageVideoOpen(true);
                    }}
                    className="px-4 py-3 btn-3d-ivory text-nature-950 rounded-full font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5"
                  >
                    <Play className="w-4 h-4 fill-campfire text-campfire" />
                    <span>Watch Video Tour</span>
                  </button>
                  <a
                    href={whatsappCottageUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-3 btn-3d-whatsapp text-emerald-950 rounded-full font-black text-xs sm:text-sm flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle className="w-4 h-4 fill-emerald-950" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </Tilt3DCard>
        </div>

        {/* 2.3 Porjoton Booth — Tourism Information Center Showcase (Auto-plays YouTube after 5s) */}
        <div className="mb-12" id="porjoton-booth">
          <Tilt3DCard
            maxTilt={2.5}
            className="card-3d-olive text-white rounded-[32px] overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              {/* Left 7 Cols: Embedded YouTube Video (Auto-plays muted after 5 seconds on site) */}
              <div className="lg:col-span-7 relative bg-black aspect-video w-full">
                <iframe
                  title="Tourism Information Center (Porjoton Booth) — Char Montaz, Shonar Char & Char Hare"
                  src={
                    porjotonAutoplay
                      ? 'https://www.youtube.com/embed/80w2c3bsrF8?autoplay=1&mute=1&playsinline=1&rel=0&enablejsapi=1'
                      : 'https://www.youtube.com/embed/80w2c3bsrF8?rel=0&playsinline=1'
                  }
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
                {porjotonAutoplay && (
                  <span className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-sm text-campfire-sunset text-[10px] font-extrabold uppercase tracking-wider">
                    ▶ Playing • Tap speaker icon for sound
                  </span>
                )}
              </div>

              {/* Right 5 Cols: Porjoton Booth Info & Direct Support */}
              <div className="lg:col-span-5 p-6 sm:p-8 space-y-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-campfire text-white text-[10px] font-black uppercase tracking-[0.16em] shadow-sm">
                    <MapPin className="w-3 h-3" />
                    <span>PORJOTON BOOTH • পর্যটন তথ্য কেন্দ্র</span>
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-white mt-3 leading-snug">
                    চরমোন্তাজ পর্যটন বুথ ও ট্যুরিজম ইনফরমেশন সেন্টার
                  </h3>
                  <p className="text-xs sm:text-sm text-sand-200 mt-2 leading-relaxed">
                    চরমোন্তাজ লঞ্চঘাটে নামার পর থেকেই আমাদের নিজস্ব <strong>পর্যটন বুথ (Tourism Information Center)</strong> থেকে পাবেন নিরাপদ রিজার্ভ ট্রলার, লোকাল গাইড আইয়ুব খানের সার্বক্ষণিক সহায়তা এবং সোনারচর ও চর হেয়ারের সঠিক ভ্রমণ তথ্য।
                  </p>
                </div>

                <ul className="space-y-2 text-xs text-sand-100 font-medium">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#5CE68B] shrink-0 mt-0.5" />
                    <span>চরমোন্তাজ লঞ্চঘাটে সরাসরি রিসিভ ও লাগেজ সহায়তা</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#5CE68B] shrink-0 mt-0.5" />
                    <span>জোয়ার-ভাটা ও আবহাওয়ার নির্ভরযোগ্য লাইভ তথ্য</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#5CE68B] shrink-0 mt-0.5" />
                    <span>লোকাল গাইড আইয়ুব খান (01719368178)-এর সরাসরি তত্ত্বাবধান</span>
                  </li>
                </ul>

                <div className="pt-3 border-t border-white/15 flex flex-wrap items-center gap-2.5">
                  <a
                    href="tel:+8801719368178"
                    className="px-4 py-2.5 btn-3d-ivory text-nature-950 rounded-full font-extrabold text-xs flex items-center gap-1.5"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-campfire" />
                    <span>Call Aiub Khan: 01719368178</span>
                  </a>
                  <a
                    href="https://youtu.be/80w2c3bsrF8"
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-bold text-xs flex items-center gap-1.5 border border-white/20 transition-colors"
                  >
                    <span>Watch on YouTube</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </Tilt3DCard>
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

        {/* 3. Compact 5-Column Vertical Illustrated Royal Menu Cards (Saves Space!) */}
        <div className="mb-2">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.2em] text-campfire">
                <Utensils className="w-3.5 h-3.5" />
                <span>ALL 5 MEALS INCLUDED • ৫ বেলার সম্পূর্ণ খাবার</span>
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-nature-950 mt-1">
                🍽️ রাজকীয় খাবারের মেনু (All 5 Meals Included)
              </h2>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3">
              <span className="text-xs text-stone-600 font-semibold">
                ১টি স্ন্যাকস • ১টি চিকেন BBQ • ২টি প্রধান খাবার • ১টি রাজকীয় নাস্তা
              </span>
              {/* Mobile / Tablet Swipe Arrows */}
              <div className="flex lg:hidden items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollMenuCarousel(-1)}
                  aria-label="Previous meal"
                  className="w-9 h-9 rounded-full btn-3d-ivory text-nature-950 flex items-center justify-center"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollMenuCarousel(1)}
                  aria-label="Next meal"
                  className="w-9 h-9 rounded-full btn-3d-terracotta text-white flex items-center justify-center"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile: Horizontal Snap Strip with Floating Left/Right Arrows | Desktop: 5 Vertical Cards */}
          <div className="relative">
            <button
              type="button"
              onClick={() => scrollMenuCarousel(-1)}
              aria-label="Scroll meals left"
              className="lg:hidden absolute left-1 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full btn-3d-ivory text-nature-950 flex items-center justify-center shadow-lg"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollMenuCarousel(1)}
              aria-label="Scroll meals right"
              className="lg:hidden absolute right-1 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full btn-3d-terracotta text-white flex items-center justify-center shadow-lg"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div
              ref={menuCarouselRef}
              className="flex lg:grid lg:grid-cols-5 gap-4 overflow-x-auto lg:overflow-visible px-2 lg:px-0 pb-3 lg:pb-0 snap-x snap-mandatory no-scrollbar scroll-smooth"
            >
            {WINTER_ECO_TOUR.royal_menu.map((course, idx) => {
              const vis = mealVisuals[idx] || mealVisuals[0];
              return (
                <Tilt3DCard
                  key={course.slot}
                  maxTilt={5}
                  className={`snap-center shrink-0 w-[230px] sm:w-[240px] lg:w-auto min-h-[370px] rounded-[34px] overflow-hidden relative flex flex-col justify-between border border-white/85 border-b-[5px] ${vis.borderClass} shadow-[0_20px_38px_-14px_rgba(45,33,20,0.24)] bg-sand-50`}
                >
                  {/* Full-Bleed Vertical Colorful Illustration */}
                  <img
                    src={vis.image}
                    alt={`${course.slot} — ${course.en_slot}`}
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="lazy"
                  />
                  {/* Soft Pastel Top Readability Wash (Preserves Open Sky Aesthetic) */}
                  <div className="absolute inset-x-0 top-0 h-[56%] bg-gradient-to-b from-[#FFF9F0]/90 via-[#FFF9F0]/75 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1B2217]/65 to-transparent" />

                  {/* Top Centered Editorial Header & Menu Items */}
                  <div className="relative z-10 px-4 pt-5 pb-2 text-center">
                    <div className="text-[9px] font-black uppercase tracking-[0.2em] text-campfire">
                      {vis.badge}
                    </div>
                    <h3 className="font-serif text-base sm:text-[17px] font-extrabold text-nature-950 leading-snug mt-1">
                      {course.slot}
                    </h3>
                    <ul className="mt-2.5 space-y-1 text-left bg-white/65 backdrop-blur-sm rounded-2xl px-3 py-2 border border-white/80 shadow-sm">
                      {course.items.map((food) => (
                        <li
                          key={food}
                          className="text-[11px] text-nature-950 font-bold leading-snug flex items-start gap-1.5"
                        >
                          <span className="text-campfire shrink-0">&bull;</span>
                          <span>{food}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom Centered Pill Tag (Exact Vertical Banner Reference Style) */}
                  <div className="relative z-10 px-4 pb-4 flex justify-center">
                    <span
                      className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.14em] shadow-md ${vis.pillClass}`}
                    >
                      {vis.pill}
                    </span>
                  </div>
                </Tilt3DCard>
              );
            })}
            </div>
          </div>

          {/* Mobile Swipe Hint Bar */}
          <div className="flex lg:hidden items-center justify-center gap-2 mt-2 text-[11px] font-extrabold text-campfire">
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Swipe left or right to see all 5 meals (৫টি খাবার দেখতে সোয়াইপ করুন)</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>

      {/* Wooden Cottage Video Tour Lightbox Modal */}
      {cottageVideoOpen && (
        <div
          onClick={() => setCottageVideoOpen(false)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-sand-50 rounded-[28px] max-w-3xl w-full max-h-[92vh] overflow-y-auto p-4 sm:p-6 shadow-2xl border border-sand-300 relative animate-in fade-in zoom-in-95 duration-200"
          >
            <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-sand-200">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-campfire block">
                  REAL COTTAGE VIDEO TOUR
                </span>
                <h3 className="font-serif text-lg sm:text-xl font-extrabold text-nature-950">
                  🏡 কাঠের কটেজ (Wooden Cottage) — Video Tour
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={COTTAGE_VIDEO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1877F2] hover:bg-[#1565c0] text-white text-xs font-bold transition-colors"
                >
                  <span>Open on Facebook</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setCottageVideoOpen(false)}
                  className="p-2 rounded-full bg-sand-200 hover:bg-sand-300 text-nature-950 transition-colors"
                  aria-label="Close video"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden bg-black border border-sand-300 aspect-[9/16] max-w-[340px] mx-auto w-full">
              <iframe
                title="Char Hare Wooden Cottage Video Tour"
                src={COTTAGE_VIDEO_EMBED}
                className="w-full h-full border-0"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            <div className="mt-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stone-600">
              <span>ভিডিও লোড না হলে সরাসরি Facebook-এ দেখুন:</span>
              <a
                href={COTTAGE_VIDEO_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1877F2] hover:bg-[#1565c0] text-white font-bold text-xs transition-colors"
              >
                <span>Watch on Facebook</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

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
