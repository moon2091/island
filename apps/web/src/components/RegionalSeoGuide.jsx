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

const REGIONAL_DESTINATIONS = [
  {
    path: '/char-hare',
    name: 'Char Hare (চর হেয়ার)',
    altNames: 'Char Heyar • Char Hair • চর হরে',
    region: 'রাঙ্গাবালী, পটুয়াখালী (Rangabali, Patuakhali)',
    route: 'ঢাকা সদরঘাট → চর মোন্তাজ লঞ্চ → ট্রলারে ৪৫-৬০ মিনিটে চর হেয়ার',
    highlights:
      'কোটি লাল কাঁকড়ার সৈকত, নির্জন বালিয়াড়ি, ঝাউবন, সূর্যাস্ত-সূর্যোদয় এবং তারার নিচে তাঁবু ক্যাম্পিংয়ের জন্য বাংলাদেশের অন্যতম সেরা দ্বীপ।',
  },
  {
    path: '/shonar-char',
    name: 'Shonar Char (সোনারচর / সোনার চর)',
    altNames: 'Sonar Char • Golden Island',
    region: 'রাঙ্গাবালী, পটুয়াখালী',
    route: 'চর মোন্তাজ লঞ্চঘাট থেকে ট্রলারে সোনারচর চ্যানেল হয়ে সোনারচর বিচ',
    highlights:
      'সুন্দরবনের মতো ঘন ম্যানগ্রোভ বন, চিত্রা হরিণ, বুনো মহিষ, পরিযায়ী পাখি এবং একই সৈকত থেকে সূর্যোদয় ও সূর্যাস্ত দেখার বিরল সুযোগ।',
  },
  {
    path: '/char-montaz',
    name: 'Char Montaz (চর মন্তাজ / চর মোন্তাজ)',
    altNames: 'Char Montaj • চরমোন্তাজ',
    region: 'রাঙ্গাবালী, পটুয়াখালী',
    route: 'ঢাকা সদরঘাট থেকে প্রতিদিন বিকেল ৫:৩০ টায় সরাসরি লঞ্চ (সকাল ৭:৩০ টায় পৌঁছায়)',
    highlights:
      'চর হেয়ার ও সোনারচর যাওয়ার প্রধান গেটওয়ে। এখানকার শান্ত গ্রাম, ভিলেজ হোমস্টে এবং জলের যাযাবর মান্তা সম্প্রদায়ের (Manta Community) জীবনধারা বিশ্বখ্যাত।',
  },
  {
    path: '/char-kukri-mukri',
    name: 'Char Kukri Mukri (চর কুকরি মুকরি / চর কুকরি)',
    altNames: 'Char Kukri • চর কুকরি',
    region: 'চরফ্যাশন, ভোলা (Char Fasson, Bhola)',
    route: 'ঢাকা সদরঘাট → বেতুয়া / ঘোষেরহাট লঞ্চ → কচ্ছপিয়া ঘাট → ট্রলারে চর কুকরি মুকরি',
    highlights:
      'দক্ষিণাঞ্চলের বৃহত্তম বন্যপ্রাণী অভয়ারণ্য, নারিকেল বাগান, বালুর চর, ম্যানগ্রোভ খাল এবং চর মোন্তাজ-চর হেয়ার রুটের কাছাকাছি অন্যতম জনপ্রিয় ইকো-ট্যুরিজম কেন্দ্র।',
  },
  {
    path: '/jahajmara',
    name: 'Jahajmara (জাহাজমারা / জাহাজ মারা)',
    altNames: 'Jahaj Mara • জাহাজ মারা সি-বিচ',
    region: 'রাঙ্গাবালী, পটুয়াখালী',
    route: 'গলাচিপা বা চর মোন্তাজ থেকে ট্রলার/বোট অথবা কুয়াকাটা গঙ্গামতি হয়ে মোহনা পথ',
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
    q: 'চর হেয়ার ও সোনারচর শীতের ইকো-ট্যুর প্যাকেজ খরচ কত?',
    a: 'আমাদের ২ দিন ১ রাতের অল-ইনক্লুসিভ শীতের বিশেষ ইকো-ট্যুর প্যাকেজ মাত্র ২,৫০০ টাকা (প্রতি জন)। এর মধ্যে চরমোন্তাজ–সোনারচর–চর হেয়ার ট্রলার ভাড়া, ৫ বেলার রাজকীয় খাবার (স্ন্যাকস, দুপুরে লাল চালের ভাত + ২ পদ সামুদ্রিক মাছ + দেশি মুরগি/হাঁস, চিকেন BBQ, রাতের খাবার ও ২য় দিন সকালের নাস্তা), প্রিমিয়াম তাঁবু ও অভিজ্ঞ লোকাল গাইড অন্তর্ভুক্ত।',
  },
  {
    q: 'চর কুকরি মুকরি (Char Kukri) ও জাহাজমারা (Jahajmara) কি এক ট্রিপে ঘোরা সম্ভব?',
    a: 'হ্যাঁ! চর কুকরি মুকরি (ভোলা), চর মন্তাজ, সোনারচর, চর হেয়ার এবং জাহাজমারা একই দক্ষিণাঞ্চলীয় উপকূলীয় অঞ্চলে অবস্থিত। ২-৩ দিনের কাস্টম গ্রুপ ট্রিপ বা বিজয় দিবস স্পেশাল (৩ দিন ২ রাত) প্যাকেজে স্থানীয় ট্রলার ও গাইড আইয়ুব খানের সহায়তায় একাধিক দ্বীপ ঘুরে দেখা সম্ভব।',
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
        {/* Regional Destination Hub */}
        <div>
          <div className="max-w-3xl mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-nature-100 text-nature-900 border border-nature-200 text-xs font-extrabold uppercase tracking-wider mb-3">
              <Compass className="w-3.5 h-3.5 text-nature-800" />
              <span>দক্ষিণাঞ্চলের দ্বীপ ভ্রমণ গাইড • Authentic Regional Guide</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-nature-950 tracking-tight">
              Char Hare, Char Montaz, Shonar Char, Char Kukri Mukri &amp; Jahajmara Travel Guide
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-stone-600 leading-relaxed">
              চর হেয়ার, চর মন্তাজ, সোনারচর, চর কুকরি মুকরি ও জাহাজমারা ভ্রমণের সঠিক তথ্য, যাতায়াতের রুট এবং স্থানীয় গাইডের সাথে সরাসরি যোগাযোগের নির্ভরযোগ্য মাধ্যম।
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {REGIONAL_DESTINATIONS.map((place) => (
              <article
                key={place.name}
                className="bg-white rounded-2xl p-5 border border-sand-300 shadow-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-nature-800 mb-1">
                    <MapPin className="w-3.5 h-3.5 text-campfire shrink-0" />
                    <span>{place.region}</span>
                  </div>
                  <h3 className="font-extrabold text-base sm:text-lg text-nature-950">
                    {place.name}
                  </h3>
                  <div className="text-[11px] text-stone-400 font-semibold mb-2.5">
                    {place.altNames}
                  </div>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed mb-3">
                    {place.highlights}
                  </p>
                </div>

                <div className="pt-3 border-t border-sand-200 space-y-2.5">
                  <div className="text-[11px] text-stone-600 flex items-start gap-1.5">
                    <Anchor className="w-3.5 h-3.5 text-nature-800 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-stone-800">যাতায়াত:</strong> {place.route}
                    </span>
                  </div>
                  <a
                    href={place.path}
                    onClick={(e) => {
                      if (onNavigateSlug) {
                        e.preventDefault();
                        onNavigateSlug(place.path);
                      }
                    }}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-campfire hover:text-campfire-hover transition-colors"
                  >
                    <span>সম্পূর্ণ ভ্রমণ গাইড পড়ুন ({place.path}) &rarr;</span>
                  </a>
                </div>
              </article>
            ))}

            {/* Direct Connect With Local People Card */}
            <div className="bg-gradient-to-br from-nature-950 to-emerald-900 text-white rounded-2xl p-5 border border-emerald-800 shadow-card flex flex-col justify-between">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-campfire text-white text-[10px] font-extrabold uppercase tracking-wider mb-2">
                  Connect With Local People
                </span>
                <h3 className="font-extrabold text-lg text-white leading-snug">
                  স্থানীয় গাইড ও ট্রলার বুকিংয়ের জন্য সরাসরি কথা বলুন
                </h3>
                <p className="text-xs text-sand-200 mt-2 leading-relaxed">
                  চর হেয়ার, চর মন্তাজ, সোনারচর, চর কুকরি বা জাহাজমারা ভ্রমণের যেকোনো তথ্যের জন্য কোনো দালাল ছাড়াই সরাসরি আমাদের স্থানীয় টিম ও গাইড আইয়ুব খানের সাথে যোগাযোগ করুন।
                </p>
              </div>
              <div className="mt-4 space-y-2">
                <a
                  href="tel:+8801719368178"
                  className="w-full py-2.5 px-3 rounded-xl bg-white text-nature-950 hover:bg-sand-200 font-extrabold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-nature-800" />
                  <span>Local Guide Aiub Khan: 01719368178</span>
                </a>
                <a
                  href="https://wa.me/8801713880032?text=Hello%20Island%20Camping%20BD%2C%20I%20need%20authentic%20info%20for%20Char%20Hare%20%2F%20Char%20Montaz%20%2F%20Char%20Kukri%20%2F%20Jahajmara."
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 px-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-emerald-950 font-black text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-emerald-950" />
                  <span>WhatsApp Desk: +8801713880032</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Authentic Traveler FAQ (Matches FAQPage Schema.org JSON-LD) */}
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 mb-5">
            <HelpCircle className="w-5 h-5 text-campfire" />
            <h3 className="text-xl sm:text-2xl font-extrabold text-nature-950">
              সাধারণ জিজ্ঞাসা (Frequently Asked Questions)
            </h3>
          </div>

          <div className="bg-white rounded-2xl border border-sand-300 divide-y divide-sand-200 overflow-hidden shadow-sm">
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
