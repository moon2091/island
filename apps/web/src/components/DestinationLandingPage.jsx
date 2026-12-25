import React, { useEffect } from 'react';
import {
  ArrowLeft,
  MapPin,
  Anchor,
  CheckCircle2,
  Sun,
  Flame,
  MessageCircle,
  PhoneCall,
  HelpCircle,
  Compass,
  ShieldAlert,
  ExternalLink,
  Navigation,
} from 'lucide-react';
import { SEO_LANDING_PAGES } from '../data/seoPages';
import { trackEvent } from '../utils/analytics';

export function DestinationLandingPage({
  page,
  currency = 'BDT',
  onBackHome,
  onNavigateSlug,
  onBookTour,
}) {
  // Dynamically update document title, meta description & canonical URL for SEO
  useEffect(() => {
    const prevTitle = document.title;
    document.title = page.metaTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) metaDesc.setAttribute('content', page.metaDescription);

    const canonical = document.querySelector('link[rel="canonical"]');
    const prevCanonical = canonical?.getAttribute('href') || '';
    if (canonical) {
      canonical.setAttribute('href', `https://islandcampingbangladesh.com${page.path}`);
    }

    trackEvent('view_seo_destination_page', { destination_slug: page.slug });
    window.scrollTo({ top: 0, behavior: 'smooth' });

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      if (canonical && prevCanonical) canonical.setAttribute('href', prevCanonical);
    };
  }, [page]);

  const formattedPrice = currency === 'USD' ? '$21' : '৳2,500';
  const whatsappUrl = `https://wa.me/8801713880032?text=${encodeURIComponent(
    `Hello Island Camping BD, I am visiting your ${page.name} guide page and want to book / inquire about a tour!`
  )}`;

  const otherPages = SEO_LANDING_PAGES.filter((p) => p.slug !== page.slug);

  return (
    <article className="bg-sand-100 pb-16">
      {/* Top Breadcrumb Bar */}
      <div className="bg-white border-b border-sand-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 font-bold text-nature-900 hover:text-campfire transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home (শীতের বিশেষ ইকো-ট্যুর)</span>
          </button>
          <span className="text-stone-500 font-medium">
            Home &rsaquo; Regional Travel Guides &rsaquo;{' '}
            <strong className="text-nature-950">{page.name}</strong>
          </span>
        </div>
      </div>

      {/* Hero Banner */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-float border border-sand-300 bg-nature-950 min-h-[300px] sm:min-h-[380px] flex flex-col justify-end p-5 sm:p-8">
          <img
            src={page.heroImage}
            alt={page.name}
            className="absolute inset-0 w-full h-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-nature-950 via-nature-950/65 to-transparent" />

          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-campfire text-white text-[11px] font-extrabold uppercase tracking-wider mb-3">
              <MapPin className="w-3.5 h-3.5" />
              <span>{page.region}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight drop-shadow-md">
              {page.h1}
            </h1>
            <p className="text-xs sm:text-sm text-sand-200 mt-2 font-semibold">
              {page.altNames}
            </p>
          </div>
        </div>

        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8 items-start">
          {/* Main Authentic Guide Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Overview */}
            <section className="card-3d rounded-[28px] p-5 sm:p-7">
              <h2 className="font-serif text-xl sm:text-2xl font-extrabold text-nature-950 mb-3">
                পরিচিতি ও প্রকৃতি ({page.name})
              </h2>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                {page.intro}
              </p>

              {/* Authentic Real Photo Gallery Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-5">
                {page.gallery.map((img, i) => (
                  <div
                    key={img}
                    className="aspect-[4/3] rounded-2xl overflow-hidden bg-stone-200 border border-sand-300 shadow-sm"
                  >
                    <img
                      src={img}
                      alt={`${page.name} real photo ${i + 1}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Interactive Google Map Section */}
            {page.lat && page.lng && (
              <section className="card-3d rounded-[28px] p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-campfire">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>GOOGLE MAP &amp; GPS LOCATION</span>
                    </div>
                    <h2 className="font-serif text-xl sm:text-2xl font-extrabold text-nature-950 mt-0.5">
                      {page.name} — Google Map
                    </h2>
                  </div>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${page.lat},${page.lng}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full btn-3d-ivory text-nature-950 text-xs font-extrabold"
                  >
                    <Navigation className="w-3.5 h-3.5 text-campfire" />
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="rounded-2xl overflow-hidden border border-sand-300 shadow-inner bg-sand-200">
                  <iframe
                    title={`${page.name} Google Map`}
                    src={`https://maps.google.com/maps?q=${page.lat},${page.lng}&t=h&z=12&ie=UTF8&iwloc=&output=embed`}
                    className="w-full h-72 sm:h-80 border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-stone-600 font-semibold">
                  <span>
                    📍 GPS Coordinates: <strong className="text-nature-950">{page.lat}° N, {page.lng}° E</strong>
                  </span>
                  <span>{page.region}</span>
                </div>
              </section>
            )}

            {/* How to Go (Route & Launch/Trawler Schedule) */}
            <section className="bg-white rounded-3xl p-5 sm:p-7 border border-sand-300 shadow-card">
              <div className="flex items-center gap-2 mb-4">
                <Anchor className="w-5 h-5 text-campfire" />
                <h2 className="text-lg sm:text-xl font-extrabold text-nature-950">
                  ঢাকা থেকে {page.name} যাওয়ার উপায় (Route &amp; Transport)
                </h2>
              </div>
              <ol className="space-y-3">
                {page.howToGo.map((step, idx) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-xs sm:text-sm text-stone-700 leading-relaxed bg-sand-50 p-3.5 rounded-2xl border border-sand-200"
                  >
                    <span className="w-6 h-6 rounded-full bg-nature-900 text-white text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* Highlights & Best Season */}
            <section className="bg-white rounded-3xl p-5 sm:p-7 border border-sand-300 shadow-card space-y-4">
              <h2 className="text-lg sm:text-xl font-extrabold text-nature-950">
                কেন যাবেন? প্রধান আকর্ষণসমূহ
              </h2>
              <ul className="space-y-2.5">
                {page.highlights.map((hl) => (
                  <li
                    key={hl}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-800 font-medium"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950">
                  <div className="font-extrabold flex items-center gap-1.5 mb-1">
                    <Sun className="w-4 h-4 text-emerald-700" />
                    <span>ভ্রমণের সেরা সময়</span>
                  </div>
                  <p className="leading-relaxed">{page.bestSeason}</p>
                </div>
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-950">
                  <div className="font-extrabold flex items-center gap-1.5 mb-1">
                    <ShieldAlert className="w-4 h-4 text-amber-700" />
                    <span>জরুরি প্রস্তুতি</span>
                  </div>
                  <p className="leading-relaxed">{page.localNote}</p>
                </div>
              </div>
            </section>

            {/* Page-Specific FAQs */}
            <section className="bg-white rounded-3xl p-5 sm:p-7 border border-sand-300 shadow-card">
              <div className="flex items-center gap-2 mb-4">
                <HelpCircle className="w-5 h-5 text-campfire" />
                <h2 className="text-lg sm:text-xl font-extrabold text-nature-950">
                  {page.name} নিয়ে সাধারণ প্রশ্নোত্তর (FAQ)
                </h2>
              </div>
              <div className="space-y-4">
                {page.faqs.map((f) => (
                  <div
                    key={f.q}
                    className="p-4 rounded-2xl bg-sand-50 border border-sand-200"
                  >
                    <h3 className="font-extrabold text-sm text-nature-950 mb-1.5">
                      {f.q}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                      {f.a}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Sticky Connect & Booking Card */}
          <aside className="lg:col-span-1 space-y-5 lg:sticky lg:top-32">
            <div className="card-3d rounded-[28px] p-6 space-y-4">
              {page.isCustomTrip ? (
                <>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-campfire block">
                      Custom Group Trip Inquiry
                    </span>
                    <h2 className="font-serif text-xl font-extrabold text-nature-950 mt-0.5">
                      Custom Trip — WhatsApp-এ জিজ্ঞেস করুন
                    </h2>
                    <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                      {page.name} একটি কাস্টম গ্রুপ ট্রিপ গন্তব্য (আমাদের নিয়মিত ২ দিন ১ রাত চর হেয়ার প্যাকেজের বাইরে)। গ্রুপের সংখ্যা ও তারিখ জানিয়ে WhatsApp-এ কাস্টম রেট জেনে নিন।
                    </p>
                  </div>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3.5 btn-3d-whatsapp text-emerald-950 rounded-full font-black text-xs sm:text-sm flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 fill-emerald-950" />
                    <span>WhatsApp-এ কাস্টম রেট জানুন</span>
                  </a>

                  <button
                    type="button"
                    onClick={onBackHome}
                    className="w-full py-3 btn-3d-ivory text-nature-950 rounded-full font-extrabold text-xs flex items-center justify-center"
                  >
                    <span>চর হেয়ার প্যাকেজ দেখুন (৳২,৫০০–৳৪,৯০০)</span>
                  </button>
                </>
              ) : (
                <>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-campfire block">
                      Connect Directly With Local People
                    </span>
                    <h2 className="font-serif text-xl font-extrabold text-nature-950 mt-0.5">
                      চর হেয়ার ক্যাম্পিং প্যাকেজ ({formattedPrice} থেকে শুরু)
                    </h2>
                    <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                      ২ দিন ১ রাতের ৩টি প্যাকেজ: ঢাকা লঞ্চ কেবিন ৳৪,৯০০, ডেক ৳৪,০০০, অথবা চর মোন্তাজ থেকে {formattedPrice}/জন (ট্রলার, ৫ বেলা খাবার, তাঁবু ও লোকাল গাইড)।
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onBookTour('dhaka_cabin', false)}
                    className="w-full py-3.5 btn-3d-terracotta text-white rounded-full font-extrabold text-sm flex items-center justify-center"
                  >
                    <span>Book Tour Online</span>
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3 btn-3d-whatsapp text-emerald-950 rounded-full font-black text-xs sm:text-sm flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 fill-emerald-950" />
                    <span>WhatsApp: +8801713880032</span>
                  </a>
                </>
              )}

              <a
                href="tel:+8801719368178"
                className="w-full py-3 btn-3d-ivory text-nature-950 rounded-full font-extrabold text-xs flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4 text-campfire" />
                <span>Local Guide Aiub Khan: 01719368178</span>
              </a>
            </div>

            {/* Internal Links to Other Regional SEO Pages */}
            <div className="bg-white rounded-3xl p-5 border border-sand-300 shadow-card">
              <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-stone-500 mb-3">
                <Compass className="w-4 h-4 text-nature-800" />
                <span>অন্যান্য দ্বীপ ভ্রমণ গাইড</span>
              </div>
              <ul className="space-y-2">
                {otherPages.map((other) => (
                  <li key={other.slug}>
                    <a
                      href={other.path}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateSlug(other.path);
                      }}
                      className="block p-2.5 rounded-xl bg-sand-50 hover:bg-nature-100/70 border border-sand-200 transition-colors"
                    >
                      <div className="font-bold text-xs text-nature-950">
                        {other.name}
                      </div>
                      <div className="text-[11px] text-stone-500">
                        {other.region}
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
