import React, { useState } from 'react';
import {
  Play,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Film,
  ArrowRight,
} from 'lucide-react';
import { trackEvent } from '../utils/analytics';

const EXPERIENCE_REELS = [
  {
    id: 'reel-3rd-left',
    position: '3rd Left',
    title: 'দ্বীপের পথে ট্রলার ভ্রমণ',
    subtitle: 'Char Montaz ➔ Char Hare',
    tag: '৳2,500+',
    url: 'https://www.facebook.com/reel/1135775392784868/',
    poster: '/images/real/char-hare-1.jpg',
  },
  {
    id: 'reel-2nd-left',
    position: '2nd Left',
    title: 'সবুজ ম্যানগ্রোভ ও ঝুলন্ত ব্রিজ',
    subtitle: 'Forest Trail & Canal',
    tag: 'Char Hare',
    url: 'https://www.facebook.com/reel/30026409750383107/',
    poster: '/images/real/char-hare-5.jpg',
  },
  {
    id: 'reel-1st-left',
    position: 'Left',
    title: 'সৈকতে তাঁবু ও সূর্যাস্ত',
    subtitle: 'Beach Camping Vibes',
    tag: '৳4,000',
    url: 'https://www.facebook.com/reel/1840210920196334/',
    poster: '/images/real/char-hare-7.jpg',
  },
  {
    id: 'reel-center',
    position: 'Center',
    title: 'অতিথিদের বাস্তব ভ্রমণ অভিজ্ঞতা',
    subtitle: 'Featured Traveler Story',
    tag: '৳4,900',
    url: 'https://www.facebook.com/reel/1708983427500369/',
    poster: '/images/real/char-hare-beach-clean.jpg',
  },
  {
    id: 'reel-1st-right',
    position: 'Right',
    title: 'কাঠের কটেজ ও ক্যাম্প লাইফ',
    subtitle: 'Cottage & Tent Stay',
    tag: '+৳1,000',
    url: 'https://www.facebook.com/reel/1492065212880423/',
    poster: '/images/real/cottage-exterior.jpg',
  },
  {
    id: 'reel-2nd-right',
    position: '2nd Right',
    title: 'ম্যানগ্রোভ খালে নৌকা ভ্রমণ',
    subtitle: 'Mini Sundarbans Cruise',
    tag: 'Shonar Char',
    url: 'https://www.facebook.com/reel/1156446137129090/',
    poster: '/images/real/char-hare-3.jpg',
  },
  {
    id: 'reel-3rd-right',
    position: '3rd Right',
    title: 'ঝাউবনের ছায়ায় ক্যাম্পসাইট',
    subtitle: 'Real Island Moments',
    tag: 'Char Hare',
    url: 'https://www.facebook.com/reel/2572799819900810/',
    poster: '/images/real/char-hare-6.jpg',
  },
];

function getFbEmbedUrl(canonicalUrl) {
  return `https://www.facebook.com/plugins/video.php?height=510&href=${encodeURIComponent(
    canonicalUrl
  )}&show_text=false&width=290&t=0&autoplay=true`;
}

export function TravelExperienceReels({ onBookTour }) {
  // Default to index 3 (Center featured video: 1A8Jnf4dax)
  const [activeIndex, setActiveIndex] = useState(3);
  const [playingId, setPlayingId] = useState(null);

  const total = EXPERIENCE_REELS.length;

  const goPrev = () => {
    setPlayingId(null);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setPlayingId(null);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  // Show 5 visible slots centered around activeIndex: [-2, -1, 0, +1, +2]
  const visibleOffsets = [-2, -1, 0, 1, 2];

  return (
    <section
      id="travel-experience-reels"
      className="py-14 sm:py-20 bg-gradient-to-b from-sand-50 via-sand-100 to-sand-100 border-b border-sand-300 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header (Matching Reference Style) */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sand-50 text-campfire border border-sand-300 text-[11px] font-extrabold uppercase tracking-[0.18em] mb-3 shadow-sm">
            <Film className="w-3.5 h-3.5" />
            <span>SHARED BY OUR TRAVELERS • ফেসবুক রিলস</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-nature-950 tracking-tight">
            ভ্রমন অভিজ্ঞতা
          </h2>
          <p className="mt-2.5 text-xs sm:text-sm text-stone-600 leading-relaxed">
            আমাদের সাথে চর হেয়ার ও সোনারচর ঘুরে আসা ভ্রমণকারীদের বাস্তব অভিজ্ঞতা ও শর্ট ভিডিও রিলস। যেকোনো ভিডিওতে ট্যাপ করে দেখুন!
          </p>
        </div>

        {/* Center-Focused 9:16 Reels Stage */}
        <div className="relative flex items-center justify-center py-4">
          {/* Left Arrow Button */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous reel"
            className="absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full btn-3d-ivory text-nature-950 flex items-center justify-center shadow-xl"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right Arrow Button */}
          <button
            type="button"
            onClick={goNext}
            aria-label="Next reel"
            className="absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full btn-3d-ivory text-nature-950 flex items-center justify-center shadow-xl"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* 5-Slot Responsive Reels Row */}
          <div className="flex items-center justify-center gap-3 sm:gap-5 w-full px-8 sm:px-14">
            {visibleOffsets.map((offset) => {
              const idx = (activeIndex + offset + total) % total;
              const reel = EXPERIENCE_REELS[idx];
              const isCenter = offset === 0;
              const isOuter = Math.abs(offset) === 2;
              const isPlaying = isCenter && playingId === reel.id;

              return (
                <div
                  key={`${reel.id}-${offset}`}
                  onClick={() => {
                    if (!isCenter) {
                      setPlayingId(null);
                      setActiveIndex(idx);
                    }
                  }}
                  className={`relative rounded-[28px] overflow-hidden transition-all duration-500 shrink-0 select-none ${
                    isCenter
                      ? 'w-[255px] sm:w-[290px] h-[455px] sm:h-[510px] z-20 shadow-[0_28px_60px_-14px_rgba(31,43,34,0.42)] ring-2 ring-campfire/70 border border-white/80 bg-[#1D2419]'
                      : isOuter
                      ? 'hidden xl:block w-[185px] h-[340px] z-10 opacity-75 hover:opacity-95 cursor-pointer shadow-card border border-white/70 bg-olive-900'
                      : 'hidden md:block w-[205px] lg:w-[225px] h-[375px] lg:h-[405px] z-10 opacity-90 hover:opacity-100 cursor-pointer shadow-float border border-white/80 bg-olive-900'
                  }`}
                >
                  {isPlaying ? (
                    /* Active Embedded Facebook Reel Player */
                    <div className="w-full h-full bg-black relative">
                      <iframe
                        title={reel.title}
                        src={getFbEmbedUrl(reel.url)}
                        className="w-full h-full border-0"
                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                        allowFullScreen
                      />
                      <a
                        href={reel.url}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full bg-black/70 hover:bg-[#1877F2] text-white text-[10px] font-bold flex items-center gap-1 backdrop-blur-sm transition-colors"
                      >
                        <span>Facebook</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  ) : (
                    /* Poster Preview with Centered Play Button & Bottom Pill Card */
                    <>
                      <img
                        src={reel.poster}
                        alt={reel.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/20" />

                      {/* Top Facebook Badge on Center Card */}
                      {isCenter && (
                        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                          <span className="px-3 py-1 rounded-full bg-black/55 backdrop-blur-md text-white text-[10px] font-extrabold uppercase tracking-wider">
                            Facebook Reel
                          </span>
                          <a
                            href={reel.url}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="w-8 h-8 rounded-full bg-black/55 hover:bg-[#1877F2] backdrop-blur-md text-white flex items-center justify-center transition-colors"
                            title="Open on Facebook"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      )}

                      {/* Center Play Button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isCenter) {
                            trackEvent('experience_reel_play', {
                              reel_id: reel.id,
                              reel_url: reel.url,
                            });
                            setPlayingId(reel.id);
                          } else {
                            setPlayingId(null);
                            setActiveIndex(idx);
                          }
                        }}
                        aria-label={`Play ${reel.title}`}
                        className="absolute inset-0 flex items-center justify-center group"
                      >
                        <div
                          className={`rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-110 shadow-xl ${
                            isCenter
                              ? 'w-16 h-16 bg-olive-800/90 text-white ring-4 ring-white/40 backdrop-blur-sm'
                              : 'w-12 h-12 bg-olive-800/80 text-white ring-2 ring-white/30 backdrop-blur-sm'
                          }`}
                        >
                          <Play className={`${isCenter ? 'w-7 h-7' : 'w-5 h-5'} fill-white translate-x-0.5`} />
                        </div>
                      </button>

                      {/* Bottom Floating White Pill Card (Matching Reference Screenshot) */}
                      <div className="absolute bottom-3 left-3 right-3 z-20">
                        <div className="bg-sand-50/95 backdrop-blur-md rounded-2xl p-2 flex items-center justify-between gap-2 shadow-lg border border-white/80">
                          <div className="flex items-center gap-2 min-w-0">
                            <img
                              src={reel.poster}
                              alt=""
                              className="w-9 h-9 rounded-xl object-cover shrink-0"
                            />
                            <div className="min-w-0 text-left">
                              <div className="text-[11px] font-extrabold text-nature-950 truncate leading-tight">
                                {reel.title}
                              </div>
                              <div className="text-[10px] font-bold text-stone-500 truncate mt-0.5">
                                {reel.subtitle} &bull; <span className="text-campfire">{reel.tag}</span>
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (onBookTour) onBookTour('dhaka_cabin', false);
                            }}
                            aria-label="Book tour"
                            className="w-7 h-7 rounded-full bg-olive-800 hover:bg-campfire text-white flex items-center justify-center shrink-0 transition-colors"
                          >
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Dot Indicators & Direct Watch Link for Active Reel */}
        <div className="mt-6 flex flex-col items-center gap-3">
          <div className="flex items-center gap-2">
            {EXPERIENCE_REELS.map((reel, idx) => (
              <button
                key={reel.id}
                type="button"
                onClick={() => {
                  setPlayingId(null);
                  setActiveIndex(idx);
                }}
                aria-label={`Select reel ${idx + 1}: ${reel.title}`}
                className={`h-2.5 rounded-full transition-all ${
                  activeIndex === idx
                    ? 'w-8 bg-campfire shadow-sm'
                    : 'w-2.5 bg-sand-400 hover:bg-olive-700'
                }`}
              />
            ))}
          </div>

          <a
            href={EXPERIENCE_REELS[activeIndex].url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-olive-800 hover:text-campfire transition-colors"
          >
            <span>Open current reel on Facebook ({activeIndex + 1}/{total})</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
