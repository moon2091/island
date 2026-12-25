import React, { useState } from 'react';
import {
  MapPin,
  ChevronDown,
  ChevronUp,
  Compass,
  PhoneCall,
  MessageCircle,
  HelpCircle,
  Anchor,
} from 'lucide-react';
import { Tilt3DCard } from './Tilt3DCard';

const REGIONAL_DESTINATIONS = [
  {
    path: '/char-hare',
    name: 'Char Hare (চর হেয়ার)',
    eyebrow: 'RANGABALI • PATUAKHALI',
    altNames: 'Char Heyar • Char Hair • চর হরে',
    region: 'রাঙ্গাবালী, পটুয়াখালী (Rangabali, Patuakhali)',
    route: 'ঢাকা সদরঘাট → চর মোন্তাজ লঞ্চ → ট্রলারে ৪৫-৬০ মিনিটে চর হেয়ার',
    image: '/images/real/char-hare-7.jpg',
    mood: 'apricot',
    highlights:
      'অসংখ্য লাল কাঁকড়ার সৈকত, নির্জন বালিয়াড়ি, ঝাউবন, সূর্যাস্ত-সূর্যোদয় এবং তারার নিচে তাঁবু ক্যাম্পিংয়ের জন্য বাংলাদেশের অন্যতম সুন্দর দ্বীপ।',
  },
  {
    path: '/shonar-char',
    name: 'Shonar Char (সোনারচর)',
    eyebrow: 'MINI SUNDARBANS • PATUAKHALI',
    altNames: 'Sonar Char • Golden Island',
    region: 'রাঙ্গাবালী, পটুয়াখালী',
    route: 'চর মোন্তাজ লঞ্চঘাট থেকে ট্রলারে সোনারচর চ্যানেল হয়ে সোনারচর বিচ',
    image: '/images/real/shonar-char-real-2.jpg',
    mood: 'sage',
    highlights:
      'সুন্দরবনের মতো ঘন ম্যানগ্রোভ বন, চিত্রা হরিণ, বুনো মহিষ, পরিযায়ী পাখি এবং একই সৈকত থেকে সূর্যোদয় ও সূর্যাস্ত দেখার বিরল সুযোগ।',
  },
  {
    path: '/char-montaz',
    name: 'Char Montaz (চর মোন্তাজ)',
    eyebrow: 'ISLAND GATEWAY • MANTA TRIBE',
    altNames: 'Char Montaj • চরমোন্তাজ',
    region: 'রাঙ্গাবালী, পটুয়াখালী',
    route: 'ঢাকা সদরঘাট থেকে প্রতিদিন বিকেল ৫:৩০ টায় সরাসরি লঞ্চ (সকাল ৭:৩০ টায় পৌঁছায়)',
    image: '/images/real/char-montaz-real.jpg',
    mood: 'apricot',
    highlights:
      'চর হেয়ার ও সোনারচর যাওয়ার প্রধান গেটওয়ে। এখানকার শান্ত গ্রাম, ভিলেজ হোমস্টে এবং জলের যাযাবর মান্তা সম্প্রদায়ের (Manta Community) জীবনধারা বিশ্বখ্যাত।',
  },
  {
    path: '/char-kukri-mukri',
    name: 'Char Kukri Mukri (চর কুকরি)',
    eyebrow: 'CHAR FASSON • BHOLA',
    altNames: 'Char Kukri • চর কুকরি মুকরি',
    region: 'চরফ্যাশন, ভোলা (Char Fasson, Bhola)',
    route: 'ঢাকা সদরঘাট → বেতুয়া / ঘোষেরহাট লঞ্চ → কচ্ছপিয়া ঘাট → ট্রলারে চর কুকরি মুকরি',
    image: '/images/real/char-kukri-real.jpg',
    mood: 'sage',
    highlights:
      'দক্ষিণাঞ্চলের বৃহত্তম বন্যপ্রাণী অভয়ারণ্য, নারিকেল বাগান, বালুর চর, ম্যানগ্রোভ খাল এবং চর মোন্তাজ-চর হেয়ার রুটের কাছাকাছি অন্যতম জনপ্রিয় ইকো-ট্যুরিজম কেন্দ্র।',
  },
  {
    path: '/jahajmara',
    name: 'Jahajmara (জাহাজমারা)',
    eyebrow: 'ESTUARY BEACH • PATUAKHALI',
    altNames: 'Jahaj Mara • জাহাজ মারা সি-বিচ',
    region: 'রাঙ্গাবালী, পটুয়াখালী',
    route: 'গলাচিপা বা চর মোন্তাজ থেকে ট্রলার/বোট অথবা কুয়াকাটা গঙ্গামতি হয়ে মোহনা পথ',
    image: '/images/real/jahaj-mara-real.jpg',
    mood: 'apricot',
    highlights:
      'নিভৃত ঝাউবন, শান্ত নদীর মোহনা, লাল কাঁকড়া ও জনকোলাহলমুক্ত নিরিবিলি সূর্যাস্ত উপভোগের জন্য আদর্শ দ্বীপ সৈকত।',
  },
];

const REGIONAL_FAQS = [
  {
    q: 'ঢাকা থেকে চর হেয়ার (Char Hare), চর মন্তাজ (Char Montaz) ও সোনারচর কীভাবে যাবেন?',
    a: 'ঢাকা সদরঘাট থেকে প্রতিদিন বিকেল ৫:৩০ টায় চর মোন্তাজগামী সরাসরি লঞ্চ ছাড়ে (সকাল ৭:৩০ টায় চর মোন্তাজ লঞ্চঘাটে পৌঁছায়)। সেখান থেকে আমাদের নির্ধারিত ইঞ্জিন ট্রলারে চরতাপুসী, চর কুসুম, চর আন্ডা ও সোনারচর হয়ে চর হেয়ারে পৌঁছানো যায়। বুকিং ও লঞ্চ-ট্রলারের তথ্যের জন্য WhatsApp করুন: +8801713880032 অথবা লোকাল গাইড আইয়ুব খান: 01719368178।',
  },
  {
    q: 'চর হেয়ার ও সোনারচর ইকো-ট্যুর প্যাকেজ খরচ কত?',
    a: 'আমাদের ২ দিন ১ রাতের ৩টি প্যাকেজ রয়েছে: ঢাকা থেকে লঞ্চ কেবিনসহ ৪,৯০০ টাকা, ঢাকা থেকে লঞ্চ ডেকে ৪,০০০ টাকা, এবং চর মোন্তাজ ঘাট থেকে ২,৫০০ টাকা (প্রতি জন)। সব প্যাকেজেই দ্বীপে ট্রলার ভাড়া, ৫ বেলার খাবার, তাঁবু ও অভিজ্ঞ লোকাল গাইড অন্তর্ভুক্ত। এছাড়া উডেন কটেজ নিতে চাইলে প্রতি কটেজ প্রতি রাত +১,০০০ টাকা (সর্বোচ্চ ৩ জন)।',
  },
  {
    q: 'বুকিংয়ের জন্য কত অ্যাডভান্স দিতে হয় এবং ক্যান্সেল বা তারিখ পরিবর্তন করলে কী হবে?',
    a: 'সিট কনফার্ম করতে ৫০% অ্যাডভান্স (কেবিন ৳২,৪৫০ / ডেক ৳২,০০০ / চর মোন্তাজ ৳১,২৫০ প্রতি জন) bKash (Personal): 01719368178 — Aiub Khan নম্বরে পাঠিয়ে রেফারেন্সে আপনার Invoice নম্বর দেবেন। বাকি ৫০% চর মোন্তাজে পৌঁছে সরাসরি আইয়ুব খানের হাতে দেবেন। ৭ দিন আগে বাতিল করলে ১০০% সম্পূর্ণ রিফান্ড; ৭ দিনের মধ্যে ১ বার সম্পূর্ণ ফ্রি ডেট পরিবর্তন; আর আবহাওয়া বা জোয়ার-ভাটার কারণে ট্যুর বাতিল হলে আপনি নিজেই ১০০% রিফান্ড বা ফ্রি ডেট পরিবর্তন বেছে নিতে পারবেন।',
  },
  {
    q: 'ঢাকা লঞ্চ কেবিন প্যাকেজে (৳৪,৯০০) সিঙ্গেল ও ডাবল কেবিনের নিয়ম কী?',
    a: 'সিঙ্গেল কেবিনে ১ জন এবং ডাবল কেবিনে ২ জন আরামদায়কভাবে থাকতে পারবেন। প্যাকেজের মূল্য প্রতি জন হিসেবে নির্ধারিত এবং আপনার গ্রুপের সংখ্যা ও পছন্দ অনুযায়ী বুকিংয়ের সময় WhatsApp-এ কেবিন নিশ্চিত করা হয়।',
  },
  {
    q: 'চর কুকরি মুকরি (Char Kukri) ও জাহাজমারা (Jahajmara) কি এক ট্রিপে ঘোরা সম্ভব?',
    a: 'হ্যাঁ! চর কুকরি মুকরি (ভোলা), চর মন্তাজ, সোনারচর, চর হেয়ার এবং জাহাজমারা একই দক্ষিণাঞ্চলীয় উপকূলীয় অঞ্চলে অবস্থিত। ২-৩ দিনের কাস্টম গ্রুপ ট্রিপে স্থানীয় ট্রলার ও গাইড আইয়ুব খানের সহায়তায় একাধিক দ্বীপ ঘুরে দেখা সম্ভব।',
  },
  {
    q: 'চর হেয়ারে কি বিদ্যুৎ, ওয়াশরুম ও নিরাপত্তা ব্যবস্থা আছে?',
    a: 'চর হেয়ার একটি প্রাকৃতিক নির্জন দ্বীপ হওয়ায় এখানে গ্রিড বিদ্যুৎ নেই, তবে আমাদের ক্যাম্পসাইটে সৌর বিদ্যুতের (Solar Power) সুবিধা রয়েছে। এছাড়া পরিষ্কার ওয়াশরুম, মিষ্টি পানির টিউবওয়েল এবং রাতে নিরাপত্তার জন্য স্থানীয় গাইড ও গার্ড থাকেন। ব্যক্তিগত ওষুধ ও পাওয়ার ব্যাংক সাথে রাখা জরুরি।',
  },
  {
    q: 'স্থানীয় মানুষ ও লোকাল গাইডের সাথে সরাসরি কীভাবে যোগাযোগ করব?',
    a: 'আপনি সরাসরি আমাদের স্থানীয় অভিজ্ঞ গাইড আইয়ুব খান (Aiub Khan)-এর সাথে 01719368178 নম্বরে কল বা WhatsApp-এ কথা বলতে পারেন, এবং অফিসিয়াল বুকিংয়ের জন্য +8801713880032 (WhatsApp Business)-এ মেসেজ করতে পারেন।',
  },
];

export function RegionalSeoGuide({ onNavigateSlug }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section
      id="regional-guide"
      className="py-14 sm:py-20 bg-sand-100 border-b border-sand-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Regional Destination Hub — Editorial Story Cards */}
        <div>
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sand-50 text-olive-800 border border-sand-300 text-[11px] font-extrabold uppercase tracking-[0.18em] mb-3 shadow-sm">
              <Compass className="w-3.5 h-3.5 text-campfire" />
              <span>দক্ষিণাঞ্চলের দ্বীপ ভ্রমণ গাইড • Authentic Regional Guide</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-extrabold text-nature-950 tracking-tight leading-tight">
              Char Hare, Char Montaz, Shonar Char, Char Kukri Mukri &amp; Jahajmara
            </h2>
            <p className="mt-2.5 text-xs sm:text-sm text-stone-600 leading-relaxed">
              চর হেয়ার, চর মন্তাজ, সোনারচর, চর কুকরি মুকরি ও জাহাজমারা ভ্রমণের সঠিক তথ্য, যাতায়াতের রুট এবং স্থানীয় গাইডের সাথে সরাসরি যোগাযোগের নির্ভরযোগ্য মাধ্যম।
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {REGIONAL_DESTINATIONS.map((place) => {
              const isApricot = place.mood === 'apricot';
              return (
                <Tilt3DCard
                  key={place.name}
                  maxTilt={5}
                  className={`group rounded-[30px] overflow-hidden flex flex-col justify-between transition-shadow duration-300 ${
                    isApricot
                      ? 'bg-gradient-to-b from-[#F8EAD5] via-[#F6EFE4] to-[#FAF5EC] border border-white/80 border-b-[6px] border-b-[#D5B796] shadow-[inset_0_2px_0_rgba(255,255,255,0.95),0_22px_40px_-14px_rgba(45,33,20,0.24)]'
                      : 'bg-gradient-to-b from-[#E1ECE4] via-[#ECF2EC] to-[#F5F8F4] border border-white/80 border-b-[6px] border-b-[#B7CBB8] shadow-[inset_0_2px_0_rgba(255,255,255,0.95),0_22px_40px_-14px_rgba(31,43,34,0.22)]'
                  }`}
                >
                  {/* Open Editorial Sky Header */}
                  <div className="px-6 pt-7 pb-5 text-center">
                    <div
                      className={`text-[10px] font-extrabold uppercase tracking-[0.22em] mb-2 ${
                        isApricot ? 'text-campfire' : 'text-olive-700'
                      }`}
                    >
                      {place.eyebrow}
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-extrabold text-nature-950 leading-snug">
                      {place.name}
                    </h3>
                    <div className="text-[11px] text-stone-500 font-medium mt-1">
                      {place.altNames}
                    </div>
                    <p className="text-xs sm:text-[13px] text-stone-700 leading-relaxed mt-3 line-clamp-3">
                      {place.highlights}
                    </p>
                  </div>

                  {/* Layered Scenic Photo Canvas with Centered Bottom 3D Pill CTA */}
                  <div className="relative h-56 sm:h-60 w-full overflow-hidden mt-auto">
                    <img
                      src={place.image}
                      alt={place.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div
                      className={`absolute inset-x-0 top-0 h-14 bg-gradient-to-b ${
                        isApricot ? 'from-[#FAF5EC]' : 'from-[#F5F8F4]'
                      } to-transparent`}
                    />
                    <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1D2419]/90 via-[#1D2419]/40 to-transparent" />

                    {/* Route micro-caption & Centered 3D Pushable Pill CTA */}
                    <div className="absolute inset-x-4 bottom-4 flex flex-col items-center text-center gap-2.5">
                      <p className="text-[11px] text-sand-100/95 font-medium line-clamp-1 drop-shadow">
                        <Anchor className="w-3 h-3 inline mr-1 text-campfire-sunset" />
                        {place.route}
                      </p>
                      <a
                        href={place.path}
                        onClick={(e) => {
                          if (onNavigateSlug) {
                            e.preventDefault();
                            onNavigateSlug(place.path);
                          }
                        }}
                        className={`px-5 py-2 rounded-full text-[11px] font-extrabold uppercase tracking-[0.12em] ${
                          isApricot
                            ? 'btn-3d-terracotta text-white'
                            : 'btn-3d-ivory text-nature-950'
                        }`}
                      >
                        Explore Guide &rarr;
                      </a>
                    </div>
                  </div>
                </Tilt3DCard>
              );
            })}

            {/* Direct Connect With Local People 3D Olive Editorial Card */}
            <Tilt3DCard
              maxTilt={5}
              className="card-3d-olive text-white rounded-[30px] p-7 flex flex-col justify-between text-center"
            >
              <div className="pt-2">
                <span className="inline-block px-3.5 py-1 rounded-full bg-campfire text-white text-[10px] font-extrabold uppercase tracking-[0.18em] mb-3 shadow-md">
                  Connect With Local People
                </span>
                <h3 className="font-serif text-2xl font-extrabold text-white leading-snug">
                  স্থানীয় গাইড ও ট্রলার বুকিংয়ের জন্য সরাসরি কথা বলুন
                </h3>
                <p className="text-xs sm:text-sm text-sand-200 mt-3 leading-relaxed">
                  চর হেয়ার, চর মন্তাজ, সোনারচর, চর কুকরি বা জাহাজমারা ভ্রমণের যেকোনো তথ্যের জন্য কোনো দালাল ছাড়াই সরাসরি আমাদের স্থানীয় টিম ও গাইড আইয়ুব খানের সাথে যোগাযোগ করুন।
                </p>
              </div>
              <div className="mt-6 space-y-3">
                <a
                  href="tel:+8801719368178"
                  className="w-full py-3 px-4 rounded-full btn-3d-ivory text-nature-950 font-extrabold text-xs flex items-center justify-center gap-2"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-campfire" />
                  <span>Local Guide Aiub Khan: 01719368178</span>
                </a>
                <a
                  href="https://wa.me/8801713880032?text=Hello%20Island%20Camping%20BD%2C%20I%20need%20authentic%20info%20for%20Char%20Hare%20%2F%20Char%20Montaz%20%2F%20Char%20Kukri%20%2F%20Jahajmara."
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 px-4 rounded-full btn-3d-whatsapp text-emerald-950 font-black text-xs flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-emerald-950" />
                  <span>WhatsApp Desk: +8801713880032</span>
                </a>
              </div>
            </Tilt3DCard>
          </div>
        </div>

        {/* Authentic Traveler FAQ (Matches FAQPage Schema.org JSON-LD) */}
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2.5 mb-5">
            <HelpCircle className="w-5 h-5 text-campfire" />
            <h3 className="font-serif text-xl sm:text-2xl font-extrabold text-nature-950">
              সাধারণ জিজ্ঞাসা (Frequently Asked Questions)
            </h3>
          </div>

          <div className="bg-sand-50 rounded-[26px] border border-sand-300 divide-y divide-sand-200 overflow-hidden shadow-card">
            {REGIONAL_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-sand-50 transition-colors"
                  >
                    <span className="font-bold text-xs sm:text-sm text-nature-950 leading-snug">
                      {item.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-campfire shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-stone-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-stone-700 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
