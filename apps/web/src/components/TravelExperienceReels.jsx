import React, { useState } from 'react';
import {
  Play,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Film,
  ArrowRight,
  Youtube,
  Facebook,
} from 'lucide-react';
import { trackEvent } from '../utils/analytics';

const FACEBOOK_REELS = [
  {
    id: 'fb-3rd-left',
    platform: 'facebook',
    title: 'দ্বীপের পথে ট্রলার ভ্রমণ',
    subtitle: 'Char Montaz ➔ Char Hare',
    tag: '৳2,500+',
    url: 'https://www.facebook.com/reel/1135775392784868/',
    poster: '/images/real/char-hare-1.jpg',
  },
  {
    id: 'fb-2nd-left',
    platform: 'facebook',
    title: 'সবুজ ম্যানগ্রোভ ও ঝুলন্ত ব্রিজ',
    subtitle: 'Forest Trail & Canal',
    tag: 'Char Hare',
    url: 'https://www.facebook.com/reel/30026409750383107/',
    poster: '/images/real/char-hare-5.jpg',
  },
  {
    id: 'fb-1st-left',
    platform: 'facebook',
    title: 'সৈকতে তাঁবু ও সূর্যাস্ত',
    subtitle: 'Beach Camping Vibes',
    tag: '৳4,000',
    url: 'https://www.facebook.com/reel/1840210920196334/',
    poster: '/images/real/char-hare-7.jpg',
  },
  {
    id: 'fb-center',
    platform: 'facebook',
    title: 'অতিথিদের বাস্তব ভ্রমণ অভিজ্ঞতা',
    subtitle: 'Featured Traveler Story',
    tag: '৳4,900',
    url: 'https://www.facebook.com/reel/1708983427500369/',
    poster: '/images/real/char-hare-beach-clean.jpg',
  },
  {
    id: 'fb-1st-right',
    platform: 'facebook',
    title: 'কাঠের কটেজ ও ক্যাম্প লাইফ',
    subtitle: 'Cottage & Tent Stay',
    tag: '+৳1,000',
    url: 'https://www.facebook.com/reel/1492065212880423/',
    poster: '/images/real/cottage-exterior.jpg',
  },
  {
    id: 'fb-2nd-right',
    platform: 'facebook',
    title: 'ম্যানগ্রোভ খালে নৌকা ভ্রমণ',
    subtitle: 'Mini Sundarbans Cruise',
    tag: 'Shonar Char',
    url: 'https://www.facebook.com/reel/1156446137129090/',
    poster: '/images/real/char-hare-3.jpg',
  },
  {
    id: 'fb-3rd-right',
    platform: 'facebook',
    title: 'ঝাউবনের ছায়ায় ক্যাম্পসাইট',
    subtitle: 'Real Island Moments',
    tag: 'Char Hare',
    url: 'https://www.facebook.com/reel/2572799819900810/',
    poster: '/images/real/char-hare-6.jpg',
  },
];

const YOUTUBE_SHORTS = [
  {
    id: 'yt-campfire-bbq',
    platform: 'youtube',
    ytId: 'voi7w7Ce-WA',
    title: 'চর হেয়ারে ক্যাম্পফায়ার ও বারবিকিউ রাত',
    subtitle: 'Campfire BBQ Island Nights',
    tag: 'YouTube Short',
    url: 'https://youtube.com/shorts/voi7w7Ce-WA',
    poster: 'https://i.ytimg.com/vi/voi7w7Ce-WA/hqdefault.jpg',
  },
  {
    id: 'yt-golden-hour',
    platform: 'youtube',
    ytId: 'zWD8QSYCD0g',
    title: 'চর হেয়ারের গোল্ডেন আওয়ার ও সৈকত',
    subtitle: 'Golden Hour on Char Hare',
    tag: 'YouTube Short',
    url: 'https://youtube.com/shorts/zWD8QSYCD0g',
    poster: 'https://i.ytimg.com/vi/zWD8QSYCD0g/hqdefault.jpg',
  },
  {
    id: 'yt-green-tunnel',
    platform: 'youtube',
    ytId: 'Ro3ptdk3Xi0',
    title: 'সবুজ ম্যানগ্রোভের ভেতর দিয়ে চর হেয়ার',
    subtitle: 'Through the Green Tunnel',
    tag: 'YouTube Short',
    url: 'https://youtube.com/shorts/Ro3ptdk3Xi0',
    poster: 'https://i.ytimg.com/vi/Ro3ptdk3Xi0/hqdefault.jpg',
  },
  {
    id: 'yt-leave-city',
    platform: 'youtube',
    ytId: 'zfNsWdvJboA',
    title: 'শহরের কোলাহল ছেড়ে চর হেয়ারে ক্যাম্পিং',
    subtitle: 'Leave the City Behind',
    tag: 'YouTube Short',
    url: 'https://youtube.com/shorts/zfNsWdvJboA',
    poster: 'https://i.ytimg.com/vi/zfNsWdvJboA/hqdefault.jpg',
  },
  {
    id: 'yt-night-camp',
    platform: 'youtube',
    ytId: '3yc9r-cY-FY',
    title: 'চর হেয়ারে ক্যাম্পের রাত ও গরম ডিনার',
    subtitle: 'Night at Char Hare Camp',
    tag: 'YouTube Short',
    url: 'https://youtube.com/shorts/3yc9r-cY-FY',
    poster: 'https://i.ytimg.com/vi/3yc9r-cY-FY/hqdefault.jpg',
  },
  {
    id: 'yt-evening-beach',
    platform: 'youtube',
    ytId: 'N1Wzff4tHqA',
    title: 'চর হেয়ারে সন্ধ্যার শান্ত সমুদ্র সৈকত',
    subtitle: 'Evening Beach Atmosphere',
    tag: 'YouTube Short',
    url: 'https://youtube.com/shorts/N1Wzff4tHqA',
    poster: 'https://i.ytimg.com/vi/N1Wzff4tHqA/hqdefault.jpg',
  },
  {
    id: 'yt-aiub-khan',
    platform: 'youtube',
    ytId: 'J35yz5gFEkQ',
    title: 'লোকাল গাইড আইয়ুব খানের পরিচয়',
    subtitle: 'Meet Local Guide Aiub Khan',
    tag: 'YouTube Short',
    url: 'https://youtube.com/shorts/J35yz5gFEkQ',
    poster: 'https://i.ytimg.com/vi/J35yz5gFEkQ/hqdefault.jpg',
  },
  {
    id: 'yt-cottage-service',
    platform: 'youtube',
    ytId: '89AxyEpILyk',
    title: 'চর হেয়ারে কাঠের কটেজ ও সার্ভিস',
    subtitle: 'Wooden Cottage Service',
    tag: '+৳1,000',
    url: 'https://youtube.com/shorts/89AxyEpILyk',
    poster: 'https://i.ytimg.com/vi/89AxyEpILyk/hqdefault.jpg',
  },
  {
    id: 'yt-atmosphere',
    platform: 'youtube',
    ytId: 'vd7CUDhN6qQ',
    title: 'চর হেয়ারের অপরূপ প্রকৃতি ও সৈকত',
    subtitle: 'Char Hare Island Atmosphere',
    tag: 'YouTube Short',
    url: 'https://youtube.com/shorts/vd7CUDhN6qQ',
    poster: 'https://i.ytimg.com/vi/vd7CUDhN6qQ/hqdefault.jpg',
  },
];

// Combined default order keeps the user's requested Center Facebook reel at index 3
const ALL_REELS = [...FACEBOOK_REELS, ...YOUTUBE_SHORTS];

function getEmbedUrl(reel) {
  if (reel.platform === 'youtube' && reel.ytId) {
    return `https://www.youtube.com/embed/${reel.ytId}?autoplay=1&playsinline=1&rel=0`;
  }
  return `https://www.facebook.com/plugins/video.php?height=510&href=${encodeURIComponent(
    reel.url
  )}&show_text=false&width=290&t=0&autoplay=true`;
}

export function TravelExperienceReels({ onBookTour }) {
  const [filter, setFilter] = useState('all'); // 'all' | 'facebook' | 'youtube'
  const [activeIndex, setActiveIndex] = useState(3);
  const [playingId, setPlayingId] = useState(null);

  const items =
    filter === 'facebook'
      ? FACEBOOK_REELS
      : filter === 'youtube'
      ? YOUTUBE_SHORTS
      : ALL_REELS;

  const total = items.length;
  const safeActive = activeIndex % total;

  const handleChangeFilter = (nextFilter) => {
    setFilter(nextFilter);
    setPlayingId(null);
    // Keep featured center index on 'all' and 'facebook', or 0 on 'youtube'
    setActiveIndex(nextFilter === 'youtube' ? 0 : 3);
  };

  const goPrev = () => {
    setPlayingId(null);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setPlayingId(null);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const visibleOffsets = [-2, -1, 0, 1, 2];

  return (
    <section
      id="travel-experience-reels"
      className="py-14 sm:py-20 bg-gradient-to-b from-sand-50 via-sand-100 to-sand-100 border-b border-sand-300 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header + Platform Filter Pills */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sand-50 text-campfire border border-sand-300 text-[11px] font-extrabold uppercase tracking-[0.18em] mb-3 shadow-sm">
            <Film className="w-3.5 h-3.5" />
            <span>SHARED BY OUR TRAVELERS • FACEBOOK REELS &amp; YOUTUBE SHORTS</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-nature-950 tracking-tight">
            ভ্রমন অভিজ্ঞতা
          </h2>
          <p className="mt-2.5 text-xs sm:text-sm text-stone-600 leading-relaxed">
            আমাদের সাথে চর হেয়ার ও সোনারচর ঘুরে আসা ভ্রমণকারীদের বাস্তব অভিজ্ঞতা — Facebook Reels ও YouTube Shorts একসাথে দেখুন!
          </p>

          {/* Filter Tabs */}
          <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => handleChangeFilter('all')}
              className={`px-4 py-2 rounded-full text-xs font-extrabold transition-all ${
                filter === 'all'
                  ? 'btn-3d-terracotta text-white'
                  : 'btn-3d-ivory text-nature-950'
              }`}
            >
              All Reels ({ALL_REELS.length})
            </button>
            <button
              type="button"
              onClick={() => handleChangeFilter('youtube')}
              className={`px-4 py-2 rounded-full text-xs font-extrabold transition-all inline-flex items-center gap-1.5 ${
                filter === 'youtube'
                  ? 'bg-[#FF0000] text-white shadow-md'
                  : 'btn-3d-ivory text-nature-950'
              }`}
            >
              <Youtube className="w-3.5 h-3.5" />
              <span>YouTube Shorts ({YOUTUBE_SHORTS.length})</span>
            </button>
            <button
              type="button"
              onClick={() => handleChangeFilter('facebook')}
              className={`px-4 py-2 rounded-full text-xs font-extrabold transition-all inline-flex items-center gap-1.5 ${
                filter === 'facebook'
                  ? 'bg-[#1877F2] text-white shadow-md'
                  : 'btn-3d-ivory text-nature-950'
              }`}
            >
              <Facebook className="w-3.5 h-3.5" />
              <span>Facebook Reels ({FACEBOOK_REELS.length})</span>
            </button>
          </div>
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
              const idx = (safeActive + offset + total) % total;
              const reel = items[idx];
              const isCenter = offset === 0;
              const isOuter = Math.abs(offset) === 2;
              const isPlaying = isCenter && playingId === reel.id;
              const isYt = reel.platform === 'youtube';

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
                    /* Active Embedded Reel / Short Player */
                    <div className="w-full h-full bg-black relative">
                      <iframe
                        title={reel.title}
                        src={getEmbedUrl(reel)}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                      <a
                        href={reel.url}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className={`absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full bg-black/70 text-white text-[10px] font-bold flex items-center gap-1 backdrop-blur-sm transition-colors ${
                          isYt ? 'hover:bg-[#FF0000]' : 'hover:bg-[#1877F2]'
                        }`}
                      >
                        <span>{isYt ? 'YouTube' : 'Facebook'}</span>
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

                      {/* Top Platform Badge */}
                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                        <span
                          className={`px-2.5 py-1 rounded-full backdrop-blur-md text-white text-[10px] font-extrabold uppercase tracking-wider inline-flex items-center gap-1 ${
                            isYt ? 'bg-[#FF0000]/85' : 'bg-[#1877F2]/85'
                          }`}
                        >
                          {isYt ? <Youtube className="w-3 h-3" /> : <Facebook className="w-3 h-3" />}
                          <span>{isYt ? 'YT Short' : 'FB Reel'}</span>
                        </span>
                        {isCenter && (
                          <a
                            href={reel.url}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className={`w-8 h-8 rounded-full bg-black/55 backdrop-blur-md text-white flex items-center justify-center transition-colors ${
                              isYt ? 'hover:bg-[#FF0000]' : 'hover:bg-[#1877F2]'
                            }`}
                            title={isYt ? 'Watch on YouTube' : 'Watch on Facebook'}
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>

                      {/* Center Play Button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isCenter) {
                            trackEvent('experience_reel_play', {
                              reel_id: reel.id,
                              platform: reel.platform,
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

                      {/* Bottom Floating White Pill Card */}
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

        {/* Dot Indicators & Direct Watch Link */}
        <div className="mt-6 flex flex-col items-center gap-3">
          <div className="flex flex-wrap items-center justify-center gap-1.5 max-w-md">
            {items.map((reel, idx) => (
              <button
                key={reel.id}
                type="button"
                onClick={() => {
                  setPlayingId(null);
                  setActiveIndex(idx);
                }}
                aria-label={`Select reel ${idx + 1}: ${reel.title}`}
                className={`h-2.5 rounded-full transition-all ${
                  safeActive === idx
                    ? 'w-7 bg-campfire shadow-sm'
                    : 'w-2.5 bg-sand-400 hover:bg-olive-700'
                }`}
              />
            ))}
          </div>

          <a
            href={items[safeActive].url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-olive-800 hover:text-campfire transition-colors"
          >
            <span>
              Watch on {items[safeActive].platform === 'youtube' ? 'YouTube' : 'Facebook'} ({safeActive + 1}/{total})
            </span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
