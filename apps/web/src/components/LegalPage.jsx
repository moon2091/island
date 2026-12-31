import React, { useEffect } from 'react';
import { ArrowLeft, ShieldCheck, FileText, Mail, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

const LEGAL_DOCS = {
  '/terms': {
    title: 'Terms & Conditions | Island Camping Bangladesh',
    heading: 'Terms & Conditions (শর্তাবলি)',
    updated: '25 December 2026',
    sections: [
      {
        h: '1. Booking & ৳2,000 Advance Token Money (বুকিং ও ৳২,০০০ টোকেন মানি)',
        p: 'আপনার সিট নিশ্চিত করতে প্রতি জন ২,০০০ টাকা টোকেন মানি অ্যাডভান্স bKash (Personal): 01719368178 — Aiub Khan নম্বরে পাঠিয়ে রেফারেন্সে আপনার Invoice নম্বর লিখুন। বাকি টাকা চর মোন্তাজে পৌঁছে সরাসরি আইয়ুব খানের হাতে পরিশোধ করবেন।',
      },
      {
        h: '2. Package Scope, Launch Cabin & Meals',
        p: 'আমাদের ৪টি অফিসিয়াল ২ দিন ১ রাত প্যাকেজ রয়েছে: ঢাকা অল-ইনক্লুসিভ (৳৬,২০০ — লঞ্চ কেবিন + লঞ্চের খাবার + দ্বীপের সব খাবার অন্তর্ভুক্ত), ঢাকা লঞ্চ কেবিন (৳৪,৯০০ — লঞ্চের খাবার ছাড়া), ঢাকা লঞ্চ ডেক (৳৪,০০০ — কেবিন ও লঞ্চের খাবার ছাড়া), এবং চর মোন্তাজ ইকো-ট্যুর (৳২,৫০০)। সিঙ্গেল কেবিন ১ জন এবং ডাবল কেবিন ২ জন হিসেবে গ্রুপ অনুযায়ী WhatsApp-এ নিশ্চিত করা হয়। কাঠের কটেজ (+৳১,০০০/রাত, সর্বোচ্চ ৩ জন) প্রতি কটেজ হিসেবে চার্জ হয়, প্রতি জন নয়।',
      },
      {
        h: '3. Eco-Tourism & Island Conduct',
        p: 'Char Hare and Shonar Char are fragile coastal ecosystems. Guests must follow Leave No Trace rules: no plastic littering on the beach or mangrove trails, no disturbing red crabs, spotted deer, or migratory birds, and full cooperation with our local guide regarding tide and safety timings.',
      },
      {
        h: '4. Weather & Tide Safety',
        p: 'Coastal river and Bay of Bengal schedules depend on tide and weather conditions. For guest safety, route timings or departures may be adjusted by our local guide and boat crew if rough weather is forecast.',
      },
    ],
  },
  '/privacy': {
    title: 'Privacy Policy | Island Camping Bangladesh',
    heading: 'Privacy Policy (গোপনীয়তা নীতি)',
    updated: '25 December 2026',
    sections: [
      {
        h: '1. Information We Collect',
        p: 'When you submit a tour booking request, we collect only the details you provide: your name, mobile/WhatsApp number, preferred tour date, selected package, guest count, optional wooden cottage request, and any notes you share.',
      },
      {
        h: '2. How We Use Your Information',
        p: 'Your contact details are used solely to confirm your tour, coordinate launch and trawler logistics with our Local Guide (Aiub Khan), and generate your booking invoice. We never sell or rent your phone number or personal information to third parties.',
      },
      {
        h: '3. Analytics & Cookies',
        p: 'We use Google Analytics (GA4) via Google Tag Manager to understand aggregate website traffic and improve our travel guides. No payment card numbers are collected on this website.',
      },
      {
        h: '4. Contact for Data Requests',
        p: `To update or delete your booking inquiry data, email us at ${SITE_CONFIG.contacts.email} or message our official WhatsApp Business desk at ${SITE_CONFIG.contacts.whatsappDisplay}.`,
      },
    ],
  },
  '/refund-policy': {
    title: 'Booking, Cancellation & Refund Policy | Island Camping Bangladesh',
    heading: 'Booking, Cancellation & Weather Policy',
    updated: '25 December 2026',
    sections: [
      {
        h: '1. সহজ ৳২,০০০ টোকেন মানি ও বাকি পেমেন্ট (৳2,000 Token Money & Arrival Balance)',
        p: 'যেকোনো প্যাকেজে আপনার বুকিং নিশ্চিত করতে প্রতি জন ২,০০০ টাকা টোকেন মানি অ্যাডভান্স bKash (Personal): 01719368178 — Aiub Khan নম্বরে পাঠান এবং রেফারেন্সে আপনার Invoice নম্বর দিন। বাকি টাকা চর মোন্তাজে পৌঁছে সরাসরি আইয়ুব খানের হাতে দেবেন—কোনো লুকানো খরচ নেই।',
      },
      {
        h: '2. ৭ দিন আগে বাতিল করলে ১০০% সম্পূর্ণ রিফান্ড (Full Refund ≥7 Days)',
        p: 'ভ্রমণের তারিখের অন্তত ৭ দিন আগে যেকোনো কারণে ট্যুর বাতিল করলে আপনার অ্যাডভান্সের ১০০% সম্পূর্ণ টাকা ফেরত পাবেন—কোনো কাটছাঁট ছাড়াই।',
      },
      {
        h: '3. ৭ দিনের মধ্যে তারিখ পরিবর্তনের ফ্রি সুবিধা (Free Date Change <7 Days)',
        p: 'ভ্রমণের ৭ দিনের মধ্যে পরিকল্পনা বদলে গেলে অ্যাডভান্স রিফান্ড না হলেও আপনার টাকা নষ্ট হবে না—আপনি আপনার সুবিধামতো পরবর্তী যেকোনো তারিখে ১ বার সম্পূর্ণ ফ্রিতে ডেট পরিবর্তন করতে পারবেন।',
      },
      {
        h: '4. আবহাওয়া বা জোয়ার-ভাটার কারণে ট্যুর বাতিল হলে (Weather & Tide Protection)',
        p: 'আপনার নিরাপত্তাই আমাদের প্রথম অগ্রাধিকার। খারাপ আবহাওয়া, সতর্ক সংকেত বা জোয়ার-ভাটার কারণে Island Camping Bangladesh যদি ট্যুর বাতিল করে, তবে আপনি নিজের পছন্দমতো ১০০% সম্পূর্ণ রিফান্ড অথবা ফ্রি ডেট পরিবর্তন বেছে নিতে পারবেন।',
      },
      {
        h: '5. সরাসরি সহায়তা (Direct Support)',
        p: `যেকোনো রিফান্ড বা তারিখ পরিবর্তনের জন্য নিশ্চিন্তে যোগাযোগ করুন: WhatsApp Business (${SITE_CONFIG.contacts.whatsappDisplay}), লোকাল গাইড আইয়ুব খান (${SITE_CONFIG.guide.phone}), অথবা ইমেইল ${SITE_CONFIG.contacts.email}।`,
      },
    ],
  },
};

export function getLegalDocByPath(pathname) {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  return LEGAL_DOCS[clean] || null;
}

export function LegalPage({ path, onBackHome }) {
  const doc = getLegalDocByPath(path) || LEGAL_DOCS['/terms'];

  useEffect(() => {
    const prev = document.title;
    document.title = doc.title;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return () => {
      document.title = prev;
    };
  }, [doc]);

  return (
    <article className="bg-sand-100 py-10 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-nature-900 hover:text-campfire mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <div className="card-3d rounded-[30px] p-6 sm:p-10 space-y-6">
          <div className="border-b border-sand-300 pb-5">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-campfire mb-2">
              <FileText className="w-3.5 h-3.5" />
              <span>OFFICIAL POLICY • LAST UPDATED {doc.updated}</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-4xl font-extrabold text-nature-950">
              {doc.heading}
            </h1>
          </div>

          <div className="space-y-5">
            {doc.sections.map((sec) => (
              <section key={sec.h} className="space-y-1.5">
                <h2 className="font-extrabold text-base sm:text-lg text-nature-950">
                  {sec.h}
                </h2>
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                  {sec.p}
                </p>
              </section>
            ))}
          </div>

          <div className="pt-5 border-t border-sand-300 flex flex-wrap items-center gap-3 text-xs">
            <a
              href={`mailto:${SITE_CONFIG.contacts.email}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full btn-3d-ivory text-nature-950 font-bold"
            >
              <Mail className="w-3.5 h-3.5 text-campfire" />
              <span>{SITE_CONFIG.contacts.email}</span>
            </a>
            <a
              href={`https://wa.me/${SITE_CONFIG.contacts.whatsappDigits}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full btn-3d-whatsapp text-emerald-950 font-black"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-emerald-950" />
              <span>WhatsApp: {SITE_CONFIG.contacts.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
